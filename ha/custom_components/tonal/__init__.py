"""Tonal for Pik House: polls workouts, streak, strength score and muscle readiness every 20 minutes."""
from __future__ import annotations

import logging
from datetime import timedelta

from homeassistant.config_entries import ConfigEntry
from homeassistant.const import CONF_EMAIL, CONF_PASSWORD, Platform
from homeassistant.core import HomeAssistant
from homeassistant.exceptions import ConfigEntryAuthFailed
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.update_coordinator import DataUpdateCoordinator, UpdateFailed
from homeassistant.util import dt as dt_util

from .api import TonalAuthError, TonalClient
from .const import DOMAIN, SCAN_MINUTES

_LOGGER = logging.getLogger(__name__)
PLATFORMS = [Platform.SENSOR]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    client = TonalClient(async_get_clientsession(hass), entry.data[CONF_EMAIL], entry.data[CONF_PASSWORD])

    async def update():
        try:
            return await client.snapshot(dt_util.now().date().isoformat())
        except TonalAuthError as err:
            raise ConfigEntryAuthFailed(str(err)) from err
        except Exception as err:  # network, Tonal down
            raise UpdateFailed(str(err)) from err

    coord = DataUpdateCoordinator(hass, _LOGGER, name=DOMAIN, update_method=update,
                                  update_interval=timedelta(minutes=SCAN_MINUTES))
    await coord.async_config_entry_first_refresh()
    hass.data.setdefault(DOMAIN, {})[entry.entry_id] = coord
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if ok:
        hass.data[DOMAIN].pop(entry.entry_id, None)
    return ok
