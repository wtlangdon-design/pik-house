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
        self._moves: dict[str, dict[str, Any]] = {}
        self._moves_at = 0.0
        self._workouts: dict[str, dict[str, Any]] = {}
        self._days: dict[str, dict[str, Any]] = {}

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

    async def snapshot(self, today: str = "") -> dict[str, Any]:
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
        # Tonal's calendar starts at today's date in UTC, so from 4 pm in California today's workout drops
        # off it; keep the days already seen until the local day is over
        for d in (out.get("calendar") or {}).get("dailySchedules") or []:
            if isinstance(d, dict) and d.get("date"):
                self._days[d["date"]] = d
        self._days = {k: v for k, v in self._days.items() if not today or k >= today}
        if self._days:
            out["calendar"] = {**(out.get("calendar") or {}), "dailySchedules": [self._days[k] for k in sorted(self._days)]}
        try:
            out["workouts"] = await self._plan_details(out.get("calendar"), today)
        except Exception:  # the full workout is a nice-to-have; never blank the rest for it
            out["workouts"] = {}
        return out

    async def _plan_details(self, cal: Any, today: str) -> dict[str, Any]:
        """The full workout (blocks, movements, sets and reps) for today's and the next program workout."""
        ids: list[str] = []
        for d in sorted((cal or {}).get("dailySchedules") or [], key=lambda x: x.get("date") or ""):
            if not isinstance(d, dict) or (today and (d.get("date") or "") < today):
                continue
            for t in d.get("tiles") or []:
                if isinstance(t, dict) and t.get("type") == "PROGRAM_WORKOUT" and t.get("workoutId") and t["workoutId"] not in ids:
                    ids.append(t["workoutId"])
        ids = ids[:2]
        if not ids:
            return {}
        if not self._moves or time.time() - self._moves_at > 86400:
            rows = await self.get("/movements")
            self._moves = {m["id"]: m for m in rows or [] if isinstance(m, dict) and m.get("id")}
            self._moves_at = time.time()
        out = {}
        for wid in ids:
            if wid not in self._workouts:
                self._workouts[wid] = workout_detail(await self.get(f"/workouts/{wid}"), self._moves)
            out[wid] = self._workouts[wid]
        self._workouts = {k: v for k, v in self._workouts.items() if k in ids}
        return out


TAGS = (("burnout", "Burnout"), ("eccentric", "Eccentric"), ("chains", "Chains"), ("dropSet", "Drop set"), ("spotter", "Spotter"))


def workout_detail(w: dict[str, Any], moves: dict[str, dict[str, Any]]) -> dict[str, Any]:
    """A Tonal workout template boiled down to blocks of movements with sets and reps, in order."""
    blocks: dict[int, dict[str, Any]] = {}
    for s in w.get("sets") or []:
        if not isinstance(s, dict):
            continue
        b = blocks.setdefault(int(s.get("blockNumber") or 0), {"rounds": 0, "moves": {}})
        b["rounds"] = max(b["rounds"], int(s.get("round") or 0))
        mid = s.get("movementId") or "?"
        mv = moves.get(mid) or {}
        m = b["moves"].setdefault(mid, {"name": mv.get("name") or "Movement", "sets": 0, "warm": 0, "reps": [], "secs": [], "tags": [],
                                         "acc": "" if mv.get("onMachine", True) else (mv.get("offMachineAccessory") or "")})
        if s.get("warmUp") or s.get("practice") or s.get("calibration"):
            m["warm"] += 1
            continue
        m["sets"] += 1
        if s.get("prescribedReps"):
            m["reps"].append(int(s["prescribedReps"]))
        elif s.get("prescribedDuration"):
            m["secs"].append(int(s["prescribedDuration"]))
        for k, label in TAGS:
            if s.get(k) and label not in m["tags"]:
                m["tags"].append(label)

    def amount(m: dict[str, Any]) -> str:
        vals = m["reps"] or m["secs"]
        if not vals:
            return ""
        uniq = list(dict.fromkeys(vals))
        unit = "" if m["reps"] else "s"
        return (str(uniq[0]) + unit) if len(uniq) == 1 else " · ".join(str(v) + unit for v in uniq)

    out = []
    for n in sorted(blocks):
        b = blocks[n]
        ms = [{"name": m["name"], "sets": m["sets"], "warm": m["warm"], "amount": amount(m), "timed": not m["reps"] and bool(m["secs"]),
               "tags": m["tags"], "acc": m["acc"]} for m in b["moves"].values() if m["sets"] or m["warm"]]
        if ms:
            out.append({"rounds": b["rounds"], "moves": ms})
    return {"title": w.get("title") or "", "minutes": round((w.get("duration") or 0) / 60), "level": (w.get("level") or "").title(),
            "target": (w.get("targetArea") or "").title(), "about": (w.get("shortDescription") or "")[:300],
            "gear": [a for a in (w.get("accessories") or []) if isinstance(a, str)], "blocks": out}
