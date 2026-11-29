/**
 * Weather where a flight lands (and where it connects), from Open-Meteo: free, no key.
 * The airports come from the flight's calendar event ("RNO 9:00 AM → DEN 12:20 PM … DEN 4:11 PM → IAD 9:24 PM").
 */

/** Airport code → [city, latitude, longitude]. US hubs plus the places we fly to most (incl. Mexico). */
const AIRPORTS: Record<string, [string, number, number]> = {
  RNO: ["Reno", 39.4991, -119.7681], SFO: ["San Francisco", 37.6213, -122.379], OAK: ["Oakland", 37.7126, -122.2197],
  SJC: ["San Jose", 37.3639, -121.9289], SMF: ["Sacramento", 38.6954, -121.5908], LAX: ["Los Angeles", 33.9416, -118.4085],
  BUR: ["Burbank", 34.2007, -118.3587], SAN: ["San Diego", 32.7338, -117.1933], PSP: ["Palm Springs", 33.8297, -116.5067],
  LAS: ["Las Vegas", 36.084, -115.1537], PHX: ["Phoenix", 33.4342, -112.0116], SLC: ["Salt Lake City", 40.7899, -111.9791],
  BOI: ["Boise", 43.5644, -116.2228], PDX: ["Portland", 45.5898, -122.5951], SEA: ["Seattle", 47.4502, -122.3088],
  ANC: ["Anchorage", 61.1743, -149.9963], HNL: ["Honolulu", 21.3245, -157.9251], OGG: ["Maui", 20.8986, -156.4305],
  DEN: ["Denver", 39.8561, -104.6737], ABQ: ["Albuquerque", 35.0402, -106.6092], DFW: ["Dallas", 32.8998, -97.0403],
  DAL: ["Dallas", 32.8471, -96.8518], IAH: ["Houston", 29.9902, -95.3368], HOU: ["Houston", 29.6454, -95.2789],
  AUS: ["Austin", 30.1975, -97.6664], SAT: ["San Antonio", 29.5337, -98.4698], MCI: ["Kansas City", 39.2976, -94.7139],
  ICT: ["Wichita", 37.6499, -97.4331], MSP: ["Minneapolis", 44.8848, -93.2223], ORD: ["Chicago", 41.9742, -87.9073],
  MDW: ["Chicago", 41.7868, -87.7522], STL: ["St. Louis", 38.7499, -90.37], DTW: ["Detroit", 42.2162, -83.3554],
  ATL: ["Atlanta", 33.6407, -84.4277], SAV: ["Savannah", 32.1276, -81.2021], CLT: ["Charlotte", 35.214, -80.9431],
  RDU: ["Raleigh", 35.8801, -78.788], BNA: ["Nashville", 36.1263, -86.6774], MSY: ["New Orleans", 29.9934, -90.258],
  MCO: ["Orlando", 28.4312, -81.3081], MIA: ["Miami", 25.7959, -80.287], FLL: ["Fort Lauderdale", 26.0742, -80.1506],
  TPA: ["Tampa", 27.9772, -82.5311], IAD: ["Washington", 38.9531, -77.4565], DCA: ["Washington", 38.8512, -77.0402],
  BWI: ["Baltimore", 39.1774, -76.6684], PHL: ["Philadelphia", 39.8744, -75.2424], EWR: ["Newark", 40.6895, -74.1745],
  JFK: ["New York", 40.6413, -73.7781], LGA: ["New York", 40.7769, -73.874], BOS: ["Boston", 42.3656, -71.0096],
  PVR: ["Puerto Vallarta", 20.6801, -105.2541], SJD: ["Los Cabos", 23.1518, -109.7215], CUN: ["Cancún", 21.0365, -86.8771],
  MEX: ["Mexico City", 19.4361, -99.0719], GDL: ["Guadalajara", 20.5218, -103.3112], OAX: ["Oaxaca", 16.9999, -96.7266],
  MID: ["Mérida", 20.937, -89.6577], ZIH: ["Zihuatanejo", 17.6016, -101.4605], YVR: ["Vancouver", 49.1967, -123.1815],
  LHR: ["London", 51.47, -0.4543], CDG: ["Paris", 49.0097, 2.5479],
};

export interface Stop { code: string; city: string; at?: string; final: boolean }
export interface Day { date: string; hi: number; lo: number; rain: number; code: number }
export interface Wx { days: Day[]; hourly: Array<{ t: string; temp: number; code: number; rain: number }> }

/** The airports after home, in order, with the local landing time when the event says it ("DEN 12:20 PM"). */
export function stops(text: string, home = "RNO"): Stop[] {
  const seen: string[] = [];
  const at: Record<string, string> = {};
  for (const m of text.matchAll(/\b([A-Z]{3})\b(?:\s+(\d{1,2}:\d{2}\s*[AP]M))?/g)) {
    const c = m[1];
    if (!AIRPORTS[c] || c === home) continue;
    if (!seen.includes(c)) { seen.push(c); if (m[2]) at[c] = m[2]; }
  }
  return seen.map((c, i) => ({ code: c, city: AIRPORTS[c][0], at: at[c], final: i === seen.length - 1 }));
}

const cache: Record<string, { at: number; wx?: Wx; busy?: boolean }> = {};
const subs = new Set<() => void>();
export function onDestWx(cb: () => void): () => void { subs.add(cb); return () => subs.delete(cb); }

/** Forecast for an airport (cached for an hour; null until it arrives). */
export function destWx(code: string): Wx | null {
  const ap = AIRPORTS[code];
  if (!ap) return null;
  const c = cache[code] || (cache[code] = { at: 0 });
  if (!c.busy && Date.now() - c.at > 3600e3) {
    c.busy = true;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${ap[1]}&longitude=${ap[2]}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,weather_code&hourly=temperature_2m,weather_code,precipitation_probability&temperature_unit=fahrenheit&timezone=auto&forecast_days=7`;
    fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((j) => {
      const d = j.daily, h = j.hourly;
      c.wx = {
        days: d.time.map((t: string, i: number) => ({ date: t, hi: Math.round(d.temperature_2m_max[i]), lo: Math.round(d.temperature_2m_min[i]), rain: d.precipitation_probability_max[i] ?? 0, code: d.weather_code[i] })),
        hourly: h.time.map((t: string, i: number) => ({ t, temp: Math.round(h.temperature_2m[i]), code: h.weather_code[i], rain: h.precipitation_probability[i] ?? 0 })),
      };
      c.at = Date.now();
      subs.forEach((f) => f());
    }).catch(() => { c.at = Date.now() - 3000e3; /* try again in ~10 minutes */ }).finally(() => { c.busy = false; });
  }
  return c.wx || null;
}

/** WMO weather code → a few plain words. */
export function wxWord(code: number): string {
  if (code === 0) return "Clear";
  if (code <= 2) return "Partly cloudy";
  if (code === 3) return "Cloudy";
  if (code <= 48) return "Fog";
  if (code <= 57) return "Drizzle";
  if (code <= 65 || (code >= 80 && code <= 82)) return code === 65 || code === 82 ? "Heavy rain" : "Rain";
  if (code <= 67) return "Freezing rain";
  if (code <= 77 || code === 85 || code === 86) return code === 75 || code === 86 ? "Heavy snow" : "Snow";
  return "Thunderstorms";
}
/** Weather that tends to delay flights. */
export function rough(code: number): boolean { return [45, 48, 56, 57, 65, 66, 67, 82, 85, 86].includes(code) || (code >= 71 && code <= 77) || code >= 95; }

/** The forecast for one day, and the hour nearest a "12:20 PM" landing that day. */
export function onDay(wx: Wx, date: string, at?: string): { day?: Day; land?: { temp: number; code: number; rain: number } } {
  const day = wx.days.find((d) => d.date === date);
  let land;
  if (at) {
    const m = /(\d{1,2}):(\d{2})\s*([AP])M/i.exec(at);
    if (m) {
      const hr = (Number(m[1]) % 12) + (m[3].toUpperCase() === "P" ? 12 : 0) + (Number(m[2]) >= 30 ? 1 : 0);
      land = wx.hourly.find((x) => x.t === `${date}T${String(Math.min(hr, 23)).padStart(2, "0")}:00`);
    }
  }
  return { day, land };
}

export interface Leg { flight: string; from: string; dep: string; to: string; arr: string }
/** Flight legs written the way Pik writes them: "UA 347 RNO 9:00 AM → DEN 12:20 PM". Times are local at each airport. */
export function legs(text: string): Leg[] {
  const out: Leg[] = [];
  const re = /\b([A-Z0-9]{2}\s?\d{1,4})\s+([A-Z]{3})\s+(\d{1,2}:\d{2}\s*[AP]M)\s*(?:→|->|to)\s*([A-Z]{3})\s+(\d{1,2}:\d{2}\s*[AP]M)/g;
  for (const m of text.matchAll(re)) {
    if (!AIRPORTS[m[2]] || !AIRPORTS[m[4]]) continue;
    out.push({ flight: m[1].replace(/\s+/, " "), from: m[2], dep: m[3].replace(/\s+/, " "), to: m[4], arr: m[5].replace(/\s+/, " ") });
  }
  return out;
}
export function city(code: string): string { return AIRPORTS[code] ? AIRPORTS[code][0] : code; }

const TZ: Record<string, string> = {};
([["America/Los_Angeles", "RNO SFO OAK SJC SMF LAX BUR SAN PSP LAS PDX SEA"], ["America/Phoenix", "PHX"], ["America/Denver", "SLC BOI DEN ABQ"],
  ["America/Anchorage", "ANC"], ["Pacific/Honolulu", "HNL OGG"], ["America/Chicago", "DFW DAL IAH HOU AUS SAT MCI ICT MSP ORD MDW STL BNA MSY"],
  ["America/New_York", "DTW ATL SAV CLT RDU MCO MIA FLL TPA IAD DCA BWI PHL EWR JFK LGA BOS"], ["America/Bahia_Banderas", "PVR"], ["America/Mazatlan", "SJD"],
  ["America/Cancun", "CUN"], ["America/Mexico_City", "MEX GDL OAX ZIH"], ["America/Merida", "MID"], ["America/Vancouver", "YVR"], ["Europe/London", "LHR"], ["Europe/Paris", "CDG"]] as const)
  .forEach(([z, cs]) => cs.split(" ").forEach((c) => { TZ[c] = z; }));
/** The airport's local zone as people write it ("PST", "MST", "EST") on a given day, or "" if we don't know it. */
export function tzAbbr(code: string, at: number): string {
  const z = TZ[code];
  if (!z) return "";
  try {
    const p = new Intl.DateTimeFormat("en-US", { timeZone: z, timeZoneName: "short" }).formatToParts(new Date(at)).find((x) => x.type === "timeZoneName");
    return p && !/^GMT/.test(p.value) ? p.value : "";
  } catch (_) { return ""; }
}

/** The airports after the origin, in order: from the flight legs when the event spells them out (so a trip home to
 *  RNO, or an origin that isn't RNO, comes out right), otherwise from airport codes found in the text. */
export function stopsFrom(text: string, home = "RNO"): Stop[] {
  const ls = legs(text);
  if (ls.length) return ls.map((l, i) => ({ code: l.to, city: city(l.to), at: l.arr, final: i === ls.length - 1 }));
  return stops(text, home);
}

function zoneOffset(zone: string, t: number): number {
  const p = new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(t));
  const g = (k: string) => Number((p.find((x) => x.type === k) || { value: "0" }).value);
  return Date.UTC(g("year"), g("month") - 1, g("day"), g("hour") % 24, g("minute")) - Math.floor(t / 60000) * 60000;
}
function zoned(y: number, mo: number, d: number, h: number, mi: number, zone: string): number {
  const guess = Date.UTC(y, mo - 1, d, h, mi);
  let r = guess - zoneOffset(zone, guess);
  r = guess - zoneOffset(zone, r);
  return r;
}
/** The local calendar date at each stop, walking the itinerary forward from takeoff in each airport's own zone, so an
 *  overnight flight lands on the next day (and its forecast is that day's). Unknown zones keep the departure date. */
export function stopDates(st: Stop[], depMs: number): string[] {
  let prev = depMs;
  const ymdIn = (zone: string, t: number) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(t));
  const local = (t: number) => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  return st.map((s) => {
    const zone = TZ[s.code];
    const m = s.at ? /(\d{1,2}):(\d{2})\s*([AP])M/i.exec(s.at) : null;
    if (!zone || !m) return zone ? ymdIn(zone, prev) : local(prev);
    const h = (Number(m[1]) % 12) + (m[3].toUpperCase() === "P" ? 12 : 0), mi = Number(m[2]);
    const [y, mo, d] = ymdIn(zone, prev).split("-").map(Number);
    for (let k = 0; k < 3; k++) {
      const t = zoned(y, mo, d + k, h, mi, zone);
      if (t >= prev - 5 * 60e3) { prev = t; return ymdIn(zone, t); }
    }
    return ymdIn(zone, prev);
  });
}

