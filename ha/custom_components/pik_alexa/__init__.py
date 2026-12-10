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

_LOGGER = logging.getLogger(__name__)
DOMAIN = "pik_alexa"

CONFIG_SCHEMA = vol.Schema(
    {DOMAIN: vol.Schema({
        vol.Required("skill_id"): cv.string,
        vol.Optional("voice", default="Matthew"): cv.string,
        vol.Optional("budget", default=6.0): vol.Coerce(float),
    })},
    extra=vol.ALLOW_EXTRA,
)

BYE = re.compile(r"^(thanks|thank you|never ?mind|that's all|that's it|nothing|no thanks|goodbye|bye)\b", re.I)
DEFAULT_ECHO = "tyler_s_2nd_echo_dot"


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    conf = config[DOMAIN]
    hass.http.register_view(PikAlexaView(hass, conf))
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
    def _reply(self, text: str, open_: bool = False, attrs: dict | None = None) -> web.Response:
        t = html.escape(plain(text), quote=True)
        wrap = (lambda s: f'<speak><voice name="{self.voice}">{s}</voice></speak>') if self.voice else (lambda s: f"<speak>{s}</speak>")
        resp: dict = {"outputSpeech": {"type": "SSML", "ssml": wrap(t)}, "shouldEndSession": not open_}
        if open_:
            resp["reprompt"] = {"outputSpeech": {"type": "SSML", "ssml": wrap("Anything else?")}}
        return web.json_response({"version": "1.0", "sessionAttributes": attrs or {}, "response": resp})

    async def post(self, request: web.Request) -> web.Response:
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
            return self._reply("Pik here. What do you need? Start with Pik, like: Pik, what should we drink tonight.", True, {**attrs, "chatting": True})
        if kind == "SessionEndedRequest":
            return web.json_response({"version": "1.0", "response": {}})
        if kind != "IntentRequest":
            return self._reply("Sorry, I didn't catch that.")
        intent = req.get("intent") or {}
        name = intent.get("name")
        if name in ("AMAZON.StopIntent", "AMAZON.CancelIntent", "AMAZON.NavigateHomeIntent"):
            self._show("idle")
            return self._reply("Okay.")
        if name == "AMAZON.HelpIntent":
            return self._reply("Just say what you want, like: put Judy Justice on, or what's on the calendar this week.", True, attrs)
        text = (((intent.get("slots") or {}).get("query") or {}).get("value") or "").strip()
        if name not in ("AskPikIntent", "AskPikSearchIntent") or not text:
            return self._reply("Sorry, I didn't catch that. Try again?", True, attrs)
        return await self._ask(text, attrs)

    async def _ask(self, text: str, attrs: dict) -> web.Response:
        hass = self.hass
        self._show("thinking", text)
        call = hass.services.async_call(
            "script", "pik_alexa_ask",
            {"text": text, "conversation_id": attrs.get("conversation_id", "")},
            blocking=True, return_response=True)
        task = hass.async_create_background_task(call, "pik_alexa_ask")
        try:
            res = await asyncio.wait_for(asyncio.shield(task), self.budget)
        except asyncio.TimeoutError:
            # too slow for Alexa: say it on the Echo once it's ready
            task.add_done_callback(lambda t: hass.async_create_task(self._late(t)))
            return self._reply("Pik's on it.")
        except Exception as err:  # noqa: BLE001
            _LOGGER.warning("Pik couldn't answer: %s", err)
            self._show("idle")
            return self._reply("Sorry, something went wrong at the house.")
        said = plain((res or {}).get("speech", "")) or "Done."
        self._show("answered", text, said)
        bye = bool(BYE.match(text))
        open_ = not bye and (said.rstrip().endswith("?") or bool(attrs.get("chatting")))
        return self._reply(said, open_, {**attrs, "conversation_id": (res or {}).get("conversation_id") or attrs.get("conversation_id", "")})

    async def _late(self, task: asyncio.Task) -> None:
        if task.cancelled() or task.exception():
            self._show("idle")
            return
        res = task.result() or {}
        self._show("answered", res.get("heard", ""), res.get("speech", ""))
        echo = res.get("echo") or DEFAULT_ECHO
        await self.hass.services.async_call(
            "notify", "send_message", {"entity_id": f"notify.{echo}_speak", "message": plain(res.get("speech", ""))[:900]})
