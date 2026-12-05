"""A small read-only client for Tonal's app API: sign in, then workouts, streak, strength score, readiness."""
from __future__ import annotations

import time
from typing import Any

import aiohttp

from .const import API, AUTH_URL, CLIENT_ID


class TonalAuthError(Exception):
    """Wrong email or password, or the account can't sign in."""


class TonalClient:
    def __init__(self, session: aiohttp.ClientSession, email: str, password: str) -> None:
        self._s = session
        self._email = email
        self._password = password
        self._token = ""
        self._refresh = ""
        self._exp = 0.0
        self.user_id = ""

    async def _auth(self) -> None:
        body: dict[str, Any]
        if self._refresh:
            body = {"client_id": CLIENT_ID, "grant_type": "refresh_token", "refresh_token": self._refresh}
        else:
            body = {"client_id": CLIENT_ID, "grant_type": "password", "username": self._email,
                    "password": self._password, "scope": "offline_access"}
        async with self._s.post(AUTH_URL, json=body, timeout=aiohttp.ClientTimeout(total=30)) as r:
            data = await r.json(content_type=None)
            if r.status in (400, 401, 403):
                if self._refresh:  # refresh token expired: sign in again with the password
                    self._refresh = ""
                    return await self._auth()
                raise TonalAuthError(str(data.get("error_description") or data.get("error") or r.status))
            r.raise_for_status()
        self._token = data["id_token"]
        self._refresh = data.get("refresh_token") or self._refresh
        self._exp = time.time() + int(data.get("expires_in") or 3600) - 120

    async def get(self, path: str, headers: dict[str, str] | None = None) -> Any:
        if not self._token or time.time() > self._exp:
            await self._auth()
        h = {"Authorization": f"Bearer {self._token}", "Content-Type": "application/json", **(headers or {})}
        async with self._s.get(API + path, headers=h, timeout=aiohttp.ClientTimeout(total=30)) as r:
            if r.status == 401:
                self._token = ""
                return await self.get(path, headers)
            r.raise_for_status()
            return await r.json(content_type=None)

    async def login(self) -> dict[str, Any]:
        me = await self.get("/users/userinfo")
        self.user_id = me["id"]
        return me

    async def snapshot(self) -> dict[str, Any]:
        if not self.user_id:
            await self.login()
        u = f"/users/{self.user_id}"
        out: dict[str, Any] = {}
        for key, path, hdr in (
            ("streak", u + "/streaks/current", None),
            ("scores", u + "/strength-scores/current", None),
            ("readiness", u + "/muscle-readiness/current", None),
            ("activities", u + "/activity-summaries", None),
            ("calendar", u + "/calendar/home", None),
        ):
            try:
                out[key] = await self.get(path, hdr)
            except Exception:  # one endpoint failing shouldn't blank the others
                out[key] = None
        return out
