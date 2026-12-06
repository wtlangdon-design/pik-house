"""Tonal sensors: workouts this week, last workout, streak, strength score, muscle readiness."""
from __future__ import annotations

from datetime import datetime, timedelta
from typing import Any

from homeassistant.components.sensor import SensorEntity, SensorDeviceClass
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.update_coordinator import CoordinatorEntity
from homeassistant.util import dt as dt_util

from .const import DOMAIN


def _acts(d: dict[str, Any]) -> list[dict[str, Any]]:
    a = d.get("activities") or []
    a = [x for x in a if not x.get("deletedAt")]
    return sorted(a, key=lambda x: x.get("timestamp") or "", reverse=True)


def _when(x: dict[str, Any]) -> datetime | None:
    return dt_util.parse_datetime(x.get("timestamp") or x.get("UTCTimestamp") or "")


def _brief(x: dict[str, Any]) -> dict[str, Any]:
    t = _when(x)
    return {"name": x.get("name") or x.get("workoutType") or "Workout", "start": t.isoformat() if t else None,
            "minutes": round((x.get("duration") or 0) / 60), "volume": x.get("totalVolume"),
            "reps": x.get("totalReps"), "target": (x.get("targetArea") or "").title(), "level": x.get("level")}


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry, add: AddEntitiesCallback) -> None:
    coord = hass.data[DOMAIN][entry.entry_id]
    add([Week(coord, entry), Last(coord, entry), Streak(coord, entry), Score(coord, entry), Ready(coord, entry), Plan(coord, entry)])


class Base(CoordinatorEntity, SensorEntity):
    _attr_has_entity_name = True

    def __init__(self, coord, entry: ConfigEntry, key: str, name: str, icon: str) -> None:
        super().__init__(coord)
        self._attr_unique_id = f"{entry.unique_id}_{key}"
        self._attr_name = name
        self._attr_icon = icon
        self._attr_device_info = {"identifiers": {(DOMAIN, entry.unique_id)}, "name": entry.title, "manufacturer": "Tonal"}

    @property
    def d(self) -> dict[str, Any]:
        return self.coordinator.data or {}


class Week(Base):
    """Workouts since Monday, with the days they fell on and the week's volume."""

    def __init__(self, c, e): super().__init__(c, e, "week", "Workouts this week", "mdi:dumbbell")

    def _this_week(self) -> list[dict[str, Any]]:
        now = dt_util.now()
        start = (now - timedelta(days=now.weekday())).replace(hour=0, minute=0, second=0, microsecond=0)
        return [x for x in _acts(self.d) if (t := _when(x)) and dt_util.as_local(t) >= start]

    @property
    def native_value(self): return len(self._this_week())

    @property
    def extra_state_attributes(self):
        w = self._this_week()
        days = sorted({dt_util.as_local(_when(x)).weekday() for x in w})
        return {"days": days, "minutes": sum(round((x.get("duration") or 0) / 60) for x in w),
                "volume": sum(x.get("totalVolume") or 0 for x in w), "workouts": [_brief(x) for x in w[:7]]}


class Last(Base):
    def __init__(self, c, e): super().__init__(c, e, "last", "Last workout", "mdi:arm-flex")
    _attr_device_class = SensorDeviceClass.TIMESTAMP

    @property
    def native_value(self):
        a = _acts(self.d)
        return _when(a[0]) if a else None

    @property
    def extra_state_attributes(self):
        a = _acts(self.d)
        return _brief(a[0]) if a else {}


class Streak(Base):
    def __init__(self, c, e): super().__init__(c, e, "streak", "Weekly streak", "mdi:fire")
    _attr_native_unit_of_measurement = "weeks"

    @property
    def native_value(self):
        s = self.d.get("streak") or {}
        return s.get("currentStreak")

    @property
    def extra_state_attributes(self):
        s = self.d.get("streak") or {}
        return {"best": s.get("maxStreak"), "since": s.get("currentStreakStartDate")}


class Score(Base):
    def __init__(self, c, e): super().__init__(c, e, "score", "Strength score", "mdi:weight-lifter")

    def _rows(self) -> dict[str, int]:
        rows = self.d.get("scores") or []
        return {str(r.get("strengthBodyRegion") or r.get("bodyRegionDisplay")): round(r.get("score") or 0) for r in rows if isinstance(r, dict)}

    @property
    def native_value(self):
        r = self._rows()
        if not r:
            return None
        return r.get("Overall") or round(sum(r.values()) / len(r))

    @property
    def extra_state_attributes(self):
        r = self._rows()
        return {"upper": r.get("Upper Body"), "lower": r.get("Lower Body"), "core": r.get("Core")}


class Ready(Base):
    """Muscle readiness: the average, with the freshest and most tired muscles."""

    def __init__(self, c, e): super().__init__(c, e, "readiness", "Muscle readiness", "mdi:battery-heart-variant")
    _attr_native_unit_of_measurement = "%"

    @property
    def native_value(self):
        r = self.d.get("readiness") or {}
        v = [x for x in r.values() if isinstance(x, (int, float))]
        return round(sum(v) / len(v)) if v else None

    @property
    def extra_state_attributes(self):
        r = {k: round(v) for k, v in (self.d.get("readiness") or {}).items() if isinstance(v, (int, float))}
        order = sorted(r, key=lambda k: r[k])
        return {"muscles": r, "fresh": order[::-1][:3], "tired": order[:3]}


def _tile(t: dict[str, Any]) -> dict[str, Any]:
    return {"title": t.get("title") or "", "minutes": round((t.get("duration") or 0) / 60), "target": (t.get("targetArea") or "").title(),
            "type": t.get("type") or "", "completed": bool(t.get("completed")), "level": (t.get("level") or "").title(),
            "workout_id": t.get("workoutId") or ""}


class Plan(Base):
    """What Tonal has lined up for today, and each day of the coming week ("Rest day" when nothing is scheduled)."""

    def __init__(self, c, e): super().__init__(c, e, "plan", "Today's workout", "mdi:calendar-check")

    def _days(self) -> list[dict[str, Any]]:
        cal = self.d.get("calendar") or {}
        out = []
        for d in cal.get("dailySchedules") or []:
            if not isinstance(d, dict) or not d.get("date"):
                continue
            out.append({"date": d["date"], "kind": d.get("recommendationType") or "", "tiles": [_tile(t) for t in d.get("tiles") or [] if isinstance(t, dict)]})
        return sorted(out, key=lambda x: x["date"])

    @property
    def native_value(self):
        today = dt_util.now().date().isoformat()
        for d in self._days():
            if d["date"] == today:
                # a program day has a PROGRAM_WORKOUT; other days only carry Tonal's recovery suggestions
                prog = [t for t in d["tiles"] if t["type"] == "PROGRAM_WORKOUT"]
                return prog[0]["title"][:250] if prog else "Rest day"
        return None

    @property
    def extra_state_attributes(self):
        today = dt_util.now().date().isoformat()
        # the full workout (blocks, movements, sets, reps) for today's and the next program workout, by workout_id
        return {"days": [d for d in self._days() if d["date"] >= today][:8], "workouts": self.d.get("workouts") or {}}
