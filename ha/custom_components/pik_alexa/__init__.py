"""Pik through Alexa: the hub answers the "Pick House" Alexa skill itself.

"Alexa, ask Pick House to put on Judy Justice" / "Alexa, open Pick House". Alexa posts each request to
/api/pik_alexa (through the Nabu Casa remote address). This checks that the request really comes from
Amazon for our skill (Amazon's signature, its certificate, the time and the skill id), hands the words to
script.pik_alexa_ask (which asks Pik, the Claude agent) and speaks Pik's answer in his own voice.

Alexa only waits about 8 seconds. If Pik needs longer, the skill says "Pik's on it" and Pik's answer is
said on the Echo that heard the request when it's ready.

Configured in packages/pik_alexa.yaml:
    pik_alexa:
      skill_id: amzn1.ask.skill....
"""
from __future__ import annotations

import asyncio
import base64
import datetime as dt
import html
import json
from pathlib import Path
import logging
import re
import time
from urllib.parse import urlparse
import posixpath

import hashlib
import os

import certifi
import homeassistant.util.dt as dt_util
import voluptuous as vol
from aiohttp import ClientTimeout, web
from cryptography import x509
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.x509.verification import PolicyBuilder, Store

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers import config_validation as cv
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.network import NoURLAvailableError, get_url

_LOGGER = logging.getLogger(__name__)
DOMAIN = "pik_alexa"

CONFIG_SCHEMA = vol.Schema(
    {DOMAIN: vol.Schema({
        vol.Required("skill_id"): cv.string,
        vol.Optional("voice", default="Matthew"): cv.string,          # Amazon's voice, only if Pik's own fails
        vol.Optional("budget", default=5.0): vol.Coerce(float),       # seconds to wait for Pik's words
        # Pik's own voice (the kitchen screen's "Pik" assistant): made here, played by the Echo
        vol.Optional("tts_engine", default="tts.home_assistant_cloud"): cv.string,
        vol.Optional("tts_voice", default="AndrewNeural"): cv.string,
        vol.Optional("tts_language", default="en-US"): cv.string,
    })},
    extra=vol.ALLOW_EXTRA,
)

# "Pik, what should we drink" (Alexa also hears pick / pig / peek): the name is for Alexa, not the question
LEAD = re.compile(r"^(hey |ask |tell |okay |ok )?(pik|pick|pig|peek|peak|the house|house)\b[\s,]*", re.I)
MEDIA = re.compile(r"\b(play|music|song|playlist|album|radio|podcast|watch|put on|turn (it )?up|volume|episode|prime video)\b", re.I)
ALEXA_DEADLINE = 7.2  # Alexa gives up at 8 seconds; leave room for the trip
BYE = re.compile(r"^(thanks|thank you|never ?mind|that's all|that's it|nothing|no thanks|goodbye|bye)\b", re.I)
DEFAULT_ECHO = "tyler_s_2nd_echo_dot"
GREETING = "Pik here. What do you need?"
# a show or music on the kitchen screen / Echo Dot: plain commands go straight to it, without asking Claude
# (2026-12-14: "pause this" over Judy Justice came through as "this" and Pik took it for TV audio)
SCREEN_CMDS = [
    ("pause", re.compile(r"^(pause|stop|hold( on| it)?|wait)( (it|this|that|the (show|movie|music|song|episode)|prime( video)?))?( please)?$", re.I)),
    ("play", re.compile(r"^(play|resume|continue|unpause|keep (it )?going|go on|start (it )?again)( (it|this|the (show|movie|music|song|episode)))?( please)?$", re.I)),
    ("next", re.compile(r"^(next( one| episode| song)?|skip( (it|this|ahead|this one))?|(play |go to )?the next (one|episode|song))( please)?$", re.I)),
    ("previous", re.compile(r"^(previous|last|go back an?)( one| episode| song)( please)?$|^previous( please)?$", re.I)),
    ("home", re.compile(r"^(((go|take me|bring me|bring it)( back)?|back) )?(to )?(the )?(home( screen)?|house|hub)( please)?$|^(close|exit|quit|leave|turn off|stop watching)( it| this| that| the (show|tv)| prime( video)?)?( please)?$|^turn (it|this|that|the (show|tv)) off( please)?$", re.I)),
]
HELD_MISS = "I only caught {heard}. Pause it, next episode, or back home?"
FIRST_MISS = "I only caught {heard}. What do you need?"
MISSED = "Sorry, I didn't hear anything. What do you need?"
FIXED = [GREETING, MISSED, "Okay.", "Pik's on it.", "Sorry, I didn't catch that. Try again?",
         "Sorry, I didn't catch that.", "Sorry, something went wrong at the house.", "Paused.", "Back to it.",
         "Back to the house.", "Next song.", "Previous song.",
         "Prime Video won't let me skip, so the episode list is up. Tap the one you want."]


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    conf = config[DOMAIN]
    view = PikAlexaView(hass, conf)
    hass.http.register_view(view)

    async def _warm(_event=None) -> None:
        await view.warm()
    from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
    from homeassistant.core import CoreState
    if hass.state is CoreState.running:
        hass.async_create_background_task(_warm(), "pik_alexa_warm")
    else:
        hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, _warm)
    return True


def plain(s: str) -> str:
    """Pik sometimes writes for a screen: drop markdown, links and emoji before Alexa reads it."""
    s = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", str(s or ""))
    s = re.sub(r"[*_#`>~|]", "", s)
    s = re.sub(r"[\U0001F300-\U0001FAFF☀-➿]", "", s)
    return re.sub(r"\s+", " ", s).strip()[:6000]


class PikAlexaView(HomeAssistantView):
    url = "/api/pik_alexa"
    name = "api:pik_alexa"
    requires_auth = False  # Alexa can't send a Home Assistant token; Amazon's signature is checked instead

    def __init__(self, hass: HomeAssistant, conf: dict) -> None:
        self.hass = hass
        self.skill_id = conf["skill_id"]
        self.voice = conf["voice"]
        self.budget = conf["budget"]
        self.tts = (conf["tts_engine"], conf["tts_voice"], conf["tts_language"])
        self._audio: dict[str, str] = {}  # text -> public URL of Pik saying it
        self._certs: dict[str, tuple[float, list[x509.Certificate]]] = {}
        self._roots: Store | None = None

    # ---- Amazon's request checks (https://developer.amazon.com/docs/alexa/custom-skills/host-a-custom-skill-as-a-web-service.html)
    async def _chain(self, url: str) -> list[x509.Certificate]:
        hit = self._certs.get(url)
        if hit and hit[0] > time.time():
            return hit[1]
        sess = async_get_clientsession(self.hass)
        async with sess.get(url, timeout=ClientTimeout(total=5)) as r:
            pem = await r.read()
        certs = x509.load_pem_x509_certificates(pem)
        self._certs[url] = (time.time() + 3600, certs)
        return certs

    def _store(self) -> Store:
        if self._roots is None:
            with open(certifi.where(), "rb") as f:
                self._roots = Store(x509.load_pem_x509_certificates(f.read()))
        return self._roots

    async def _verified(self, request: web.Request, body: bytes, data: dict) -> str | None:
        """None when the request is Amazon's and ours; otherwise why not."""
        url = request.headers.get("SignatureCertChainUrl", "")
        sig = request.headers.get("Signature-256") or ""
        u = urlparse(url)
        path = posixpath.normpath(u.path) if u.path else ""
        if (u.scheme.lower() != "https" or (u.hostname or "").lower() != "s3.amazonaws.com"
                or not path.startswith("/echo.api/") or (u.port not in (None, 443))):
            return "bad cert url"
        if not sig:
            return "no signature"
        try:
            certs = await self._chain(url)
            leaf, rest = certs[0], certs[1:]
            store = await self.hass.async_add_executor_job(self._store)
            verifier = PolicyBuilder().store(store).time(dt.datetime.now(dt.timezone.utc)).build_server_verifier(
                x509.DNSName("echo-api.amazon.com"))
            verifier.verify(leaf, rest)
            leaf.public_key().verify(base64.b64decode(sig), body, padding.PKCS1v15(), hashes.SHA256())
        except Exception as err:  # noqa: BLE001
            return "signature: " + type(err).__name__
        req = data.get("request") or {}
        try:
            ts = dt.datetime.fromisoformat(str(req.get("timestamp", "")).replace("Z", "+00:00"))
        except ValueError:
            return "bad timestamp"
        if abs((dt.datetime.now(dt.timezone.utc) - ts).total_seconds()) > 150:
            return "stale"
        app = (((data.get("context") or {}).get("System") or {}).get("application") or {}).get("applicationId") \
            or (((data.get("session") or {}).get("application")) or {}).get("applicationId")
        if app != self.skill_id:
            return "wrong skill"
        return None

    # ---- the Pik on the kitchen screen follows along (sensor.pik_alexa_talk, read by the house card)
    def _show(self, phase: str, heard: str = "", said: str = "") -> None:
        self.hass.bus.async_fire("pik_alexa_talk", {"phase": phase, "heard": heard, "said": plain(said)[:1200]})

    # ---- answers
    # ---- Pik's voice: Home Assistant Cloud's neural voice, cut to the MP3 Alexa plays
    #      (MPEG, 48 kbps, 24 kHz: https://developer.amazon.com/docs/alexa/custom-skills/speech-synthesis-markup-language-ssml-reference.html#audio)
    async def _voice(self, text: str) -> str | None:
        text = plain(text)
        if not text:
            return None
        if text in self._audio:
            return self._audio[text]
        from homeassistant.components import tts
        from homeassistant.components.ffmpeg import get_ffmpeg_manager
        engine, voice, lang = self.tts
        media_id = tts.generate_media_source_id(self.hass, text, engine=engine, language=lang, options={"voice": voice})
        _ext, data = await tts.async_get_media_source_audio(self.hass, media_id)
        proc = await asyncio.create_subprocess_exec(
            get_ffmpeg_manager(self.hass).binary, "-hide_banner", "-loglevel", "error", "-i", "pipe:0",
            "-ac", "2", "-codec:a", "libmp3lame", "-b:a", "48k", "-ar", "24000", "-write_xing", "0", "-f", "mp3", "pipe:1",
            stdin=asyncio.subprocess.PIPE, stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.PIPE)
        mp3, err = await proc.communicate(data)
        if proc.returncode or not mp3:
            raise RuntimeError("ffmpeg: " + err.decode(errors="ignore")[:200])
        name = hashlib.sha1(f"{voice}|{text}".encode()).hexdigest()[:20] + ".mp3"
        folder = self.hass.config.path("www", "pik_alexa")

        def write() -> None:
            os.makedirs(folder, exist_ok=True)
            now = time.time()
            for f in os.listdir(folder):  # yesterday's answers aren't needed
                fp = os.path.join(folder, f)
                if now - os.path.getmtime(fp) > 86400 and f not in self._keep:
                    os.remove(fp)
            with open(os.path.join(folder, name), "wb") as fh:
                fh.write(mp3)
        await self.hass.async_add_executor_job(write)
        base = get_url(self.hass, allow_internal=False, allow_ip=False, require_ssl=True, prefer_cloud=True)
        url = f"{base}/local/pik_alexa/{name}"
        if len(self._audio) > 300:
            self._audio.clear()
        self._audio[text] = url
        return url

    _keep: set[str] = set()

    async def _speech(self, text: str, deadline: float) -> dict:
        """outputSpeech in Pik's own voice when it's ready in time, else Amazon's voice reading the words."""
        try:
            left = max(0.3, deadline - time.monotonic())
            url = await asyncio.wait_for(self._voice(text), left)
            if url:
                return {"type": "SSML", "ssml": f'<speak><audio src="{html.escape(url, quote=True)}"/></speak>'}
        except (asyncio.TimeoutError, NoURLAvailableError) as err:
            _LOGGER.info("Pik's voice not ready in time (%s); Alexa reads it", type(err).__name__)
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Pik's voice failed: %s", err)
        t = html.escape(plain(text), quote=True)
        return {"type": "SSML", "ssml": f'<speak><voice name="{self.voice}">{t}</voice></speak>' if self.voice else f"<speak>{t}</speak>"}

    async def _reply(self, text: str, open_: bool = False, attrs: dict | None = None, t0: float | None = None,
                     again_text: str | None = None) -> web.Response:
        """open_ keeps the Echo listening for a follow-up. It used to nag "Anything else?" after every answer
        (2026-12-17: Tyler heard that after his commands, and after the greeting when Alexa had dropped what he
        said). Now an open session listens quietly and ends on its own; only the greeting re-asks, and it says
        plainly that it didn't catch anything."""
        deadline = (t0 or time.monotonic()) + ALEXA_DEADLINE
        speech = self._speech(text, deadline)
        if open_ and again_text:
            out, again = await asyncio.gather(speech, self._speech(again_text, deadline))
        else:
            out, again = await speech, None
        resp: dict = {"outputSpeech": out, "shouldEndSession": not open_}
        if again:
            resp["reprompt"] = {"outputSpeech": again}
        return web.json_response({"version": "1.0", "sessionAttributes": attrs or {}, "response": resp})

    async def warm(self) -> None:
        """Make Pik's fixed lines ahead of time, so they never wait."""
        for line in FIXED:
            try:
                url = await self._voice(line)
                if url:
                    self._keep.add(url.rsplit("/", 1)[-1])
            except Exception as err:  # noqa: BLE001
                _LOGGER.info("Couldn't pre-make %r: %s", line, err)

    # ---- a trail of what Alexa actually sent (2026-12-15: two launches with nothing after them, and no way
    #      to tell whether Alexa heard nothing, sent another intent, or ended the session) ----
    def _log_request(self, req: dict) -> None:
        intent = req.get("intent") or {}
        slots = {k: (v or {}).get("value") for k, v in (intent.get("slots") or {}).items() if (v or {}).get("value")}
        row = {"at": dt_util.now().strftime("%Y-%m-%d %H:%M:%S"), "type": req.get("type"), "intent": intent.get("name"),
               "slots": slots, "reason": req.get("reason"), "error": (req.get("error") or {}).get("message")}
        row = {k: v for k, v in row.items() if v}
        self._trail = (getattr(self, "_trail", []) + [row])[-40:]
        path = Path(self.hass.config.path("pik_alexa_requests.json"))
        self.hass.async_add_executor_job(path.write_text, json.dumps(self._trail, indent=1))

    # ---- the show on the kitchen screen while someone talks to Pik ----
    def _app(self) -> str:
        st = self.hass.states.get("input_text.pik_screen_app")
        return st.state if st else ""

    def _show_playing(self) -> bool:
        ms = self.hass.states.get("sensor.apolosign_calendar_media_session")
        return self._app() == "video" and bool(ms) and str(ms.state).lower() == "playing"

    def _media(self, command: str) -> None:
        app = "video" if self._app() == "video" else "music"
        self.hass.async_create_task(self.hass.services.async_call(
            "script", "screen_media_control", {"command": command, "app": app}, blocking=False))

    def _home(self) -> None:
        self.hass.async_create_task(self.hass.services.async_call(
            "script", "screen_show_page", {"page": "home"}, blocking=False))

    def _release(self, attrs: dict) -> None:
        """The show was paused so Alexa could hear: start it again as the conversation ends."""
        if attrs.get("held"):
            attrs["held"] = False
            self._media("play")

    async def post(self, request: web.Request) -> web.Response:
        t0 = time.monotonic()
        body = await request.read()
        try:
            data = json.loads(body)
        except ValueError:
            return web.Response(status=400)
        why = await self._verified(request, body, data)
        if why:
            _LOGGER.warning("Refused an Alexa request: %s", why)
            return web.Response(status=400)

        req = data.get("request") or {}
        attrs = (data.get("session") or {}).get("attributes") or {}
        kind = req.get("type")
        self._log_request(req)
        if kind == "LaunchRequest":
            self._show("listening")
            # a show playing on the screen drowns out the Echo: hold it while we talk, start it again after
            held = self._show_playing()
            if held:
                self._media("pause")
            return await self._reply(GREETING, True, {**attrs, "chatting": True, "held": held}, again_text=MISSED)
        if kind == "SessionEndedRequest":
            self._release(attrs)
            return web.json_response({"version": "1.0", "response": {}})
        if kind != "IntentRequest":
            return await self._reply("Sorry, I didn't catch that.")
        intent = req.get("intent") or {}
        name = intent.get("name")
        if name in ("AMAZON.StopIntent", "AMAZON.CancelIntent", "AMAZON.NavigateHomeIntent"):
            self._show("idle")
            # "stop" while the show is held for us means stop the show (it's what was asked of the screen)
            if attrs.get("held") and name == "AMAZON.StopIntent":
                return await self._reply("Paused.")
            self._release(attrs)
            return await self._reply("Okay.")
        if name == "AMAZON.PauseIntent":
            attrs["held"] = False
            self._media("pause")
            self._show("idle")
            return await self._reply("Paused.")
        if name == "AMAZON.ResumeIntent":
            attrs["held"] = False
            self._media("play")
            self._show("idle")
            return await self._reply("Back to it.")
        if name == "AMAZON.HelpIntent":
            return await self._reply("Just say what you want, like: put Judy Justice on, or what's on the calendar this week.", True, attrs)
        text = (((intent.get("slots") or {}).get("query") or {}).get("value") or "").strip()
        if name not in ("AskPikIntent", "AskPikSearchIntent") or not text:
            return await self._reply("Sorry, I didn't catch that. Try again?", True, attrs)
        text = LEAD.sub("", text).strip() or text
        # plain show / music commands go straight to the screen or the Dot
        app = self._app()
        if attrs.get("held") or app in ("video", "dot", "music"):
            words = re.sub(r"[^\w' ]", "", text).strip()
            for cmd, rx in SCREEN_CMDS:
                if rx.match(words):
                    self._show("answered", text, cmd)
                    attrs["held"] = False
                    if cmd == "home":
                        self._home()
                        return await self._reply("Back to the house.", False, attrs, t0)
                    self._media(cmd)
                    if cmd in ("next", "previous") and app == "video":
                        return await self._reply(
                            "Prime Video won't let me skip, so the episode list is up. Tap the one you want.", False, attrs, t0)
                    said = {"pause": "Paused.", "play": "Back to it.", "next": "Next song.", "previous": "Previous song."}[cmd]
                    return await self._reply(said, False, attrs, t0)
        return await self._ask(text, attrs, t0)

    async def _ask(self, text: str, attrs: dict, t0: float) -> web.Response:
        hass = self.hass
        self._show("thinking", text)
        # the first thing said after "Pik here" is always meant for Pik, even when Alexa cut off its start
        # (2026-12-17: "...in the plant tile" reached Pik, who took it for overheard talk and went quiet)
        first = not attrs.get("turns")
        attrs["turns"] = int(attrs.get("turns") or 0) + 1
        ask = (f"[This is the first thing Tyler said after opening Pick House, so it is meant for you. Alexa may "
               f"have cut off the start: act on your best reading of it (\"in the plant tile\" means open the "
               f"plant tile), or ask what he meant. Don't answer \".\" to it.] {text}") if first else text
        call = hass.services.async_call(
            "script", "pik_alexa_ask",
            {"text": ask, "conversation_id": attrs.get("conversation_id", "")},
            blocking=True, return_response=True)
        task = hass.async_create_background_task(call, "pik_alexa_ask")
        try:
            res = await asyncio.wait_for(asyncio.shield(task), max(0.5, t0 + self.budget - time.monotonic()))
        except asyncio.TimeoutError:
            # too slow for Alexa: say it on the Echo once it's ready
            task.add_done_callback(lambda t: hass.async_create_task(self._late(t)))
            return await self._reply("Pik's on it.")
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Pik couldn't answer: %s", err)
            self._show("idle")
            return await self._reply("Sorry, something went wrong at the house.")
        said = plain((res or {}).get("speech", ""))
        if not said:
            if attrs.get("held") or first:
                # the show is paused, so this wasn't TV audio: a word or two got lost. Ask, keep listening
                self._show("answered", text, "")
                return await self._reply((HELD_MISS if attrs.get("held") else FIRST_MISS).format(heard=text), True, attrs, t0)
            # Pik heard music, TV or side talk ("."): stop listening quietly
            self._show("idle")
            return web.json_response({"version": "1.0", "sessionAttributes": attrs, "response": {"shouldEndSession": True}})
        self._show("answered", text, said)
        bye = bool(BYE.match(text))
        # keep listening for a follow-up only when Pik asked something, or in a conversation with nothing playing:
        # once music or a show is on (or was just asked for), the Echo would hear it and pass it to Pik
        media = MEDIA.search(text) or any(
            s.state == "playing" for s in self.hass.states.async_all("media_player")) or any(
            # the kitchen screen's own apps (Amazon Music to the Bluetooth speaker) show up as its media session
            s.entity_id.endswith("_media_session") and str(s.state).lower() == "playing"
            for s in self.hass.states.async_all("sensor"))
        open_ = not bye and (said.rstrip().endswith("?") or (bool(attrs.get("chatting")) and not media))
        # the show we held stays held while the talk goes on; it starts again when this answer closes the
        # conversation, unless Pik's answer did something to the screen (put on another show, went home)
        if attrs.get("held"):
            if MEDIA.search(text) or re.search(r"\b(home|screen|tile|page|show me|open)\b", text, re.I):
                attrs["held"] = False
            elif not open_:
                self._release(attrs)
        return await self._reply(said, open_, {**attrs, "conversation_id": (res or {}).get("conversation_id") or attrs.get("conversation_id", "")}, t0)

    async def _late(self, task: asyncio.Task) -> None:
        if task.cancelled() or task.exception():
            self._show("idle")
            return
        res = task.result() or {}
        if not plain(res.get("speech", "")):
            self._show("idle")
            return
        # the first-turn note to Pik is for Pik, not for the screen's caption
        self._show("answered", re.sub(r"^\[This is the first thing[^\]]*\]\s*", "", res.get("heard", "")), res.get("speech", ""))
        echo = res.get("echo") or DEFAULT_ECHO
        await self.hass.services.async_call(
            "notify", "send_message", {"entity_id": f"notify.{echo}_speak", "message": plain(res.get("speech", ""))[:900]})
