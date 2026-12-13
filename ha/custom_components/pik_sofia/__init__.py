"""Serve Sofía's review moments to the kitchen card, behind Home Assistant login.

The course is private, so the data file is not in this repo: it is built with
tools/sofia_review.py and saved on the hub at /config/pik_sofia/review.json.
"""
from __future__ import annotations

from http import HTTPStatus
from pathlib import Path

from aiohttp import web

from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant
from homeassistant.helpers.typing import ConfigType

DOMAIN = "pik_sofia"


class SofiaReviewView(HomeAssistantView):
    url = "/api/pik_sofia/review"
    name = "api:pik_sofia:review"
    requires_auth = True

    def __init__(self, path: Path) -> None:
        self._path = path

    async def get(self, request: web.Request) -> web.Response:
        hass: HomeAssistant = request.app["hass"]
        try:
            body = await hass.async_add_executor_job(self._path.read_bytes)
        except FileNotFoundError:
            return self.json_message("No Sofía review file on the hub yet.", HTTPStatus.NOT_FOUND)
        return web.Response(body=body, content_type="application/json",
                            headers={"Cache-Control": "private, no-store"})


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    hass.http.register_view(SofiaReviewView(Path(hass.config.path("pik_sofia", "review.json"))))
    return True
