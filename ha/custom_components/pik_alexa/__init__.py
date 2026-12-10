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
import logging
import re
import time
from urllib.parse import urlparse
import posixpath

import hashlib
import os

import certifi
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
FIXED = [GREETING, "Anything else?", "Okay.", "Pik's on it.", "Sorry, I didn't catch that. Try again?",
         "Sorry, I didn't catch that.", "Sorry, something went wrong at the house."]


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

    async def _reply(self, text: str, open_: bool = False, attrs: dict | None = None, t0: float | None = None) -> web.Response:
        deadline = (t0 or time.monotonic()) + ALEXA_DEADLINE
        speech = self._speech(text, deadline)
        if open_:
            out, again = await asyncio.gather(speech, self._speech("Anything else?", deadline))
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
        if kind == "LaunchRequest":
            self._show("listening")
            return await self._reply(GREETING, True, {**attrs, "chatting": True})
        if kind == "SessionEndedRequest":
            return web.json_response({"version": "1.0", "response": {}})
        if kind != "IntentRequest":
            return await self._reply("Sorry, I didn't catch that.")
        intent = req.get("intent") or {}
        name = intent.get("name")
        if name in ("AMAZON.StopIntent", "AMAZON.CancelIntent", "AMAZON.NavigateHomeIntent"):
            self._show("idle")
            return await self._reply("Okay.")
        if name == "AMAZON.HelpIntent":
            return await self._reply("Just say what you want, like: put Judy Justice on, or what's on the calendar this week.", True, attrs)
        text = (((intent.get("slots") or {}).get("query") or {}).get("value") or "").strip()
        if name not in ("AskPikIntent", "AskPikSearchIntent") or not text:
            return await self._reply("Sorry, I didn't catch that. Try again?", True, attrs)
        text = LEAD.sub("", text).strip() or text
        return await self._ask(text, attrs, t0)

    async def _ask(self, text: str, attrs: dict, t0: float) -> web.Response:
        hass = self.hass
        self._show("thinking", text)
        call = hass.services.async_call(
            "script", "pik_alexa_ask",
            {"text": text, "conversation_id": attrs.get("conversation_id", "")},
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
        return await self._reply(said, open_, {**attrs, "conversation_id": (res or {}).get("conversation_id") or attrs.get("conversation_id", "")}, t0)

    async def _late(self, task: asyncio.Task) -> None:
        if task.cancelled() or task.exception():
            self._show("idle")
            return
        res = task.result() or {}
        if not plain(res.get("speech", "")):
            self._show("idle")
            return
        self._show("answered", res.get("heard", ""), res.get("speech", ""))
        echo = res.get("echo") or DEFAULT_ECHO
        await self.hass.services.async_call(
            "notify", "send_message", {"entity_id": f"notify.{echo}_speak", "message": plain(res.get("speech", ""))[:900]})
