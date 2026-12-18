// The Pik House system screen (custom:pik-home-card): the kitchen screen redesign.
//
// Three layers, and Pik decides which one is on screen:
//   Home      the everyday screen: the two of you, today together, what your Piks sent, and the house
//   Ambient   full-screen stories when nobody has touched the screen for a couple of minutes
//   Moments   time to go, the doorbell, a finished timer, a storm, a cooking step: they take over, then step aside
//
// It adapts. Every tap, open, dismissal and skip goes to Home Assistant as a pik_screen event; the
// sensor in ha/packages/pik_screen.yaml keeps a fading score per topic (and per part of the day) and the
// card ranks stories and house tiles with it. Rules you tell Pik ("less wine in the morning") live in
// todo.pik_screen_rules and win over the learning. Moments are never learned away.
import { Commands, type Cmd } from "./cmd";
import { LitElement, html, nothing, svg, type TemplateResult } from "lit";
import { repeat } from "lit/directives/repeat.js";
import { keyed } from "lit/directives/keyed.js";
import { homeStyles } from "./home-styles";
import { onTrailGeo, trailGeo, trailMap, type LL, type MapTrail } from "./trailmap";
import { city, destWx, legs, onDay, onDestWx, rough, stops, stopDates, stopsFrom, wxWord as wmoWord, type Leg, type Stop, tzAbbr } from "./destwx";
import { batteryGauge, bottleArt, bottleCrop, energyChart, groupRing, ico, niche, onBottleBox, plantIcon, type DayHist, type Pt, type Wine } from "./art";
import { pikStyles } from "../styles";
import { pikArt } from "../pik-art";
import { condWord, fetchEvents, liveGroups, num, parseDesc, parseQuiet, poolTimers, whenWord, writeQuiet, type CalEvent, type Hass, type HState, type LiveConfig, type PoolTimer, type TodoItem } from "../live";

/** Stand-in entity id for the kitchen screen's own media apps (see screen_media). */
const SCREEN_MEDIA = "screen.media";
const SCREEN_VIDEO = "screen.video";
const FONTS = "https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap";

interface Person { key: string; name: string; person: string; color: string }
export interface PikHomeConfig extends LiveConfig {
  type: string;
  hourly?: string;        // weather.home (Met.no): the hourly shape, shifted to the Ecobee's reading
  checked?: string;       // input_text.pik_checked: things ticked off on the screen (Now list, freeze checklist)
  people?: Person[];
  learning?: string;      // sensor.pik_screen_learning
  rules?: string;         // todo.pik_screen_rules
  headline?: string;      // input_text.pik_headline
  leave?: string;         // input_text.pik_leave_moment
  leaving_script?: string;
  storm?: { alert: string; ends?: string; watch?: string };
  ring?: { ding: string; camera: string; name?: string; light?: string };
  smoke?: { active: string; probes: string[]; path?: string };
  cooking?: { script: string; done_script?: string };
  plants_path?: string;
  /** "hybrid": the relevance-sized home page (prototype, waiting for approval). Anything else: today's grid. */
  home_layout?: string;
  sky?: string;
  /** The kitchen screen's own apps (Amazon Music, Prime Video), seen through the Android app's Media session sensor and
   *  driven with notification commands. Point echo.media_player at "screen.media" to use it as the music player. */
  screen_media?: { session: string; notify: string; music: string; video: string };
  music_device?: string;  // the Echo's device id, for "play …" quick picks (alexa_devices.send_text_command)
  music_picks?: Array<{ label: string; say: string }>;          // a weather entity with cloud_coverage (the energy scene's clouds)
  energy_today?: { solar?: string; usage?: string; imported?: string; exported?: string };
  ambient_after?: number; // seconds untouched before the stories start (default 120)
  story_seconds?: number; // each story's time on screen (default 12)
  slideshow?: boolean; // cycle through the stories when nobody's touched the screen (default off: home stays up; night still dims)
  cellar_from?: number; // hour the wine tile joins the home screen (default 16)
  page_entity?: string; // input_text Pik sets to "page@ms" to open a page on this screen (default input_text.pik_screen_page)
  quiet_hours?: [number, number]; // night clock between these hours (default 23 → 7)
  hikes?: { list: string };       // todo.weekend_hikes: the two trails for this weekend (ha/packages/pik_hikes.yaml)
  trip?: { info?: string; delays?: Array<{ name: string; entity: string }> }; // input_text.pik_trip (live drive time) and the FAA delay sensors
  outside?: { alerts?: string; fire?: string; cold_spots?: Array<{ name: string; hard?: boolean }> }; // weather alerts, a fire-alert entity (later), what to cover on a freeze
  dinners?: { list: string };     // todo.dinners (ha/packages/pik_dinners.yaml)
  grocery?: string;               // the shared grocery to-do list, shown in the flex slot and ticked off by tapping
  week_report?: string;           // sensor.pik_week_report (ha/packages/pik_week.yaml)
}

type Topic = "calendar" | "piks" | "energy" | "plants" | "cellar" | "weather" | "inside" | "music" | "doorbell" | "deliveries" | "smoker" | "timers" | "cooking" | "hikes" | "trip" | "dinners" | "week";
type Part = "morning" | "midday" | "evening" | "night";
type Talk = "listen" | "think" | "speak";
interface Rule { uid: string; words: string; topic: string; effect: string; when: string; until: string; state: string; why?: string; by?: string }
interface Energy { solar: number; house: number; bat: number; grid: number | null; pct: number; hours: number | null; main: string; sub: string; out: boolean }
interface FeedRow { uid: string; fid: string; expires: boolean; open: string; done: () => void; title: string; label: string; detail: string; urgent: boolean; who: string; at: number; cat: string; topic: Topic; primary: () => void; secondary: () => void; secLabel: string }
interface TodayRow { ck?: string; key: string; t: string; tsub?: string; color: string; who?: string; what: string; note: string; past?: boolean; tap?: () => void }
interface Moment { key: string; kind: "timer" | "doorbell" | "leave" | "storm" | "cooking"; topic: Topic; body: () => TemplateResult }
interface Slot { id: string; topic: Topic; area: string; size: "L" | "W" | "S" | "C"; cols: [number, number]; body: () => TemplateResult }
interface Hike { driveMi: number; uid: string; done: boolean; stars: number; raw: Record<string, unknown>; name: string; kind: string; miles: number; gain: number; drive: number; why: string; url: string; forecast: string; until: number }
interface Story { id: string; topic: Topic; score: number; render: () => TemplateResult; theme: string }

const CAT_TOPIC: Record<string, Topic> = { plant: "plants", water: "plants", weather: "weather", air: "weather", bill: "calendar", reminder: "calendar", home: "inside", light: "inside", package: "deliveries", energy: "energy", door: "doorbell" };
const TOPIC_NAME: Record<string, string> = { calendar: "Plans", piks: "Your Piks", energy: "Energy", plants: "Plants", cellar: "Wine", weather: "Weather", inside: "Heat & lights", music: "Music", doorbell: "Doorbell", deliveries: "Deliveries", smoker: "Smoker", timers: "Timers", cooking: "Cooking", hikes: "Hikes", trip: "Trips", dinners: "Dinners", week: "This week" };
const WHITE = /(chardonnay|riesling|sauvignon blanc|pinot gris|pinot grigio|albari|blanc|white|champagne|prosecco|cava|sparkling|viognier|chenin|gr[üu]ner|vermentino|moscato)/i;
const ROSE = /(ros[ée]|blush)/i;

const p2 = (x: number) => String(x).padStart(2, "0");
const hkey = (x: string) => { let h = 5381; for (const ch of x) h = (h * 33 + ch.charCodeAt(0)) >>> 0; return "e" + h.toString(36).slice(0, 6); };
function hm(d: Date): string { return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }).replace(/\s?[AP]M$/i, ""); }
function hmA(d: Date): string { return d.toLocaleTimeString([], { hour: "numeric", minute: d.getMinutes() ? "2-digit" : undefined }); }
function partOf(h: number): Part { return h >= 5 && h < 11 ? "morning" : h >= 11 && h < 16 ? "midday" : h >= 16 && h < 21 ? "evening" : "night"; }
function ago(ms: number): string {
  const m = Math.round((Date.now() - ms) / 60000);
  if (m < 2) return "just now";
  if (m < 60) return m + " min ago";
  const h = Math.round(m / 60);
  if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
  const d = new Date(ms);
  return d.toLocaleDateString([], { weekday: "long" });
}
function forWho(e: CalEvent): string {
  const m = /^\s*For:\s*(Tyler|Charlie|Both)/im.exec(e.description || "");
  // no "For:" line means nobody said whose it is: show it as unassigned, never guess "both"
  return m ? m[1].toLowerCase() : "";
}
function fromWho(e: CalEvent): string {
  const m = /from\s+(Tyler|Charlie)/i.exec((e.description || "").split("\n")[0]);
  return m ? m[1] : "";
}
const startMs = (e: CalEvent) => (/T/.test(e.start) ? Date.parse(e.start) : new Date(e.start + "T00:00:00").getTime());
const endMs = (e: CalEvent) => (/T/.test(e.end) ? Date.parse(e.end) : new Date(e.end + "T00:00:00").getTime());

/** Layered ridgelines behind the hikes tile and story. */
function ridge(big = false): TemplateResult {
  return html`<svg class=${"ridge" + (big ? " big" : "")} viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">
<path d="M0 70 L40 52 L70 62 L110 34 L150 58 L190 40 L230 60 L270 30 L310 55 L350 44 L400 60 L400 120 L0 120Z" fill="rgba(255,255,255,.10)"></path>
<path d="M0 88 L50 70 L90 82 L140 60 L180 80 L230 66 L280 84 L330 64 L370 78 L400 72 L400 120 L0 120Z" fill="rgba(0,0,0,.16)"></path>
<path d="M0 104 L60 92 L120 100 L170 88 L230 102 L290 90 L350 100 L400 94 L400 120 L0 120Z" fill="rgba(0,0,0,.24)"></path></svg>`;
}

export class PikHomeCard extends LitElement {
  static styles = [homeStyles, pikStyles];

  private config: PikHomeConfig = { type: "custom:pik-home-card" };
  private _hass: unknown = undefined;

  // live data
  private feedItems: TodoItem[] = [];
  private plantItems: TodoItem[] = [];
  private cellarItems: TodoItem[] = [];
  private hourly: Array<{ t: number; temp: number }> = [];
  private ckLocal: Record<string, boolean> = {};
  private _ckSeen = "";
  private rateHike: string | null = null;
  private lastPlayed: { title: string; artist: string; album?: string } | null = null;
  private _lastAt = 0;
  private _artFor = "";
  private _lookFor = "";
  private _lookAt = 0;
  private _lookArt: { title: string; url: string } | null = null;
  private ruleItems: TodoItem[] = [];
  private hikeItems: TodoItem[] = [];
  private dinnerItems: TodoItem[] = [];
  private groceryItems: TodoItem[] = [];
  private calEvents: CalEvent[] = [];
  private calAt = 0;
  /** When the calendar last loaded, and whether the last try failed (a failed fetch is not an empty day). */
  private calOkAt = 0;
  private calFailed = false;
  private calBusy = false;
  private hi: number | null = null;
  private low: number | null = null;
  private cook: Record<string, unknown> | null = null;
  private cookAt = 0;
  private hist: DayHist | null = null;
  private histAt = 0;
  private unsubs: Array<() => void> = [];
  private subscribing = false;

  // what's on screen
  private now = Date.now();
  private touched = Date.now();
  private layer: "home" | "ambient" = "home";
  private storyIdx = 0;
  /** The story on screen in the slideshow, by id, so a change in ranking doesn't jump to a different one. */
  private storyCur = "";
  /** A story someone opened on purpose (tile tap): it stays up until they close it, and works on the phone too. */
  private pinned = "";
  private _pinAt = 0;
  private storyAt = Date.now();
  private sheet: "" | "energy" | "notes" | "lights" | "tonal" = "";
  private lightsRoom = "";
  private snoozed: Record<string, number> = (() => { try { const j = JSON.parse(localStorage.getItem("pik-home-snoozed") || "{}"); const now = Date.now(); return Object.fromEntries(Object.entries(j).filter(([, v]) => typeof v === "number" && v > now)) as Record<string, number>; } catch (_) { return {}; } })();
  private toast = "";
  private _toastT?: number;
  /** Every write and what actually happened to it (see cmd.ts). */
  private cmds = new Commands(() => this.requestUpdate(), () => !!this._hass && (this._hass as Hass).connected !== false,
    (id) => { const e = this.S(id); return !e ? "missing" : e.state === "unavailable" ? "unavailable" : "ok"; });
  /** When the house was last reachable, for the "reconnecting" line. */
  private _seenAt = Date.now();
  private _thermoTo = NaN;
  private _tick?: number;
  private _hideOv?: number;

  // voice
  private talk: Talk | null = null;
  private q = "";
  private a = "";
  private capIdx = 0;
  private _vs = "";
  private _cap?: number;
  private _t3?: number;

  private onResize = () => this.measure();
  private _ro?: ResizeObserver;

  setConfig(config: PikHomeConfig): void {
    if (!config) throw new Error("pik-home-card: missing config");
    this.config = config;
    this.requestUpdate();
  }
  set hass(h: unknown) {
    this._hass = h;
    if (!h) return;
    if ((h as Hass).connected !== false) this._seenAt = Date.now();
    this.cmds.check();
    if (!this.unsubs.length && !this.subscribing) this.subscribe();
    this.refreshCal();
    this.refreshCook();
    this.syncVoice();
    this.syncChat();
    this.syncAlexa();
    this.requestUpdate();
  }
  get hass(): unknown { return this._hass; }
  getCardSize(): number { return 16; }
  /** The relevance-sized home page. Off unless the card config says home_layout: hybrid (or a test turns it on). */
  hybrid = false;
  /** This screen's own choice ("new" / "classic"), which beats the dashboard-wide home_layout. Set by opening the
   *  dashboard once with ?pik_home=new (or classic, or reset), or from Pik's notes; kept in this browser only. */
  private get devLayout(): "" | "new" | "classic" { return deviceLayout(); }
  private get hy(): boolean {
    if (this.hybrid) return true;
    const d = this.devLayout;
    return d ? d === "new" : this.C.home_layout === "hybrid";
  }
  private setDevLayout(v: "" | "new" | "classic"): void {
    setDeviceLayout(v);
    this.sheet = "";
    this.flash(v === "new" ? "Switching this screen to the new home…" : v === "classic" ? "Switching this screen back to the classic home…" : "This screen follows the house setting again…");
    this.requestUpdate();
    // reload so the loader (ha/www/pik-loader.js) picks the matching build for this screen
    window.setTimeout(() => { const u = new URL(location.href); u.searchParams.delete("pik_home"); if (u.href !== location.href) location.replace(u.href); else location.reload(); }, 900);
  }
  static getStubConfig(): PikHomeConfig { return { type: "custom:pik-home-card" }; }

  private get H(): Hass { return this._hass as Hass; }
  private get C(): PikHomeConfig { return this.config; }
  private S(id?: string): HState | undefined {
    if (id === SCREEN_MEDIA) return this.screenMedia("music");
    if (id === SCREEN_VIDEO) return this.screenMedia("video");
    return id && this.H ? this.H.states[id] : undefined;
  }
  /** One of the kitchen screen's media apps (Amazon Music or Prime Video) as a media player, from the app's
   *  Media session sensor. Durations come in milliseconds and go out in seconds. */
  private screenMedia(kind: "music" | "video"): HState | undefined {
    const c = this.C.screen_media; const s = c && this.H && this.H.states[c.session];
    if (!c || !s) return undefined;
    const a = s.attributes as Record<string, unknown>;
    const st = (p: string) => String(a["playback_state_" + p] || "");
    const has = (p: string) => !!a["title_" + p] && a["title_" + p] !== "null";
    const want = kind === "video" ? c.video : c.music;
    const pkg = has(want) && ["Playing", "Paused", "Buffering", "Connecting"].includes(st(want)) ? want : "";
    const v = (k: string) => { const x = pkg ? a[k + "_" + pkg] : undefined; return x === "null" || x === undefined ? "" : x; };
    const ps = st(pkg);
    const state = !pkg ? "idle" : ps === "Playing" || ps === "Buffering" || ps === "Connecting" ? "playing" : ps === "Paused" ? "paused" : "idle";
    const dur = Number(v("duration")), pos = Number(v("playback_position"));
    return { entity_id: kind === "video" ? SCREEN_VIDEO : SCREEN_MEDIA, state, last_changed: s.last_changed, last_updated: s.last_updated, attributes: {
      friendly_name: "Kitchen screen", media_title: String(v("title") || ""), media_artist: String(v("artist") || ""), media_album_name: String(v("album") || ""),
      media_duration: isFinite(dur) && dur > 0 ? dur / 1000 : undefined, media_position: isFinite(pos) && pos >= 0 ? pos / 1000 : undefined,
      media_position_updated_at: s.last_updated, app_name: kind === "video" ? "Prime Video" : "Amazon Music", app_id: want } } as unknown as HState;
  }
  /** Kiosk Satellite's own actions for this screen (esphome.ks_<device>_<action>), when the dashboard runs inside it. */
  private ks(action: string): string {
    const v = this.V;
    if (!v || !v.user) return "";
    const n = "ks_" + v.satellite.replace("assist_satellite.", "").replace(/_assist_satellite$/, "") + "_" + action;
    const sv = (this.H as unknown as { services?: Record<string, Record<string, unknown>> }).services;
    return sv && sv.esphome && sv.esphome[n] ? n : "";
  }
  /** Opens one of the screen's apps: Kiosk Satellite launches it; the Home Assistant app hands app:// links to Android. */
  private openApp(pkg: string): void {
    this.log("music", "tap");
    const k = this.ks("launch_app");
    if (k) this.svc("esphome", k, { package_name: pkg });
    else window.location.href = "app://" + pkg;
  }
  /** Play on the screen: resume Amazon Music if it still holds a song, otherwise bring the app up. */
  private screenPlay(): void {
    const c = this.C.screen_media; if (!c) return;
    const s = this.H.states[c.session];
    const st = s ? String((s.attributes as Record<string, unknown>)["playback_state_" + c.music] || "") : "";
    if (st && st !== "null") this.mediaCmd("media_play", SCREEN_MEDIA); else this.openApp(c.music);
  }

  private _unBox?: () => void;
  private _unTrail?: () => void;
  private _unWx?: () => void;
  private _geoSaved = new Set<string>();
  /** Put the pin at the real trailhead: of the path's ends, the one nearest (by Google) to the trailhead address
   *  the weekly picker gave; then save the path on the hike for every other screen. */
  private async saveGeo(h: Hike, g: { lines: LL[][]; head: LL; ends?: LL[]; fixed?: boolean }): Promise<void> {
    const geo = Object.assign({}, g);
    const th = String(h.raw.trailhead || "");
    if (!g.fixed && th && g.ends && g.ends.length > 1 && this.H.callWS) {
      try {
        const es = await this.H.callWS<Array<{ entry_id: string }>>({ type: "config_entries/get", domain: "google_travel_time" });
        const id = es[0] && es[0].entry_id;
        if (id) {
          let best: [number, LL] | null = null;
          for (const e of g.ends) {
            const r = await this.H.callWS<{ response?: { routes?: Array<{ distance_meters?: number }> } }>({ type: "call_service", domain: "google_travel_time", service: "get_travel_times", service_data: { config_entry_id: id, origin: th, destination: e[0] + "," + e[1], mode: "walking" }, return_response: true });
            const d = r.response && r.response.routes && r.response.routes[0] && r.response.routes[0].distance_meters;
            if (typeof d === "number" && (!best || d < best[0])) best = [d, e];
          }
          if (best) geo.head = best[1];
        }
      } catch { /* keep the guess */ }
    }
    delete geo.ends;
    try { await this.H.callService("todo", "update_item", { item: h.uid, description: JSON.stringify(Object.assign({}, h.raw, { geo })) }, { entity_id: this.C.hikes!.list }); } catch { this._geoSaved.delete(h.uid); }
  }
  /** The trail maps draw to the size their box actually is, measured after each render. */
  private _mapBox: Record<string, [number, number]> = {};
  /** How many Now rows fit in the panel (measured), so nothing is silently cut off below the fold. */
  private _nowFit = 6;
  private _nowBoxH = 0;
  private _nowCeil = 99;
  private _nowCeilAt = 0;
  /** Columns whose content doesn't fit go compact (fewer list rows, no week headline) instead of clipping. Once
   *  compact at a given column height they stay compact until that height changes, so it can't flip back and forth. */
  private _tight = { mid: false, rail: false, feat: false, midH: 0, railH: 0, featH: 0 };
  private _tightAt = 0;
  private fitColumns(): void {
    const root = this.shadowRoot;
    if (!root || !this.hy || this.narrow) return;
    let changed = false;
    // look again now and then (more often while data is still arriving): what overflowed a moment ago may fit now
    const again = Date.now() - this._born < 60e3 ? 3e3 : 60e3;
    if ((this._tight.mid || this._tight.rail || this._tight.feat) && Date.now() - this._tightAt > again) { this._tight.mid = this._tight.rail = this._tight.feat = false; this._tightAt = Date.now(); this.requestUpdate(); return; }
    ([["mid", ".hym"], ["rail", ".hyr"], ["feat", ".hyf"]] as const).forEach(([k, sel]) => {
      const el = root.querySelector(sel) as HTMLElement | null;
      if (!el) return;
      const hk = (k + "H") as "midH" | "railH" | "featH";
      if (el.clientHeight !== this._tight[hk]) { this._tight[hk] = el.clientHeight; if (this._tight[k]) { this._tight[k] = false; changed = true; return; } }
      const over = [...el.children].some((c) => { const r = (c as HTMLElement).getBoundingClientRect(), b = el.getBoundingClientRect(); return r.bottom > b.bottom + 2; }) || [...el.querySelectorAll(".ed, .tile")].some((e) => !(e as HTMLElement).closest(".f-pair") && this.spills(e as HTMLElement));
      // the flex slot only stays if it fits: it never squeezes the calendar
      if (over && k === "mid" && el.querySelector(".m-flex")) { this._noFlex = this.flexKey(); changed = true; return; }
      if (over && !this._tight[k]) { this._tight[k] = true; this._tightAt = Date.now(); changed = true; }
    });
    if (changed) this.requestUpdate();
  }
  /** Content runs past a tile's bottom edge. Only what's in the flow counts: decorations (leaves, glows) are
   *  positioned absolutely and are allowed to spill. */
  private spills(t: HTMLElement): boolean {
    const r = t.getBoundingClientRect();
    return [...t.children].some((c) => {
      const cs = getComputedStyle(c);
      if (cs.position === "absolute" || cs.position === "fixed" || cs.display === "none") return false;
      const b = c.getBoundingClientRect();
      return b.height > 0 && (b.bottom > r.bottom - 2 || b.top < r.top - 2);
    });
  }
  protected updated(): void {
    this.fitColumns();
    if (!this.narrow) {
      const box = this.shadowRoot?.querySelector(".now .rows") as HTMLElement | null;
      const rows = box ? ([...box.querySelectorAll(".nrow")] as HTMLElement[]) : [];
      if (box && rows.length && rows[0].offsetHeight > 0) {
        // count from the real rows (some carry a second line), then see if the leftover space takes more
        // measure everything in the same (possibly scaled) coordinates: the screen may scale the card to fit
        const bottom = box.getBoundingClientRect().bottom;
        const more = box.querySelector(".nmore") as HTMLElement | null;
        const limit = bottom - (more ? more.getBoundingClientRect().height + 4 : 0);
        const fitting = rows.filter((r) => r.getBoundingClientRect().bottom <= limit + 1).length;
        const tall = Math.max(...rows.map((r) => r.getBoundingClientRect().height));
        const last = rows[rows.length - 1].getBoundingClientRect().bottom;
        let fit = fitting < rows.length ? Math.max(2, fitting) : rows.length + Math.max(0, Math.floor((limit - last) / (tall + 1)));
        if (!more && fitting === rows.length) fit = Math.max(fit, this._nowFit);
        // once a row overflowed at this panel height, never grow past that again (no grow/shrink loop)
        // the ceiling is re-learned when the panel height or the minute changes (new rows, new wrapping)
        const minute = Math.floor(this.now / 60000);
        if (box.clientHeight !== this._nowBoxH || minute !== this._nowCeilAt) { this._nowBoxH = box.clientHeight; this._nowCeilAt = minute; this._nowCeil = 99; }
        if (fitting < rows.length) this._nowCeil = Math.max(2, fitting);
        fit = Math.max(2, Math.min(fit, this._nowCeil));
        if (fit !== this._nowFit) { this._nowFit = fit; this.requestUpdate(); }
      }
    }
    const root = this.shadowRoot;
    if (!root) return;
    let changed = false;
    root.querySelectorAll<HTMLElement>("[data-mapbox]").forEach((el) => {
      const k = el.dataset.mapbox!, w = el.clientWidth, h = el.clientHeight;
      const old = this._mapBox[k];
      if (w > 20 && h > 20 && (!old || Math.abs(old[0] - w) > 4 || Math.abs(old[1] - h) > 4)) { this._mapBox[k] = [w, h]; changed = true; }
    });
    if (changed) this.requestUpdate();
  }
  private homeLL(): LL | null { const z = this.S("zone.home"); const a = z && (z.attributes as Record<string, unknown>); return a && isFinite(Number(a.latitude)) ? [Number(a.latitude), Number(a.longitude)] : null; }
  /** Where home is from the trails, for the close-up maps (each hike card has its own drive time). */
  private homeEdge(hs: Hike[]): { ll: LL; label: string } | null {
    const ll = this.homeLL();
    if (!ll) return null;
    return hs.length ? { ll, label: "Home" } : null;
  }
  /** The weekend's trails that have a path on the map, colored like their cards. */
  private mapTrails(hs: Hike[]): MapTrail[] {
    const home = this.homeLL();
    return hs.map((h, i) => {
      const g = trailGeo(h.name, home, h.raw.geo);
      // the first screen to find a trail's path saves it on the hike, so every other screen just reads it
      // one writer only (the kitchen screen, the one bound to Pik's voice), so screens never race to save the same path
      if (g && !h.raw.geo && !this._geoSaved.has(h.uid) && this.C.hikes && this.V) {
        this._geoSaved.add(h.uid);
        void this.saveGeo(h, g);
      }
      return g ? { geo: g, color: h.kind === "moderate" ? "#B4501F" : "#2F7246", label: String(i + 1) } : null;
    }).filter((x): x is MapTrail => !!x);
  }
  connectedCallback(): void {
    super.connectedCallback();
    this._unBox = onBottleBox(() => this.requestUpdate());
    this._unTrail = onTrailGeo(() => this.requestUpdate());
    this._unWx = onDestWx(() => this.requestUpdate());
    loadFonts();
    this.measure();
    window.addEventListener("resize", this.onResize);
    if (typeof ResizeObserver !== "undefined" && this.parentElement) { this._ro = new ResizeObserver(() => this.measure()); this._ro.observe(this.parentElement); }
    window.setTimeout(() => this.measure(), 300);
    this._tick = window.setInterval(() => this.tick(), 1000);
    this._hideOv = window.setInterval(() => { if (this.V) this.hideOverlay(true); }, 400);
  }
  disconnectedCallback(): void {
    if (this._unBox) this._unBox();
    if (this._unTrail) this._unTrail();
    if (this._unWx) this._unWx();
    super.disconnectedCallback();
    window.removeEventListener("resize", this.onResize);
    if (this._ro) { this._ro.disconnect(); this._ro = undefined; }
    this.unsubs.forEach((u) => { try { u(); } catch (_) { /* already gone */ } });
    this.unsubs = [];
    this._subGen++;
    this.subscribing = false;
    clearTimeout(this._subRetry);
    clearInterval(this._tick);
    clearInterval(this._hideOv);
    clearTimeout(this._cap);
    clearTimeout(this._t3);
    clearTimeout(this._toastT);
    this.hideOverlay(false);
    this._vs = "";
  }

  /** The design is 1280×800 at heart. On any other screen it scales to fit (up as well as down), and the
   *  extra room on the long side goes to the layout itself, so a 1920×1080 kitchen screen is filled edge to edge
   *  instead of showing a 1280×800 box. On a phone (narrow), the House card's phone layout takes over. */
  private narrow = false;
  private measure(): void {
    const r = this.isConnected ? this.getBoundingClientRect() : null;
    const w = window.innerWidth - (r ? Math.max(0, r.left) : 0);
    // the visible height (the kitchen screen's WebView can report more than it shows), less a few pixels of air
    const vh = Math.min(window.innerHeight, window.visualViewport ? window.visualViewport.height : window.innerHeight);
    const h = vh - (r ? Math.max(0, r.top + (window.scrollY || 0)) : 0) - 8;
    const narrow = w < 900;
    if (narrow !== this.narrow) { this.narrow = narrow; this.requestUpdate(); }
    const z = narrow ? 1 : Math.min(2, w / 1280, Math.max(0.5, h / 800));
    const zs = Math.abs(z - 1) < 0.005 ? "" : z.toFixed(3);
    const st = this.style as unknown as { zoom: string };
    if (st.zoom !== zs) st.zoom = zs;
    // the room left over once scaled, in design pixels: never smaller than the design itself
    const lw = narrow ? 1280 : Math.max(1280, Math.floor(w / z));
    // a taller-than-16:10 window (a laptop, a portrait-ish browser) would otherwise stretch every tile tall and
    // leave them half empty: give the layout at most 10% more height than the design and leave the rest as margin
    const lh = narrow ? 800 : Math.min(880, Math.max(800, Math.floor(h / z)));
    const pw = lw + "px", ph = lh + "px";
    if (this.style.getPropertyValue("--pw") !== pw) this.style.setProperty("--pw", pw);
    if (this.style.getPropertyValue("--ph") !== ph) this.style.setProperty("--ph", ph);
  }

  // ---------------- data ----------------

  private _subGen = 0;
  private _subTries = 0;
  private _subRetry?: number;
  private async subscribe(): Promise<void> {
    const c = this.H && this.H.connection;
    if (!c) return;
    this.subscribing = true;
    const gen = this._subGen;
    const subs: Array<Promise<() => void>> = [];
    const todo = (id: string | undefined, set: (items: TodoItem[]) => void) => {
      if (id) subs.push(c.subscribeMessage<{ items: TodoItem[] }>((m) => { set(m.items || []); this.requestUpdate(); }, { type: "todo/item/subscribe", entity_id: id }));
    };
    todo(this.C.feed_list, (i) => { this.feedItems = i; });
    todo(this.C.plants_list, (i) => { this.plantItems = i; });
    todo(this.C.cellar && this.C.cellar.list, (i) => { this.cellarItems = i; });
    todo(this.C.rules, (i) => { this.ruleItems = i; });
    todo(this.C.hikes && this.C.hikes.list, (i) => { this.hikeItems = i; });
    todo(this.C.dinners && this.C.dinners.list, (i) => { this.dinnerItems = i; });
    todo(this.C.grocery, (i) => { this.groceryItems = i; });
    if (this.C.weather) subs.push(c.subscribeMessage<{ forecast?: Array<{ temperature?: number; templow?: number }> }>((m) => {
      const f = (m.forecast || [])[0];
      this.hi = f && typeof f.temperature === "number" ? Math.round(f.temperature) : null;
      this.low = f && typeof f.templow === "number" ? Math.round(f.templow) : null;
      this.requestUpdate();
    }, { type: "weather/subscribe_forecast", entity_id: this.C.weather, forecast_type: "daily" }));
    const hw = this.C.hourly || (this.S("weather.home") ? "weather.home" : "");
    if (hw) subs.push(c.subscribeMessage<{ forecast?: Array<{ datetime?: string; temperature?: number }> }>((m) => {
      this.hourly = (m.forecast || []).map((f) => ({ t: Date.parse(String(f.datetime || "")), temp: Number(f.temperature) })).filter((x) => isFinite(x.t) && isFinite(x.temp));
      this.requestUpdate();
    }, { type: "weather/subscribe_forecast", entity_id: hw, forecast_type: "hourly" }));
    const v = this.C.voice;
    if (v && v.satellite && c.subscribeEvents) subs.push(c.subscribeEvents<{ data: { entity_id?: string; stt_text?: string; tts_text?: string } }>((e) => {
      const d = e.data || {};
      if (!this.V || d.entity_id !== v.satellite) return;
      this.q = d.stt_text || this.q || "";
      this.a = d.tts_text || "";
      this.capIdx = 0;
      if (this.talk === "speak") this.startCaps();
      this.requestUpdate();
    }, "voice_satellite_chat"));
    const got = await Promise.allSettled(subs);
    const ok = got.filter((r): r is PromiseFulfilledResult<() => void> => r.status === "fulfilled").map((r) => r.value);
    // removed from the page (or resubscribed) while these were in flight: drop them instead of leaking them
    if (gen !== this._subGen || !this.isConnected) { ok.forEach((u) => { try { u(); } catch (_) { /* gone */ } }); this.subscribing = false; return; }
    this.unsubs.push(...ok);
    this.subscribing = false;
    // some failed (the connection blipped, a list was missing): try the whole set again, backing off to a minute
    if (ok.length < got.length) {
      const wait = Math.min(60000, 5000 * 2 ** this._subTries++);
      clearTimeout(this._subRetry);
      this._subRetry = window.setTimeout(() => { if (gen !== this._subGen || !this.isConnected) return; this.unsubs.forEach((u) => { try { u(); } catch (_) { /* gone */ } }); this.unsubs = []; this.subscribe(); }, wait);
    } else this._subTries = 0;
  }

  private refreshCal(): void {
    const id = this.C.calendar;
    if (!id || !this.S(id) || this.calBusy || Date.now() - this.calAt < 300000) return;
    this.calBusy = true;
    fetchEvents(this.H, id, 15).then((ev) => { this.calEvents = ev; this.calAt = this.calOkAt = Date.now(); this.calFailed = false; this.requestUpdate(); })
      .catch(() => { this.calAt = Date.now() - 240000; this.calFailed = true; this.requestUpdate(); }).finally(() => { this.calBusy = false; });
  }

  /** Holiday cooking mode: what's due, from the plan's own script, once a minute while a holiday is on. */
  /** Today's solar, house and Powerwall history for the energy chart, every 5 minutes. */
  private refreshHist(): void {
    const en = this.C.energy;
    if (!en || !this.H.callWS || Date.now() - this.histAt < 300000) return;
    this.histAt = Date.now();
    const d0 = new Date(); d0.setHours(0, 0, 0, 0);
    const t0 = d0.getTime();
    const ids = [en.solar_power, en.load_power, en.battery_level].filter(Boolean) as string[];
    // from yesterday's midnight: today draws bright, yesterday's sun is the faint ghost behind it
    this.H.callWS<Record<string, Array<{ s: string; lu: number }>>>({ type: "history/history_during_period", start_time: new Date(t0 - 864e5).toISOString(), entity_ids: ids, minimal_response: true, no_attributes: true, significant_changes_only: false })
      .then((r) => {
        const pts = (id?: string): Pt[] => ((id && r[id]) || []).map((x) => [x.lu * 1000, parseFloat(x.s)] as Pt).filter((p) => isFinite(p[1]));
        // scale by each sensor's own unit (W or kW), not by guessing from the size of the numbers
        const kwOf = (id?: string) => (l: Pt[]) => { const k = this.kwScale(id); return k === 1 ? l : l.map((p) => [p[0], p[1] * k] as Pt); };
        const pos = (l: Pt[]) => l.map((p) => [p[0], Math.max(0, p[1])] as Pt);
        /** Today's points, starting from the last value before midnight. */
        const today = (l: Pt[]): Pt[] => { const before = l.filter((p) => p[0] < t0); const after = l.filter((p) => p[0] >= t0); return before.length ? ([[t0, before[before.length - 1][1]]] as Pt[]).concat(after) : after; };
        const sol = pos(kwOf(en.solar_power)(pts(en.solar_power)));
        this.hist = { solar: today(sol), load: today(pos(kwOf(en.load_power)(pts(en.load_power)))), pct: today(pts(en.battery_level)), ysolar: sol.filter((p) => p[0] < t0).map((p) => [p[0] + 864e5, p[1]] as Pt) };
        this.requestUpdate();
      })
      .catch(() => { this.histAt = Date.now() - 240000; });
  }

  private refreshCook(): void {
    const ck = this.C.cooking;
    if (!ck || !this.holiday() || !this.H.callWS || Date.now() - this.cookAt < 60000) return;
    this.cookAt = Date.now();
    const [dom, svcName] = ck.script.split(".");
    this.H.callWS<{ response?: Record<string, unknown> }>({ type: "call_service", domain: dom, service: svcName, return_response: true })
      .then((r) => { const x = (r && r.response) || null; this.cook = x && typeof x.result === "object" ? (x.result as Record<string, unknown>) : x; this.requestUpdate(); })
      .catch(() => { this.cook = null; });
  }

  private holiday(): { name: string; path: string } | null {
    const d = new Date(), t = d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
    return (this.C.holiday || []).find((x) => x.from <= t && t <= x.to) || null;
  }

  // ---------------- learning ----------------

  private get dayPart(): Part { return partOf(new Date(this.now).getHours()); }

  private rules(): Rule[] {
    const out: Rule[] = [];
    this.ruleItems.filter((i) => i.status === "needs_action").forEach((i) => {
      const j = parseDesc(i.description) as Record<string, unknown>;
      out.push({ uid: i.uid, words: i.summary, topic: String(j.topic || ""), effect: String(j.effect || ""), when: String(j.when || "any"), until: String(j.until || ""), state: String(j.state || "on"), why: j.why ? String(j.why) : undefined, by: j.by ? String(j.by) : undefined });
    });
    return out;
  }
  private activeRules(): Rule[] {
    const p = this.dayPart, now = this.now;
    return this.rules().filter((r) => r.state === "on" && (!r.until || Date.parse(r.until) > now) && (r.when === "any" || r.when === p));
  }
  private learned(t: string): number {
    const s = (this.S(this.C.learning)?.attributes.scores || {}) as Record<string, number>;
    return (s[t] || 0) * 0.35 + (s[t + "@" + this.dayPart] || 0) * 0.5;
  }
  /** How much a topic deserves the screen right now: what's happening + what you've taught it. */
  private rank(t: Topic, base: number): number {
    const rs = this.activeRules().filter((r) => r.topic === t);
    if (rs.some((r) => r.effect === "never")) return -99;
    // habits shape the order, but never so much that a brand-new or time-sensitive tile can't get in
    let s = base + Math.max(-4, Math.min(4, this.learned(t)));
    rs.forEach((r) => { if (r.effect === "always") s += 50; if (r.effect === "more") s += 3; if (r.effect === "less") s -= 3; });
    return s;
  }
  private whoHere(): string {
    const home = (this.C.people || []).filter((p) => this.S(p.person)?.state === "home");
    return home.length === 1 ? home[0].key : "";
  }
  private log(topic: Topic, action: string, moment = false): void {
    if (!this.H) return;
    const data = { topic, action, who: this.whoHere(), moment };
    const viaScript = () => this.H.callService("script", "pik_screen_log", data).catch(() => undefined);
    if (this.H.callWS) this.H.callWS({ type: "fire_event", event_type: "pik_screen", event_data: data }).catch(viaScript);
    else viaScript();
  }

  // ---------------- ticking, idle, voice ----------------

  private tick(): void {
    // the app bar can appear after the card first measured itself (the WebView settles late): check again
    this.measure();
    this.cmds.check();
    this.now = Date.now();
    const idle = (this.now - this.touched) / 1000;
    const after = this.C.ambient_after || 120, night = this.isNight();
    if (!this.narrow && this.layer === "home" && !this.talk && !this.sheet && idle > after && (this.C.slideshow || night)) { this.layer = "ambient"; this.storyCur = ""; this.pinned = ""; this.storyAt = this.now; }
    // a page opened by a tap or by Pik goes back home once nobody's touched the screen for a while
    if (this.layer === "ambient" && this.pinned && idle > after && !this.talk) this.wake();
    // no slideshow: the night screen gives way to home in the morning
    else if (this.layer === "ambient" && !this.pinned && !this.C.slideshow && !night) this.wake();
    else if (this.layer === "ambient" && !this.pinned && this.now - this.storyAt > this.storySecs() * 1000) this.advanceStory();
    this.watchPage();
    // the workout stays up while you train; other sheets close after a minute and a half
    if (this.sheet && idle > (this.sheet === "tonal" ? 3600 : 90)) this.sheet = "";
    if (this.H) { this.refreshCal(); this.refreshCook(); this.refreshHist(); }
    this.requestUpdate();
  }
  private isNight(): boolean {
    const h = new Date(this.now).getHours();
    const [qa, qb] = this.C.quiet_hours || [23, 7];
    return qa > qb ? h >= qa || h < qb : h >= qa && h < qb;
  }
  /** The wine tile waits for the evening (default 4 pm); Pik can still open the cellar any time. */
  private get wineTime(): boolean { return new Date(this.now).getHours() >= (this.C.cellar_from ?? 16); }
  /** Pik opens a page on this screen by setting an input_text to "page@ms" (only the kitchen screen follows it). */
  private _pageSeen: string | undefined;
  private watchPage(): void {
    const st = this.H && this.S(this.C.page_entity || "input_text.pik_screen_page")?.state;
    if (!st || st === this._pageSeen) return;
    const first = this._pageSeen === undefined;
    this._pageSeen = st;
    if (this.narrow || !this.V) return;
    const [pg, ms] = st.split("@");
    // a page asked for while the screen was reloading is still opened (within 20 seconds of the ask)
    if (!isFinite(Number(ms)) || Math.abs(Date.now() - Number(ms)) > (first ? 20e3 : 120e3)) return;
    this.showPage(pg);
  }
  private showPage(pg: string): void {
    const k = (pg || "").toLowerCase().trim();
    const MAP: Record<string, string> = { cellar: "cellar", wine: "cellar", plants: "plants", garden: "plants", hikes: "hikes", trails: "hikes", energy: "energy", solar: "energy", power: "energy", today: "day", calendar: "day", day: "day", week: "week", trip: "trip", music: "nowplaying", nowplaying: "nowplaying" };
    if (!k || k === "home") { this.sheet = ""; this.wake(); return; }
    // the pull-up sheets: today's Tonal workout, the lights, Pik's notes
    const SHEETS: Record<string, "tonal" | "lights" | "notes"> = { tonal: "tonal", workout: "tonal", lights: "lights", notes: "notes" };
    if (SHEETS[k]) { this.wake(); this.sheet = SHEETS[k]; this.requestUpdate(); return; }
    const id = MAP[k] || k;
    this.sheet = "";
    if (!this.stories(true).some((x) => x.id === id)) { this.wake(); this.flash("Nothing to show for " + k + " right now."); return; }
    this.openStory(id);
  }
  private wake(): void { this.touched = Date.now(); this.pinned = ""; if (this.layer !== "home") { this.layer = "home"; } this.requestUpdate(); }
  /** How long each story stays up: longer for the ones with more to read. */
  private storySecs(): number {
    const per: Record<string, number> = { day: 18, hikes: 22, energy: 15, plants: 18, cellar: 15, week: 30, trip: 25, piks: 20, night: 60 };
    return this.C.story_seconds || per[this.storyCur || (this.stories()[0] || { id: "" }).id] || 15;
  }
  private storyAt0(list: Story[]): number { const i = list.findIndex((x) => x.id === this.storyCur); return i < 0 ? 0 : i; }
  private advanceStory(): void {
    const l = this.stories();
    this.storyCur = l.length ? l[(this.storyAt0(l) + 1) % l.length].id : "";
    this.storyAt = Date.now(); this.requestUpdate();
  }

  /** The voice satellite this screen is: the browser bound to it in the Voice Satellite panel, or (Kiosk Satellite)
   *  the Home Assistant user the kiosk signs in as. */
  private get V(): { satellite: string; mute?: string; user?: string } | undefined {
    const v = this.C.voice;
    if (!v || !this.H) return undefined;
    const u = (this.H as unknown as { user?: { name?: string } }).user;
    // Kiosk Satellite serves the dashboard through its own local proxy (127.0.0.1:2325), whoever it signs in as
    if (v.user && ((u && u.name === v.user) || (location.hostname === "127.0.0.1" && location.port === "2325"))) return v;
    try { return localStorage.getItem("vs-satellite-entity") === v.satellite ? v : undefined; } catch (_) { return undefined; }
  }
  private get muted(): boolean { const v = this.V; const e = v ? this.S(v.satellite) : undefined; return !!(e && (e.attributes as Record<string, unknown>).muted); }
  /** What Pik heard and said, from sensor.pik_voice_chat (a copy of the satellite's chat event that a
   *  non-admin screen user is allowed to read; the event itself is admin-only). */
  private _chatAt = "";
  private syncChat(): void {
    const v = this.V, e = this.S("sensor.pik_voice_chat");
    if (!v || !e || e.state === this._chatAt) return;
    const first = this._chatAt === "";
    this._chatAt = e.state;
    if (first) return; // don't replay the last conversation when the screen loads
    const a = e.attributes as Record<string, unknown>;
    if (a.satellite && a.satellite !== v.satellite) return;
    this.q = String(a.heard || "") || this.q || "";
    // a reply of just "." means Pik decided it wasn't being spoken to: show nothing
    this.a = /[A-Za-z0-9]/.test(String(a.said || "")) ? String(a.said) : "";
    this.capIdx = 0;
    if (this.talk === "speak") this.startCaps();
    this.requestUpdate();
  }
  /** "Alexa, ask Pick House …": Pik on the screen listens, thinks and says the answer along with the Echo
   *  (sensor.pik_alexa_talk, from custom_components/pik_alexa). */
  private _alexaAt = "";
  private _alexaT?: number;
  private syncAlexa(): void {
    const e = this.S("sensor.pik_alexa_talk");
    if (!e || e.state === this._alexaAt) return;
    const first = this._alexaAt === "";
    this._alexaAt = e.state;
    if (first) return; // don't replay the last one when the screen loads
    const a = e.attributes as Record<string, unknown>;
    const phase = String(a.phase || ""), heard = String(a.heard || ""), said = String(a.said || "");
    clearTimeout(this._t3); clearTimeout(this._alexaT); this._t3 = undefined;
    const rest = () => { this.talk = null; this._t3 = undefined; this.requestUpdate(); };
    if (phase === "idle") { rest(); return; }
    // Pik's words show on the home screen, but a page Pik just opened stays up (2026-12-17: the plant tile
    // opened a second before Pik's answer arrived, and waking for the answer closed it again)
    if (this.pinned && Date.now() - this._pinAt < 30000) { this.touched = Date.now(); this.requestUpdate(); } else this.wake();
    if (phase === "listening") { this.q = ""; this.a = ""; this.capIdx = 0; this.talk = "listen"; this._alexaT = window.setTimeout(rest, 12000); }
    else if (phase === "thinking") { this.q = heard; this.a = ""; this.capIdx = 0; this.talk = "think"; this._alexaT = window.setTimeout(rest, 60000); }
    else if (phase === "answered") {
      this.q = heard || this.q; this.a = said; this.capIdx = 0; this.talk = "speak"; this.startCaps();
      // about as long as the Echo takes to say it, then the answer stays up a little while
      const secs = Math.max(3, said.split(/\s+/).length / 2.6) + 1;
      this._alexaT = window.setTimeout(() => { this.talk = null; this._t3 = window.setTimeout(rest, 8000); this.requestUpdate(); }, secs * 1000);
    }
    this.requestUpdate();
  }
  private syncVoice(): void {
    const v = this.V;
    const e = v && this.S(v.satellite);
    if (!e || e.state === this._vs) return;
    const prev = this._vs;
    this._vs = e.state;
    const map: Record<string, Talk> = { listening: "listen", processing: "think", responding: "speak" };
    const t = map[e.state];
    if (t) {
      clearTimeout(this._t3);
      this.wake();
      if (t === "listen" && prev !== "responding") { this.q = ""; this.a = ""; this.capIdx = 0; }
      this.talk = t;
      if (t === "speak") this.startCaps();
    } else if (this.talk) {
      clearTimeout(this._t3);
      if (this.talk === "speak" && this.a) this._t3 = window.setTimeout(() => { this.talk = null; this._t3 = undefined; this.requestUpdate(); }, 8000);
      else this.talk = null;
    }
  }
  private pages(a: string): string[] {
    const sents = (a || "").match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g) || [a || ""];
    const out: string[] = [];
    let cur = "";
    // the speech bubble on the new home holds about twice what the old center card did
    const max = this.hy ? 240 : 120;
    sents.forEach((x) => { const t = x.trim(); if (!t) return; if (cur && (cur + " " + t).length > max) { out.push(cur); cur = t; } else cur = cur ? cur + " " + t : t; });
    if (cur) out.push(cur);
    return out.length ? out : [""];
  }
  private startCaps(): void { clearTimeout(this._cap); this.capIdx = 0; this.nextCap(); }
  private nextCap(): void {
    const p = this.pages(this.a), i = this.capIdx;
    if (i >= p.length - 1) return;
    const words = p[i].split(/\s+/).length;
    this._cap = window.setTimeout(() => { this.capIdx = i + 1; this.requestUpdate(); this.nextCap(); }, Math.max(2400, (words / 2.6) * 1000));
  }
  private hideOverlay(on: boolean): void {
    const el = document.getElementById("voice-satellite-ui");
    if (!el) return;
    if (on && el.style.display !== "none") { el.style.display = "none"; el.dataset.pikHidden = "1"; }
    if (!on && el.dataset.pikHidden) { el.style.display = ""; delete el.dataset.pikHidden; }
  }
  private tapPik(): void {
    const v = this.V;
    if (!v || !this.S(v.satellite)) { this.flash("Say “Hey Luna” to talk to Pik on the kitchen screen."); return; }
    if (this.muted) { this.flash("My mic is off. Tap the mic to turn it back on."); return; }
    if (this.talk) return;
    // Kiosk Satellite (ESPHome): Pik asks and listens; the old browser satellite has its own wake action
    const k = this.ks("vs_wake");
    if (k) this.svc("esphome", k, { slot: 1 });
    else if (v.user) this.svc("assist_satellite", "start_conversation", { start_message: "Yes?" }, { entity_id: v.satellite });
    else this.svc("voice_satellite", "wake", {}, { entity_id: v.satellite });
  }
  private toggleMic(): void {
    const v = this.V;
    const sw = v && (v.mute || v.satellite.replace("assist_satellite.", "switch.") + "_mute");
    if (sw && this.S(sw)) this.svc("switch", "toggle", {}, { entity_id: sw });
  }

  // ---------------- actions ----------------

  private svc(domain: string, service: string, data: Record<string, unknown> = {}, target?: Record<string, unknown>): void {
    this.H.callService(domain, service, data, target).catch((e: Error) => this.flash("That didn't work: " + e.message));
  }
  /** The status line for a control: pending, waiting on the device, confirmed, or what went wrong (with Retry when safe). */
  private cmdNote(key: string, cls = ""): TemplateResult | typeof nothing {
    const c: Cmd | undefined = this.cmds.get(key);
    if (!c) return nothing;
    const bad = c.st === "fail" || c.st === "timeout" || c.st === "unavailable";
    return html`<span class=${"cmdn " + c.st + (cls ? " " + cls : "")} role=${bad ? "alert" : "status"}>${c.st === "pending" || c.st === "slow" ? html`<i class="cmdspin" aria-hidden="true"></i>` : c.st === "ok" ? html`<i class="cmdok" aria-hidden="true">✓</i>` : html`<i class="cmdx" aria-hidden="true">!</i>`}<span>${c.msg}</span>${bad && c.retry ? html`<button type="button" class="cmdr" @click=${(e: Event) => { e.stopPropagation(); c.retry!(); }}>Retry</button>` : nothing}${bad ? html`<button type="button" class="cmdc" aria-label="Dismiss" @click=${(e: Event) => { e.stopPropagation(); this.cmds.clear(key); }}>×</button>` : nothing}</span>`;
  }
  /** Commands with no room for a line of their own (a moment that closes when tapped) report at the bottom of the screen. */
  private cmdToast(): TemplateResult | typeof nothing {
    const c = this.cmds.any("g:");
    return c ? html`<div class="cmdtoast">${this.cmdNote(c.key)}</div>` : nothing;
  }
  /** One-shot actions whose service only returns once it's done (scripts, helpers, to-do lists). */
  private act(key: string, doing: string, ok: string, domain: string, service: string, data: Record<string, unknown> = {}, target?: Record<string, unknown>, more: Partial<import("./cmd").RunOpts> = {}): void {
    const ent = target && typeof target.entity_id === "string" ? [target.entity_id as string] : domain === "script" ? ["script." + service] : [];
    this.cmds.run(key, Object.assign({ doing, ok, needs: ent, call: () => this.H.callService(domain, service, data, target) }, more));
  }
  /** Thermostat step: taps in a row add up (the pending target moves), and "Set to" only shows once the Ecobee reports it. */
  private setTemp(d: number): void {
    const id = this.C.thermostat;
    if (!id) return;
    const sp = Number(this.S(id)?.attributes.temperature);
    const base = this.cmds.busy("thermo") && isFinite(this._thermoTo) ? this._thermoTo : sp;
    if (!isFinite(base)) return;
    const t = Math.round((base + d) * 2) / 2;
    this._thermoTo = t;
    this.log("inside", "tap");
    this.cmds.run("thermo", {
      doing: "Setting " + t + "°", ok: "Set to " + t + "°", fail: "Couldn't set " + t + "°", device: "the thermostat", needs: [id], replace: true, retry: true, timeout: 60000, slowAfter: 5000,
      call: () => this.H.callService("climate", "set_temperature", { temperature: t }, { entity_id: id }),
      confirm: () => Number(this.S(id)?.attributes.temperature) === t,
      now: () => { const v = Number(this.S(id)?.attributes.temperature); return isFinite(v) ? "It's still set to " + v + "°" : ""; },
    });
  }
  /** Speaker transport: confirmed by the Echo's reported state (playing, paused, or a new title). */
  private mediaCmd(svc: "media_play" | "media_pause" | "media_next_track" | "media_previous_track", target?: string): void {
    const id = target || (this.C.echo && this.C.echo.media_player);
    if (!id) return;
    const before = String(this.S(id)?.attributes.media_title || "");
    const word = svc === "media_play" ? "Playing" : svc === "media_pause" ? "Pausing" : svc === "media_next_track" ? "Skipping ahead" : "Going back";
    this.log("music", "tap");
    if ((id === SCREEN_MEDIA || id === SCREEN_VIDEO) && this.C.screen_media) {
      const c = this.C.screen_media, pkg = String(this.S(id)?.attributes.app_id || (id === SCREEN_VIDEO ? c.video : c.music));
      const mc = svc === "media_play" ? "play" : svc === "media_pause" ? "pause" : svc === "media_next_track" ? "next" : "previous";
      const [dom, srv] = c.notify.split(".");
      this.cmds.run(id === SCREEN_VIDEO ? "video" : "music", {
        doing: word, fail: "Couldn't reach the kitchen screen", ok: svc === "media_pause" ? "Paused" : "Playing", device: "the kitchen screen", needs: [c.session], timeout: 15000,
        // then ask the screen to report its sensors again, so the new song shows up right away
        call: async () => { await this.H.callService(dom, srv, { message: "command_media", data: { media_command: mc, media_package_name: pkg } }); window.setTimeout(() => { void this.H.callService(dom, srv, { message: "command_update_sensors" }).catch(() => undefined); }, 1500); },
        confirm: () => { const e = this.S(id); if (!e) return false; if (svc === "media_play") return e.state === "playing"; if (svc === "media_pause") return e.state !== "playing"; return String(e.attributes.media_title || "") !== before; },
        now: () => { const e = this.S(id); return e ? "The screen reports " + (e.state === "playing" ? "it's playing " + String(e.attributes.media_title || "") : e.state) : ""; },
      });
      return;
    }
    this.cmds.run("music", {
      doing: word, fail: "Couldn't reach the Echo", ok: svc === "media_pause" ? "Paused" : "Playing" + (svc === "media_play" ? "" : ": " + "new track"), device: "the Echo", needs: [id], timeout: 15000, slowAfter: 3000,
      call: () => this.H.callService("media_player", svc, {}, { entity_id: id }),
      confirm: () => { const e = this.S(id); if (!e) return false; if (svc === "media_play") return e.state === "playing"; if (svc === "media_pause") return e.state !== "playing"; return String(e.attributes.media_title || "") !== before; },
      now: () => { const e = this.S(id); return e ? "The Echo reports " + (e.state === "playing" ? "it's playing " + String(e.attributes.media_title || "") : e.state) : ""; },
    });
  }
  /** Lights: one light, a room or the whole house. Confirmed per light; a partial result says which didn't respond. */
  private lightsCmd(key: string, ids: string[], on: boolean, what: string): void {
    const live = ids.filter((id) => { const e = this.S(id); return e && e.state !== "unavailable"; });
    const skipped = ids.length - live.length;
    const name = (id: string) => String(this.S(id)?.attributes.friendly_name || id.split(".")[1]);
    const want = on ? "on" : "off";
    if (!live.length) { this.cmds.run(key, { doing: "Turning " + what + " " + want, ok: "", needs: ids.slice(0, 1), device: what, call: () => Promise.resolve() }); return; }
    this.log("inside", "tap");
    this.cmds.run(key, {
      doing: "Turning " + what + " " + want, fail: "Couldn't turn " + what + " " + want, ok: cap1(what) + " " + (ids.length > 1 ? "are" : "is") + " " + want + (skipped ? " (" + skipped + " unavailable)" : ""), device: live.length > 1 ? "the lights" : "the light", timeout: 12000, slowAfter: 3000,
      call: () => Promise.all(live.map((id) => this.H.callService(id.split(".")[0], on ? "turn_on" : "turn_off", {}, { entity_id: id }))),
      confirm: () => live.every((id) => this.S(id)?.state === want),
      now: () => { const late = live.filter((id) => this.S(id)?.state !== want); return late.length ? (late.length === live.length ? "None reported " + want : (live.length - late.length) + " of " + live.length + " are " + want + "; not yet: " + late.slice(0, 3).map(name).join(", ")) : ""; },
    });
  }
  private async svcSay(domain: string, service: string, data: Record<string, unknown> = {}): Promise<void> {
    try {
      if (!this.H.callWS) { await this.H.callService(domain, service, data); return; }
      const r = await this.H.callWS<{ response?: { message?: string } }>({ type: "call_service", domain, service, service_data: data, return_response: true });
      const m = r && r.response && r.response.message;
      if (m) this.flash(m);
    } catch (e) { this.flash("That didn't work: " + (e as Error).message); }
  }
  private flash(msg: string): void {
    clearTimeout(this._toastT);
    this.toast = msg;
    this.requestUpdate();
    this._toastT = window.setTimeout(() => { this.toast = ""; this.requestUpdate(); }, 3200);
  }
  /** A bottle's details on the Cellar page. */
  private openWine(name: string): void {
    const p = this.C.cellar && this.C.cellar.path;
    this.log("cellar", "open");
    if (p) this.navigate(p + (p.includes("?") ? "&" : "?") + "wine=" + encodeURIComponent(name));
  }
  private navigate(path: string): void {
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }
  private moreInfo(entityId: string): void {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  private hide(key: string, ms = 864e5 * 30): void {
    this.snoozed[key] = Date.now() + ms;
    try { localStorage.setItem("pik-home-snoozed", JSON.stringify(this.snoozed)); } catch (_) { /* private mode */ }
    this.requestUpdate();
  }
  private unhide(prefix: string): void {
    Object.keys(this.snoozed).filter((k) => k.startsWith(prefix)).forEach((k) => delete this.snoozed[k]);
    try { localStorage.setItem("pik-home-snoozed", JSON.stringify(this.snoozed)); } catch (_) { /* private mode */ }
    this.wake();
    this.requestUpdate();
  }
  private _momSince: Record<string, number> = {};
  private isHidden(key: string): boolean { return (this.snoozed[key] || 0) > this.now; }
  private open(topic: Topic, fn: () => void): void { this.log(topic, "open"); fn(); }
  /** The plants page from the old slideshow; the separate plants dashboard only if that page has nothing to show. */
  private openPlants(): void {
    if (this.stories(true).some((x) => x.id === "plants")) this.openStory("plants");
    else if (this.C.plants_path) this.navigate(this.C.plants_path);
  }

  // ---------------- view-model helpers ----------------

  private person(key: string): Person | undefined { return (this.C.people || []).find((p) => p.key === key); }
  private colorFor(key: string): string { return key === "both" ? "#5E8A5A" : key ? this.person(key)?.color || "#A39686" : "#A39686"; }

  /** kW per unit of a power sensor, from its own unit (Teslemetry reports kW; some integrations report W). */
  private kwScale(id?: string): number {
    const u = String(this.S(id)?.attributes.unit_of_measurement || "").trim().toLowerCase();
    return u === "w" ? 0.001 : u === "mw" ? 1000 : 1;
  }

  private energy(): Energy | null {
    const en = this.C.energy;
    if (!en) return null;
    // a missing reading is missing, not zero: no battery or house reading means no energy story at all
    const v = (id?: string): number | null => { const n = num(this.S(id)); return n === null ? null : n * this.kwScale(id); };
    const pctRaw = num(this.S(en.battery_level)), load = v(en.load_power);
    if (pctRaw === null || load === null) return null;
    // only a confirmed "off" is an outage; an unavailable grid sensor is just unknown
    const out = !!en.grid_status && this.S(en.grid_status)?.state === "off";
    const sol = v(en.solar_power), batRaw = v(en.battery_power), gridRaw = v(en.grid_power);
    const solar = Math.max(0, sol ?? 0), house = Math.max(0, load), bat = batRaw === null ? 0 : -batRaw;
    const grid: number | null = out || gridRaw === null ? null : -gridRaw; // + = sending to the grid, - = buying
    const pct = Math.round(pctRaw);
    const hours = bat < -0.05 ? Math.round((pct / 100) * (en.capacity_kwh || 13.5) / -bat) : null;
    const dark = (this.S(this.C.sun)?.state || "") === "below_horizon";
    const buying = grid !== null && grid < -0.05, sunny = sol !== null && solar > 0.1, draining = bat < -0.05;
    const batLine = bat > 0.05 ? "Charging the Powerwall, " + pct + "%" : draining ? "Powerwall at " + pct + "%" : "The Powerwall is resting at " + pct + "%";
    let main = "", sub = "";
    if (out) { main = "Power's out. The Powerwall has it."; sub = hours ? "About " + hours + " hours left at this rate" : "Solar is keeping it charged"; }
    else if (sunny && !buying && !draining) { main = "The sun is running the house"; sub = bat > 0.05 ? batLine : (grid || 0) > 0.05 ? "Sending the extra to the grid" : "Right on balance"; }
    else if (sunny && buying) { main = "Solar and the grid are sharing the load"; sub = batLine; }
    else if (sunny && draining) { main = "Solar and the Powerwall are sharing the load"; sub = pct + "% left"; }
    else if (draining && !buying) { main = "The Powerwall is running the house"; sub = (dark ? "Solar's asleep until morning · " : "") + pct + "% left"; }
    else if (draining && buying) { main = "The Powerwall and the grid are sharing the load"; sub = pct + "% left"; }
    else if (buying) { main = "The grid is running the house"; sub = batLine; }
    else { main = "The house is using " + house.toFixed(1) + " kW"; sub = batLine; }
    return { solar, house, bat, grid, pct, hours, main, sub, out };
  }

  private groups() {
    const q = parseQuiet(this.S(this.C.plants_quiet)?.state), now = this.now;
    // three separate facts per group: is its sensor reading, is it at its line, and was it just marked watered
    return liveGroups(this.C, this.H, this.plantItems).map((g) => {
      const below = g.live && g.m <= g.thr, snoozed = below && (q[g.id] || 0) > now;
      return Object.assign({}, g, { dry: below && !snoozed, snoozed, state: !g.live ? "offline" : below ? (snoozed ? "snoozed" : "dry") : "ok" });
    });
  }
  /** One honest line for the plants: who needs a look, or what we actually know. */
  private plantsLine(): { text: string; tone: "dry" | "ok" | "quiet" } {
    const gs = this.groups(), dry = gs.filter((g) => g.dry), off = gs.filter((g) => g.state === "offline"), snz = gs.filter((g) => g.snoozed);
    if (dry.length) return { text: "Check soil: " + dry.map((g) => g.room).join(", "), tone: "dry" };
    if (gs.length && off.length === gs.length) return { text: "Plants · sensors offline", tone: "quiet" };
    if (off.length) return { text: "Plants · " + off.length + " sensor" + (off.length > 1 ? "s" : "") + " offline", tone: "quiet" };
    if (snz.length) return { text: "Plants · " + snz.map((g) => g.room).join(", ") + " just watered", tone: "ok" };
    return { text: "Plants · no watering due", tone: "ok" };
  }

  private bottles(): Array<{ name: string; kind: "red" | "rose" | "white"; vintage: number | null; from: number; by: number }> {
    return this.cellarItems.filter((i) => i.status === "needs_action").map((i) => {
      const t = i.summary + " " + (i.description || "");
      const vm = /\b(19|20)\d\d\b/.exec(i.summary);
      const kind: "red" | "rose" | "white" = ROSE.test(t) ? "rose" : WHITE.test(t) ? "white" : "red";
      const dm = /^Drink:\s*(\d{4})?\s*[-–]\s*(\d{4})/m.exec(i.description || "");
      return { name: i.summary, kind, vintage: vm ? +vm[0] : null, from: dm && dm[1] ? +dm[1] : 0, by: dm ? +dm[2] : 0 };
    }).sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "red" ? -1 : b.kind === "red" ? 1 : a.kind === "white" ? -1 : 1));
  }
  /** The bottle to open first: of the ones ready to drink, the one whose drinking window closes soonest (Pik looks the window
   *  up when a bottle is added). Bottles without a window fall back to the old rule: rosés and whites two years past vintage. */
  private drinkFirst(): string { const d = this.drinkFirstInfo(); return d ? d.name : ""; }
  private drinkFirstInfo(): { name: string; by: number; past: boolean } | null {
    const y = new Date(this.now).getFullYear();
    const bs = this.bottles();
    const win = bs.filter((b) => b.by && (!b.from || b.from <= y)).sort((a, b) => a.by - b.by || (a.vintage || 0) - (b.vintage || 0));
    if (win.length) return { name: win[0].name, by: win[0].by, past: win[0].by < y };
    const c = bs.filter((b) => !b.by && b.kind !== "red" && b.vintage && b.vintage <= y - 2).sort((a, b) => (a.vintage || 0) - (b.vintage || 0));
    return c.length ? { name: c[0].name, by: 0, past: false } : null;
  }

  /** This weekend's trails (moderate first). Gone once the weekend's `until` passes. */
  private hikes(): Hike[] {
    const now = this.now;
    return this.hikeItems.filter((i) => i.status === "needs_action" || i.status === "completed").map((i) => {
      const j = parseDesc(i.description) as Record<string, unknown>;
      const n = (k: string) => (typeof j[k] === "number" ? (j[k] as number) : Number(j[k]) || 0);
      const url = String(j.url || "");
      return { driveMi: n("drive_mi"), uid: i.uid, done: i.status === "completed", stars: n("rating"), raw: j, name: i.summary, kind: String(j.kind || ""), miles: n("miles"), gain: n("gain_ft"), drive: n("drive_min"), why: String(j.why || ""), url: /^https:\/\/(www\.)?alltrails\.com\//.test(url) ? url : "", forecast: String(j.forecast || ""), until: j.until ? Date.parse(String(j.until)) : 0 };
    }).filter((h) => (h.until ? h.until > now : !h.done)).sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "moderate" ? -1 : 1)).slice(0, 2);
  }
  /** Friday evening and weekend mornings are when a hike idea is worth the space. */
  private hikeBoost(): number {
    const d = new Date(this.now), wd = d.getDay(), h = d.getHours();
    // big enough to take a tile from the everyday ones (energy, music, the cellar) when it's actually hiking time
    if (wd === 5 && h >= 15) return 4;
    if ((wd === 6 || wd === 0) && h < 13) return 5;
    if (wd === 6 && h < 17) return 2;
    return 0;
  }
  private tripScore(): number {
    const t = this.trip();
    if (!t) return -99;
    return t.dep - this.now < 6 * 3600e3 ? this.rank("trip", 45) : this.rank("trip", 3);
  }
  private outsideScore(): number { const xs = this.outside(); return xs.length ? this.rank("weather", xs[0].score) : -99; }
  private dinnersScore(): number {
    if (!this.dinners().length) return -99;
    const h = new Date(this.now).getHours();
    return this.rank("dinners", h >= 14 && h < 20 ? 5 : 1);
  }
  private hikeStats(h: Hike): string {
    return [h.miles ? h.miles + " mi" : "", h.gain ? h.gain.toLocaleString() + " ft up" : "", h.drive ? h.drive + " min drive" : ""].filter(Boolean).join(" · ");
  }
  private openHike(h: Hike): void {
    this.log("hikes", "open");
    if (h.url) window.open(h.url, "_blank", "noopener");
    else this.flash("No AllTrails link for that one.");
  }

  // ---------------- trip, deliveries, outside, dinners, the week ----------------

  /** The next flight on the shared calendar, from 30 hours before until 15 minutes after it leaves. */
  private trip(): { e: CalEvent; dep: number; leave: number; drive: string; delays: string[]; change: FeedRow | null } | null {
    const now = this.now;
    const e = this.calEvents.find((x) => /\bflight\b/i.test(x.summary) && /T/.test(x.start) && startMs(x) > now - 15 * 60000 && startMs(x) - now < 30 * 3600e3);
    if (!e) return null;
    const dep = startMs(e);
    let leave = 0, drive = "";
    const raw = this.C.trip && this.C.trip.info ? this.S(this.C.trip.info)?.state || "" : "";
    if (raw.startsWith("{")) {
      try {
        const j = JSON.parse(raw);
        if (Math.abs(Date.parse(j.start) - dep) < 60000 && now - Date.parse(j.at) < 20 * 60000) { leave = Date.parse(j.leave_at) || 0; drive = String(j.drive || ""); }
      } catch (_) { /* not set yet */ }
    }
    const delays = ((this.C.trip && this.C.trip.delays) || []).filter((d) => this.S(d.entity)?.state === "on").map((d) => d.name);
    const change = this.feed().find((f) => f.fid.startsWith("flight-") && now - f.at < 12 * 3600e3) || null;
    return { e, dep, leave, drive, delays, change };
  }
  /** Weather where the flight lands and connects, on the day it gets there. */
  private tripWx(t: { e: CalEvent; dep: number }): Array<{ s: Stop; date: string; hi?: number; lo?: number; temp?: number; code?: number; rain?: number; ready: boolean }> {
    const st = stopsFrom(t.e.summary + "\n" + (t.e.description || ""));
    const dates = stopDates(st, t.dep);
    return st.map((s, i) => {
      const date = dates[i];
      const wx = destWx(s.code);
      if (!wx) return { s, date, ready: false };
      const { day, land } = onDay(wx, date, s.at);
      return { s, date, ready: !!day, hi: day?.hi, lo: day?.lo, temp: land?.temp, code: land ? land.code : day?.code, rain: land ? land.rain : day?.rain };
    });
  }
  /** RNO 9:00 AM → DEN 12:20 PM → IAD 9:24 PM, local time at each airport (from the event's own text). */
  private route(t: { e: CalEvent; dep: number }): { ls: Leg[]; strip: TemplateResult } {
    const ls = legs(t.e.summary + "\n" + (t.e.description || ""));
    const pts: Array<{ code: string; time: string; what: string }> = [];
    if (ls.length) {
      pts.push({ code: ls[0].from, time: ls[0].dep, what: "Departs" });
      ls.forEach((l, i) => pts.push({ code: l.to, time: l.arr, what: i < ls.length - 1 ? "Connect" + (ls[i + 1].dep ? " · out " + ls[i + 1].dep : "") : "Arrives" }));
    } else {
      pts.push({ code: (this.C.airport && this.C.airport.name) || "RNO", time: hmA(new Date(t.dep)), what: "Departs" });
      stops(t.e.summary + "\n" + (t.e.description || "")).forEach((st) => pts.push({ code: st.code, time: st.at || "", what: st.final ? "Arrives" : "Connect" }));
    }
    // the hero: the itinerary as artwork (a dashed arc over the ridgeline), each airport in its own local time
    if (this.hy && pts.length >= 2) {
      const lo = this.tsize !== "L";
      const n = pts.length, X = (i: number) => 8 + (84 * i) / (n - 1), Y = (i: number) => (lo ? (i % 2 ? 42 : 32) : i % 2 ? 62 : 52);
      const d = pts.map((_, i) => (i ? `Q ${(X(i - 1) + X(i)) / 2} ${i % 2 ? (lo ? -6 : 8) : lo ? 72 : 92} ${X(i)} ${Y(i)}` : `M ${X(0)} ${Y(0)}`)).join(" ");
      const art = html`<div class="trart"><svg class="trsky" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${svg`
<path d="M0 78 L8 70 L15 74 L24 62 L33 72 L41 66 L50 74 L60 64 L70 72 L79 60 L88 70 L100 64 L100 100 L0 100Z" fill="rgba(255,255,255,.05)"></path>
<path d="M0 88 L12 80 L22 86 L35 78 L47 86 L58 80 L71 88 L84 79 L100 86 L100 100 L0 100Z" fill="rgba(0,0,0,.14)"></path>
<path d=${d} fill="none" stroke="#F5C48A" stroke-width="1.6" stroke-linecap="round" vector-effect="non-scaling-stroke"></path>`}</svg>
${pts.map((p, i) => html`<div class=${"trpt" + (i === 0 ? " first" : i === n - 1 ? " last" : "")} style=${"left: " + X(i) + "%; top: " + Y(i) + "%"}><i></i><b>${p.code}</b><span>${p.time}${((z) => (z ? " " + z : ""))(tzAbbr(p.code, t.dep))}</span><small>${p.what}</small></div>`)}</div>`;
      return { ls, strip: art };
    }
    const strip = html`<div class="troute">${pts.map((p, i) => html`${i ? html`<span class="trline" aria-hidden="true">${ico("trip", 14)}</span>` : nothing}<div class="trstop"><b>${p.code}</b><span>${p.time}</span><small>${p.what}</small></div>`)}</div>`;
    return { ls, strip };
  }
  /** Pik's packing note for a trip, only from real numbers: Reno vs. landing temps, rain/snow there, rough weather at the connection. */
  private packNotes(t: { e: CalEvent; dep: number }): string[] {
    const ws = this.tripWx(t);
    const fin = ws.find((w) => w.s.final);
    const fx = fin ? destWx(fin.s.code) : null;
    const ahead = fx ? fx.days.filter((d) => d.date >= fin!.date).slice(0, 5) : [];
    const notes: string[] = [];
    if (fin && fin.ready && this.hi !== null && fin.hi !== undefined) {
      const dd = this.hi - fin.hi;
      if (dd >= 8) notes.push(`About ${Math.round(dd / 5) * 5}° colder than Reno, so bring the real coat.`);
      else if (dd <= -8) notes.push(`About ${Math.round(-dd / 5) * 5}° warmer than Reno. Pack light.`);
    }
    if (ahead.some((d) => d.rain >= 50 && wmoWord(d.code) !== "Snow")) notes.push("Rain is likely while you're there: pack an umbrella.");
    if (ahead.some((d) => /Snow/.test(wmoWord(d.code)))) notes.push("Snow in the forecast there: boots, not sneakers.");
    const lay = ws.find((w) => !w.s.final && w.ready && rough(w.code ?? 0));
    if (lay) notes.push(`${wmoWord(lay.code ?? 0)} in ${lay.s.city} around your connection: keep an eye on delays.`);
    return notes;
  }
  private isDelivery(f: FeedRow): boolean { return f.fid.startsWith("delivery-") && !f.fid.startsWith("delivery-msg"); }
  private deliveries(): FeedRow[] { return this.feed().filter((f) => this.isDelivery(f)).slice(0, 2); }
  /** What's worth knowing outside right now, most important first (nothing = no tile). */
  private outside(): Array<{ kind: "fire" | "smoke" | "alert" | "freeze"; eb: string; big: string; line: string; score: number; spots?: string[] }> {
    const out: Array<{ kind: "fire" | "smoke" | "alert" | "freeze"; eb: string; big: string; line: string; score: number; spots?: string[] }> = [];
    const o = this.C.outside || {};
    const bad = ["", "off", "none", "unknown", "unavailable", "No alerts", "0"];
    const fire = o.fire ? this.S(o.fire) : undefined;
    if (fire && !bad.includes(fire.state)) out.push({ kind: "fire", eb: "Fire alert", big: String(fire.attributes.friendly_name || "Fire nearby"), line: fire.state, score: 8 });
    const pm = num(this.S(this.C.air_pm25));
    if (pm !== null && pm > 35) out.push({ kind: "smoke", eb: "Air outside", big: "Smoky air", line: "PM2.5 at " + Math.round(pm) + ". Keep the windows shut" + (pm > 55 ? " and skip anything outdoors." : "."), score: pm > 55 ? 8 : 6 });
    const al = o.alerts ? this.S(o.alerts) : undefined;
    if (al && !bad.includes(al.state)) out.push({ kind: "alert", eb: "Weather alert", big: al.state.split(/[;,]/)[0], line: "From the National Weather Service.", score: 4 });
    const h = new Date(this.now).getHours();
    const fz = this.freezeTonight();
    if (fz && h >= 12) {
      const spots = (o.cold_spots || []).filter((c) => fz.hard || !c.hard).map((c) => c.name.charAt(0).toUpperCase() + c.name.slice(1));
      out.push({ kind: "freeze", eb: fz.word + " tonight", big: "Low of " + this.low + "°", line: (fz.when ? "Coldest around " + fz.when + "." : "") + (spots.length ? "" : (fz.when ? " " : "") + "Bring tender pots in before dark."), spots, score: 3 + (fz.hard ? 2 : 0) });
    }
    return out.sort((a, b) => b.score - a.score);
  }
  /** A freeze worth flagging: 32° or colder from mid-March to mid-November; in winter, when freezing is normal, only a deep cold snap (15° or colder). */
  private freezeTonight(): { word: string; hard: boolean; when: string } | null {
    if (this.low === null) return null;
    const d = new Date(this.now), md = (d.getMonth() + 1) * 100 + d.getDate();
    const winter = md >= 1115 || md <= 315;
    if (this.low > (winter ? 15 : 32)) return null;
    const hard = winter || this.low <= 25;
    const min = this.hours(24).filter((x) => x.t > this.now).reduce<{ t: number; temp: number } | null>((m, x) => (!m || x.temp < m.temp ? x : m), null);
    return { word: winter ? "Deep freeze" : hard ? "Hard freeze" : "Freeze", hard, when: min ? hmA(new Date(min.t)) : "" };
  }
  /** The coming hours: Met.no's hourly timing, stretched onto the Ecobee's high and low (the numbers the screen shows elsewhere). */
  private hours(n = 24): Array<{ t: number; temp: number }> {
    const hs = this.hourly.filter((x) => x.t > this.now - 3600e3).slice(0, 24);
    if (!hs.length) return [];
    const ts = hs.map((x) => x.temp), mlo = Math.min(...ts), mhi = Math.max(...ts);
    let f = (v: number, _i: number) => v;
    // before mid-afternoon, today's high and low are still ahead: stretch the forecast onto the thermostat's high/low.
    // later on (and overnight) those no longer apply, so start from the temperature outside now and ease into the forecast.
    if (new Date(this.now).getHours() < 15 && this.hi !== null && this.low !== null && mhi - mlo >= 2 && this.hi > this.low) {
      const hi = this.hi, lo = this.low;
      f = (v: number) => lo + ((v - mlo) * (hi - lo)) / (mhi - mlo);
    } else {
      const cur = Number(this.S(this.C.weather)?.attributes.temperature);
      const off = isFinite(cur) ? cur - hs[0].temp : 0;
      f = (v: number, i: number) => v + off * Math.max(0, 1 - i / 12);
    }
    return hs.slice(0, n).map((x, i) => ({ t: x.t, temp: Math.round(f(x.temp, i)) }));
  }
  /** Things ticked off on the screen, shared by every screen through one helper. */
  private ckId(): string { return this.C.checked || "input_text.pik_checked"; }
  private isChecked(k: string): boolean {
    const st = this.S(this.ckId())?.state || "";
    if (st !== this._ckSeen) { this._ckSeen = st; this.ckLocal = {}; }
    return st.split(",").includes(k);
  }
  private toggleCheck(k: string): void {
    const st = this.S(this.ckId());
    if (!st) { this.flash("Checking off needs input_text.pik_checked (pik_house.yaml)."); return; }
    const on = !this.isChecked(k);
    const next = st.state.split(",").filter((x) => x && x !== k && x !== "unknown");
    if (on) next.push(k);
    while (next.join(",").length > 250) next.shift();
    // through the house's queued script when it's there: every screen's tap is applied in turn, on the latest list
    const ck = this.ckId();
    const confirm = () => (this.S(ck)?.state || "").split(",").includes(k) === on;
    const call = this.S("script.pik_check") ? () => this.H.callService("script", "pik_check", { key: k, checked: on }) : () => this.H.callService("input_text", "set_value", { value: next.join(",") }, { entity_id: ck });
    this.cmds.run("ck:" + k, { doing: on ? "Checking it off" : "Unchecking", fail: "Couldn't save that", ok: on ? "Checked off on every screen" : "Back on the list", needs: [ck], timeout: 10000, retry: true, call, confirm,
      now: () => (confirm() ? "" : "Other screens still show it " + (on ? "unchecked" : "checked")) });
    this.requestUpdate();
  }
  /** Planned dinners from today on, by day. */
  private dinners(): Array<{ day: string; title: string; notes: string; url: string; by: string }> {
    const d = new Date(this.now);
    const today = d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
    return this.dinnerItems.filter((i) => i.status === "needs_action" && i.due && String(i.due).slice(0, 10) >= today).map((i) => {
      const j = parseDesc(i.description) as Record<string, unknown>;
      const url = String(j.url || "");
      return { day: String(i.due).slice(0, 10), title: i.summary, notes: String(j.notes || ""), url: /^https:\/\//.test(url) ? url : "", by: String(j.by || "") };
    }).sort((a, b) => (a.day < b.day ? -1 : 1)).slice(0, 7);
  }
  private dayWord(day: string): string {
    const d = new Date(day + "T12:00:00"), t = new Date(this.now); t.setHours(12, 0, 0, 0);
    const n = Math.round((d.getTime() - t.getTime()) / 864e5);
    return n === 0 ? "Tonight" : n === 1 ? "Tomorrow" : d.toLocaleDateString([], { weekday: "short" });
  }
  /** Sunday's "this week at the house" note, for three days. */
  private week(): { head: string; lines: string[]; at: number } | null {
    const st = this.S(this.C.week_report);
    if (!st || ["", "unknown", "unavailable"].includes(st.state)) return null;
    const at = Date.parse(String(st.attributes.at || st.last_changed));
    if (!at || this.now - at > 3 * 864e5) return null;
    const lines = Array.isArray(st.attributes.lines) ? (st.attributes.lines as unknown[]).map(String) : [];
    return { head: st.state, lines, at };
  }
  private weekBoost(): number { const wd = new Date(this.now).getDay(); return wd === 0 ? 3.5 : wd === 1 ? 2 : 1; }
  private openWeekStory(): void { this.log("week", "open"); this.openStory("week"); }

  private feed(): FeedRow[] {
    const now = this.now;
    const out: FeedRow[] = [];
    this.feedItems.filter((it) => it.status === "needs_action" && !(it.due && Date.parse(it.due) > now)).forEach((it) => {
      const j = parseDesc(it.description) as Record<string, unknown> & ReturnType<typeof parseDesc>;
      if (j.expires && Date.parse(j.expires) < now) return;
      const who = String(j.who || "");
      const topic: Topic = who ? "piks" : CAT_TOPIC[j.category || ""] || "calendar";
      const p = j.primary || {}, sec = j.secondary || null;
      const done = () => this.act("g:feed", "Marking it done", "Done", "todo", "update_item", { item: it.uid, status: "completed" }, { entity_id: this.C.feed_list });
      out.push({
        uid: it.uid, fid: String(j.id || ""), expires: !!j.expires, open: typeof p.open === "string" && /^https:\/\//.test(p.open) ? p.open : "", done, title: it.summary, label: j.label || "", detail: j.detail || "", urgent: !!j.urgent, who, at: j.at ? Date.parse(String(j.at)) : 0, cat: j.category || "home", topic,
        secLabel: sec && sec.label ? sec.label : "Dismiss",
        primary: () => {
          this.log(topic, "open");
          if (p.script && /^script\.[a-z0-9_]+$/.test(p.script)) this.act("g:feed", "Running it", "Done", "script", p.script.slice(7));
          if (p.open === "camera" && this.C.doorbell?.camera) this.moreInfo(this.C.doorbell.camera);
          else if (p.open === "energy") this.sheet = "energy";
          else if (p.open === "plants" && this.C.plants_path) this.navigate(this.C.plants_path);
          else if (p.open && p.open.startsWith("/")) this.navigate(p.open);
          else if (p.open && /^https:\/\//.test(p.open)) { window.open(p.open, "_blank", "noopener"); return; }
          done();
          if (p.toast) this.flash(p.toast);
        },
        secondary: () => {
          this.log(topic, "dismiss");
          if (sec && sec.kind === "snooze") {
            const d = new Date(now + (sec.minutes || 60) * 60000);
            this.act("g:feed", "Snoozing it", "Snoozed", "todo", "update_item", { item: it.uid, due_datetime: d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()) + " " + p2(d.getHours()) + ":" + p2(d.getMinutes()) + ":00" }, { entity_id: this.C.feed_list });
            this.flash("Okay, I'll bring it back later.");
          } else { done(); this.flash("Okay, cleared."); }
        },
      });
    });
    return out.sort((a, b) => (a.urgent !== b.urgent ? (a.urgent ? -1 : 1) : b.at - a.at));
  }

  private nextFor(key: string): CalEvent | undefined {
    const now = this.now;
    return this.calEvents.find((e) => endMs(e) > now && (forWho(e) === key || forWho(e) === "both" || forWho(e) === ""));
  }

  private today(): TodayRow[] {
    const now = this.now;
    const d0 = new Date(now); d0.setHours(0, 0, 0, 0);
    const eod = d0.getTime() + 864e5, eot = eod + 864e5;
    const rows: TodayRow[] = [];
    const hol = this.holiday();
    if (hol) {
      const due = ((this.cook as { due_now?: Array<{ task: string }> } | null)?.due_now || [])[0];
      rows.push(due
        ? { key: "hol", t: "Now", color: "#C2671F", what: due.task, note: "show the step", tap: () => this.unhide("cook-") }
        : { key: "hol", t: "Today", color: "#5E8A5A", what: hol.name + " cooking mode", note: "open the plan", tap: () => this.open("cooking", () => this.navigate(hol.path)) });
    }
    const todays = this.calEvents.filter((e) => endMs(e) > now && startMs(e) < eod);
    const tomorrow = this.calEvents.filter((e) => startMs(e) >= eod && startMs(e) < eot);
    const leave = this.leaveInfo();
    const evRow = (e: CalEvent, tom: boolean): TodayRow => {
      const allDay = !/T/.test(e.start), s = new Date(startMs(e));
      const lv = leave && leave.start && Math.abs(Date.parse(leave.start) - startMs(e)) < 60000 ? "leave " + hm(new Date(leave.at)) : "";
      const from = fromWho(e);
      return { ck: allDay ? hkey(e.start + e.summary) : undefined, key: e.start + e.summary, t: allDay ? "All day" : hm(s), tsub: tom ? "Tomorrow" : undefined, color: this.colorFor(forWho(e)), who: forWho(e) || "?", what: this.hy && /\bflight\b/i.test(e.summary) ? this.edWhat(e).replace(/ · .*$/, "") : e.summary, note: this.hy && /\bflight\b/i.test(e.summary) ? ((ss) => (ss.length > 1 ? "via " + ss.slice(0, -1).map((x) => x.city).join(", ") + " · " : "") + ((this.C.airport && this.C.airport.name) || "RNO"))(stopsFrom(e.summary + "\n" + (e.description || ""))) : lv || (e.location ? e.location.split(",")[0] : from ? "from " + from : ""), tap: () => this.open("calendar", () => this.flash(e.summary + (e.location ? " · " + e.location : ""))) };
    };
    todays.forEach((e) => rows.push(evRow(e, false)));
    // packages go in Up next only when no deliveries tile is showing them already
    this.feed().filter((f) => f.cat === "package" && !(this.hy && this._hyShown.includes("deliveries") && this.isDelivery(f))).forEach((f) => rows.push({ key: f.uid, t: "Today", color: "#5E8A5A", what: f.title, note: f.label, tap: f.primary }));
    const fzt = this.freezeTonight();
    if (fzt && new Date(now).getHours() < (this.C.outside ? 12 : 22)) rows.push({ key: "freeze", t: "Tonight", color: "#6FA3C7", what: fzt.word + ", low of " + this.low + "°", note: "pots and hoses in" });
    if (rows.length < 4) tomorrow.slice(0, 4 - rows.length).forEach((e) => rows.push(evRow(e, true)));
    return rows;
  }

  private leaveInfo(): { t: string; at: number; start: string; drive: string; f: boolean } | null {
    const s = this.S(this.C.leave)?.state || "";
    if (!s.startsWith("{")) return null;
    try { const j = JSON.parse(s); return { t: String(j.t || ""), at: Date.parse(j.at), start: String(j.start || ""), drive: String(j.drive || ""), f: !!j.f }; } catch (_) { return null; }
  }

  private headline(): string {
    const h = this.S(this.C.headline)?.state || "";
    const fresh = h && !["unknown", "unavailable"].includes(h) && Date.now() - Date.parse(this.S(this.C.headline)!.last_changed) < 6 * 3600e3;
    if (fresh) return h;
    // Pik's own line is stale: a factual line that adds something the tiles don't already say
    if (this.calFailed && !this.calEvents.length) return "I can't reach the calendar right now, so plans may be missing.";
    const t = this.trip();
    if (t && t.dep - this.now < 20 * 3600e3 && t.dep > this.now) return "A flight " + (new Date(t.dep).getDate() === new Date(this.now).getDate() ? "today" : "tomorrow") + ". Out the door at " + hmA(new Date(t.dep - 3600e3)) + ".";
    const end0 = new Date(this.now); end0.setHours(23, 59, 59, 999);
    const left = this.calEvents.filter((e) => /T/.test(e.start) && startMs(e) > this.now && startMs(e) <= end0.getTime());
    if (left.length >= 4) return "A full day: " + left.length + " more plans, the last at " + hmA(new Date(startMs(left[left.length - 1]))) + ".";
    if (left.length) { const last = left[left.length - 1]; const fin = Date.parse(last.end) || startMs(last) + 3600e3; return new Date(fin).getHours() < 21 ? "Free from " + hmA(new Date(fin)) + " on." : "A late one tonight."; }
    if (this.low !== null && this.low <= 32 && new Date(this.now).getHours() >= 12) return "Down to " + this.low + "° tonight.";
    return "All quiet around here.";
  }

  // ---------------- moments ----------------

  private moments(): Moment[] {
    const out: Moment[] = [];
    const now = this.now;
    // A finished kitchen timer
    if (this.H) poolTimers(this.H, this.C.timers || 12).filter((t) => t.rang && now - t.end < 30 * 60000).forEach((t) => {
      const key = "timer-" + t.id + "-" + t.end;
      if (!this.isHidden(key)) out.push({ key, kind: "timer", topic: "timers", body: () => this.timerMoment(t, key) });
    });
    // The doorbell
    const rg = this.C.ring;
    const ding = rg && this.S(rg.ding);
    if (rg && ding && ding.state && !["unknown", "unavailable"].includes(ding.state) && now - Date.parse(ding.state) < 180000) {
      const key = "ding-" + ding.state;
      if (!this.isHidden(key)) out.push({ key, kind: "doorbell", topic: "doorbell", body: () => this.ringMoment(key) });
    }
    // Time to go
    const lv = this.leaveInfo();
    if (lv && now >= lv.at - 30 * 60000 && now <= lv.at + 10 * 60000) {
      const key = "leave-" + lv.at;
      if (!this.isHidden(key)) out.push({ key, kind: "leave", topic: "calendar", body: () => this.leaveMoment(lv, key) });
    }
    // A storm
    const sa = this.C.storm && this.S(this.C.storm.alert);
    if (sa && sa.state && !["none", "unknown", "unavailable", "", "No alerts"].includes(sa.state)) {
      const key = "storm-" + sa.state;
      // it steps aside by itself after 90 seconds (2026-12-16): a watch can last days. A different alert comes up anew
      const since = (this._momSince[key] ??= now);
      if (!this.isHidden(key) && now - since > 90e3) {
        this.snoozed[key] = Date.now() + 864e5 * 30;
        try { localStorage.setItem("pik-home-snoozed", JSON.stringify(this.snoozed)); } catch (_) { /* private mode */ }
      }
      if (!this.isHidden(key)) out.push({ key, kind: "storm", topic: "weather", body: () => this.stormMoment(sa.state, key) });
    }
    // A cooking step that's due
    const ck = this.cook as { due_now?: Array<{ id: string; when: string; task: string }> } | null;
    if (this.holiday() && ck && ck.due_now && ck.due_now.length) {
      const key = "cook-" + ck.due_now.map((x) => x.id).join(",");
      if (!this.isHidden(key)) out.push({ key, kind: "cooking", topic: "cooking", body: () => this.cookMoment(key) });
    }
    // which one takes the screen when several are going: a warning-level storm, then the door (it's over in
    // minutes), then leaving, then a timer, then a lesser weather notice, then a cooking step. The rest wait
    // their turn: dismissing the top one shows the next.
    const sev = (m: Moment): number => {
      if (m.kind === "storm") return /warning|tornado|fire|flood|evacuat|blizzard/i.test(m.key) ? 95 : 50;
      return ({ doorbell: 90, leave: 75, timer: 70, cooking: 40 } as Record<string, number>)[m.kind] || 30;
    };
    return out.sort((a, b) => sev(b) - sev(a));
  }

  private dismissMoment(m: { key: string; topic: Topic }, ms?: number): void { this.log(m.topic, "dismiss", true); this.hide(m.key, ms); this.wake(); }

  private timerMoment(t: PoolTimer, key: string): TemplateResult {
    return html`<div class="mom paper"><div class="mpad" style="justify-content: center; align-items: center; text-align: center; gap: 26px">
${this.pikFace(184, "p-alert")}
<div class="kicker" style="color: var(--clay)">Timer done</div>
<div class="h1" style="font-size: 76px">${t.label}</div>
<div class="mbar" style="justify-content: center"><button type="button" class="pill ink" @click=${() => { this.act("g:timer", "Stopping the " + t.label + " timer", "Timer stopped", "script", "kitchen_timer_stop", { slot: t.id }); this.hide(key); this.wake(); }}>Got it</button>
<button type="button" class="pill ghost" @click=${() => { this.act("g:timer", "Adding 5 minutes", "5 minutes added to " + t.label, "script", "kitchen_timer_add5", { slot: t.id }); this.hide(key); this.wake(); }}>5 more minutes</button></div>
</div></div>`;
  }

  private ringMoment(key: string): TemplateResult {
    const rg = this.C.ring!;
    const cam = this.S(rg.camera);
    const pic = cam && cam.attributes.entity_picture ? String(cam.attributes.entity_picture) + "&t=" + Math.floor(this.now / 2000) : "";
    const light = rg.light && this.S(rg.light);
    return html`<div class="mom ring"><div class="mpad">
<div class="mbar">${this.pikFace(84, "p-alert")}
<div style="flex: 1"><div class="kicker" style="color: #A9B6D6">${rg.name || "Doorbell"} · ${hmA(new Date(Date.parse(this.S(rg.ding)!.state)))}</div><div class="h1" style="font-size: 46px">Someone's at the ${(rg.name || "door").toLowerCase()}.</div></div></div>
<div class="camwrap">${pic ? html`<img src=${pic} alt="Live view from the ${rg.name || "doorbell"} camera">` : nothing}<div class="camtag"><i></i>Live · Ring</div></div>
<div class="mbar">
${light ? html`<button type="button" class="pill sun" @click=${() => { this.lightsCmd("g:light", [rg.light!], light.state !== "on", "the light"); }}>${light.state === "on" ? "Light off" : "Turn the light on"}</button>` : nothing}
<button type="button" class="pill ghost" @click=${() => this.moreInfo(rg.camera)}>Bigger view</button>
<span class="grow"></span>
<button type="button" class="pill ghost" @click=${() => this.dismissMoment({ key, topic: "doorbell" })}>Done</button>
</div></div></div>`;
  }

  private leaveMoment(lv: { t: string; at: number; start: string; drive: string; f: boolean }, key: string): TemplateResult {
    const mins = Math.max(0, Math.ceil((lv.at - this.now) / 60000));
    const frac = Math.max(0, Math.min(1, mins / 30));
    const start = lv.start ? new Date(Date.parse(lv.start)) : null;
    const lots = (this.C.airport && this.C.airport.lots) || [];
    const lotTxt = lots.slice(0, 3).map((l) => ({ n: l.short || l.name, v: this.S(l.entity)?.state })).filter((x) => x.v && /^\d+$/.test(x.v));
    return html`<div class="mom navy"><div class="mpad">
<div style="display: flex; align-items: center; gap: 40px">
<div class="cnt"><svg width="220" height="220" viewBox="0 0 250 250" aria-hidden="true"><circle cx="125" cy="125" r="112" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="12"></circle><circle cx="125" cy="125" r="112" fill="none" stroke="#F0B25E" stroke-width="12" stroke-linecap="round" stroke-dasharray="704" stroke-dashoffset=${704 * (1 - frac)} transform="rotate(-90 125 125)"></circle></svg>
<div><b>${mins}</b><span>${mins === 1 ? "minute" : "minutes"}</span></div></div>
<div style="flex: 1; min-width: 0"><div class="kicker" style="color: #A9B6D6">Time to go</div>
<div class="h1" style="font-size: 60px">${mins > 0 ? "Leave at " + hmA(new Date(lv.at)) + "." : "Time to head out."}</div>
<p style="margin: 12px 0 0; font-size: 20px; line-height: 1.45; color: #C7CEE3">${lv.t}${start ? " at " + hmA(start) : ""}. ${lv.drive ? "It's " + lv.drive + " with traffic right now." : ""}</p></div></div>
<div class="g3">
<div class="mcard"><div class="eb" style="color: #A9B6D6">Where</div><div class="big">${lv.t}</div><div class="sub">${start ? (lv.f ? "Departs " : "Starts ") + hmA(start) : ""}</div></div>
<div class="mcard"><div class="eb" style="color: #A9B6D6">Drive · Google Maps</div><div class="big">${lv.drive || "—"}</div><div class="sub">${lv.f ? "Leaves you two hours for the airport" : "With traffic right now"}</div></div>
${lv.f && lotTxt.length ? html`<div class="mcard"><div class="eb" style="color: #A9B6D6">Parking · ${(this.C.airport && this.C.airport.name) || "airport"} live</div><div class="big">${lotTxt[0].n} · ${lotTxt[0].v} open</div><div class="sub">${lotTxt.slice(1).map((x) => x.n + " " + x.v).join(" · ")}</div></div>`
      : html`<div class="mcard"><div class="eb" style="color: #A9B6D6">Outside</div><div class="big">${this.outTemp()}</div><div class="sub">${this.wxWord()}${this.low !== null ? " · low " + this.low + "°" : ""}</div></div>`}
</div>
${this.ladder(lv)}
<div class="mbar">
${this.pikFace(72, "p-rest")}
<div class="grow">When you head out, tap <b>We're leaving</b>: lights off and the heat down 4°.</div>
<button type="button" class="pill sun" @click=${() => { this.svcSay("script", (this.C.leaving_script || "script.pik_leaving").replace("script.", "")); this.log("calendar", "open", true); this.hide(key); this.wake(); }}>We're leaving</button>
<button type="button" class="pill ghost" @click=${() => this.dismissMoment({ key, topic: "calendar" }, 5 * 60000)}>5 more minutes</button>
</div></div></div>`;
  }

  /** Leave → arrive → starts, from the drive time Google Maps gave the leave alert. */
  private ladder(lv: { t: string; at: number; start: string; drive: string; f: boolean }): TemplateResult {
    const m = /(?:(\d+)\s*h\w*)?\s*(?:(\d+)\s*min)?/i.exec(lv.drive || "");
    const mins = m ? (+(m[1] || 0)) * 60 + (+(m[2] || 0)) : 0;
    const steps: Array<[string, string]> = [["Leave home", hmA(new Date(lv.at))]];
    if (mins) steps.push([lv.f ? "At the airport" : "Arrive", hmA(new Date(lv.at + mins * 60000))]);
    if (lv.start) steps.push([lv.f ? "Departs" : "Starts", hmA(new Date(Date.parse(lv.start)))]);
    return html`<div class="mcard" style="flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 14px; min-height: 0">
<div class="eb" style="color: #A9B6D6">The plan</div>
<div style=${"position: relative; display: grid; grid-template-columns: repeat(" + steps.length + ", minmax(0, 1fr))"}>
<div style="position: absolute; left: 8px; right: 30%; top: 7px; height: 2px; background: rgba(255,255,255,.18)"></div>
${steps.map((st, i) => html`<div style="position: relative"><div style=${"width: 16px; height: 16px; border-radius: 50%; " + (i === 0 ? "background: #F0B25E" : "background: #3A4770; border: 2px solid #A9B6D6")}></div><div class="serif" style="font-size: 30px; margin-top: 10px">${st[1]}</div><div style="font-size: 14px; opacity: .8">${st[0]}</div></div>`)}
</div></div>`;
  }

  /** "Through Monday, 4 AM." from the alert's end time (the weather sensor gives it as a raw ISO timestamp, which
   *  the alert showed as "Until 2026-12-21T12:00:00+00:00" on 12-16). Today / tomorrow by name. */
  private untilText(ends: string): string {
    if (!ends || ["unknown", "none", "unavailable"].includes(ends.toLowerCase())) return "";
    const d = new Date(ends);
    if (isNaN(d.getTime())) return "Until " + ends + ". ";
    const now = new Date(this.now);
    const day0 = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((day0(d) - day0(now)) / 864e5);
    const time = d.toLocaleTimeString([], { hour: "numeric", minute: d.getMinutes() ? "2-digit" : undefined });
    const day = diff === 0 ? "today" : diff === 1 ? "tomorrow" : diff < 7 ? d.toLocaleDateString([], { weekday: "long" }) : d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
    return diff === 0 ? `Until ${time} today. ` : `Through ${day}, ${time}. `;
  }

  private stormMoment(name: string, key: string): TemplateResult {
    const st = this.C.storm!;
    const ends = st.ends ? this.S(st.ends)?.state : "";
    const watch = st.watch ? this.S(st.watch) : undefined;
    const e = this.energy();
    return html`<div class="mom storm"><div class="mpad">
<div style="display: flex; align-items: center; gap: 26px">${this.pikFace(120, "p-alert")}<div><div class="kicker" style="color: #F0B25E">Weather alert · National Weather Service</div>
<div class="h1" style="font-size: 64px">${name}.</div></div></div>
<p style="margin: 0; font-size: 20px; opacity: .85">${this.untilText(ends || "")}${e ? "The Powerwall is at " + e.pct + "%." : ""}</p>
<div class="g3"><div class="mcard"><div class="eb" style="color: #B9C2CC">Storm Watch</div><div class="big">${watch ? (watch.state === "on" ? "On" : "Off") : "—"}</div><div class="sub">${watch && watch.state === "on" ? "The Powerwall fills up and holds for an outage." : "Turn it on and the Powerwall fills up and holds."}</div></div>
<div class="mcard"><div class="eb" style="color: #B9C2CC">Outside</div><div class="big">${this.outTemp()}</div><div class="sub">${this.wxWord()}</div></div>
<div class="mcard"><div class="eb" style="color: #B9C2CC">If the power goes</div><div class="big">${e ? (e.hours ? "~" + e.hours + " hours" : e.pct + "%") : "—"}</div><div class="sub">The house switches to the Powerwall on its own.</div></div></div>
<div class="mbtns">
${watch && watch.state !== "on" ? html`<button type="button" class="pill sun" @click=${() => { this.cmds.run("g:storm", { doing: "Turning on Storm Watch", ok: "Storm Watch is on", needs: [st.watch!], retry: true, timeout: 10000, call: () => this.H.callService("switch", "turn_on", {}, { entity_id: st.watch }), confirm: () => this.S(st.watch)?.state === "on" }); }}>Turn on Storm Watch</button>` : nothing}
<button type="button" class="pill sun mbig" @click=${() => this.dismissMoment({ key, topic: "weather" })}>Got it</button><button type="button" class="pill ghost mbig" @click=${() => this.dismissMoment({ key, topic: "weather" })}>Home</button></div>
</div></div>`;
  }

  private cookMoment(key: string): TemplateResult {
    const ck = this.cook as { due_now?: Array<{ id: string; when: string; task: string }>; next?: Array<{ id: string; when: string; task: string }>; dinner?: string; turkey_f?: Record<string, string> };
    const due = (ck.due_now || [])[0];
    const nxt = (ck.next || []).slice(0, 3);
    const hol = this.holiday();
    const timers = this.H ? poolTimers(this.H, this.C.timers || 12).filter((t) => !t.rang).slice(0, 3) : [];
    const tf = ck.turkey_f || {};
    const temps = Object.keys(tf).filter((k) => /\d/.test(String(tf[k])));
    return html`<div class="mom paper"><div class="mpad" style="display: grid; grid-template-columns: minmax(0, 1fr) 340px; gap: 20px">
<div style="display: flex; flex-direction: column; gap: 16px; min-height: 0">
<div class="kicker" style="color: var(--clay)">${hol ? hol.name : "Cooking"} · due ${due.when.replace(/^\w+ /, "")}</div>
<div class="mcard" style="flex: 1; display: flex; flex-direction: column; gap: 14px; padding: 30px 36px; box-shadow: 0 30px 60px -34px rgba(80,55,30,.35)">
<div class="h1" style="font-size: ${due.task.length > 110 ? 40 : 50}px; margin: 0">${due.task}</div>
${ck.dinner ? html`<div class="sub" style="margin-top: auto">${ck.dinner}</div>` : nothing}</div>
<div class="mbar">
<button type="button" class="pill ink" @click=${() => { this.act("g:cook", "Ticking off " + due.id, "Ticked off", "script", (this.C.cooking!.done_script || "script.holiday_task_done").replace("script.", ""), { task: due.id }); this.log("cooking", "open", true); this.hide(key); this.cookAt = 0; this.wake(); }}>Done</button>
${hol ? html`<button type="button" class="pill ghost" style="color: var(--ink)" @click=${() => this.navigate(hol.path)}>Open the plan</button>` : nothing}
<span class="grow"></span>
<button type="button" class="pill ghost" style="color: var(--ink)" @click=${() => this.dismissMoment({ key, topic: "cooking" }, 10 * 60000)}>In 10 minutes</button></div>
</div>
<div style="display: flex; flex-direction: column; gap: 14px; min-height: 0">
<div style="display: flex; align-items: center; gap: 16px">${this.pikFace(140, "p-rest")}${this.talk || (this.a && this._t3) ? nothing : html`<div style="font-size: 15px; color: var(--mute2); line-height: 1.45">Hands full? Say<br><b style="color: var(--ink)">“Hey Luna, what’s next?”</b></div>`}</div>
${this.voiceBubble(true)}
${timers.length ? html`<div class="tile tmr" style="border-radius: 26px"><span class="eb">Timers</span>${timers.map((t) => html`<div class="trow"><span>${t.label}</span><b>${this.left(t)}</b></div>`)}</div>` : nothing}
${temps.length ? html`<div class="tile smoke" style="border-radius: 26px"><span class="eb">Turkey</span>${temps.map((k) => html`<div class="trow"><span>${k}</span><b>${tf[k]}</b></div>`)}</div>` : nothing}
<div class="tile" style="border-radius: 26px"><span class="eb">Next</span>${nxt.map((n) => html`<div style="padding: 6px 0; border-top: 1px solid var(--line2)"><b style="font-size: 14px">${n.when.replace(/^\w+ /, "").replace(/ \(moved.*\)/, "")}</b><div class="sub">${n.task}</div></div>`)}</div>
</div></div></div>`;
  }

  /** Pik on a moment: follows the voice (listening, thinking, speaking) and is tap-to-talk, like on Home. */
  private pikFace(size: number, idle: string): TemplateResult {
    const cls = this.muted ? "p-muted" : this.talk ? "p-" + this.talk : idle;
    return html`<button type="button" class=${"pikbtn pik " + cls} style="flex: none; margin: 0" aria-label="Talk to Pik" @click=${(e: Event) => { e.stopPropagation(); this.tapPik(); }}><span class="mini" style=${"width: " + size + "px; height: " + size + "px"}>${pikArt("Pik")}</span></button>`;
  }

  /** While you talk to Pik over a moment, its answer floats on top so you never lose the moment underneath. */
  private voiceBubble(inline = false): TemplateResult | typeof nothing {
    const talking = !!this.talk || !!(this.a && this._t3);
    if (!talking) return nothing;
    const pages = this.pages(this.a), ci = Math.min(this.capIdx, pages.length - 1);
    const line = this.talk === "listen" ? "I'm listening…" : this.talk === "think" ? "Let me think…" : pages[ci] || "";
    return html`<div class=${"vbub" + (inline ? " inline" : "")} aria-live="polite"><div class="who"><span>${this.q ? "You asked" : "Pik"}</span>${pages.length > 1 ? html`<span class="cdots">${pages.map((_p, k) => html`<i class=${k === ci ? "on" : ""}></i>`)}</span>` : nothing}</div>${this.q ? html`<div class="q">“${this.q}”</div>` : nothing}<div class="line">${line}</div></div>`;
  }

  private left(t: PoolTimer): string {
    const s = Math.max(0, Math.round((t.end - this.now) / 1000));
    return Math.floor(s / 60) + ":" + p2(s % 60);
  }

  // ---------------- stories ----------------

  /** The slideshow's stories (top five, or night). With all = true: every story there's something to show for. */
  private stories(all = false): Story[] {
    const night = this.isNight();
    if (night && !all) return [{ id: "night", topic: "calendar", score: 1, theme: "night", render: () => this.nightStory() }];
    const part = this.dayPart;
    const e = this.energy();
    const dry = this.groups().filter((g) => g.dry);
    const eod = new Date(this.now); eod.setHours(23, 59, 0, 0);
    const todayN = this.calEvents.filter((x) => endMs(x) > this.now && startMs(x) < eod.getTime()).length;
    const pikMsg = this.feed().find((f) => f.who && this.now - f.at < 12 * 3600e3);
    const list: Story[] = [
      { id: "day", topic: "calendar", theme: "morning", score: this.rank("calendar", (part === "morning" ? 4 : 1.5) + (todayN ? 1 : -1)), render: () => this.dayStory() },
      { id: "energy", topic: "energy", theme: "energy", score: e ? this.rank("energy", 1 + (e.out ? 5 : 0) + (e.solar > 3 ? 1 : 0)) : -99, render: () => this.energyStory() },
      { id: "plants", topic: "plants", theme: "garden", score: this.groups().length ? this.rank("plants", 0.8 + (dry.length ? 3 : 0)) : -99, render: () => this.plantStory() },
      { id: "cellar", topic: "cellar", theme: "cellar", score: this.bottles().length ? this.rank("cellar", 0.6 + (part === "evening" ? 1.2 : 0)) : -99, render: () => this.cellarStory() },
      { id: "piks", topic: "piks", theme: "morning", score: pikMsg ? this.rank("piks", 3) : -99, render: () => this.pikStory(pikMsg!) },
      { id: "week", topic: "week", theme: "morning", score: this.week() ? this.rank("week", this.weekBoost()) : this.calEvents.length ? -10 : -99, render: () => this.weekStory() },
      { id: "hikes", topic: "hikes", theme: "trail", score: this.hikes().length ? this.rank("hikes", 0.5 + this.hikeBoost()) : -99, render: () => this.hikeStory() },
      { id: "trip", topic: "trip", theme: "morning", score: this.trip() ? this.rank("trip", 4) : -99, render: () => this.tripStory() },
      // opened from the music tile only (never in the slideshow)
      { id: "nowplaying", topic: "music", theme: "music", score: ((m) => (m && (m.state === "playing" || m.state === "paused" || this.lastPlayed) ? -10 : -99))(this.S(SCREEN_MEDIA)), render: () => this.nowPlayingStory() },
    ];
    if (all) return list.filter((s) => s.score > -50);
    return list.filter((s) => s.score > 0).sort((a, b) => b.score - a.score).slice(0, 5);
  }

  private sfoot(list: Story[], i: number, dark: boolean): TemplateResult {
    return html`<div class="sfoot" style=${"color: " + (dark ? "#C9D3D6" : "#7A6C5E")}>
<button type="button" class=${"shome" + (dark ? " dk" : "")} @click=${(ev: Event) => { ev.stopPropagation(); this.wake(); }}>Home<span aria-hidden="true">×</span></button>
<span style="display: flex; align-items: center; gap: 14px"><span class="sdots">${list.map((_s, k) => html`<i class=${k === i ? "on" : ""}></i>`)}</span>
${list.length > 1 ? html`<button type="button" class="skip" @click=${(ev: Event) => { ev.stopPropagation(); this.log(list[i].topic, "skip"); this.advanceStory(); this.requestUpdate(); }}>Next ›</button>` : nothing}</span></div>`;
  }

  private openStory(id: string): void {
    if (!this.stories(true).some((x) => x.id === id)) return;
    this.pinned = id; this.touched = Date.now(); this._pinAt = Date.now();
    if (!this.narrow) this.layer = "ambient";
    this.requestUpdate();
  }
  /** On the phone, an opened story is a full-screen sheet with its own Close. */
  private phoneStory(): TemplateResult | typeof nothing {
    const s = this.stories(true).find((x) => x.id === this.pinned);
    if (!s) return nothing;
    const BG: Record<string, string> = { morning: "linear-gradient(180deg, #F7E3C8 0%, #F3EADD 70%)", energy: "#0F1720", garden: "#EEF0E4", cellar: "#2B1A16", music: "#17131F", trail: "linear-gradient(180deg, #E9A86C 0%, #C98B63 45%, #4A3B44 100%)" };
    const dark = ["energy", "cellar", "night", "trail", "music"].includes(s.theme);
    return html`<div class=${"pstory" + (dark ? " dark" : "")} style=${"background: " + (BG[s.theme] || "#F3EADD")} role="dialog" aria-modal="true" aria-label="Details">
<button type="button" class="pclose" @click=${() => { this.pinned = ""; this.requestUpdate(); }}>Close <span aria-hidden="true">×</span></button>
${s.render()}</div>`;
  }
  /** The trip: weather at each stop on landing, the next few days where you're going, and a packing note. */
  private tripStory(): TemplateResult {
    const t = this.trip();
    if (!t) return html`<div class="story"></div>`;
    const ws = this.tripWx(t);
    const fin = ws.find((w) => w.s.final);
    const fx = fin ? destWx(fin.s.code) : null;
    const ahead = fx ? fx.days.filter((d) => d.date >= fin!.date).slice(0, 5) : [];
    const name = t.e.summary.replace(/^\s*flight\s*/i, "");
    const notes = this.packNotes(t);
    const dname = (ds: string) => new Date(ds + "T12:00:00").toLocaleDateString([], { weekday: "short" });
    const { ls, strip } = this.route(t);
    const lots = ((this.C.airport && this.C.airport.lots) || []).map((l) => ({ n: l.name, v: num(this.S(l.entity)) })).filter((x) => x.v !== null) as Array<{ n: string; v: number }>;
    const dd = new Date(t.dep);
    return html`<div class="story tripstory">
<div class="tshead"><div><div class="kicker" style="color: var(--blue)">${((k) => (k === 0 ? "Today" : k === 1 ? "Tomorrow" : "Coming up"))(Math.round((new Date(dd).setHours(0, 0, 0, 0) - new Date(this.now).setHours(0, 0, 0, 0)) / 864e5))} · ${dd.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })}</div>
<div class="h1 tsleave">Leave at ${hmA(new Date(t.leave || t.dep - 3600e3))}</div><div class="tssub">One hour before takeoff · ${city(ls.length ? ls[ls.length - 1].to : (stops(t.e.summary + "\n" + (t.e.description || "")).slice(-1)[0] || { code: "" }).code) || name}</div></div>
${strip}</div>
<div class="cards4" style=${"grid-template-columns: repeat(" + Math.max(1, ws.length) + ", minmax(0, 1fr))"}>${ws.map((w) => html`<div class=${"sc" + (rough(w.code ?? 0) ? " rough" : "")}><div class="eb" style="color: var(--blue)">${w.s.final ? "Landing in" : "Connecting in"} ${w.s.city}${w.s.at ? " · " + w.s.at : ""}</div>
${w.ready ? html`<div class="big">${w.temp ?? w.hi}°<span style="font-size: 22px; color: var(--mute)"> · ${wmoWord(w.code ?? 0)}</span></div><div class="sub">That day: high ${w.hi}°, low ${w.lo}°${(w.rain ?? 0) >= 30 ? ", " + w.rain + "% chance of rain or snow" : ""}.</div>` : html`<div class="sub">Getting the forecast…</div>`}</div>`)}</div>
${ahead.length > 1 ? html`<div class="kicker" style="color: var(--blue); margin-bottom: -12px">${fin!.s.city}, the next five days</div><div class="glass tdays">${ahead.map((d) => html`<div><span>${dname(d.date)}</span><b>${d.hi}°</b><small>${d.lo}° · ${wmoWord(d.code)}</small></div>`)}</div>` : nothing}
${notes.length ? html`<div class="tnote"><b>Pik's packing note</b>${notes.join(" ")}</div>` : nothing}
<div class="tsfoot">${ls.length ? html`<span>${ls.map((l) => l.flight + " " + l.from + "→" + l.to).join(" · ")}</span>` : nothing}${lots.length ? html`<span>Parking now: ${lots.map((l) => l.n + " " + (l.v > 0 ? l.v : "full")).join(" · ")}</span>` : nothing}</div>
</div>`;
  }
  private dayStory(): TemplateResult {
    const d = new Date(this.now);
    const H0 = 7, H1 = 23, span = (H1 - H0) * 3600e3;
    const base = new Date(this.now); base.setHours(H0, 0, 0, 0);
    const x = (ms: number) => Math.max(0, Math.min(100, ((ms - base.getTime()) / span) * 100));
    const eod = base.getTime() + span;
    const evs = this.calEvents.filter((e) => /T/.test(e.start) && endMs(e) > base.getTime() && startMs(e) < eod);
    const lanes = (this.C.people || []).map((p) => ({ name: p.name, color: p.color, evs: evs.filter((e) => forWho(e) === p.key) }))
      .concat([{ name: "Both", color: "#5E8A5A", evs: evs.filter((e) => forWho(e) === "both") }])
      .concat(evs.some((e) => forWho(e) === "") ? [{ name: "Unassigned", color: "#A39686", evs: evs.filter((e) => forWho(e) === "") }] : []);
    const e = this.energy();
    const dry = this.groups().filter((g) => g.dry);
    // all-day reminders for today (not yet ticked off) get their own row, and count as "next up"
    const ymd = `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    const allDay = this.calEvents.filter((ev) => !/T/.test(ev.start) && ev.start <= ymd && String(ev.end || ev.start) > ymd && !this.isChecked(hkey(ev.start + ev.summary)));
    const nxT = this.calEvents.find((ev) => /T/.test(ev.start) && startMs(ev) > this.now);
    const nx = nxT || allDay[0];
    const greet = this.dayPart === "morning" ? "Good morning" : this.dayPart === "midday" ? "This afternoon" : "This evening";
    return html`<div class="story">
<div class="shead"><div class="pik p-speak">${pikArt("Pik")}</div><div style="flex: 1; min-width: 0"><div class="kicker" style="color: var(--clay)">${greet} · ${d.toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" })} · ${hmA(d)}</div><div class="h1">${this.headline()}</div></div></div>
<div class="glass">
<div class="hours"><i></i><div>${[9, 12, 15, 18, 21].map((hh) => html`<span style=${"left: " + (((hh - H0) / (H1 - H0)) * 100) + "%"}>${hh > 12 ? hh - 12 + " PM" : hh === 12 ? "12 PM" : hh + " AM"}</span>`)}</div></div>
<div class="lanes">${lanes.map((l) => html`<div class="lane"><b style=${"color: " + l.color}>${l.name}</b><div class="track" style=${"background: " + l.color + "14"}>
${l.evs.map((ev) => { const a = x(startMs(ev)), b = x(endMs(ev)); return html`<div class="ev" style=${"left: " + a + "%; width: " + Math.max(2.5, b - a) + "%; background: " + l.color}>${ev.summary}</div>`; })}
<div class="nowline" style=${"left: " + x(this.now) + "%"}></div></div></div>`)}</div>
${allDay.length ? html`<div class="allday"><span>All day</span>${allDay.map((ev) => html`<b style=${"--c: " + this.colorFor(forWho(ev))}>${ev.summary}</b>`)}</div>` : nothing}
${!evs.length && !allDay.length ? html`<div class="empty" style="padding-bottom: 0">Nothing on the calendar today. Plans you send Pik land here.</div>` : nothing}
</div>
<div class="cards4">
<div class="sc"><div class="eb">Outside</div><div class="big">${this.outTemp()}${this.hi !== null ? html` <span style="font-size: 22px; color: var(--mute)">→ ${this.hi}°</span>` : nothing}</div><div class="sub">${this.wxWord()}${this.low !== null ? ". Low " + this.low + "°" + (this.low <= 32 ? ", a freeze" : "") : ""}.</div></div>
<div class="sc"><div class="eb" style="color: var(--green)">Plants</div><div class="big">${dry.length ? dry.map((g) => g.room).join(", ") : this.groups().some((g) => g.state === "offline") ? "Sensors offline" : "Nothing due"}</div><div class="sub">${dry.length ? dry.reduce((n, g) => n + g.plants, 0) + " plants. Start with the " + dry[0].ind + "." : "All " + this.groups().length + " groups are fine."}</div></div>
<div class="sc"><div class="eb" style="color: var(--clay)">Energy</div><div class="big">${e ? e.pct + "%" : "—"}</div><div class="sub">${e ? e.main + "." : ""}</div></div>
<div class="sc"><div class="eb" style="color: var(--blue)">Next up</div><div class="big" style="font-size: 28px">${nx ? nx.summary : "Nothing planned"}</div><div class="sub">${nx ? (nx === nxT ? whenWord(nx.start) : "Today" + (allDay.length > 1 ? " · and " + (allDay.length - 1) + " more" : "")) : "Send Pik a plan and it shows up here."}</div></div>
</div></div>`;
  }

  // ---------------- illustrated pieces ----------------

  /** Today's energy totals (kWh) from the Powerwall, when configured. */
  private energyToday(): { solar: number; usage: number; imported: number; exported: number; self: number } | null {
    const t = this.C.energy_today;
    if (!t) return null;
    const v = (id?: string) => num(this.S(id));
    const solar = v(t.solar), usage = v(t.usage), imported = v(t.imported), exported = v(t.exported);
    if (solar === null || usage === null) return null;
    const self = usage > 0 && imported !== null ? Math.round(Math.max(0, Math.min(1, (usage - imported) / usage)) * 100) : 0;
    return { solar, usage, imported: imported || 0, exported: exported || 0, self };
  }

  /** Every plant with a photo, and each group's sensor plant. */
  private plantPics(): { all: Array<{ name: string; photo: string; spot: string; notes: string; group: string; room: string }>; sensor: Record<string, string> } {
    const all: Array<{ name: string; photo: string; spot: string; notes: string; group: string; room: string }> = [];
    const sensor: Record<string, string> = {};
    this.plantItems.filter((i) => i.status === "needs_action").forEach((i) => {
      const d = i.description || "";
      const f = (k: string) => { const m = new RegExp("^" + k + ":\\s*(.+)$", "m").exec(d); return m ? m[1].trim() : ""; };
      const g = f("Group"), photo = f("Photo");
      if (f("Sensor") && g) sensor[g] = photo;
      all.push({ name: i.summary.split(" · ")[0], photo, spot: [f("Room"), f("Spot")].filter(Boolean).join(", "), notes: f("Notes"), group: g, room: f("Room") });
    });
    return { all, sensor };
  }

  /** The cellar as wines (same bottle twice = one wine ×2), photo and details from each bottle's notes. */
  private wines(): Wine[] {
    const by: Record<string, Wine> = {};
    this.cellarItems.filter((i) => i.status === "needs_action").forEach((i) => {
      if (by[i.summary]) { by[i.summary].count++; return; }
      const d = i.description || "";
      const f = (k: string) => { const m = new RegExp("^" + k + ":\\s*(.+)$", "m").exec(d); return m ? m[1].trim() : ""; };
      const t = i.summary + " " + f("Grape");
      const kind: "red" | "rose" | "white" = ROSE.test(t) ? "rose" : WHITE.test(t) ? "white" : "red";
      const vm = /\b(19|20)\d\d\b/.exec(i.summary);
      by[i.summary] = { name: i.summary, producer: f("Producer"), vintage: f("Vintage") || (vm ? vm[0] : ""), region: f("Region"), grape: f("Grape"), value: parseFloat(f("Value").replace(/[^0-9.]/g, "")) || 0, image: /^https:\/\//.test(f("Image")) ? f("Image") : "", kind, count: 1 };
    });
    return Object.values(by).sort((a, b) => (a.kind === b.kind ? b.count - a.count || b.value - a.value : a.kind === "red" ? -1 : 1));
  }

  /** The bottle the screen features: the one to drink first, or a different one every few minutes. */
  private featured(ws: Wine[]): Wine | undefined {
    const df = this.drinkFirst();
    const slot = Math.floor(this.now / 240000);
    if (df && slot % 2 === 0) return ws.find((w) => w.name === df) || ws[0];
    return ws.length ? ws[slot % ws.length] : undefined;
  }

  private energyTile(e: Energy): TemplateResult {
    const t = this.energyToday();
    if (this.tsize === "S") {
      const g = e.grid;
      const src = e.out ? "bat" : e.solar > 0.1 && e.solar >= e.house ? "sun" : e.bat < -0.05 ? "bat" : "grid";
      const I = (k: string) => html`<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${k === "sun" ? svg`<circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"></path>` : k === "home" ? svg`<path d="M3 11 12 4l9 7v9H3z"></path><path d="M10 20v-5h4v5"></path>` : svg`<path d="M12 3 7 21M12 3l5 18M8.5 15h7M9.8 10h4.4M5 7h14"></path>`}</svg>`;
      const solarOn = e.solar > 0.1, buying = g !== null && g < -0.05, selling = g !== null && g > 0.05;
      const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
      const at = (hh: number) => ((hh - 6) / 15) * 100;
      return html`<button type="button" class="tile etile mini" @click=${() => this.open("energy", () => { this.sheet = "energy"; })}>
<div class="ehead"><span class="eb">${ico("solar")}Energy</span><span class=${"epill " + src}>${src === "sun" ? "On solar" : src === "bat" ? "On Powerwall" : "On grid"}</span></div>
<div class="ehero"><div class="enow"><b>${e.house.toFixed(1)}<small> kW</small></b><span>the house is using${t ? html`<em class="esun"><br>${t.solar.toFixed(1)} kWh of sun today</em>` : nothing}</span></div>
<div class="ebat">${batteryGauge(e.pct, e.bat > 0.05, 15, 38)}<span>${e.pct}%</span></div></div>
<div class="mflow">
<span class=${"mf k-sun" + (solarOn ? " on" : "")}>${I("sun")}${e.solar.toFixed(1)}</span>
<i class=${"ml k-sun" + (solarOn ? " on" : "")}></i>
<span class="mf k-home on">${I("home")}</span>
<i class=${"ml k-grid" + (buying ? " on in" : selling ? " on" : "")}></i>
<span class=${"mf k-grid" + (buying || selling ? " on" : "")}>${I("grid")}${g === null ? "down" : Math.abs(g).toFixed(1)}</span>
</div>
${t ? html`<div class="estats"><span><b>${t.solar.toFixed(1)}<small> kWh</small></b>solar today</span><span><b>${t.usage.toFixed(1)}<small> kWh</small></b>used today</span><span><b>${t.self}%</b>self-powered</span></div>` : nothing}
<div class="echart mini">${energyChart(this.hist, this.now, 300, 64, { noLoad: true, pctLine: true })}</div>
<div class="eaxis"><span style=${"left: " + at(6) + "%"}>6a</span><span style=${"left: " + at(12) + "%"}>noon</span><span style=${"left: " + at(18) + "%"}>6p</span></div></button>`;
    }
    const big = e.house.toFixed(1) + " kW";
    const lbl = "the house is using";
    return html`<button type="button" class="tile etile" @click=${() => this.open("energy", () => { this.sheet = "energy"; })}>
<div class="etop"><div style="min-width: 0"><span class="eb">${ico("solar")}Energy · live</span><div class="enum">${big} <small>${lbl}</small></div><div class="esub">${e.main}</div></div>
<div class="egauge">${batteryGauge(e.pct, e.bat > 0.05, 20, 54)}<span>${e.pct}%</span></div></div>
${t ? html`<div class="estats wide"><span><b>${t.solar.toFixed(1)}<small> kWh</small></b>solar today</span><span><b>${t.usage.toFixed(1)}<small> kWh</small></b>used today</span><span><b>${t.self}%</b>self-powered</span></div>` : nothing}
<div class="echart">${energyChart(this.hist, this.now, 300, 86, { noLoad: true, pctLine: true })}</div>
<div class="eaxis wide">${[[6, "6a"], [12, "noon"], [18, "6p"]].map(([hh, l]) => html`<span style=${"left: " + ((Number(hh) - 6) / 15) * 100 + "%"}>${l}</span>`)}</div></button>`;
  }

  /** The house in the middle, solar above, the Powerwall to the left and the grid to the right. A connector only
   *  lights up (with its arrow pointing the way power is going) when that path is actually carrying power. */
  private flowHouse(e: Energy): TemplateResult {
    const g = e.grid, gOff = e.out || g === null;
    const sun = e.solar > 0.05, chg = e.bat > 0.05, dis = e.bat < -0.05, buy = !!g && g < -0.05, sell = !!g && g > 0.05;
    const node = (cls: string, icon: string, k: string, v: string, sub: string, dim: boolean) => html`<div class=${"hn " + cls + (dim ? " dim" : "")}>${ico(icon, 20)}<span class="hk">${k}</span><b>${v}</b><span class="hs">${sub}</span></div>`;
    // dir: 1 = towards the house, -1 = away from it, 0 = idle
    const link = (cls: string, dir: number, label: string) => html`<div class=${"hl " + cls + (dir ? " on" : "")} aria-label=${label}><i></i>${dir ? html`<em class=${dir > 0 ? "in" : "out"}>›</em>` : nothing}</div>`;
    return html`<div class="hflow" role="img" aria-label=${e.main}>
${node("h-sun", "solar", "Solar", e.solar.toFixed(1) + " kW", sun ? "generating" : "resting", !sun)}
${link("l-sun", sun ? 1 : 0, sun ? "Solar into the house" : "No solar")}
${node("h-bat", "battery", "Powerwall", e.pct + "%", chg ? "charging " + e.bat.toFixed(1) + " kW" : dis ? "powering " + (-e.bat).toFixed(1) + " kW" : "standby", !chg && !dis)}
${link("l-bat", dis ? 1 : chg ? -1 : 0, dis ? "Powerwall into the house" : chg ? "Charging the Powerwall" : "Powerwall idle")}
${node("h-home", "home", "House", e.house.toFixed(1) + " kW", "using now", false)}
${link("l-grid", buy ? 1 : sell ? -1 : 0, buy ? "Buying from the grid" : sell ? "Selling to the grid" : "Grid idle")}
${node("h-grid", "grid", "Grid", gOff ? (e.out ? "Down" : "—") : Math.abs(g!).toFixed(1) + " kW", e.out ? "outage" : g === null ? "no reading" : buy ? "importing" : sell ? "exporting" : "idle", !buy && !sell)}
</div>`;
  }

  /** Sun → home ← Powerwall / grid, as live nodes with moving connectors. */
  private flowRow(e: Energy): TemplateResult {
    const node = (cls: string, icon: TemplateResult, k: string, v: string, s: string) => html`<div class=${"fnode " + cls}><span class="fi">${icon}</span><div><span class="fk">${k}</span><b>${v}</b><span class="fs2">${s}</span></div></div>`;
    const link = (on: boolean, rev: boolean, color: string) => html`<span class=${"flink" + (on ? " on" : "") + (rev ? " rev" : "")} style=${"--fc: " + color}></span>`;
    const sunI = html`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"></path></svg>`;
    const homeI = html`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9H3z"></path><path d="M10 20v-5h4v5"></path></svg>`;
    const batI = html`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="7" y="4" width="10" height="17" rx="2.5"></rect><path d="M10 2h4"></path><rect x="9.5" y=${8 + 10 * (1 - e.pct / 100)} width="5" height=${Math.max(1, 10 * (e.pct / 100))} fill="currentColor" stroke="none"></rect></svg>`;
    const gridI = html`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3 7 21M12 3l5 18M8.5 15h7M9.8 10h4.4M5 7h14"></path></svg>`;
    const g = e.grid;
    return html`<div class="flowrow">
${node("fn-sun", sunI, "Solar", e.solar.toFixed(1) + " kW", e.solar > 0.1 ? "producing" : "resting")}
${link(e.solar > 0.1, false, "#FFC861")}
${node("fn-home", homeI, "Home", e.house.toFixed(1) + " kW", "using now")}
${link(Math.abs(e.bat) > 0.05, e.bat < 0, "#8EDB9A")}
${node("fn-bat", batI, "Powerwall", e.pct + "%", e.bat > 0.05 ? "charging " + e.bat.toFixed(1) : e.bat < -0.05 ? "powering home" : "holding")}
${link(g !== null && Math.abs(g) > 0.05, !!g && g < 0, "#8FC2F0")}
${node("fn-grid", gridI, "Grid", g === null ? "Down" : Math.abs(g) < 0.05 ? "Idle" : Math.abs(g).toFixed(1) + " kW", g === null ? "outage" : g > 0.05 ? "selling" : g < -0.05 ? "buying" : "")}
</div>`;
  }

  private energyBig(e: Energy, closeBtn: boolean): TemplateResult {
    const t = this.energyToday();
    return html`<div class="ebig">
<div class="ebhead"><div style="flex: 1; min-width: 0"><div class="kicker" style="color: #9FB0C4">Energy · today</div><div class="h1" style="color: #fff; font-size: 48px">${e.main}.</div><div style="font-size: 18px; color: #C9D3DE; margin-top: 6px">${e.sub}.</div></div>
${closeBtn ? html`<button type="button" class="done" style="color: #fff" @click=${() => { this.sheet = ""; }}>Close</button>` : nothing}</div>
<div class="emid">${this.flowHouse(e)}
${t ? html`<div class="edaily col"><div><b>${t.solar.toFixed(1)}<small> kWh</small></b><span>Solar generated today</span></div><div><b>${t.usage.toFixed(1)}<small> kWh</small></b><span>Used today</span></div><div><b>${t.self}%</b><span>Self-powered today</span></div>${t.exported > 0.05 ? html`<div><b>${t.exported.toFixed(1)}<small> kWh</small></b><span>Sold back today</span></div>` : nothing}</div>
<div class="ebchart" data-mapbox="ebig">${((b) => energyChart(this.hist, this.now, b ? Math.max(300, b[0] - 16) : 1100, b ? Math.max(120, b[1] - 18) : 300, { big: true }))(this._mapBox.ebig)}
<div class="elegend"><span><i style="background: #FFC861"></i>Sun today</span><span><i class="ghost"></i>Yesterday</span><span><i class="dash"></i>House</span><span><i style="background: #8EDB9A"></i>Powerwall</span></div></div></div>` : nothing}
</div>`;
  }

  private plantsTile(): TemplateResult {
    const gs = this.groups(), dry = gs.filter((g) => g.dry);
    const total = this.plantItems.filter((p) => p.status !== "completed").length || gs.reduce((n, g) => n + (g.plants || 0), 0);
    const live = gs.filter((g) => g.live && !g.dry).sort((x, y) => (x.m - x.thr) - (y.m - y.thr));
    const next = live[0];
    const watered = (ev: Event) => this.markWatered(ev, dry);
    return html`<div class="tile ptile" role="button" tabindex="0" @click=${() => this.open("plants", () => this.openPlants())}>
<svg class="leaves" viewBox="0 0 200 200" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">${svg`<g fill="#9FD18B" fill-opacity=".07"><path d="M200 60 C150 70 120 110 130 170 C170 160 200 120 200 60Z"></path><path d="M170 200 C160 150 180 110 230 95 C235 140 215 180 170 200Z"></path><path d="M120 200 C105 165 120 130 160 120 C165 155 150 185 120 200Z"></path></g>`}</svg>
${((pl) => html`<span class="eb" style=${"position: relative; color: " + (pl.tone === "dry" ? "#FFB27A" : pl.tone === "quiet" ? "#C9D6C2" : "#A8D99A")}>${ico("plants")}${this.hy ? "Plants · " + (dry.length ? "today" : gs.length && gs.every((g) => g.state === "offline") ? "sensors offline" : gs.some((g) => g.state === "offline") ? gs.filter((g) => g.state === "offline").length + " offline" : "all reporting") : pl.text}</span>`)(this.plantsLine())}
<div class="plhead"><b>${dry.length ? "Check the " + dry.map((g) => g.room.toLowerCase()).join(" and ") + "." : gs.length && gs.every((g) => g.state === "offline") ? "The sensors aren't reporting." : "No watering due today."}</b><span>${dry.length ? (dry.length > 1 ? "Their sensors are" : "Its sensor is") + " below the watering line. Check the soil; water if it's dry." : next ? "First to check: " + next.room + "." : ""}</span></div>
<div class="prows">${gs.map((g) => html`<div class=${"prow2" + (g.dry ? " dry" : "")}><span class="pi">${plantIcon(g.room, 15, g.dry ? "#FFB27A" : "#A8D99A")}</span><span class="pn">${g.room}</span><span class="pb"><i style=${"width: " + (g.live ? Math.min(100, (g.m / 60) * 100) : 0) + "%"}></i><u style=${"left: " + Math.min(100, (g.thr / 60) * 100) + "%"}></u></span><b>${g.live ? g.m + "%" : "—"}</b></div>`)}</div><div class="pfoot"><span>${total ? total + " plants · " : ""}${dry.length ? (dry.length > 1 ? dry.length + " groups need water" : "1 group below its line") : next ? "next up: " + next.room + ", " + (next.m - next.thr) + " pts to spare" : gs.length + " groups"}</span>${dry.length && this.C.plants_quiet ? html`<button type="button" class="pwater" ?disabled=${this.cmds.busy("water")} @click=${watered}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5 C5.5 5 4 7.2 4 9.6 a4 4 0 0 0 8 0 C12 7.2 10.5 5 8 1.5Z" fill="currentColor"></path></svg>Watered</button>` : nothing}</div>${this.cmdNote("water", "dark")}</div>`;
  }

  private insideTile(): TemplateResult {
    const c = this.S(this.C.thermostat)!;
    const cur = Number(c.attributes.current_temperature), sp = Number(c.attributes.temperature);
    const act = String(c.attributes.hvac_action || "");
    const heat = act === "heating", cool = act === "cooling";
    const out = Number(this.S(this.C.weather)?.attributes.temperature);
    // a 270° dial from 50° to 85°
    const lo = 50, hi = 85, R = 34, cx = 44, cy = 44;
    const ang = (t: number) => (135 + (Math.max(lo, Math.min(hi, t)) - lo) / (hi - lo) * 270) * Math.PI / 180;
    const pt = (t: number, r = R) => [cx + r * Math.cos(ang(t)), cy + r * Math.sin(ang(t))];
    const arc = (t: number) => { const [x0, y0] = pt(lo), [x1, y1] = pt(t); const large = (t - lo) / (hi - lo) * 270 > 180 ? 1 : 0; return `M${x0} ${y0} A${R} ${R} 0 ${large} 1 ${x1} ${y1}`; };
    const nudge = (d: number) => this.setTemp(d);
    const isNum = (x: number) => isFinite(x);
    if (this.tsize === "C") return html`<div class=${"tile itile compact" + (heat ? " heat" : cool ? " cool" : "")}>
<span class="eb">${ico("inside")}Inside${heat ? " · heating" : cool ? " · cooling" : ""}</span>
<div class="crow"><button type="button" class="nudge" aria-label="Cooler" @click=${() => nudge(-0.5)}>−</button>
<button type="button" class="cnum" @click=${() => this.open("inside", () => this.moreInfo(this.C.thermostat!))} aria-label="Thermostat">${isNum(cur) ? Math.round(cur) + "°" : "—"}</button>
<button type="button" class="nudge" aria-label="Warmer" @click=${() => nudge(0.5)}>+</button></div>
<div class="isub">${heat ? "Heating to " + sp + "°" : cool ? "Cooling to " + sp + "°" : isNum(sp) ? "Set to " + sp + "°" : ""}</div>
</div>`;
    return html`<div class=${"tile itile" + (heat ? " heat" : cool ? " cool" : "")}>
<span class="eb">${ico("inside")}Inside${heat ? " · heating" : cool ? " · cooling" : ""}</span>
<div class="dialrow">
<button type="button" class="nudge" aria-label="Cooler" @click=${() => nudge(-0.5)}>−</button>
<button type="button" class="dialbtn" @click=${() => this.open("inside", () => this.moreInfo(this.C.thermostat!))} aria-label="Thermostat">
<svg width="118" height="118" viewBox="0 0 88 88" aria-hidden="true">${svg`
<defs><linearGradient id="ig1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7FB2D9"></stop><stop offset=".55" stop-color="#F0B25E"></stop><stop offset="1" stop-color="#E0643A"></stop></linearGradient></defs>
<path d=${arc(hi)} fill="none" stroke="rgba(255,255,255,.12)" stroke-width="7" stroke-linecap="round"></path>
${isNum(cur) ? svg`<path d=${arc(cur)} fill="none" stroke="url(#ig1)" stroke-width="7" stroke-linecap="round"></path>` : nothing}
${isNum(sp) ? svg`<circle cx=${pt(sp)[0]} cy=${pt(sp)[1]} r="5.5" fill="#fff" stroke="#1B2130" stroke-width="2"></circle>` : nothing}
${heat ? svg`<path d="M44 64 c-5 0 -8 -3 -8 -7 c0 -4 4 -6 5 -10 c3 3 2 5 2 6 c1 -1 2 -3 2 -5 c4 3 7 6 7 9 c0 4 -3 7 -8 7z" fill="#E0643A" transform="translate(8.8 17) scale(.8)"><animate attributeName="opacity" values="1;.6;1" dur="1.2s" repeatCount="indefinite"></animate></path>` : cool ? svg`<path d="M44 52 v16 M37 56 l14 8 M37 64 l14 -8" stroke="#5E95C2" stroke-width="2" stroke-linecap="round"></path>` : nothing}`}</svg>
<span class="dialnum">${isNum(cur) ? Math.round(cur) + "°" : "—"}</span></button>
<button type="button" class="nudge" aria-label="Warmer" @click=${() => nudge(0.5)}>+</button>
</div>
<div class="isub">${heat ? "Heating to " + sp + "°" : cool ? "Cooling to " + sp + "°" : isNum(sp) ? "Set to " + sp + "°" : ""}${isNum(out) ? " · " + Math.round(out) + "° out" : ""}</div>
</div>`;
  }

  /** Now playing: the album art fills the tile, title and artist over it, a progress line with times, and back, play and next. Tap the art for volume and the rest. */
  private musicTile(): TemplateResult {
    const id = this.C.echo!.media_player!;
    const mp = this.S(id)!;
    const a = mp.attributes;
    const playing = mp.state === "playing", on = playing || mp.state === "paused";
    const art = on && a.entity_picture ? String(a.entity_picture) : "";
    if (!on && Date.now() - this._lastAt > 600000) { this._lastAt = Date.now(); void this.loadLast(id); }
    const scr = id === SCREEN_MEDIA && !!this.C.screen_media;
    // what's playing on the screen becomes "last played" the moment it stops
    if (scr && on && a.media_title) { const t = String(a.media_title).replace(/\s*\[explicit\]/i, ""); if (!this.lastPlayed || this.lastPlayed.title !== t) this.lastPlayed = { title: t, artist: String(a.media_artist || ""), album: String(a.media_album_name || "").replace(/\s*\[explicit\]/i, "") }; }
    const last = !on && (this.C.music_device || scr) ? this.lastPlayed : null;
    if (playing && art && a.media_title) this.keepArt(String(a.media_title).replace(/\s*\[explicit\]/i, ""), art);
    const dur = Number(a.media_duration), pos = Number(a.media_position), upd = Date.parse(String(a.media_position_updated_at || ""));
    const at = isFinite(pos) ? pos + (playing && isFinite(upd) ? (this.now - upd) / 1000 : 0) : NaN;
    const frac = isFinite(dur) && dur > 0 && isFinite(at) ? Math.min(1, at / dur) : 0;
    const mmss = (x: number) => Math.floor(x / 60) + ":" + p2(Math.floor(x % 60));
    const go = (svc: string) => this.mediaCmd(svc as "media_play");
    const vinyl = html`<svg class="mvinyl" viewBox="0 0 54 54" aria-hidden="true">${svg`<circle cx="27" cy="27" r="26" fill="#14111C"></circle>${[23, 20, 17, 14].map((r) => svg`<circle cx="27" cy="27" r=${r} fill="none" stroke="#fff" stroke-opacity=".07"></circle>`)}<circle cx="27" cy="27" r="8" fill="#C4703E"></circle><circle cx="27" cy="27" r="1.6" fill="#14111C"></circle><path d="M9 17 A20 20 0 0 1 21 7" stroke="#fff" stroke-opacity=".2" stroke-width="2" fill="none"></path>`}</svg>`;
    const icon = (k: string) => k === "prev" ? html`<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M12 1 L4 7 L12 13 Z" fill="currentColor"></path><rect x="1.5" y="1" width="2" height="12" fill="currentColor"></rect></svg>`
      : k === "next" ? html`<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 1 L10 7 L2 13 Z" fill="currentColor"></path><rect x="10.5" y="1" width="2" height="12" fill="currentColor"></rect></svg>`
      : k === "pause" ? html`<svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" fill="currentColor"></rect><rect x="8.5" y="1" width="3.5" height="12" fill="currentColor"></rect></svg>`
      : html`<svg width="18" height="18" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1 L12 7 L3 13 Z" fill="currentColor"></path></svg>`;
    if (!on) {
      const la = last ? this.artFor(last.title, last.artist) : "";
      let hue = 280; for (const ch of last ? last.title + last.artist : "") hue = (hue * 31 + ch.charCodeAt(0)) % 360;
      const rid = "rec" + hue;
      const sleeve = html`<span class="mrec" aria-hidden="true"><svg viewBox="0 0 100 100">${svg`<defs><radialGradient id=${rid + "d"} cx="50%" cy="50%" r="50%"><stop offset=".3" stop-color="#26232B"></stop><stop offset="1" stop-color="#0C0B0F"></stop></radialGradient><linearGradient id=${rid + "s"} x1="0" y1="0" x2="1" y2="1"><stop offset=".25" stop-color="#fff" stop-opacity="0"></stop><stop offset=".5" stop-color="#fff" stop-opacity=".16"></stop><stop offset=".75" stop-color="#fff" stop-opacity="0"></stop></linearGradient><radialGradient id=${rid + "l"} cx="40%" cy="35%" r="70%"><stop offset="0" stop-color=${"hsl(" + hue + " 70% 68%)"}></stop><stop offset="1" stop-color=${"hsl(" + hue + " 55% 42%)"}></stop></radialGradient></defs>
<circle cx="50" cy="50" r="49" fill=${"url(#" + rid + "d)"}></circle>${[45, 41, 37, 33, 29, 25].map((r) => svg`<circle cx="50" cy="50" r=${r} fill="none" stroke="#fff" stroke-opacity=".06" stroke-width=".6"></circle>`)}
<circle cx="50" cy="50" r="49" fill=${"url(#" + rid + "s)"}></circle><circle cx="50" cy="50" r="17" fill=${"url(#" + rid + "l)"}></circle><circle cx="50" cy="50" r="11.5" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width=".6"></circle><circle cx="50" cy="50" r="2.4" fill="#0C0B0F"></circle>`}</svg></span>`;
      return html`<div class=${"tile mtile idle" + (la ? " hasart" : " noart")} style=${"--mh: " + hue}>
${la ? html`<img class="mfull" src=${la} alt="" referrerpolicy="no-referrer"><span class="mshade" aria-hidden="true"></span>` : nothing}
<div class="mhead"><span class="eb">${ico("music")}${last ? "Recently played" : "Music"}</span></div>
<button type="button" class="mmeta mrow2" @click=${() => this.open("music", () => (scr ? (last ? this.openStory("nowplaying") : this.openApp(this.C.screen_media!.music)) : this.moreInfo(id)))} aria-label=${scr ? (last ? "Last played: " + last.title : "Amazon Music") : "Volume and more"}>
${last ? html`<span class="mart2" aria-hidden="true">${sleeve}${la ? html`<img class="mcov" src=${la} alt="" referrerpolicy="no-referrer">` : html`<span class="mcov mtype"><b>${last.title}</b><i>${last.artist}</i></span>`}</span>` : sleeve}<span class="mtxt"><span class="mtitle">${last ? last.title : "Nothing on"}</span>
<span class=${"msub" + (last ? "" : " wrap")}>${last ? last.artist : this.C.music_device ? "Pick something to start on the Echo" : scr ? "Amazon Music" : "Say “Hey Luna, play…”"}</span></span></button>
${scr && last ? html`<div class="midle"><button type="button" class="magain" @click=${() => this.screenPlay()}><span class="mplay" aria-hidden="true"><svg width="10" height="11" viewBox="0 0 10 11"><path d="M1.5 1.2 L9 5.5 L1.5 9.8 Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg></span>Play</button></div>` : nothing}
${this.C.music_device ? html`<div class="midle">${last ? html`<button type="button" class="magain" @click=${() => this.playAgain(last)}><span class="mplay" aria-hidden="true"><svg width="10" height="11" viewBox="0 0 10 11"><path d="M1.5 1.2 L9 5.5 L1.5 9.8 Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"></path></svg></span>Play again</button>` : nothing}
<div class="mpicks">${this.musicPicks().map((p) => html`<button type="button" class="mpick" @click=${() => this.playPick(p)}>${p.label}</button>`)}</div></div>` : nothing}
</div>`;
    }
    return html`<div class=${"tile mtile" + (playing ? " playing" : "") + (art ? " hasart" : " noart")}>
${art ? html`<img class="mfull" src=${art} alt=""><span class="mshade" aria-hidden="true"></span>` : vinyl}
<div class="mhead"><span class="eb">${playing ? "Playing" : "Paused"}</span>${playing ? html`<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>` : nothing}</div>
<button type="button" class="mmeta" @click=${() => this.open("music", () => (id === SCREEN_MEDIA ? this.openStory("nowplaying") : this.moreInfo(id)))} title=${[a.media_title, a.media_artist, a.media_album_name].filter(Boolean).join(" · ")} aria-label=${[a.media_title, a.media_artist].filter(Boolean).join(" by ") + ". Volume, full details and more"}>
<div class="mtitle">${String(a.media_title || a.media_artist || "Something good")}</div>
<div class="msub">${String(a.media_artist || a.app_name || "")}</div></button>
${on ? html`<div class="mprog"><div class="mbar2"><i style=${"width: " + frac * 100 + "%"}></i></div>${isFinite(at) && isFinite(dur) && dur > 0 ? html`<div class="mtimes"><span>${mmss(at)}</span><span>−${mmss(Math.max(0, dur - at))}</span></div>` : nothing}</div>
<div class="mctl"><button type="button" class="rb" aria-label="Previous" @click=${() => go("media_previous_track")}>${icon("prev")}</button>
<button type="button" class="rb ink big" aria-label=${playing ? "Pause" : "Play"} aria-busy=${this.cmds.busy("music") ? "true" : "false"} @click=${() => go(playing ? "media_pause" : "media_play")}>${icon(playing ? "pause" : "play")}</button>
<button type="button" class="rb" aria-label="Next" @click=${() => go("media_next_track")}>${icon("next")}</button></div>` : nothing}
${this.cmdNote("music", "dark mus")}
</div>`;
  }


  /** Quick picks for the idle music tile: yours from the config, otherwise ones that fit the moment. */
  private musicPicks(): Array<{ label: string; say: string }> {
    if (this.C.music_picks && this.C.music_picks.length) return this.C.music_picks.slice(0, 4);
    const hol = this.holiday();
    const p = this.dayPart;
    const base = p === "morning" ? [["Coffee", "morning coffee jazz"], ["Top hits", "today's top hits"]]
      : p === "midday" ? [["Cooking", "upbeat cooking music"], ["Top hits", "today's top hits"]]
      : p === "evening" ? [["Jazz", "dinner jazz"], ["Soul", "classic soul"]]
      : [["Wind down", "relaxing evening music"], ["Rain", "rain sounds"]];
    const picks = (hol ? [["Holiday", hol.name.toLowerCase() + " dinner music"], ["Cooking", "upbeat cooking music"]] : []).concat(base, [["Chill", "chill music"], ["Throwbacks", "throwback hits"]]);
    const seen = new Set<string>();
    return picks.filter(([l]) => (seen.has(l) ? false : (seen.add(l), true))).slice(0, 4).map(([label, say]) => ({ label, say }));
  }
  /** The last thing the Echo played, from the history (Alexa clears it once it goes idle). */
  private async loadLast(id: string): Promise<void> {
    if (!this.H.callWS) return;
    try {
      // the kitchen screen's apps keep their songs in the Media session sensor, one attribute per app
      const scr = id === SCREEN_MEDIA ? this.C.screen_media : undefined;
      const hid = scr ? scr.session : id;
      const tk = scr ? "title_" + scr.music : "media_title", ak = scr ? "artist_" + scr.music : "media_artist", bk = scr ? "album_" + scr.music : "media_album_name";
      const r = await this.H.callWS<Record<string, Array<{ s: string; a?: Record<string, unknown> }>>>({ type: "history/history_during_period", start_time: new Date(Date.now() - (scr ? 14 : 4) * 864e5).toISOString(), entity_ids: [hid], minimal_response: false, no_attributes: false, significant_changes_only: false });
      let at: Record<string, unknown> = {}, found: { title: string; artist: string; album?: string } | null = null;
      const ok = (v: unknown) => !!v && v !== "null";
      for (const x of r[hid] || []) { if (x.a) at = x.a; if (ok(at[tk])) found = { title: String(at[tk]).replace(/\s*\[explicit\]/i, ""), artist: ok(at[ak]) ? String(at[ak]) : "", album: ok(at[bk]) ? String(at[bk]).replace(/\s*\[explicit\]/i, "") : "" }; }
      if (found || !this.lastPlayed) this.lastPlayed = found;
      this.requestUpdate();
    } catch { /* history not available */ }
  }
  /** Album art for the last thing played: kept on this screen while it plays (the Echo drops it once idle). */
  private keepArt(title: string, url: string): void {
    if (this._artFor === title) return;
    this._artFor = title;
    fetch(url).then((r) => (r.ok ? r.blob() : Promise.reject(r.status))).then((b) => new Promise<string>((res) => { const fr = new FileReader(); fr.onload = () => res(String(fr.result)); fr.readAsDataURL(b); }))
      .then((d) => { if (d.length < 400000) { try { localStorage.setItem("pik_last_art", JSON.stringify({ title, d })); } catch { /* storage full or off */ } } })
      .catch(() => { this._artFor = ""; });
  }
  private artFor(title: string, artist = "", album = ""): string {
    try { const j = JSON.parse(localStorage.getItem("pik_last_art") || "null") as { title: string; d: string } | null; if (j && j.title === title) return j.d; } catch { /* no storage */ }
    try { const m = JSON.parse(localStorage.getItem("pik_cover_urls2") || "{}") as Record<string, string>; if (m[title + "|" + artist]) return m[title + "|" + artist]; } catch { /* no storage */ }
    if (this._lookFor !== title || Date.now() - this._lookAt > 600000) { this._lookFor = title; this._lookAt = Date.now(); void this.lookUpArt(title, artist, album); }
    return this._lookArt && this._lookArt.title === title ? this._lookArt.url : "";
  }
  private foundArt(title: string, artist: string, url: string): void {
    this._lookArt = { title, url };
    try { const m = JSON.parse(localStorage.getItem("pik_cover_urls2") || "{}") as Record<string, string>; m[title + "|" + artist] = url; localStorage.setItem("pik_cover_urls2", JSON.stringify(m)); } catch { /* no storage */ }
    this.requestUpdate();
  }
  /** No saved art: ask Apple's public music search for that exact song and artist (nothing shown unless both match). */
  private async lookUpArt(title: string, artist: string, album = ""): Promise<void> {
    if (!artist) return;
    const norm = (x: string) => x.toLowerCase().replace(/\s*[([].*?[)\]]/g, "").replace(/[^a-z0-9]+/g, " ").trim();
    const want = norm(title), who = norm(artist);
    try {
      const q = 'recording:"' + title.replace(/["\\]/g, " ") + '" AND artist:"' + artist.replace(/["\\]/g, " ") + '"';
      let resp: Response | null = null;
      for (let i = 0; i < 4; i++) { resp = await fetch("https://musicbrainz.org/ws/2/recording?fmt=json&limit=8&query=" + encodeURIComponent(q)); if (resp.status !== 503) break; await new Promise((r) => setTimeout(r, 1500 + i * 1500)); }
      const mb = await resp!.json() as { recordings?: Array<{ title?: string; "artist-credit"?: Array<{ name?: string }>; releases?: Array<{ title?: string; "release-group"?: { id?: string; "primary-type"?: string; "secondary-types"?: string[] } }> }> };
      // the song's own album first (the one the app reports), then studio albums and singles; compilations last
      const alb = norm(album);
      const rank = (rel: { title?: string; "release-group"?: { "primary-type"?: string; "secondary-types"?: string[] } }) => { const g = rel["release-group"] || {}; return (alb && norm(rel.title || "") === alb ? 0 : 10) + ((g["secondary-types"] || []).length ? 5 : 0) + (g["primary-type"] === "Album" ? 0 : g["primary-type"] === "Single" ? 1 : 2); };
      const cands = (mb.recordings || []).filter((rec) => norm(rec.title || "") === want && norm((rec["artist-credit"] || []).map((c) => c.name || "").join(" ")).includes(who))
        .flatMap((rec) => rec.releases || []).sort((x, y) => rank(x) - rank(y));
      const seen = new Set<string>();
      for (const rel of cands) {
        const rg = rel["release-group"] && rel["release-group"].id;
        if (!rg || seen.has(rg)) continue;
        seen.add(rg); if (seen.size > 6) break;
        const ok = await fetch("https://coverartarchive.org/release-group/" + rg + "/front-250").then((x) => x.ok).catch(() => false);
        if (ok) { this.foundArt(title, artist, "https://coverartarchive.org/release-group/" + rg + "/front-500"); return; }
      }
    } catch { /* try Apple next */ }
    for (const q of [artist + " " + title, title]) {
      try {
        const r = await fetch("https://itunes.apple.com/search?entity=song&limit=25&term=" + encodeURIComponent(q)).then((x) => x.json()) as { results?: Array<{ trackName?: string; artistName?: string; artworkUrl100?: string; collectionName?: string; collectionArtistName?: string }> };
        const alb = norm(album);
        const hits = (r.results || []).filter((x) => norm(x.trackName || "") === want && norm(x.artistName || "").includes(who) && x.artworkUrl100)
          .sort((x, y) => ((alb && norm(x.collectionName || "") === alb ? 0 : 10) + (x.collectionArtistName ? 5 : 0)) - ((alb && norm(y.collectionName || "") === alb ? 0 : 10) + (y.collectionArtistName ? 5 : 0)));
        const hit = hits[0];
        if (hit) { this.foundArt(title, artist, hit.artworkUrl100!.replace("100x100bb", "600x600bb")); return; }
      } catch { return; }
    }
  }
  private playAgain(l: { title: string; artist: string }): void {
    if (!this.C.music_device) return;
    this.log("music", "open");
    const say = l.title + (l.artist ? " by " + l.artist : "");
    this.askEcho(say);
  }
  /** "Play …" goes to the Echo as a voice command; it only counts as done once the Echo reports it's playing something new. */
  private askEcho(say: string): void {
    const id = this.C.echo && this.C.echo.media_player;
    const before = id ? String(this.S(id)?.attributes.media_title || "") + "|" + this.S(id)?.state : "";
    this.cmds.run("music", {
      doing: "Asking the Echo to play " + say, fail: "Couldn't ask the Echo", ok: "Playing on the Echo", device: "the Echo", timeout: 30000, slowAfter: 4000,
      call: () => this.H.callService("alexa_devices", "send_text_command", { device_id: this.C.music_device, text_command: "play " + say }),
      confirm: id ? () => { const e = this.S(id); return !!e && e.state === "playing" && String(e.attributes.media_title || "") + "|" + e.state !== before; } : undefined,
      now: id ? () => { const e = this.S(id); return e ? "The Echo reports " + (e.state === "playing" ? "it's still playing " + String(e.attributes.media_title || "the same thing") : e.state) : ""; } : undefined,
    });
  }
  private playPick(p: { label: string; say: string }): void {
    if (!this.C.music_device) return;
    this.log("music", "open");
    this.askEcho(p.say);
  }

  private smokeTile(): TemplateResult {
    const sm = this.C.smoke!;
    const ps = sm.probes.map((id, i) => {
      const e = this.S(id);
      const v = e ? parseFloat(e.state) : NaN;
      const at = (e?.attributes || {}) as Record<string, unknown>;
      const food = String(at.food || this.S("input_text.smoke_probe_" + (i + 1) + "_food")?.state || "");
      return { v, food: food && !["unknown", "unavailable"].includes(food) ? food : "Probe " + (i + 1), kind: String(at.kind || "food"), target: Number(at.target) || 0 };
    }).filter((p) => isFinite(p.v));
    const pit = ps.find((p) => p.kind === "smoker");
    const foods = ps.filter((p) => p.kind !== "smoker");
    const st = this.S("input_datetime.smoke_started");
    const ts = st ? Number(st.attributes.timestamp) : NaN;
    const since = isFinite(ts) && ts > 0 ? ts * 1000 : st && st.state && !["unknown", "unavailable"].includes(st.state) ? Date.parse(st.state.replace(" ", "T")) : NaN;
    const mins = isFinite(since) ? Math.max(0, Math.round((this.now - since) / 60000)) : NaN;
    const elapsed = isFinite(mins) ? (mins >= 60 ? Math.floor(mins / 60) + "h " + (mins % 60) + "m" : mins + "m") : "";
    return html`<button type="button" class="tile stile" @click=${() => this.open("smoker", () => sm.path && this.navigate(sm.path))}>
<svg class="wisps" viewBox="0 0 200 200" preserveAspectRatio="none" aria-hidden="true">${svg`${[30, 90, 150].map((x, i) => svg`<path d=${`M${x} 210 C${x - 20} 160 ${x + 25} 120 ${x} 70 C${x - 15} 40 ${x + 10} 20 ${x} -10`} fill="none" stroke="#fff" stroke-width=${10 - i * 2} stroke-linecap="round" class=${"wisp w" + i}></path>`)}`}</svg>
<div class="shead2"><span class="eb">Smoker${elapsed ? " · " + elapsed : ""}</span>${pit ? html`<span class="pit" title=${pit.target ? "Smoker set to " + pit.target + "°" : "Smoker"}>${Math.round(pit.v)}° pit</span>` : nothing}</div>
<div class="probes">${foods.length ? foods.slice(0, 3).map((p) => {
      const frac = p.target ? Math.max(0, Math.min(1, (p.v - 40) / (p.target - 40))) : 0;
      const done = p.target > 0 && p.v >= p.target;
      return html`<div class=${"probe" + (done ? " done" : "")}><div class="pl"><span>${p.food}</span><b>${Math.round(p.v)}°</b></div>
${p.target ? html`<div class="pbar"><i style=${"width: " + frac * 100 + "%"}></i></div><div class="pt">${done ? "Done · pull it" : "to " + p.target + "°"}</div>` : nothing}</div>`;
    }) : html`<div class="isub" style="color: #D9CBBE; text-align: left; white-space: normal">${pit ? "Smoker's heating. Plug a probe into the turkey and it shows up here." : "Waiting for the Inkbird"}</div>`}</div></button>`;
  }

  private timersTile(ts: PoolTimer[]): TemplateResult {
    const ring = (t: PoolTimer) => {
      const left = Math.max(0, t.end - this.now);
      const f = t.rang ? 1 : t.total > 0 ? Math.min(1, left / t.total) : 0;
      const r = 20, c = 2 * Math.PI * r;
      return html`<svg width="50" height="50" viewBox="0 0 50 50" aria-hidden="true">${svg`<circle cx="25" cy="25" r=${r} fill="none" stroke="rgba(255,255,255,.12)" stroke-width="5"></circle><circle cx="25" cy="25" r=${r} fill="none" stroke=${t.rang ? "#FF9C6B" : "#F0B25E"} stroke-width="5" stroke-linecap="round" stroke-dasharray=${`${c * f} ${c}`} transform="rotate(-90 25 25)"></circle>`}</svg>`;
    };
    return html`<div class="tile ttile"><span class="eb">Timers · ${ts.length}</span>
<div class="trings">${ts.slice(0, 3).map((t) => html`<button type="button" class=${"tring" + (t.rang ? " rang" : "")} @click=${() => { this.act("g:timer", "Stopping the " + t.label + " timer", "Timer stopped", "script", "kitchen_timer_stop", { slot: t.id }); this.flash(t.label + (t.rang ? ": got it." : " timer stopped.")); }} aria-label=${t.label + (t.rang ? ", done. Dismiss" : ". Stop")}>
${ring(t)}<div class="tl"><b>${t.rang ? "Done" : this.left(t)}</b><span>${t.label}</span></div></button>`)}</div></div>`;
  }

  private cellarTile(): TemplateResult {
    const all = this.wines();
    const n = all.reduce((a, w) => a + w.count, 0);
    const dfi = this.drinkFirstInfo();
    const df = dfi ? dfi.name : "";
    const ws = all.filter((w) => w.name === df).concat(all.filter((w) => w.name !== df));
    return this.cellarFeature(ws, n, df, dfi);
  }

  /** The cellar tile: the bottle to drink first, big in a lit arch, with the cellar in numbers beside it. */
  private cellarFeature(ws: Wine[], n: number, df: string, dfi: { name: string; by: number; past: boolean } | null): TemplateResult {
    const go = () => this.open("cellar", () => this.C.cellar && this.C.cellar.path && this.navigate(this.C.cellar.path));
    const value = ws.reduce((a, w) => a + w.value * w.count, 0);
    const why = dfi ? (dfi.past ? "past its best" : dfi.by ? "best by " + dfi.by : "") : "";
    const short = (x: string) => x.replace(/^(19|20)\d\d\s+/, "");
    const photo = (w: Wine, cls: string) => w.image ? html`<img class=${cls} src=${w.image} alt="" referrerpolicy="no-referrer" style=${bottleCrop(w.image)}>` : html`<span class=${cls + " drawn"}>${bottleArt(w, 120)}</span>`;
    const f = ws[0];
    const kinds = (["red", "rose", "white"] as const).map((k) => ({ k, c: ws.filter((w) => w.kind === k).reduce((a, w) => a + w.count, 0) })).filter((x) => x.c);
    return html`<button type="button" class="tile wall vc" @click=${go}>
<div class="varch">${f ? photo(f, "vimg") : nothing}</div>
<div class="vside"><span class="eb">${ico("cellar")}${df ? "Open this one soon" : "From the cellar"}</span>
<div class="vname">${f ? short(f.name) : "The cellar"}</div>
<div class="vwhy">${[why, f && f.value ? "$" + Math.round(f.value) : ""].filter(Boolean).join(" · ")}</div>
<div class="vbar">${kinds.map((x) => html`<i class=${x.k} style=${"flex: " + x.c}></i>`)}</div>
<div class="vkeys">${kinds.map((x) => html`<span><b class=${"vdot " + x.k}></b>${x.c} ${x.k === "rose" ? "rosé" : x.k}</span>`)}</div>
<div class="vtot">${n} bottles${value ? " · $" + Math.round(value).toLocaleString() : ""}</div></div></button>`;
  }

  private tripTile(): TemplateResult {
    const t = this.trip()!;
    const lots = ((this.C.airport && this.C.airport.lots) || []).map((l) => ({ n: l.short || l.name, v: num(this.S(l.entity)) })).filter((x) => x.v !== null) as Array<{ n: string; v: number }>;
    const leave = new Date(t.leave || t.dep - 3600e3);
    const wx = this.tripWx(t).filter((w) => w.ready);
    const { ls, strip } = this.route(t);
    const open = lots.filter((l) => l.v > 0).slice(0, 2);
    const park = !lots.length ? "" : open.length ? "Parking now: " + open.map((l) => l.n + " " + l.v).join(" · ") : "Airport parking is full";
    return html`<button type="button" class="tile trtile" @click=${() => this.openStory("trip")}>
<div class="hhead"><span class="eb">${ico("trip")}Flight · ${whenWord(t.e.start, this.now)}</span>${t.delays.length ? html`<span class="tchip">${(this.C.airport && this.C.airport.name) || "Airport"}: ${t.delays[0].toLowerCase()}</span>` : nothing}</div>
<div class="tleave">Leave at ${hmA(leave)}</div>
<div class="sub">One hour before takeoff${this.hy && this.tsize === "L" ? " · " + new Date(t.dep).toLocaleDateString([], { weekday: "long", month: "short", day: "numeric" }) : ""}${t.drive ? " · " + t.drive + " drive now" : ""}</div>
${strip}
${t.change ? html`<div class="tchg">${t.change.title}</div>` : nothing}
${this.hy && this.tsize !== "L" ? ((pn) => (pn.length ? html`<div class="tpack"><b>Pik's packing note</b>${pn.join(" ")}</div>` : nothing))(this.packNotes(t)) : nothing}
${wx.length && this.tsize !== "L" && !(this.hy && this.packNotes(t).length) ? html`<div class="twx">${wx.map((w) => html`<span class=${rough(w.code ?? 0) ? "rough" : ""}><b>${w.s.city}${w.s.final ? "" : " · layover"}</b>${w.temp ?? w.hi}° ${wmoWord(w.code ?? 0).toLowerCase()}</span>`)}</div>` : nothing}
${wx.length && this.tsize === "L" ? ((fin) => html`<div class="twxl">${wx.map((w) => html`<div class=${"twxs" + (rough(w.code ?? 0) ? " rough" : "")}><span class="eb">${this.hy ? w.s.city + (w.s.final ? " arrival" : " layover") : html`${w.s.final ? "Landing in" : "Connecting in"} ${w.s.city}${w.s.at ? " · " + w.s.at : ""}`}</span>
<div class="twxt">${w.temp ?? w.hi}°<small>${wmoWord(w.code ?? 0)}</small></div><div class="twxhl">High ${w.hi}° · low ${w.lo}°${(w.rain ?? 0) >= 30 ? " · " + w.rain + "% rain/snow" : ""}</div></div>`)}
${((pn) => (pn.length ? html`<div class="tpack"><b>Pik's packing note</b>${pn.join(" ")}</div>` : nothing))(this.packNotes(t))}
${fin ? html`<span class="eb twxdl">${wx[wx.length - 1].s.city}, the next five days</span><div class="twxd">${fin.days.filter((d) => d.date >= wx[0].date).slice(0, 5).map((d) => html`<span><i>${new Date(d.date + "T12:00:00").toLocaleDateString([], { weekday: "short" })}</i><b>${d.hi}°</b><small>${d.lo}°</small></span>`)}</div>` : nothing}</div>`)(destWx(wx[wx.length - 1].s.code)) : nothing}
<div class="tfoot">${ls.length ? html`<span>${ls.map((l) => l.flight).join(" · ")}</span>` : nothing}${park ? html`<span>${park}</span>` : nothing}</div>
</button>`;
  }
  private deliveriesTile(): TemplateResult {
    const ds = this.deliveries();
    return html`<div class="tile dtile"><span class="eb">On the way${ds.length > 1 ? " · " + ds.length : ""}</span>
${ds.map((f) => html`<div class="drow"><b>${f.title}</b>${f.detail ? html`<span class="dsub">${f.detail}</span>` : nothing}
<div class="dbtn">${f.open ? html`<button type="button" class="pill sun" @click=${() => { this.log("deliveries", "open"); window.open(f.open, "_blank", "noopener"); }}>Live map</button>` : nothing}<button type="button" class="pill ghost" @click=${() => { this.log("deliveries", "tap"); f.done(); this.flash("Okay, cleared."); }}>Got it</button></div></div>`)}</div>`;
  }
  private outsideTile(): TemplateResult {
    const xs = this.outside();
    const top = xs[0];
    const d = new Date(this.now), day = p2(d.getMonth() + 1) + p2(d.getDate());
    const spots = top.spots || [];
    const keys = spots.map((_, i) => "f" + day + i);
    const left = keys.filter((k) => !this.isChecked(k)).length;
    return html`<div class=${"tile otile " + top.kind}><span class="eb">${top.eb}</span>
<div class="big">${top.big}</div>${top.line ? html`<div class="sub">${top.line}</div>` : nothing}
${spots.length ? html`<div class="olbl">${left ? "Cover or bring in" : "All covered ✓"}</div><div class="ochk">${spots.map((sp, i) => html`<button type="button" class=${"ock" + (this.isChecked(keys[i]) ? " on" : "") + (this.cmds.busy("ck:" + keys[i]) ? " pend" : "")} aria-pressed=${this.isChecked(keys[i]) ? "true" : "false"} @click=${() => this.toggleCheck(keys[i])}><span class="box" aria-hidden="true"></span><span class="otx" title=${sp}>${sp.replace(/\s*\(.*?\)/g, "")}</span></button>`)}</div>` : nothing}
${xs.slice(1, 3).map((x) => html`<div class="oxtra"><b>${x.eb}:</b> ${x.big}</div>`)}</div>`;
  }
  private dinnersTile(): TemplateResult {
    const ds = this.dinners();
    const tonight = ds.find((d) => this.dayWord(d.day) === "Tonight");
    const tmrw = ds.find((d) => this.dayWord(d.day) === "Tomorrow");
    const prep = tmrw && /thaw|soak|marinat|brine|overnight|defrost/i.test(tmrw.notes) ? tmrw.notes : "";
    const rest = ds.filter((d) => d !== tonight).slice(0, prep ? 2 : 3);
    return html`<div class="tile ditile"><span class="eb">Dinners this week</span>
${tonight ? html`<button type="button" class="dtonight" @click=${() => { this.log("dinners", "open"); if (tonight.url) window.open(tonight.url, "_blank", "noopener"); else this.flash(tonight.title + (tonight.notes ? " · " + tonight.notes : "")); }}><span>Tonight</span><b>${tonight.title}</b>${tonight.url ? html`<i>Recipe ›</i>` : nothing}</button>`
      : html`<div class="dtonight none"><span>Tonight</span><b>Nothing planned</b></div>`}
${prep ? html`<div class="dprep">For tomorrow: ${prep}</div>` : nothing}
<div class="dlist">${rest.map((d) => html`<span><i>${this.dayWord(d.day)}</i>${d.title}</span>`)}</div></div>`;
  }
  /** Pik's weekly note, as a line in Pik's own bubble (Sunday and Monday); tap for the full week. */
  private weekNote(): TemplateResult | typeof nothing {
    const w = this.week();
    const wd = new Date(this.now).getDay();
    if (!w || !(wd === 0 || wd === 1)) return nothing;
    // the hybrid home already shows the week's headline in its own card: here, just the way in
    if (this.hy) return html`<button type="button" class="wknote wklink" @click=${() => this.openWeekStory()}><b>View the week</b><i aria-hidden="true">›</i></button>`;
    return html`<button type="button" class="wknote" @click=${() => this.openWeekStory()}><span>This week</span><b>${w.head}</b><i aria-hidden="true">›</i></button>`;
  }
  /** The week at the house, as a small household newspaper: Pik's headline, the next seven days as a strip,
   *  and a few highlights built from real data (calendar, the Reno forecast, the house right now). */
  private weekStory(): TemplateResult {
    const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
    // before Sunday's note from Pik exists, the week still opens: a plain headline from the calendar
    const n7 = this.calEvents.filter((e) => (/T/.test(e.start) ? startMs(e) : Date.parse(e.start + "T12:00:00")) < d0.getTime() + 7 * 864e5).length;
    const w = this.week() || { head: n7 ? (n7 === 1 ? "One plan this week." : n7 + " plans this week.") : "A quiet week ahead.", lines: [] as string[] };
    const ymd = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    const days = [...Array(7)].map((_, i) => { const d = new Date(d0); d.setDate(d0.getDate() + i); return d; });
    const evOn = (d: Date) => { const k = ymd(d); return this.calEvents.filter((e) => (/T/.test(e.start) ? ymd(new Date(e.start)) === k : e.start <= k && String(e.end || e.start) > k)); };
    const flights = this.calEvents.filter((e) => /\bflight\b/i.test(e.summary) && /T/.test(e.start) && startMs(e) < days[6].getTime() + 864e5);
    const plans = this.calEvents.filter((e) => !/\bflight\b/i.test(e.summary) && (/T/.test(e.start) ? startMs(e) : Date.parse(e.start + "T12:00:00")) < days[6].getTime() + 864e5);
    const dayName = (ms: number) => new Date(ms).toLocaleDateString([], { weekday: "long" });
    const hl: Array<{ icon: string; head: string; body: string }> = [];
    flights.slice(0, 2).forEach((f) => {
      const st = stops(f.summary + "\n" + (f.description || "")).slice(-1)[0];
      hl.push({ icon: "trip", head: dayName(startMs(f)) + (st ? " · " + st.city : ""), body: hmA(new Date(startMs(f))) + " departure. Leave the house at " + hmA(new Date(startMs(f) - 3600e3)) + "." });
    });
    if (plans.length) hl.push({ icon: "plans", head: plans.length === 1 ? "One plan" : plans.length + " plans", body: plans.slice(0, 3).map((e) => dayName(/T/.test(e.start) ? startMs(e) : Date.parse(e.start + "T12:00:00")) + ": " + e.summary).join(" · ") + (plans.length > 3 ? " · and more" : "") });
    const rf = destWx("RNO");
    if (rf) {
      const wk = rf.days.filter((d) => d.date >= ymd(days[0]) && d.date <= ymd(days[6]));
      const wet = wk.filter((d) => d.rain >= 50), cold = wk.filter((d) => d.lo <= 20), hot = wk.filter((d) => d.hi >= 95);
      const dn = (x: { date: string }) => new Date(x.date + "T12:00:00").toLocaleDateString([], { weekday: "long" });
      const bits: string[] = [];
      if (wet.length) bits.push(([71, 73, 75, 77, 85, 86].includes(wet[0].code) ? "Snow" : "Rain") + " likely " + wet.slice(0, 2).map(dn).join(" and "));
      if (cold.length) bits.push("lows near " + Math.min(...cold.map((d) => d.lo)) + "° " + dn(cold[0]));
      if (hot.length) bits.push("highs near " + Math.max(...hot.map((d) => d.hi)) + "°");
      if (wk.length) hl.push({ icon: "weather", head: "Weather in Reno", body: bits.length ? bits.join("; ").replace(/^./, (c) => c.toUpperCase()) + "." : "A settled week: highs " + Math.min(...wk.map((d) => d.hi)) + "–" + Math.max(...wk.map((d) => d.hi)) + "°." });
    }
    hl.push({ icon: "home", head: "Around the house", body: this.plantsLine().text.replace(/^Plants · /, "Plants: ").replace(/^Check soil: /, "Check soil: ") + " right now." });
    return html`<div class="story wkstory">
<div class="kicker" style="color: var(--clay)">The week at the house · ${days[0].toLocaleDateString([], { month: "short", day: "numeric" })} – ${days[6].toLocaleDateString([], { month: "short", day: "numeric" })}</div>
<div class="h1 wkh">${w.head}</div>
<div class="wkstrip">${days.map((d) => { const ev = evOn(d), fl = ev.some((e) => /\bflight\b/i.test(e.summary)); return html`<div class=${"wkd" + (ev.length ? " on" : "") + (fl ? " fl" : "")}><span>${d.toLocaleDateString([], { weekday: "short" })}</span><b>${d.getDate()}</b><i>${fl ? ico("trip", 16) : ev.length ? ev.length + (ev.length === 1 ? " plan" : " plans") : "—"}</i></div>`; })}</div>
<div class="wkhl">${hl.map((h) => html`<div>${ico(h.icon, 20)}<span><b>${h.head}</b>${h.body}</span></div>`)}</div>
${w.lines.length ? html`<div class="wkpik"><span class="eb">From Pik</span>${w.lines.slice(0, 4).map((l) => html`<p>${l}</p>`)}</div>` : nothing}
</div>`;
  }

  /** How steep a hike is, from its climb per mile. */
  private hikeGrade(h: Hike): { word: string; k: number } {
    const fpm = h.miles > 0 ? h.gain / h.miles : 0;
    const word = !fpm ? "" : fpm < 120 ? "Gentle" : fpm < 250 ? "Steady climb" : fpm < 400 ? "Stiff climb" : "Steep";
    return { word, k: Math.max(0.18, Math.min(1, fpm / 420)) };
  }
  /** A little out-and-back hill whose height follows the climb per mile (its shape is a sketch, not the real trail). */
  private hikeHill(h: Hike): TemplateResult {
    const { k } = this.hikeGrade(h);
    let seed = 0; for (const ch of h.name) seed = (seed * 31 + ch.charCodeAt(0)) % 997;
    const j = (n: number) => ((seed * (n + 3)) % 7) - 3;
    const top = 40 - 34 * k;
    const y = (f: number) => (40 - (40 - top) * f).toFixed(1);
    const d = `M0 40 L0 ${y(0.06)} L14 ${y(0.22 + j(1) * 0.02)} L24 ${y(0.4)} L34 ${y(0.55 + j(2) * 0.03)} L44 ${y(0.78)} L54 ${y(0.92 + j(3) * 0.01)} L60 ${y(1)} L68 ${y(0.86)} L78 ${y(0.6 + j(4) * 0.03)} L88 ${y(0.42)} L100 ${y(0.18)} L100 40 Z`;
    return html`<svg class="hhill" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${svg`<path d=${d} fill="rgba(255,236,214,.26)"></path><path d=${d.replace(/^M0 40 L/, "M").replace(/ L100 40 Z$/, "")} fill="none" stroke="#FFE3C4" stroke-width="1.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"></path><circle cx="60" cy=${top} r="2.2" fill="#FFF7EC"></circle>`}</svg>`;
  }
  private hikesTile(force = false): TemplateResult {
    const hs = this.hikes();
    const big = force || this.tsize === "L";
    // about how long each takes: 2.5 mph plus half an hour per 1,000 ft of climb
    const hours = (h: Hike) => (h.miles ? h.miles / 2.5 : 0) + (h.gain ? (h.gain / 1000) * 0.5 : 0);
    const dur = (x: number) => { const m = Math.round((x * 60) / 15) * 15; return m < 60 ? m + " min" : Math.floor(m / 60) + (m % 60 ? ":" + p2(m % 60) : "") + " hr"; };
    const set = Date.parse(String(this.S(this.C.sun)?.attributes.next_setting || ""));
    // "today" on a weekend day while one of them can still be finished before dark
    const wd = new Date(this.now).getDay();
    const today = (wd === 6 || wd === 0) && isFinite(set) && set - this.now < 14 * 3600e3 && hs.some((h) => !h.done && hours(h) && set - hours(h) * 3600e3 - 15 * 60e3 - (h.drive || 0) * 60e3 > this.now);
    // today: only the hikes that can still be finished before dark (the others aren't worth a "too late" label)
    const shown = today ? hs.filter((h) => h.done || !hours(h) || set - hours(h) * 3600e3 - 15 * 60e3 - (h.drive || 0) * 60e3 > this.now) : hs;
    const wkend = today ? "Today's hikes" : "Weekend hikes";
    const sunset = isFinite(set) && set - this.now < 20 * 3600e3 ? "Sunset " + hmA(new Date(set)) : "";
    const ico = (k: string) => k === "mi" ? svg`<path d="M1 9 C4 3 8 11 11 5 S15 3 15 3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>`
      : k === "up" ? svg`<path d="M1 13 L6 6 L9 9 L15 2 M10 2 H15 V7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"></path>`
      : k === "time" ? svg`<circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.6"></circle><path d="M8 4.6 V8 L10.4 9.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>`
      : svg`<path d="M2 10 L3.5 5.5 C3.8 4.6 4.5 4 5.5 4 H10.5 C11.5 4 12.2 4.6 12.5 5.5 L14 10 V13 H2 Z M4.5 13 V14.5 M11.5 13 V14.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"></path>`;
    const stat = (k: string, v: string) => html`<span class="hs"><svg viewBox="0 0 16 16" aria-hidden="true">${ico(k)}</svg>${v}</span>`;
    return html`<div class=${"tile htile" + (big ? " big" : "")}>${ridge()}<span class="hsun" aria-hidden="true"></span>
<div class="hhead"><div style="min-width: 0"><span class="eb">${ico("hikes")}${wkend}</span></div>${hs[0] && hs[0].forecast && !big ? html`<span class="hfc">${hs[0].forecast}</span>` : nothing}</div>
${big ? html`<div class="hhero"><div class="hh1">${shown.length > 1 ? (today ? "Two hikes for today" : "Two hikes this weekend") : today ? "A hike for today" : "A hike this weekend"}</div>
<div class="hh2">${[hs[0] && hs[0].forecast, sunset].filter(Boolean).map((x, i) => html`${i ? html`<i aria-hidden="true">·</i>` : nothing}<span>${x}</span>`)}</div></div>` : nothing}
${big ? ((mt, bx) => (mt.length ? html`<div class="hmapw" data-mapbox="tile">${bx ? trailMap(mt, bx[0], bx[1], { pad: 30, bleed: 0, homeEdge: this.homeEdge(shown), flat: true }) : nothing}</div>` : nothing))(this.mapTrails(shown), this._mapBox.tile) : nothing}
<div class="hrows">${shown.map((h) => {
      const g = this.hikeGrade(h);
      return html`<div class=${"hrow " + (h.kind === "moderate" ? "mod" : "easy") + (h.done ? " done" : "")}><button type="button" class="hopen" @click=${() => this.openHike(h)} aria-label=${h.name + ", open in AllTrails"}>
${big ? nothing : this.hikeHill(h)}
<span class="hmain"><span class="hkind">${big ? html`<i class=${"hpin " + (h.kind === "moderate" ? "mod" : "easy")}>${shown.indexOf(h) + 1}</i>` : nothing}${h.done ? html`Hiked${h.stars ? html` · <em class="hst5">${"★".repeat(h.stars)}<i>${"★".repeat(5 - h.stars)}</i></em>` : nothing}` : html`${h.kind === "moderate" ? "Moderate" : "Easier"}${g.word ? html` · <em>${g.word}</em>` : nothing}`}</span>
<b>${((n) => (this.hy ? n.replace(/\s+and\s+/g, " & ").replace(/\s+Loop$/i, "") : n))(h.name.replace(/\s+Trail$/i, ""))}</b>
<span class="hst">${h.miles ? stat("mi", h.miles + " mi") : nothing}${h.gain && (big || !h.drive) ? stat("up", h.gain.toLocaleString() + " ft") : nothing}${big && hours(h) ? stat("time", "≈ " + dur(hours(h))) : nothing}${h.drive && !big ? stat("car", h.drive + " min") : nothing}</span>
${big && !h.done && (h.drive || (today && isFinite(set) && hours(h))) ? ((st: number) => html`<span class="hlog">${h.drive ? html`<span class="hchip">${stat("car", h.drive + " min drive" + (h.driveMi ? " · " + Math.round(h.driveMi) + " mi" : ""))}</span>` : nothing}${today && isFinite(set) && hours(h) && set - this.now < 14 * 3600e3 ? html`<span class=${"hchip go" + (st < this.now ? " late" : "")}>${st < this.now ? "Too late to finish before dark" : st - this.now < 15 * 60e3 ? "Leave now to finish by dark" : "Leave by " + hmA(new Date(Math.floor(st / 900e3) * 900e3))}</span>` : nothing}</span>`)(set - hours(h) * 3600e3 - 15 * 60e3 - (h.drive || 0) * 60e3) : nothing}
${big && h.why && !h.done ? html`<span class="hwhy">${h.why}</span>` : nothing}</span></button>
<button type="button" class="hdid" aria-label=${h.done ? "Change stars for " + h.name : "We did " + h.name} @click=${() => { this.rateHike = h.uid; this.requestUpdate(); }}>${h.done ? html`<span class="hbig">${h.stars || "✓"}</span><span>${h.stars ? "stars" : "done"}</span>` : html`<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"></path></svg><span>Did it</span>`}</button></div>`;
    })}</div>${this.hikeRater(hs)}</div>`;
  }
  /** "We did it": stars for the hike, saved on the list so the weekly picks can learn from them. */
  private hikeRater(hs: Hike[]): TemplateResult {
    const h = hs.find((x) => x.uid === this.rateHike);
    if (!h) return html``;
    const close = () => { this.rateHike = null; this.requestUpdate(); };
    const d = new Date(this.now), day = d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate());
    const save = (stars: number) => {
      const desc = Object.assign({}, h.raw, { rating: stars, hiked: String(h.raw.hiked || day) });
      this.log("hikes", "tap");
      const nm = h.name.replace(/\s+Trail$/i, "");
      this.cmds.run("hike:" + h.uid, { doing: "Saving", fail: "Couldn't save that", ok: stars ? "Hiked · " + stars + (stars === 1 ? " star" : " stars") : "Marked as hiked", needs: [this.C.hikes!.list], timeout: 15000, retry: true,
        call: () => this.H.callService("todo", "update_item", { item: h.uid, status: "completed", description: JSON.stringify(desc) }, { entity_id: this.C.hikes!.list }),
        confirm: () => this.hikeItems.some((i) => i.uid === h.uid && i.status === "completed"), now: () => nm + " is still on the list as not done" });
      close();
    };
    const undo = () => {
      const desc = Object.assign({}, h.raw); delete desc.rating; delete desc.hiked;
      this.cmds.run("hike:" + h.uid, { doing: "Saving", fail: "Couldn't save that", ok: "Back on the list", needs: [this.C.hikes!.list], timeout: 15000, retry: true,
        call: () => this.H.callService("todo", "update_item", { item: h.uid, status: "needs_action", description: JSON.stringify(desc) }, { entity_id: this.C.hikes!.list }),
        confirm: () => this.hikeItems.some((i) => i.uid === h.uid && i.status === "needs_action") });
      close();
    };
    return html`<div class="hrate" @click=${(e: Event) => { if (e.target === e.currentTarget) close(); }}>
<div class="hrq">How was ${h.name.replace(/\s+Trail$/i, "")}?</div>
<div class="hstars">${[1, 2, 3, 4, 5].map((i) => html`<button type="button" class=${i <= h.stars ? "on" : ""} aria-label=${i + " stars"} @click=${() => save(i)}>★</button>`)}</div>
<div class="hrbtns">${h.done ? html`<button type="button" @click=${undo}>We didn't go</button>` : html`<button type="button" @click=${() => save(0)}>No stars</button>`}<button type="button" @click=${close}>Cancel</button></div>
</div>`;
  }
  /** "Leave by 12:33 PM" for a weekend day when the hike still fits before dark (drive + estimate + 30 min buffer). */
  private hikeLeave(h: Hike): string {
    const set = Date.parse(String(this.S(this.C.sun)?.attributes.next_setting || ""));
    const hr = (h.miles ? h.miles / 2.5 : 0) + (h.gain ? (h.gain / 1000) * 0.5 : 0);
    const wd = new Date(this.now).getDay();
    if (h.done || !hr || !isFinite(set) || set - this.now > 14 * 3600e3 || (wd !== 6 && wd !== 0)) return "";
    const lb = set - 30 * 60e3 - hr * 3600e3 - (h.drive || 0) * 60e3;
    return lb < this.now ? "Too late to finish before dark today" : "Leave by " + hmA(new Date(lb)) + " today";
  }
  private hikeStory(): TemplateResult {
    const hs = this.hikes();
    const fc = hs[0] && hs[0].forecast;
    return html`<div class="story hikestory">${ridge(true)}
<div class="kicker" style="color: #8A4320">This weekend · AllTrails${fc ? " · " + fc : ""}</div>
<div class="h1" style="font-size: 54px; color: #2B1A12">${hs.length > 1 ? "Two ways to get outside" : "One way to get outside"}</div>
<div class=${"hbody" + (this.mapTrails(hs).length ? "" : " nomap")}><div class="hcards">${hs.map((h) => html`<button type="button" class="hcard" @click=${(ev: Event) => { ev.stopPropagation(); this.openHike(h); }}>
<span class="hkind"><i class=${"hpin " + (h.kind === "moderate" ? "mod" : "easy")}>${hs.indexOf(h) + 1}</i>${h.kind === "moderate" ? "Moderate" : "Easier"}</span><div class="hname">${h.name}</div><div class="hst">${this.hikeStats(h)}</div>${h.why ? html`<div class="hwhy">${h.why}</div>` : nothing}${((lb) => (lb ? html`<span class="hlb">${lb}</span>` : nothing))(this.hikeLeave(h))}<span class="hgo">Open in AllTrails ›</span></button>`)}</div>${((mt) => (mt.length ? html`<div class="hsmaps"><div class="hsmap" data-mapbox="story">${this._mapBox.story ? trailMap(mt, this._mapBox.story[0], this._mapBox.story[1], { home: this.homeLL(), pad: 34, bleed: 0, flat: true }) : nothing}<span class="hsml">The trails and home</span></div></div>` : nothing))(this.mapTrails(hs))}</div></div>`;
  }

  private energyStory(): TemplateResult {
    const e = this.energy();
    if (!e) return html``;
    return html`<div class="story" style="padding: 40px 56px 0">${this.energyBig(e, false)}</div>`;
  }
  private plantStory(): TemplateResult {
    const gs = this.groups();
    const dry = gs.filter((g) => g.dry);
    const live = gs.filter((g) => g.live);
    const focus = dry[0] || live.slice().sort((a, b) => (a.m - a.thr) - (b.m - b.thr))[0];
    const names = focus ? this.plantPics().all.filter((p) => p.group === focus.room).map((p) => p.name) : [];
    const total = gs.reduce((a, g) => a + (g.plants || 0), 0);
    // each group as a card: ring, name, its tell-tale plant, a bar with the thirst line, and how far it is from needing water
    const card = (g: (typeof gs)[number]) => {
      const gap = g.m - g.thr;
      const fill = g.live ? Math.max(2, Math.min(100, (g.m / 60) * 100)) : 0;
      const line = Math.max(0, Math.min(100, (g.thr / 60) * 100));
      const status = !g.live ? "Sensor offline" : g.dry ? "Check soil; water if dry" : g.snoozed ? "Watered today" : gap <= 3 ? "Near its watering line" : gap + " points to spare";
      return html`<div class=${"pcard" + (g.dry ? " dry" : gap <= 3 && g.live ? " soon" : "")}>
${groupRing(g, 76)}
<div class="pcmain"><div class="pchead"><b>${g.room}</b><span class="pcpct">${g.live ? g.m + "%" : "—"}</span></div>
<div class="pcsub">${g.ind}${g.plants ? " · " + g.plants + " plants" : ""}</div>
<div class="mbar"><i style=${"width: " + fill + "%"}></i><em style=${"left: " + line + "%"}></em></div>
<div class="pcstat">${status}</div></div></div>`;
    };
    return html`<div class="story plantstory">
<div class="pfocus">
${focus ? html`${groupRing(focus, 300)}<div class="bigpct">${focus.m}%<small> soil moisture</small></div>
<div><div class="kicker" style=${"color: " + (focus.dry ? "#C2671F" : "var(--green)")}>${focus.dry ? "Thirstiest right now" : "Next to need water"}</div>
<div class="h1" style="font-size: 48px">${focus.room}</div>
<div class="pfsub">${focus.dry ? focus.plants + " plants. Start with the " + focus.ind + "." : (focus.m - focus.thr) + (focus.m - focus.thr === 1 ? " point" : " points") + " above its thirst line. The " + focus.ind + " tells you first."}</div></div>` : nothing}
</div>
<div class="pright">
<div class="h1" style="font-size: 50px">${dry.length ? dry.map((g) => g.room).join(" and ") + (dry.length === 1 ? " needs" : " need") + " water." : (gs.some((g) => g.state === "offline") ? (gs.every((g) => g.state === "offline") ? "The plant sensors aren't reporting." : "Nothing due where the sensors can see.") : "No watering due today.")}</div>
<div class="pgrid">${gs.map(card)}
<div class="pcard pkey"><div class="pcmain"><b>${total ? total + " plants in " + gs.length + " groups" : gs.length + " groups"}</b>
<div class="pcsub">Each bar fills as the soil gets wetter. The tick is that group's thirst line: at or below it, water.</div>
${focus && focus.dry && names.length ? html`<div class="namechips" style="margin-top: 8px">${names.slice(0, 8).map((n) => html`<span>${n}</span>`)}</div>` : nothing}</div></div>
</div></div></div>`;
  }
  /** Now playing on the kitchen screen: big cover, the song, where it is, and the controls. */
  private nowPlayingStory(): TemplateResult {
    const m = this.S(SCREEN_MEDIA), c = this.C.screen_media;
    if (!m || !c) return html`<div class="story"></div>`;
    const a = m.attributes, playing = m.state === "playing", on = playing || m.state === "paused";
    const last = on ? null : this.lastPlayed;
    const title = on ? String(a.media_title || "").replace(/\s*\[explicit\]/i, "") : last ? last.title : "", artist = on ? String(a.media_artist || "") : last ? last.artist : "";
    const album = on ? String(a.media_album_name || "").replace(/\s*\[explicit\]/i, "") : (last && last.album) || "";
    const art = title ? this.artFor(title, artist, album) : "";
    const dur = Number(a.media_duration), pos = Number(a.media_position), upd = Date.parse(String(a.media_position_updated_at || ""));
    const at = isFinite(pos) ? Math.min(isFinite(dur) && dur > 0 ? dur : Infinity, pos + (playing && isFinite(upd) ? (this.now - upd) / 1000 : 0)) : NaN;
    const frac = isFinite(dur) && dur > 0 && isFinite(at) ? Math.min(1, at / dur) : 0;
    const mmss = (x: number) => Math.floor(x / 60) + ":" + p2(Math.floor(x % 60));
    const go = (ev: Event, svc: "media_play" | "media_pause" | "media_next_track" | "media_previous_track") => { ev.stopPropagation(); this.touched = Date.now(); this.mediaCmd(svc, SCREEN_MEDIA); };
    let hue = 280; for (const ch of title + artist) hue = (hue * 31 + ch.charCodeAt(0)) % 360;
    const I = (d: string, sz: number) => html`<svg width=${sz} height=${sz} viewBox="0 0 14 14" aria-hidden="true">${svg`<path d=${d} fill="currentColor"></path>`}</svg>`;
    return html`<div class="story npstory">
<div class="npart">${art ? html`<img src=${art} alt="" referrerpolicy="no-referrer">` : html`<span class="npblank" style=${"background: hsl(" + hue + " 32% 24%)"}><svg viewBox="0 0 100 100" aria-hidden="true">${svg`<circle cx="50" cy="50" r="40" fill="#120F18"></circle><circle cx="50" cy="50" r="14" fill=${"hsl(" + hue + " 55% 52%)"}></circle><circle cx="50" cy="50" r="2.5" fill="#120F18"></circle>`}</svg></span>`}</div>
<div class="npinfo">
<div class="kicker" style="color: #C9B8E6">${playing ? "Now playing" : on ? "Paused" : "Last played"} · Amazon Music</div>
<div class="h1 nptitle">${title || "Something good"}</div>
${artist ? html`<div class="npartist">${artist}</div>` : nothing}${album && album !== title ? html`<div class="npalbum">${album}</div>` : nothing}
${on ? html`<div class="npprog"><div class="npbar"><i style=${"width: " + frac * 100 + "%"}></i></div>${isFinite(at) && isFinite(dur) && dur > 0 ? html`<div class="nptimes"><span>${mmss(at)}</span><span>−${mmss(Math.max(0, dur - at))}</span></div>` : nothing}</div>` : nothing}
${on ? html`<div class="npctl"><button type="button" class="npb" aria-label="Previous" @click=${(ev: Event) => go(ev, "media_previous_track")}>${I("M12 1 L4 7 L12 13 Z M1.5 1 h2 v12 h-2 Z", 26)}</button>
<button type="button" class="npb big" aria-label=${playing ? "Pause" : "Play"} aria-busy=${this.cmds.busy("music") ? "true" : "false"} @click=${(ev: Event) => go(ev, playing ? "media_pause" : "media_play")}>${playing ? I("M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z", 34) : I("M3 1 L12 7 L3 13 Z", 34)}</button>
<button type="button" class="npb" aria-label="Next" @click=${(ev: Event) => go(ev, "media_next_track")}>${I("M2 1 L10 7 L2 13 Z M10.5 1 h2 v12 h-2 Z", 26)}</button></div>` : html`<div class="npctl"><button type="button" class="npb big" aria-label="Play" @click=${(ev: Event) => { ev.stopPropagation(); this.touched = Date.now(); this.screenPlay(); }}>${I("M3 1 L12 7 L3 13 Z", 34)}</button></div>`}
${this.cmdNote("music", "dark mus")}
</div></div>`;
  }

  /** Prime Video on the kitchen screen: opens the app; while something plays, what it is and pause/play. */
  private videoTile(): TemplateResult {
    const c = this.C.screen_media!;
    const v = this.S(SCREEN_VIDEO);
    const playing = !!v && v.state === "playing", on = playing || (!!v && v.state === "paused");
    const t = on ? String(v!.attributes.media_title || "") : "";
    const P = (d: string) => html`<svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true">${svg`<path d=${d} fill="currentColor"></path>`}</svg>`;
    return html`<div class=${"tile rvid" + (on ? " on" : "")}>
<button type="button" class="rvmain" @click=${() => this.open("music", () => this.openApp(c.video))} aria-label=${on ? (t || "Prime Video") : "Prime Video"}>
<span class="rvic" aria-hidden="true"><svg viewBox="0 0 24 24">${svg`<path d="M8 5.5 L19 12 L8 18.5 Z" fill="currentColor"></path>`}</svg></span>
<span class="rvtx"><span class="eb">${playing ? "Watching" : on ? "Paused" : "Watch"}</span><b>${t || "Prime Video"}</b></span></button>
${on ? html`<button type="button" class="rmb" aria-label=${playing ? "Pause" : "Play"} @click=${() => this.mediaCmd(playing ? "media_pause" : "media_play", SCREEN_VIDEO)}>${playing ? P("M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z") : P("M3 1 L12 7 L3 13 Z")}</button>` : nothing}
${this.cmdNote("video", "dark")}
</div>`;
  }

  /** The kitchen screen's music in the side column: cover, song, and the controls (or Play for the last song). */
  /** The kitchen Echo Dot's music, live: shown while the Dot is playing, or paused within the last 3 hours, whoever
   *  started it ("Alexa, play…" or Pik). The state and track come from Home Assistant's own Alexa Devices player,
   *  which follows playing / paused / idle correctly; Alexa Media Player's copy (DOT_AMP) stuck on "paused"
   *  (2026-12-13), so it only lends album art when the other has none. Without a live reading it falls back to
   *  what Pik last asked the Dot for (input_text.pik_dot_music). Unless the screen is playing something newer. */
  private static DOT = "media_player.tyler_s_2nd_echo_dot";
  private static DOT_AMP = "media_player.tyler_s_2nd_echo_dot_2";
  private dotMusic(): { title: string; artist: string; art: string; state: string; live: boolean } | null {
    const scr = this.S(SCREEN_MEDIA);
    const newer = (t: number) => !!scr && scr.state === "playing" && Date.parse(scr.last_changed) > t;
    const m = this.S(PikHomeCard.DOT);
    // playing; paused in the last 3 hours; or finished in the last 3 hours ("Last played", unless the screen played since)
    if (m && m.attributes.media_title && (m.state === "playing" || (["paused", "idle"].includes(m.state) && this.now - Date.parse(m.last_changed) < 3 * 3600e3)) && !(m.state === "idle" && scr && ["playing", "paused"].includes(scr.state))) {
      if (!newer(Date.parse(m.last_changed))) {
        const a = m.attributes;
        const amp = this.S(PikHomeCard.DOT_AMP);
        const art = String(a.entity_picture || (amp && amp.attributes.media_title === a.media_title ? amp.attributes.entity_picture || "" : ""));
        return { title: String(a.media_title).replace(/\s*\[explicit\]/i, ""), artist: String(a.media_artist || ""), art, state: m.state, live: true };
      }
    }
    if (this.S("input_text.pik_screen_app")?.state !== "dot") return null;
    let v: { what?: string; state?: string; at?: number } = {};
    try { v = JSON.parse(this.S("input_text.pik_dot_music")?.state || "{}"); } catch { return null; }
    if (!v.what || !v.at || this.now - v.at * 1000 > 3 * 3600e3 || newer(v.at * 1000)) return null;
    // the Dot has reported since the request (it played and stopped, or finished): trust it, nothing is on.
    // Only while a request is still on its way (Alexa takes a few seconds) does the request stand in.
    if (m && Date.parse(m.last_changed) > v.at * 1000 + 2000) return null;
    if (this.now - v.at * 1000 > 90 * 1000) return null;
    const t = v.what.replace(/\s+on amazon music$/i, "").replace(/^\w/, (c) => c.toUpperCase());
    return { title: t, artist: "Amazon Music", art: "", state: v.state || "playing", live: false };
  }
  private dotMusicTile(): TemplateResult {
    const d = this.dotMusic()!;
    const playing = d.state === "playing", ended = d.state === "idle";
    let hue = 280; for (const ch of d.title + d.artist) hue = (hue * 31 + ch.charCodeAt(0)) % 360;
    const P = (p: string, z = 16) => html`<svg width=${z} height=${z} viewBox="0 0 14 14" aria-hidden="true">${svg`<path d=${p} fill="currentColor"></path>`}</svg>`;
    // through Pik's script: Alexa text commands to the Dot (its Home Assistant player can't pause or skip)
    const go = (command: "play" | "pause" | "next" | "previous") => this.act("music", command === "pause" ? "Pausing the Dot" : command === "play" ? "Playing on the Dot" : "Skipping on the Dot", "Sent to the Echo Dot", "script", "screen_media_control", { command, app: "music" }, undefined, { timeout: 20000 });
    const m = d.live ? this.S(PikHomeCard.DOT) : undefined;
    const ma = (m?.attributes || {}) as Record<string, unknown>;
    const dur = Number(ma.media_duration), pos = Number(ma.media_position), upd = Date.parse(String(ma.media_position_updated_at || ""));
    const at = isFinite(pos) ? pos + (playing && isFinite(upd) ? (this.now - upd) / 1000 : 0) : NaN;
    const frac = isFinite(dur) && dur > 0 && isFinite(at) ? Math.min(1, at / dur) : 0;
    return html`<div class=${"tile rmus dot " + (playing ? "playing" : ended ? "idle" : "paused")}>
<div class="rmmeta"><span class="rmtop"><span class="rmart" style=${"background: hsl(" + hue + " 30% 26%)"}>${d.art ? html`<img src=${d.art} alt="" referrerpolicy="no-referrer">` : html`<svg viewBox="0 0 100 100" aria-hidden="true">${svg`<circle cx="50" cy="50" r="30" fill="#120F18"></circle><circle cx="50" cy="50" r="30" fill="none" stroke=${"hsl(" + hue + " 55% 60%)"} stroke-width="3"></circle><circle cx="50" cy="50" r="5" fill=${"hsl(" + hue + " 55% 60%)"}></circle>`}</svg>`}</span>
<span class="rmside"><span class="rmeb"><span class="eb">${playing ? "Echo Dot" : ended ? "Last played · Echo Dot" : "Paused · Echo Dot"}</span>${playing ? html`<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>` : nothing}</span><span class="rmby">${d.artist}</span></span></span>
<b class="rmtitle">${d.title}</b></div>
${frac && !ended ? html`<div class="rmbar"><i style=${"width: " + frac * 100 + "%"}></i></div>` : nothing}
${ended ? html`<button type="button" class="rmplay" @click=${() => this.act("music", "Asking the Dot", "Playing on the Echo Dot", "script", "screen_play_music", { what: d.title + (d.artist ? " by " + d.artist : "") }, undefined, { timeout: 30000 })}>${P("M3 1 L12 7 L3 13 Z", 13)}Play</button>` : html`<div class="rmctl"><button type="button" class="rmb" aria-label="Previous" @click=${() => go("previous")}>${P("M12 1 L4 7 L12 13 Z M1.5 1 h2 v12 h-2 Z", 14)}</button>
<button type="button" class="rmb big" aria-label=${playing ? "Pause" : "Play"} aria-busy=${this.cmds.busy("music") ? "true" : "false"} @click=${() => go(playing ? "pause" : "play")}>${playing ? P("M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z") : P("M3 1 L12 7 L3 13 Z")}</button>
<button type="button" class="rmb" aria-label="Next" @click=${() => go("next")}>${P("M2 1 L10 7 L2 13 Z M10.5 1 h2 v12 h-2 Z", 14)}</button></div>`}
${this.cmdNote("music", "dark mus")}
</div>`;
  }
  private railMusic(): TemplateResult {
    const m = this.S(SCREEN_MEDIA)!, c = this.C.screen_media!;
    const a = m.attributes, playing = m.state === "playing", on = playing || m.state === "paused";
    const clean = (x: unknown) => String(x || "").replace(/\s*\[explicit\]/i, "");
    if (on && a.media_title) { const t = clean(a.media_title); if (!this.lastPlayed || this.lastPlayed.title !== t) this.lastPlayed = { title: t, artist: String(a.media_artist || ""), album: clean(a.media_album_name) }; }
    if (!on && Date.now() - this._lastAt > 600000) { this._lastAt = Date.now(); void this.loadLast(SCREEN_MEDIA); }
    const s = on ? { title: clean(a.media_title), artist: String(a.media_artist || ""), album: clean(a.media_album_name) } : this.lastPlayed;
    const art = s && s.title ? this.artFor(s.title, s.artist, s.album || "") : "";
    let hue = 280; for (const ch of s ? s.title + s.artist : "") hue = (hue * 31 + ch.charCodeAt(0)) % 360;
    const dur = Number(a.media_duration), pos = Number(a.media_position), upd = Date.parse(String(a.media_position_updated_at || ""));
    const at = isFinite(pos) ? pos + (playing && isFinite(upd) ? (this.now - upd) / 1000 : 0) : NaN;
    const frac = on && isFinite(dur) && dur > 0 && isFinite(at) ? Math.min(1, at / dur) : 0;
    const P = (d: string, z = 16) => html`<svg width=${z} height=${z} viewBox="0 0 14 14" aria-hidden="true">${svg`<path d=${d} fill="currentColor"></path>`}</svg>`;
    const go = (svc: "media_play" | "media_pause" | "media_next_track" | "media_previous_track") => this.mediaCmd(svc, SCREEN_MEDIA);
    return html`<div class=${"tile rmus" + (playing ? " playing" : on ? " paused" : " idle")}>
<button type="button" class="rmmeta" @click=${() => this.open("music", () => (s ? this.openStory("nowplaying") : this.openApp(c.music)))} aria-label=${s ? s.title + (s.artist ? " by " + s.artist : "") : "Amazon Music"}>
<span class="rmtop"><span class="rmart" style=${"background: hsl(" + hue + " 30% 26%)"}>${art ? html`<img src=${art} alt="" referrerpolicy="no-referrer">` : html`<svg viewBox="0 0 100 100" aria-hidden="true">${svg`<circle cx="50" cy="50" r="38" fill="#120F18"></circle><circle cx="50" cy="50" r="13" fill=${"hsl(" + hue + " 55% 55%)"}></circle><circle cx="50" cy="50" r="2.5" fill="#120F18"></circle>`}</svg>`}</span>
<span class="rmside"><span class="rmeb"><span class="eb">${playing ? "Playing" : on ? "Paused" : s ? "Last played" : "Music"}</span>${playing ? html`<span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>` : nothing}</span><span class="rmby">${s ? s.artist : "Amazon Music"}</span></span></span>
<b class="rmtitle">${s ? s.title : "Nothing on"}</b></button>
${on ? html`<div class="rmbar"><i style=${"width: " + frac * 100 + "%"}></i></div>
<div class="rmctl"><button type="button" class="rmb" aria-label="Previous" @click=${() => go("media_previous_track")}>${P("M12 1 L4 7 L12 13 Z M1.5 1 h2 v12 h-2 Z", 14)}</button>
<button type="button" class="rmb big" aria-label=${playing ? "Pause" : "Play"} aria-busy=${this.cmds.busy("music") ? "true" : "false"} @click=${() => go(playing ? "media_pause" : "media_play")}>${playing ? P("M2 1 h3.5 v12 h-3.5 Z M8.5 1 h3.5 v12 h-3.5 Z") : P("M3 1 L12 7 L3 13 Z")}</button>
<button type="button" class="rmb" aria-label="Next" @click=${() => go("media_next_track")}>${P("M2 1 L10 7 L2 13 Z M10.5 1 h2 v12 h-2 Z", 14)}</button></div>`
      : s ? html`<button type="button" class="rmplay" @click=${() => this.screenPlay()}>${P("M3 1 L12 7 L3 13 Z", 13)}Play</button>` : nothing}
${this.cmdNote("music", "dark mus")}
</div>`;
  }

  private cellarStory(): TemplateResult {
    const ws = this.wines();
    const n = ws.reduce((a, w) => a + w.count, 0);
    const value = ws.reduce((a, w) => a + w.value * w.count, 0);
    const f = this.featured(ws);
    const df = this.drinkFirst();
    const y = new Date(this.now).getFullYear();
    const fb = f ? this.bottles().find((b) => b.name === f.name) : undefined;
    const win = !fb || !fb.by ? "" : fb.by < y ? "Past its best, so drink it soon" : fb.from && fb.from > y ? "Hold until " + fb.from : fb.by === y ? "At its best this year" : "Ready now · best by " + fb.by;
    return html`<div class="story dark-s winestory">
<div class="wfeat">${f ? html`<div class="wbig">${niche(f, 360, () => this.openWine(f.name), f.name === df)}</div>
<div class="kicker" style="color: #E2A6A0">${f.name === df ? "Open this one soon" : "From your cellar"}</div>
<div class="h1" style="font-size: 40px">${f.name}</div>
<div class="wmeta">${[f.producer, f.region, f.grape].filter(Boolean).join(" · ")}${f.value ? html`<br><b>$${Math.round(f.value)}</b> a bottle` : nothing}${f.count > 1 ? " · " + f.count + " on hand" : ""}</div>${win ? html`<div class="wwin">${win}</div>` : nothing}` : nothing}</div>
<div class="wright">
<div class="kicker" style="color: #E2A6A0">The cellar · ${n} bottles${value ? " · about $" + Math.round(value).toLocaleString() : ""}</div>
<div class="rack">${ws.slice(0, 12).map((w) => niche(w, 250, () => this.openWine(w.name), w.name === df))}</div>
<div class="wtap">Tap a bottle for its details</div>
${df && f && df !== f.name ? html`<div class="wglow"><i></i>Drink first: ${df}</div>` : nothing}
</div></div>`;
  }

  private pikStory(f: FeedRow): TemplateResult {
    const p = this.person(f.who);
    return html`<div class="story" style="justify-content: center">
<div style="display: flex; align-items: center; gap: 18px"><div class="av" style=${"width: 64px; height: 64px; font-size: 24px; background: " + (p ? p.color : "#7A6C5E")}>${p ? p.name[0] : "P"}</div>
<div class="kicker" style="color: var(--clay)">From ${p ? p.name + "'s" : "your"} Pik · ${ago(f.at)}</div></div>
<div class="h1" style="font-size: 64px">${f.title}</div>
${f.detail ? html`<div style="font-size: 22px; color: var(--mute2); max-width: 900px; line-height: 1.4">${f.detail}</div>` : nothing}
</div>`;
  }

  private nightStory(): TemplateResult {
    const d = new Date(this.now);
    const lightsOn = (this.C.lights || []).reduce((n, g) => n + g.entities.filter((id) => this.S(id)?.state === "on").length, 0);
    const e = this.energy();
    const tm = new Date(this.now + 864e5); tm.setHours(0, 0, 0, 0);
    const first = this.calEvents.find((ev) => startMs(ev) >= tm.getTime() && startMs(ev) < tm.getTime() + 864e5);
    return html`<div class="story" style="color: #DCD8EC; justify-content: space-between; padding-bottom: 40px">
<div style="display: flex; justify-content: space-between; align-items: flex-start"><div><div class="serif" style="font-size: 150px; line-height: .85">${hm(d)}</div>
<div style="font-size: 17px; color: #9FA6C8; margin-top: 16px">${d.toLocaleDateString([], { weekday: "long" })} · ${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi !== null ? " · Tomorrow up to " + this.hi + "°" : ""}</div></div>
<div class="pik p-rest mini" style="opacity: .55; width: 130px; height: 130px">${pikArt("Pik")}</div></div>
<div style="display: flex; flex-direction: column; gap: 6px; font-size: 18px; color: #C9CCE0">
<div class="eb" style="color: #8C93B8; margin-bottom: 6px">Tucked in</div>
<div>${lightsOn ? "• " + lightsOn + (lightsOn === 1 ? " light" : " lights") + " still on" : "✓ Lights off"}</div>
${e ? html`<div>✓ Powerwall ${e.pct}%${e.hours ? ", about " + e.hours + " hours at this rate" : ""}</div>` : nothing}
${this.low !== null && this.low <= 32 ? html`<div>• Freeze tonight, ${this.low}°</div>` : nothing}
${first ? html`<div style="color: #F0B25E">• Tomorrow ${/T/.test(first.start) ? hmA(new Date(startMs(first))) : ""} · ${first.summary}</div>` : nothing}
</div></div>`;
  }

  // ---------------- home ----------------

  private outTemp(): string {
    const w = this.S(this.C.weather);
    const t = w && w.state !== "unavailable" ? (w.attributes.temperature as number | undefined) : undefined;
    return typeof t === "number" ? Math.round(t) + "°" : "—";
  }
  private wxWord(): string { const w = this.S(this.C.weather); return !w ? "" : ["unavailable", "unknown"].includes(w.state) ? "No weather reading" : this.S(this.C.sun)?.state === "below_horizon" && /^(sunny|clear-night)$/.test(w.state) ? "Clear" : condWord(w.state); }

  /** The size the tile being drawn has: L (big), W (wide), S (small, in the right-hand column), C (compact strip). */
  private tsize: "L" | "W" | "S" | "C" = "W";
  /**
   * The tile grid: the most important tiles take the big spots on the left (4 columns, 6 half-rows), music and the
   * cellar stack in a narrow column on the right under a compact thermostat strip. Fewer tiles get bigger spots.
   */
  private tiles(): { main: Slot[]; stack: Slot[] } {
    const timers = this.H ? poolTimers(this.H, this.C.timers || 12) : [];
    const e = this.energy();
    const dry = this.groups().filter((g) => g.dry);
    const mp = this.C.echo && this.S(this.C.echo.media_player);
    const playing = !!mp && mp.state === "playing";
    const smokeOn = !!this.C.smoke && this.S(this.C.smoke.active)?.state === "on";
    const cand = [
      { id: "timers", topic: "timers" as Topic, score: timers.length ? 100 : -99, fr: "1.2fr", body: () => this.timersTile(timers) },
      { id: "smoker", topic: "smoker" as Topic, score: smokeOn ? this.rank("smoker", 60) : -99, fr: "1.2fr", body: () => this.smokeTile() },
      { id: "energy", topic: "energy" as Topic, score: e ? this.rank("energy", 2 + (e.out ? 6 : 0)) : -99, fr: "1.6fr", body: () => this.energyTile(e!) },
      { id: "plants", topic: "plants" as Topic, score: this.groups().length ? this.rank("plants", 1.5 + (dry.length ? 3 : 0)) : -99, fr: "1.4fr", body: () => this.plantsTile() },
      { id: "inside", topic: "inside" as Topic, score: this.S(this.C.thermostat) ? this.rank("inside", 1.2) : -99, fr: "1.1fr", body: () => this.insideTile() },
      { id: "music", topic: "music" as Topic, score: mp ? this.rank("music", 1 + (playing ? 2.5 : 0)) : -99, fr: "1.1fr", body: () => this.musicTile() },
      { id: "lights", topic: "inside" as Topic, score: (this.C.lights || []).length ? this.rank("inside", 1) : -99, fr: "1fr", body: () => this.lightsTile() },
      { id: "cellar", topic: "cellar" as Topic, score: this.cellarItems.length ? this.rank("cellar", 1 + (this.dayPart === "evening" ? 1 : 0)) : -99, fr: "1.4fr", body: () => this.cellarTile() },
      { id: "hikes", topic: "hikes" as Topic, score: this.hikes().length ? this.rank("hikes", 0.9 + this.hikeBoost()) : -99, fr: "1.4fr", body: () => this.hikesTile() },
      { id: "trip", topic: "trip" as Topic, score: this.tripScore(), fr: "1.6fr", body: () => this.tripTile() },
      { id: "deliveries", topic: "deliveries" as Topic, score: this.deliveries().length ? this.rank("deliveries", 40) : -99, fr: "1.4fr", body: () => this.deliveriesTile() },
      { id: "outside", topic: "weather" as Topic, score: this.outsideScore(), fr: "1.2fr", body: () => this.outsideTile() },
      { id: "weather", topic: "weather" as Topic, score: this.S(this.C.weather) && !this.outside().length ? this.rank("weather", 0.8) : -99, fr: "1fr", body: () => this.weatherTile() },
      { id: "dinners", topic: "dinners" as Topic, score: this.dinnersScore(), fr: "1.4fr", body: () => this.dinnersTile() },
    ];
    const shown = cand.filter((c) => c.score > -50).sort((x, y) => y.score - x.score);
    // the right-hand column is the house right now; the big grid is plans and picks, plus anything urgent
    // the right-hand column, top to bottom: the thermostat strip, outside, the lights, music
    const SMALL = ["weather", "lights", "music"], BIG = ["hikes", "trip", "smoker", "timers", "deliveries"];
    const inside = shown.find((c) => c.id === "inside");
    const small = SMALL.map((id) => shown.find((c) => c.id === id)).filter((c): c is (typeof shown)[number] => !!c);
    let main = shown.filter((c) => c.id !== "inside" && !SMALL.includes(c.id));
    main = main.slice(0, main.length >= 6 && !BIG.includes(main[0].id) ? 6 : 5);
    // the big tall spot suits a picture-like tile (hikes, a trip, the smoker…), not a list
    // energy is how the house is doing right now: it sits at the bottom of the grid, under the plans and picks
    const ei = main.findIndex((c) => c.id === "energy");
    if (ei >= 0 && ei < main.length - 1) main.push(main.splice(ei, 1)[0]);
    const bi = main.findIndex((c) => BIG.includes(c.id));
    if (main.length <= 5 && bi > 0) main.unshift(main.splice(bi, 1)[0]);
    const AREAS: Record<number, string[]> = {
      1: ["1 / 1 / 7 / 5"],
      2: ["1 / 1 / 7 / 3", "1 / 3 / 7 / 5"],
      3: ["1 / 1 / 7 / 3", "1 / 3 / 4 / 5", "4 / 3 / 7 / 5"],
      4: ["1 / 1 / 5 / 3", "1 / 3 / 3 / 5", "3 / 3 / 5 / 5", "5 / 1 / 7 / 5"],
      5: ["1 / 1 / 5 / 3", "1 / 3 / 3 / 5", "3 / 3 / 5 / 5", "5 / 1 / 7 / 3", "5 / 3 / 7 / 5"],
      6: ["1 / 1 / 3 / 3", "1 / 3 / 3 / 5", "3 / 1 / 5 / 3", "3 / 3 / 5 / 5", "5 / 1 / 7 / 3", "5 / 3 / 7 / 5"],
    };
    const areas = main.length === 4 && BIG.includes(main[0].id) ? ["1 / 1 / 7 / 3", "1 / 3 / 3 / 5", "3 / 3 / 5 / 5", "5 / 3 / 7 / 5"] : AREAS[main.length] || [];
    const slots: Slot[] = main.map((c, i) => {
      const [r0, c0, r1, c1] = areas[i].split("/").map((x) => Number(x.trim()));
      return { id: c.id, topic: c.topic, area: areas[i], size: r1 - r0 >= 4 && c1 - c0 >= 2 ? "L" : "W", cols: [c0, c1] as [number, number], body: c.body };
    });
    const stack: Slot[] = [];
    if (inside) stack.push({ id: "inside", topic: "inside", area: "", size: small.length ? "C" : "S", cols: [5, 6], body: inside.body });
    small.forEach((c) => stack.push({ id: c.id, topic: c.topic, area: "", size: "S", cols: [5, 6], body: c.body }));
    return { main: slots, stack };
  }
  private tslot(t: Slot, lift: string): TemplateResult {
    this.tsize = t.size;
    const body = t.body();
    this.tsize = "W";
    return html`<div class=${"slot s" + t.size + (lift === t.id ? " lift" : "")} style=${t.area ? "grid-area: " + t.area : ""}>${t.size === "S" ? html`<div class="zw">${body}</div>` : body}${lift === t.id ? html`<span class="liftbadge">Pik is talking about this</span>` : nothing}</div>`;
  }
  /** Which tile Pik's answer is about, so it can stay lit while he talks. */
  private aboutTile(a: string, ids: string[]): string {
    const t = (a || "").toLowerCase();
    if (!t) return "";
    const words = (xs: string[]) => xs.filter((x) => x && x.length > 3).some((x) => t.includes(x.toLowerCase()));
    const tests: Array<[string, () => boolean]> = [
      ["trip", () => /\b(flight|airport|gate|boarding|leave by)\b/.test(t)],
      ["smoker", () => /\b(smoker|probe|brisket|pork butt|ribs? on the smoker)\b/.test(t)],
      ["timers", () => /\btimers?\b/.test(t)],
      ["deliveries", () => /\b(delivery|deliveries|doordash|instacart|grubhub|order)\b/.test(t)],
      ["hikes", () => /\b(hike|hikes|hiking|trail|trailhead)\b/.test(t) || words(this.hikes().map((h) => h.name.replace(/\s+(trail|loop)$/i, "").split(" and ")[0]))],
      ["dinners", () => /\b(dinner|dinners|thaw|recipe)\b/.test(t) || words(this.dinners().map((x) => x.title))],
      ["outside", () => /\b(freeze|frost|smoke|air quality|weather alert|cover the|bring in)\b/.test(t)],
      ["weather", () => /\b(weather|forecast|rain|snow|sunny|cloudy|degrees out|temperature outside)\b/.test(t)],
      ["plants", () => /\b(plants?|water(ing)?|thirst|soil)\b/.test(t) || words(this.groups().map((g) => g.room))],
      ["energy", () => /\b(powerwall|solar|battery|the grid|kwh|kilowatt)\b/.test(t)],
      ["week", () => /\bthis week\b/.test(t)],
      ["cellar", () => /\b(wine|bottle|bottles|cellar)\b/.test(t)],
      ["music", () => /\b(song|playing|music|album|playlist)\b/.test(t)],
      ["inside", () => /\b(thermostat|heat|heating|cooling|degrees inside)\b/.test(t)],
    ];
    for (const [id, test] of tests) if (ids.includes(id) && test()) return id;
    return "";
  }

  private homeLayer(): TemplateResult {
    const d = new Date(this.now);
    const people = this.C.people || [];
    const today = this.today();
    const feed = this.feed().filter((f) => f.cat !== "package" && !this.isDelivery(f)).slice(0, 10);
    const { main, stack } = this.tiles();
    const talking = !!this.talk || !!(this.a && this._t3);
    const pikCls = (this.muted ? "p-muted" : this.talk ? "p-" + this.talk : "p-rest") + (!this.muted && !this.talk && this.S(SCREEN_MEDIA)?.state === "playing" ? " p-groove" : "");
    const sug = this.rules().filter((r) => r.state === "suggested").length;
    const v = this.V;
    const answering = talking && this.talk !== "listen" && this.talk !== "think" && !!this.a;
    const lift = answering ? this.aboutTile(this.a, main.concat(stack).map((t) => t.id)) : "";
    // the card sits beside the lifted tile, never over it
    const liftSlot = main.concat(stack).find((t) => t.id === lift);
    const side = !liftSlot ? "mid" : liftSlot.cols[0] === 5 ? "leftmost" : liftSlot.cols[1] - liftSlot.cols[0] >= 4 ? "mid" : liftSlot.cols[0] === 1 ? "right" : "left";
    // a busy day: Pik moves up beside the clock so Up next gets the room (Pik keeps full size while talking)
    const busy = !talking && today.filter((r) => !r.past).length > 2;
    // hybrid: on an empty day Pik gets room to breathe and Up next shrinks to what it holds
    const idle = this.hy && !talking && !today.filter((r) => !r.past).length && !this.nowFeed(feed, ["outside", "weather", "hikes", "dinners", "trip", "deliveries"]).length;
    // hybrid, not busy: Up next takes only what it needs and Pik keeps the room
    const roomy = this.hy && !talking && !busy;
    const hyg = this.hy ? this.hybridGrid(lift, busy) : null;
    // the week moved to the middle column: Pik gets that room in the top left
    const xl = this.hy && roomy && !idle && !this.narrow && this._midWeek;
    const halo = html`<div class=${"halo" + (busy ? " sm" : idle ? " big" : xl ? " xl" : "") + (talking && this.hy ? " live " + (this.talk || "speak") : "")}>${talking && this.hy && this.talk !== "think" ? html`<span class="sring" aria-hidden="true"></span><span class="sring r2" aria-hidden="true"></span>` : nothing}<button type="button" class=${"pikbtn pik " + pikCls} aria-label="Talk to Pik" @click=${() => this.tapPik()}>${pikArt("Pik")}</button></div>`;
    // who's home is never shown on the screen
    const chips = nothing;
    const top = html`<div class="clock"><b>${hm(d)}</b><span>${d.toLocaleTimeString([], { hour: "numeric" }).replace(/^\d+\s?/, "")} · ${d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</span></div>
<div class="wxl">${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi !== null ? ", high of " + this.hi : ""}${this.S(this.C.thermostat) ? " · " + Math.round(Number(this.S(this.C.thermostat)!.attributes.current_temperature || 0)) + "° inside" : ""}</div>`;
    return html`<div class=${"home" + (talking ? " talking" : "") + (busy ? " busy" : "") + (idle ? " idle" : "") + (roomy ? " roomy" : "") + (this.hy ? " hy" : "")}>
<div class="left">
${busy ? html`<div class="lhead">${halo}<div class="lhtx">${top}</div></div>${chips}` : html`${top}${chips}${halo}`}
${talking && this.hy ? this.talkCard() : html`<div class="bubble" aria-live=${talking ? "off" : "polite"}>
<div class="who"><span>${this.hy ? "A word from Pik" : "Pik"}</span></div>
<div class=${"line" + (this.headline().length > 110 ? " s3" : this.headline().length > 70 ? " s2" : "")}>${this.headline()}</div>
${this.weekNote()}
</div>
${this.nowPanel(today, feed, this.hy ? this._hyShown : main.concat(stack).map((t) => t.id))}
${this.hy && roomy && !this.narrow && !this._midWeek && (this.calEvents.length || this.week()) ? html`<div class="lweek">${this.weekMini()}</div>` : nothing}`}
<div class="leftfoot">
${v ? html`<button type="button" class=${"chip" + (this.muted ? " on" : "")} aria-pressed=${this.muted ? "true" : "false"} @click=${() => this.toggleMic()}>${this.muted ? "Mic off" : "Mic on"}</button>` : nothing}
<button type="button" class="chip" @click=${() => { this.sheet = "notes"; this.requestUpdate(); }}>Pik's notes${sug ? html` <b style="color: var(--clay)">· ${sug} new</b>` : nothing}</button>
</div>
</div>
${hyg || html`<div class=${"tgrid" + (stack.length ? "" : " nostack")}>
<div class="tmain">${main.map((t) => this.tslot(t, lift))}</div>
${stack.length ? html`<div class="tstack">${stack.map((t) => this.tslot(t, lift))}</div>` : nothing}
</div>`}
${talking && !this.hy ? this.stage(pikCls, side) : nothing}
</div>`;
  }
  /**
   * Now: the shared heads-up for the next day or so. What's planned, plus anything one of you (or the house) needs the
   * other to know or do. No receipts ("added to both calendars"), nothing a tile on screen already shows, and notes
   * fade after two days unless they set their own end.
   */
  private nowFeed(feed: FeedRow[], shown: string[]): FeedRow[] {
    const has = (id: string) => shown.includes(id);
    const now = this.now;
    return feed.filter((f) => {
      if (f.fid.startsWith("cal-") || /^on both calendars:/i.test(f.title)) return false;
      // the morning "Today: …" summary repeats the calendar rows right above it
      if (f.fid === "today-plans") return false;
      if (has("outside") && f.topic === "weather") return false;
      if (has("hikes") && /\bhikes?\b|\btrail\b/i.test(f.title)) return false;
      if (has("dinners") && /\bdinners?\b|\bthaw\b/i.test(f.title)) return false;
      if (has("trip") && /\b(flight|airport|gate)\b/i.test(f.title)) return false;
      if (has("deliveries") && this.isDelivery(f)) return false;
      if (!f.urgent && !f.expires && f.at && now - f.at > 48 * 3600e3) return false;
      return true;
    });
  }
  /** Calendar rows to show: what fits after the feed cards, leaving a line for "+N more" when some won't fit. */
  private nowCap(n: number, feed: number): number {
    if (this.narrow) return n > 6 ? 5 : 6;
    const room = Math.max(1, this._nowFit - feed);
    // the measured fit already leaves room for the "+N more" link
    return room;
  }
  private nowPanel(today: TodayRow[], allFeed: FeedRow[], shown: string[], title = "Up next"): TemplateResult {
    const people = this.C.people || [];
    const feed = this.nowFeed(allFeed, shown);
    return html`<div class="panel now">
<div class="phead"><span class="eb">${ico("plans")}${title}</span><span class="legend">${people.map((p) => html`<i style=${"background: " + p.color}></i>${p.name}`)}<i style="background: #5E8A5A"></i>Both${today.some((r) => r.who === "?") ? html`<i class="unk" aria-hidden="true"></i>Unassigned` : nothing}</span></div>
<div class="rows">${repeat(today.map((r, i) => ({ r, i, done: !!r.ck && this.isChecked(r.ck) })).sort((a, b) => (a.done === b.done ? a.i - b.i : a.done ? 1 : -1)).slice(0, this.nowCap(today.length, feed.length)), (x) => x.r.key, ({ r, done }) => html`<div class=${"nrow" + (r.past ? " past" : "") + (done ? " ticked" : "") + (this.hy && !r.past && !done && r === today.find((q) => !q.past) ? " next" : "")}><button type="button" class="nmain" @click=${() => r.tap && r.tap()}>
<span class="t">${r.t}${r.tsub ? html`<small>${r.tsub}</small>` : nothing}</span><span class=${"c" + (r.who === "?" ? " unk" : "")} style=${r.who === "?" ? "border-color: " + r.color : "background: " + r.color} role="img" aria-label=${r.who === "?" ? "unassigned (the event doesn't say who it's for)" : r.who === "both" ? "for both" : "for " + ((this.person(r.who || "")?.name) || r.who)}></span><span class="w"><b>${r.what}</b>${r.note ? html`<small>${r.note}</small>` : nothing}</span></button>${r.ck ? html`<button type="button" class=${"nck" + (done ? " on" : "") + (this.cmds.busy("ck:" + r.ck) ? " pend" : "")} aria-busy=${this.cmds.busy("ck:" + r.ck) ? "true" : "false"} aria-label=${(done ? "Mark not done: " : "Mark done: ") + r.what} @click=${() => this.toggleCheck(r.ck!)}></button>` : nothing}${r.ck && this.cmds.get("ck:" + r.ck) && !this.cmds.busy("ck:" + r.ck) ? this.cmdNote("ck:" + r.ck, "row") : nothing}</div>`)}${repeat(feed, (f) => f.uid, (f) => {
      const p = this.person(f.who);
      return html`<div class=${"nrow f" + (f.urgent ? " urgent" : "")}>
<span class="t">${p ? p.name : "House"}</span>${p ? html`<span class="av xs" style=${"background: " + p.color}>${p.name[0]}</span>` : html`<span class="av xs house" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 11 12 4l9 7v9H3z"></path></svg></span>`}
<button type="button" class="w fb" @click=${f.primary}><b>${f.title}</b><small>${[p ? p.name + "'s Pik" : f.label, !p && f.detail ? f.detail : ""].filter(Boolean).join(" · ")}</small></button>
<button type="button" class="fx" aria-label=${f.secLabel} @click=${f.secondary}>×</button></div>`;
    })}${today.length > this.nowCap(today.length, feed.length) ? html`<button type="button" class="nmore" @click=${() => this.openStory("day")}>+${today.length - this.nowCap(today.length, feed.length)} more today · see the whole day</button>` : nothing}
${!today.length && !feed.length ? (this.calFailed && !this.calOkAt ? html`<div class="empty">Couldn't reach the calendar. Trying again in a few minutes.</div>` : title === "Later today" ? html`<div class="empty">Nothing else today.</div>` : html`<div class="empty">You're all caught up.<small>${this.hy && this.tripAhead() ? "Next: " + this.tripAheadWord() + "'s flight." : "Send Pik a plan and it shows up here."}</small></div>`) : nothing}
${this.calFailed && this.calOkAt ? html`<div class="calstale">Calendar as of ${hmA(new Date(this.calOkAt))} · couldn't refresh</div>` : nothing}</div>
</div>`;
  }
  /** Pik talks in a speech bubble under his face in the left column: the rest of the screen stays as it is, and the
   *  tile he's talking about lights up. Tap the bubble to dismiss it. */
  private talkCard(): TemplateResult {
    const pages = this.pages(this.a), ci = Math.min(this.capIdx, pages.length - 1);
    const listen = this.talk === "listen", think = this.talk === "think";
    const line = listen ? (this.q || "I'm listening…") : think ? "Let me think…" : pages[ci] || "";
    const sz = line.length > 150 ? " s3" : line.length > 90 ? " s2" : "";
    const end = () => { clearTimeout(this._t3); this._t3 = undefined; this.talk = null; this.requestUpdate(); };
    return html`<div class=${"talkcard" + (listen ? " listen" : think ? " think" : "")} role="status" aria-live="polite" @click=${end}>
<div class="tkhead"><span class="eb">${listen ? "Listening" : think ? "Thinking" : "Pik"}</span>${this.talk === "speak" ? html`<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>` : think ? html`<span class="tkdots" aria-hidden="true"><i></i><i></i><i></i></span>` : nothing}</div>
${this.q && !listen ? html`<div class="tkq">“${this.q}”</div>` : nothing}
<div class=${"tkline" + sz + (listen && !this.q ? " dim" : "")}>${line}</div>
${pages.length > 1 && !listen && !think ? html`<div class="stprog">${pages.map((_p, k) => html`<i class=${k <= ci ? "on" : ""}></i>`)}</div>` : nothing}
</div>`;
  }
  /** Pik takes the stage: everything dims, his answer rises in a big card, and the tile he's talking about stays lit. */
  private stage(pikCls: string, side: string): TemplateResult {
    const pages = this.pages(this.a), ci = Math.min(this.capIdx, pages.length - 1);
    const line = this.talk === "listen" ? (this.q || "I'm listening…") : this.talk === "think" ? "Let me think…" : pages[ci] || "";
    const sz = line.length > 100 ? " s3" : line.length > 60 ? " s2" : "";
    const end = () => { clearTimeout(this._t3); this._t3 = undefined; this.talk = null; this.requestUpdate(); };
    return html`<div class="stscrim" @click=${end}></div>
<div class=${"stage " + side} aria-live="polite">
<div class="sthead">
<div class="sthalo"><span class="sring" aria-hidden="true"></span><span class="sring r2" aria-hidden="true"></span><div class=${"pik " + pikCls}>${pikArt("Pik")}</div></div>
<div class="stmeta"><div class="stwho"><span class="eb">Pik</span>${this.talk === "speak" ? html`<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>` : nothing}</div>
${this.q && this.talk !== "listen" ? html`<div class="stq">You asked: “${this.q}”</div>` : this.talk === "listen" ? html`<div class="stq">Listening…</div>` : nothing}</div>
</div>
<div class=${"stline" + sz + (this.talk === "listen" && !this.q ? " dim" : "")}>${line}</div>
${pages.length > 1 && this.talk !== "listen" && this.talk !== "think" ? html`<div class="stprog">${pages.map((_p, k) => html`<i class=${k <= ci ? "on" : ""}></i>`)}</div>` : nothing}
</div>`;
  }

  private energySheet(): TemplateResult {
    const e = this.energy();
    return html`<div class="scrim" @click=${() => { this.sheet = ""; }}></div><div class="sheet darkx esheet">${e ? this.energyBig(e, true) : html`<div class="shtop"><h2>Energy</h2><button type="button" class="done" @click=${() => { this.sheet = ""; }}>Done</button></div><div class="empty" style="color: #fff">The Powerwall isn't reporting right now.</div>`}</div>`;
  }
  private notesSheet(): TemplateResult {
    const rs = this.rules();
    const on = rs.filter((r) => r.state === "on"), sug = rs.filter((r) => r.state === "suggested");
    const s = (this.S(this.C.learning)?.attributes.scores || {}) as Record<string, number>;
    const tops = Object.keys(s).filter((k) => k.indexOf("@") < 0 && TOPIC_NAME[k]).map((k) => ({ k, v: s[k] })).sort((a, b) => b.v - a.v);
    const max = Math.max(1, ...tops.map((t) => Math.abs(t.v)));
    const rm = (r: Rule) => this.act("g:rule", "Removing that rule", "Okay, that rule's gone", "todo", "remove_item", { item: r.uid }, { entity_id: this.C.rules });
    const keep = (r: Rule) => { const j = Object.assign({}, parseDesc(this.ruleItems.find((i) => i.uid === r.uid)?.description) as Record<string, unknown>, { state: "on", by: this.whoHere() }); this.act("g:rule", "Saving that rule", "Done. The screen will follow that", "todo", "update_item", { item: r.uid, description: JSON.stringify(j) }, { entity_id: this.C.rules }); };
    return html`<div class="scrim" @click=${() => { this.sheet = ""; }}></div><div class="sheet">
<div class="shtop"><h2>Pik's notes</h2><button type="button" class="done" @click=${() => { this.sheet = ""; }}>Close</button></div>
<div style="display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 34px; flex: 1; min-height: 0">
<div style="overflow: auto; min-height: 0">
${sug.length ? html`<div class="eb" style="color: var(--clay)">Pik suggests</div>${sug.map((r) => html`<div class="rule"><div class="rw">${r.words}${r.why ? html`<small>${r.why}</small>` : nothing}</div><button type="button" class="chip on" @click=${() => keep(r)}>Yes</button><button type="button" class="chip" @click=${() => rm(r)}>No thanks</button></div>`)}<div style="height: 18px"></div>` : nothing}
<div class="eb">Rules you've given me</div>
${on.length ? on.map((r) => html`<div class="rule"><div class="rw">${r.words}<small>${[r.by ? "From " + r.by[0].toUpperCase() + r.by.slice(1) : "", r.until ? "until " + new Date(Date.parse(r.until)).toLocaleDateString([], { month: "short", day: "numeric" }) : ""].filter(Boolean).join(" · ")}</small></div><button type="button" class="chip" @click=${() => rm(r)}>Remove</button></div>`)
      : html`<div class="empty">None yet. Tell me, like “Hey Luna, show less wine stuff in the morning” or “always show the doorbell at night.”</div>`}
</div>
<div><div class="eb">What I've noticed</div>
<p style="font-size: 15px; color: var(--mute2); line-height: 1.5; margin: 8px 0 14px">What you two tap and open moves up; what you clear or skip moves down. Old habits fade after a couple of weeks. The doorbell, time to go and timers always break through.</p>
${tops.length ? html`<div class="bars">${tops.slice(0, 8).map((t) => html`<div class="lbar"><span>${TOPIC_NAME[t.k]}</span><span class="tk"><i style=${"left: 50%; width: " + (Math.abs(t.v) / max) * 50 + "%; background: " + (t.v >= 0 ? "#5E8A5A" : "#E39B4B") + (t.v < 0 ? "; left: " + (50 - (Math.abs(t.v) / max) * 50) + "%" : "")}></i></span><span style="color: var(--mute); text-align: right">${t.v >= 0 ? "more" : "less"}</span></div>`)}</div>`
      : html`<div class="empty">Still learning. Give it a week or two of use.</div>`}
<div class="eb" style="margin-top: 22px">This screen</div>
<div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 10px"><button type="button" class=${"chip" + (this.lite ? " on" : "")} aria-pressed=${this.lite ? "true" : "false"} @click=${() => this.setLite(!this.lite)}>Simpler effects${this.lite ? " · on" : ""}</button></div>
<p style="font-size: 15px; color: var(--mute2); line-height: 1.5; margin: 8px 0 12px">${this.devLayout === "new" ? "This screen is previewing the new home. The other screens are unchanged." : this.devLayout === "classic" ? "This screen is set to the classic home." : this.hy ? "This screen shows the new home, like the rest of the house." : "This screen shows the classic home, like the rest of the house."}</p>
<div style="display: flex; gap: 10px; flex-wrap: wrap">${this.hy ? html`<button type="button" class="chip" @click=${() => this.setDevLayout("classic")}>Use the classic home here</button>` : html`<button type="button" class="chip on" @click=${() => this.setDevLayout("new")}>Preview the new home here</button>`}${this.devLayout ? html`<button type="button" class="chip" @click=${() => this.setDevLayout("")}>Follow the house setting</button>` : nothing}</div>
</div></div></div>`;
  }

  // ---------------- phone ----------------

  /** A moment on the phone: a banner at the top instead of taking over the screen. */
  private banner(m: Moment): TemplateResult {
    const now = this.now;
    if (m.kind === "leave") {
      const lv = this.leaveInfo()!;
      const mins = Math.max(0, Math.ceil((lv.at - now) / 60000));
      return html`<div class="ban navy"><div class="bk">Time to go</div><div class="bt">${mins > 0 ? "Leave at " + hmA(new Date(lv.at)) + " · " + mins + " min" : "Time to head out"}</div><div class="bs">${lv.t}${lv.drive ? " · " + lv.drive + " drive" : ""}</div>
<div class="bb"><button type="button" class="pill sun" @click=${() => { this.svcSay("script", (this.C.leaving_script || "script.pik_leaving").replace("script.", "")); this.hide(m.key); }}>We're leaving</button><button type="button" class="pill ghost" @click=${() => this.dismissMoment(m, 5 * 60000)}>5 more min</button></div></div>`;
    }
    if (m.kind === "doorbell") {
      const rg = this.C.ring!;
      const cam = this.S(rg.camera);
      const pic = cam && cam.attributes.entity_picture ? String(cam.attributes.entity_picture) + "&t=" + Math.floor(now / 2000) : "";
      return html`<div class="ban ring"><div class="bk">${rg.name || "Doorbell"} · ${hmA(new Date(Date.parse(this.S(rg.ding)!.state)))}</div><div class="bt">Someone's at the ${(rg.name || "door").toLowerCase()}</div>
${pic ? html`<img class="bimg" src=${pic} alt="Live view" @click=${() => this.moreInfo(rg.camera)}>` : nothing}
<div class="bb">${rg.light ? html`<button type="button" class="pill sun" @click=${() => this.lightsCmd("g:light", [rg.light!], this.S(rg.light)?.state !== "on", "the light")}>Light ${this.S(rg.light)?.state === "on" ? "off" : "on"}</button>` : nothing}<button type="button" class="pill ghost" @click=${() => this.dismissMoment(m)}>Done</button></div></div>`;
    }
    if (m.kind === "timer") {
      const t = poolTimers(this.H, this.C.timers || 12).find((y) => m.key === "timer-" + y.id + "-" + y.end);
      return html`<div class="ban paper"><div class="bk">Timer done</div><div class="bt">${t ? t.label : "Timer"}</div>
<div class="bb"><button type="button" class="pill ink" @click=${() => { if (t) this.act("g:timer", "Stopping the " + t.label + " timer", "Timer stopped", "script", "kitchen_timer_stop", { slot: t.id }); this.hide(m.key); }}>Got it</button><button type="button" class="pill ghost" @click=${() => { if (t) this.act("g:timer", "Adding 5 minutes", "5 minutes added to " + t.label, "script", "kitchen_timer_add5", { slot: t.id }); this.hide(m.key); }}>+5 min</button></div></div>`;
    }
    if (m.kind === "storm") {
      const st = this.C.storm!;
      const w = st.watch ? this.S(st.watch) : undefined;
      return html`<div class="ban storm"><div class="bk">Weather alert</div><div class="bt">${this.S(st.alert)?.state}</div><div class="bs">Storm Watch is ${w && w.state === "on" ? "on" : "off"}${this.energy() ? " · Powerwall " + this.energy()!.pct + "%" : ""}</div>
<div class="bb">${w && w.state !== "on" ? html`<button type="button" class="pill sun" @click=${() => this.cmds.run("g:storm", { doing: "Turning on Storm Watch", ok: "Storm Watch is on", needs: [st.watch!], retry: true, timeout: 10000, call: () => this.H.callService("switch", "turn_on", {}, { entity_id: st.watch }), confirm: () => this.S(st.watch)?.state === "on" })}>Turn on Storm Watch</button>` : nothing}<button type="button" class="pill ghost" @click=${() => this.dismissMoment(m)}>Got it</button></div></div>`;
    }
    const ck = this.cook as { due_now?: Array<{ id: string; when: string; task: string }> };
    const due = (ck.due_now || [])[0];
    const hol = this.holiday();
    return html`<div class="ban paper"><div class="bk">${hol ? hol.name : "Cooking"} · due ${due.when.replace(/^\w+ /, "").replace(/ \(moved.*\)/, "")}</div><div class="bt" style="font-size: 22px">${due.task}</div>
<div class="bb"><button type="button" class="pill ink" @click=${() => { this.act("g:cook", "Ticking off " + due.id, "Ticked off", "script", (this.C.cooking!.done_script || "script.holiday_task_done").replace("script.", ""), { task: due.id }); this.hide(m.key); this.cookAt = 0; }}>Done</button>${hol ? html`<button type="button" class="pill ghost" @click=${() => this.navigate(hol.path)}>Open the plan</button>` : nothing}<button type="button" class="pill ghost" @click=${() => this.dismissMoment(m, 10 * 60000)}>Later</button></div></div>`;
  }

  /** Light groups with one tap each: off if anything's on, otherwise on. */
  private lightsTile(): TemplateResult {
    const col = this.tsize === "S";
    const gs = (this.C.lights || []).map((g) => ({ name: g.name, on: g.entities.filter((id) => this.S(id)?.state === "on").length }));
    // in the narrow right-hand column: one room per row, the ones with lights on first
    if (col) gs.sort((a, b) => Number(b.on > 0) - Number(a.on > 0));
    const open = (room: string) => { this.log("inside", "open"); this.lightsRoom = room; this.sheet = "lights"; this.requestUpdate(); };
    return html`<div class=${"tile lightsT" + (col ? " col" : "")}>
<button type="button" class="lhead" @click=${() => open("")}><span class="eb">${ico("lights")}Lights · ${gs.reduce((a, g) => a + g.on, 0)} on</span><span class="lall">${col ? "All ›" : "All lights ›"}</span></button>
<div class="lgrid">${gs.map((g) => html`<button type="button" class=${"lg" + (g.on ? " on" : "")} @click=${() => open(g.name)}><b>${g.name}</b>${g.on ? html`<span class="lcnt" aria-label=${g.on + (g.on > 1 ? " lights on" : " light on")}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5a4.6 4.6 0 0 0-2.7 8.3c.5.4.8.9.8 1.5v.7h3.8v-.7c0-.6.3-1.1.8-1.5A4.6 4.6 0 0 0 8 1.5z" fill="currentColor"></path><path d="M6.3 13.6h3.4M6.8 15h2.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"></path></svg>${g.on}</span>` : nothing}</button>`)}</div></div>`;
  }

  /** Every light, room by room: tap a light to switch it, slide to dim it. */
  private lightsSheet(): TemplateResult {
    const rooms = (this.C.lights || []).map((g) => ({ name: g.name, ids: g.entities.filter((id) => this.S(id)) }));
    const strip = (name: string, room: string) => {
      const n = name.replace(new RegExp("^" + room.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*", "i"), "").trim();
      return n ? n[0].toUpperCase() + n.slice(1) : name;
    };
    const dimmable = (e: HState) => { const m = (e.attributes.supported_color_modes || []) as string[]; return e.entity_id.startsWith("light.") && m.length > 0 && !(m.length === 1 && m[0] === "onoff"); };
    const close = () => { this.sheet = ""; this.lightsRoom = ""; };
    const anyOn = rooms.some((r) => r.ids.some((id) => this.S(id)?.state === "on"));
    window.setTimeout(() => {
      if (!this.lightsRoom) return;
      const el = this.renderRoot.querySelector("[data-room=\"" + this.lightsRoom + "\"]") as HTMLElement | null;
      const box = this.renderRoot.querySelector(".lrooms") as HTMLElement | null;
      if (el && box && !el.dataset.scrolled) { el.dataset.scrolled = "1"; box.scrollTop = el.offsetTop - box.offsetTop; }
    }, 50);
    return html`<div class="scrim" @click=${close}></div><div class="sheet lsheet">
<div class="shtop"><h2>Lights</h2>${anyOn || this.cmds.get("lights:all") ? html`<button type="button" class="chip" ?disabled=${this.cmds.busy("lights:all")} @click=${() => this.lightsCmd("lights:all", rooms.flatMap((r) => r.ids.filter((id) => this.S(id)?.state === "on")), false, "every light")}>All off</button>` : nothing}<button type="button" class="done" @click=${close}>Close</button></div>
${this.cmdNote("lights:all", "insheet")}
<div class="lrooms">${rooms.map((r) => {
      const on = r.ids.filter((id) => this.S(id)?.state === "on").length;
      return html`<section class="lroom" data-room=${r.name}>
<div class="lrh"><b>${r.name}</b><span>${on ? on + " on" : "all off"}</span><button type="button" class="chip" ?disabled=${this.cmds.busy("room:" + r.name) || r.ids.every((id) => this.S(id)?.state === "unavailable")} @click=${() => this.lightsCmd("room:" + r.name, on ? r.ids.filter((id) => this.S(id)?.state === "on") : r.ids, !on, "the " + r.name.toLowerCase() + " lights")}>${on ? "Room off" : "Room on"}</button></div>
${this.cmdNote("room:" + r.name, "insheet")}
${r.ids.map((id) => {
        const e = this.S(id)!;
        const isOn = e.state === "on";
        const pct = isOn && typeof e.attributes.brightness === "number" ? Math.round((Number(e.attributes.brightness) / 255) * 100) : 0;
        const name = strip(String(e.attributes.friendly_name || id), r.name);
        return html`<div class=${"lrow" + (isOn ? " on" : "") + (e.state === "unavailable" ? " na" : "")}>
<button type="button" class="ltog" role="switch" aria-checked=${isOn ? "true" : "false"} aria-busy=${this.cmds.busy("light:" + id) ? "true" : "false"} aria-label=${name + (e.state === "unavailable" ? ", unavailable" : "")} ?disabled=${e.state === "unavailable" || this.cmds.busy("light:" + id)} @click=${() => this.lightsCmd("light:" + id, [id], !isOn, name)}>
<span class="lbulb"></span><span class="lname">${name}</span><span class="lstate">${e.state === "unavailable" ? "offline" : isOn ? (pct ? pct + "%" : "on") : "off"}</span><span class="sw"><i></i></span></button>
${dimmable(e) && isOn ? html`<input class="ldim" type="range" min="1" max="100" .value=${String(pct || 100)} aria-label=${name + " brightness"} @change=${(ev: Event) => { const v = Number((ev.target as HTMLInputElement).value); this.cmds.run("light:" + id, { doing: "Setting " + name + " to " + v + "%", ok: name + " at " + v + "%", device: name, needs: [id], replace: true, retry: true, timeout: 12000, call: () => this.H.callService("light", "turn_on", { brightness_pct: v }, { entity_id: id }), confirm: () => { const b = Number(this.S(id)?.attributes.brightness); return isFinite(b) && Math.abs(Math.round((b / 255) * 100) - v) <= 2; } }); }}>` : nothing}
${this.cmdNote("light:" + id, "insheet")}
</div>`;
      })}</section>`;
    })}</div></div>`;
  }

  /** The phone's "The house" row: the same tiles as the kitchen, drawn smaller. */
  /** The phone's house grid: real compact cards, two across, every control at least 44px. Live or urgent
   *  things (timers, the smoker, deliveries, music) take the full width with their own tile. */
  private phCard(id: string, e: Energy | null, timers: PoolTimer[]): TemplateResult {
    const card = (cls: string, icon: string, eb: string, big: unknown, sub: unknown, tap?: () => void, extra: unknown = nothing) => tap
      ? html`<button type="button" class=${"pc " + cls} @click=${tap}><span class="eb">${ico(icon)}${eb}</span><b class="pcbig">${big}</b><span class="pcsub">${sub}</span>${extra}</button>`
      : html`<div class=${"pc " + cls}><span class="eb">${ico(icon)}${eb}</span><b class="pcbig">${big}</b><span class="pcsub">${sub}</span>${extra}</div>`;
    if (id === "inside") {
      const c = this.S(this.C.thermostat)!;
      const cur = Number(c.attributes.current_temperature), sp = Number(c.attributes.temperature);
      const act = String(c.attributes.hvac_action || "");
      const nudge = (d: number) => this.setTemp(d);
      return html`<div class=${"pc pc-in" + (act === "heating" ? " heat" : act === "cooling" ? " cool" : "")}><span class="eb">${ico("inside")}Inside</span>
<div class="pcrow"><button type="button" class="pcn" aria-label="Cooler" @click=${() => nudge(-0.5)}>−</button><button type="button" class="pcbig" @click=${() => this.moreInfo(this.C.thermostat!)}>${isFinite(cur) ? Math.round(cur) + "°" : "—"}</button><button type="button" class="pcn" aria-label="Warmer" @click=${() => nudge(0.5)}>+</button></div>
<span class="pcsub">${act === "heating" ? "Heating to " + sp + "°" : act === "cooling" ? "Cooling to " + sp + "°" : isFinite(sp) ? "Set to " + sp + "°" : ""}</span></div>`;
    }
    if (id === "outside") {
      const x = this.outside()[0];
      const st = this.S(this.C.weather)?.state || "";
      return card("pc-out" + (x ? " warn" : ""), "weather", x ? "Outside · heads up" : "Outside", this.outTemp(), (this.S(this.C.sun)?.state === "below_horizon" && /^(sunny|clear-night)$/.test(st) ? "Clear" : condWord(st)) + (this.hi !== null ? " · high " + this.hi + "°" : "") + (this.low !== null ? " · low " + this.low + "°" : ""), () => this.moreInfo(this.C.weather!));
    }
    if (id === "lights") {
      const gs = (this.C.lights || []).map((g) => ({ name: g.name, on: g.entities.filter((x) => this.S(x)?.state === "on").length }));
      const n = gs.reduce((a, g) => a + g.on, 0), rooms = gs.filter((g) => g.on).map((g) => g.name);
      return card("pc-li" + (n ? " on" : ""), "lights", "Lights", n ? n + " on" : "All off", rooms.length ? rooms.slice(0, 3).join(", ") + (rooms.length > 3 ? " +" + (rooms.length - 3) : "") : "Tap for every room", () => { this.log("inside", "open"); this.lightsRoom = ""; this.sheet = "lights"; this.requestUpdate(); });
    }
    if (id === "plants") {
      const g = this.groups(), dry = g.filter((x) => x.dry).length, off = g.filter((x) => x.state === "offline").length;
      const pl = this.plantsLine();
      return card("pc-pl" + (dry ? " warn" : ""), "plants", "Plants", dry ? dry + " dry" : off === g.length ? "Offline" : "All good", pl.text.replace(/^Plants · /, "").replace(/^./, (c) => c.toUpperCase()), () => this.openStory("plants"));
    }
    if (id === "energy" && e) {
      return card("pc-en", "solar", "Energy", html`${e.house.toFixed(1)}<small> kW in use</small>`, e.main.replace(/\.$/, ""), () => { this.log("energy", "open"); this.sheet = "energy"; this.requestUpdate(); }, html`<span class="pcbat"><i style=${"--p:" + Math.round(e.pct) + "%"}></i>${Math.round(e.pct)}%</span>`);
    }
    return html`<div class="pc pc-wide">${this.houseTile(id, e, timers)}</div>`;
  }

  // ------------------------------------------------------------------ hybrid home (prototype)
  /** The next flight in the coming week, for "looking ahead" (trip() only looks 30 hours out). */
  private tripAhead(): { e: CalEvent; dep: number } | null {
    const e = this.calEvents.find((x) => /\bflight\b/i.test(x.summary) && /T/.test(x.start) && startMs(x) > this.now && startMs(x) - this.now < 7 * 864e5);
    return e ? { e, dep: startMs(e) } : null;
  }
  private tripAheadWord(): string {
    const t = this.tripAhead();
    if (!t) return "";
    const k = Math.round((new Date(t.dep).setHours(0, 0, 0, 0) - new Date(this.now).setHours(0, 0, 0, 0)) / 864e5);
    return k === 0 ? "Today" : k === 1 ? "Tomorrow" : new Date(t.dep).toLocaleDateString([], { weekday: "long" });
  }
  /**
   * How the house arranges itself right now.
   *  priority: one thing really matters (a flight within a day, a cook on the smoker) and the day is otherwise clear: one hero.
   *  busy: a full calendar or several things to act on: they share the feature area, Pik moves beside the clock.
   *  quiet: nothing pressing: two or three editorial picks (hikes, a wine, dinner) share the space.
   * Inside, Outside, Lights and music never move (right rail).
   */
  private hyPlan(busyCal: boolean): { mode: "quiet" | "priority" | "busy"; feat: string[]; mid: string[]; strips: string[]; under: string[] } {
    const t = this.trip();
    const tripSoon = !!t && t.dep - this.now < 24 * 3600e3;
    const smokeOn = !!this.C.smoke && this.S(this.C.smoke.active)?.state === "on";
    const dry = this.groups().some((g) => g.dry);
    const e = this.energy();
    const acts: string[] = [];
    if (smokeOn) acts.push("smoker");
    if (tripSoon) acts.push("trip");
    if (this.deliveries().length) acts.push("deliveries");
    // nobody waters after wine time: in the evening dry plants stay in the middle column and the cellar takes the big spot
    if (dry && !this.wineTime) acts.push("plants");
    if (this.dinnersScore() >= 5) acts.push("dinners");
    const edit: string[] = [];
    if (this.hikes().length && !this.hikes().every((h) => h.done) && this.hikeDoable()) edit.push("hikes");
    if (this.cellarItems.length && this.wineTime) edit.push("cellar");
    if (this.dinners().length && !acts.includes("dinners")) edit.push("dinners");
    const hero = acts.find((a) => a === "smoker" || a === "trip");
    let mode: "quiet" | "priority" | "busy" = "quiet";
    let feat: string[];
    if (hero && !busyCal && acts.length === 1) { mode = "priority"; feat = [hero]; }
    else if (busyCal || acts.length >= 2) {
      mode = "busy";
      // today's things before tomorrow's: a flight more than 12 hours out waits below a task for this morning
      const later = (a: string) => (a === "trip" && !!t && t.dep - this.now > 12 * 3600e3 ? 1 : 0);
      feat = acts.slice().sort((a, b) => later(a) - later(b)).slice(0, 2);
      if (feat.length < 2 && edit.length) feat.push(edit[0]);
    }
    else {
      // something to do today (dinner to start, plants to check) comes before something nice to browse
      feat = acts.concat(edit.filter((x) => !acts.includes(x))).slice(0, 2);
      // never a lone, forced hero on a quiet day: the next trip or the week shares the space instead
      if (feat.length === 1 && !acts.length) feat.push(this.week() || this.calEvents.length ? "week" : "ahead");
    }
    // the middle column: plants and energy, unless plants moved up; whatever's left becomes a recognisable strip
    // a lone feature on a quiet day: energy moves up beside it, so neither column is left half empty
    if (mode === "quiet" && feat.length === 1 && e) feat.push("energy");
    // nothing to do and nothing to browse (plants fine, no trip, before wine time): the feature column was left
    // empty. The week goes up top with energy (and the Spanish tile beside it) below. (2026-12-13)
    // Any mode, not just quiet (2026-12-16: a busy calendar with nothing to act on left it empty again).
    if (!feat.length) feat = [this.week() || this.calEvents.length ? "week" : this.tripAhead() ? "ahead" : "", e ? "energy" : ""].filter(Boolean);
    // and if there's no week, trip or energy either, the plants take it rather than leave half the screen blank
    if (!feat.length && this.groups().length) feat = ["plants"];
    const mid = [!feat.includes("plants") && this.groups().length ? "plants" : "", e && !feat.includes("energy") ? "energy" : ""].filter(Boolean);
    // a busy day: the week at a glance fills the middle column under energy
    if (mode === "busy" && mid.length < 2 && this.calEvents.length && !feat.includes("week")) mid.push("week");
    const rest = edit.filter((x) => !feat.includes(x));
    const ahead = !feat.includes("trip") && this.tripAhead() ? ["ahead"] : [];
    // under a hero the extras sit as strips beneath it; otherwise they go to the foot of the middle column
    const under = mode === "priority" ? rest.slice(0, 2) : [];
    const strips = mode === "priority" ? ahead : (mode === "busy" ? rest.slice(0, 2) : ahead.concat(rest.slice(0, 1)));
    return { mode, feat, mid, strips, under };
  }
  /** The layout doesn't reshuffle on small changes: a new plan has to hold for 90 seconds before it's used, unless
   *  something that needs action arrived or cleared (a trip, the smoker, a delivery), which applies at once. */
  private _born = Date.now();
  private _plan: { sig: string; p: ReturnType<PikHomeCard["hyPlan"]>; cand?: string; candAt?: number } | null = null;
  private hyPlanStable(busyCal: boolean): ReturnType<PikHomeCard["hyPlan"]> {
    const p = this.hyPlan(busyCal);
    const sig = JSON.stringify(p);
    const cur = this._plan;
    const urgent = (x: ReturnType<PikHomeCard["hyPlan"]>) => x.feat.concat(x.mid, x.strips).filter((a) => ["smoker", "trip", "deliveries", "plants"].includes(a) && x.feat.includes(a)).sort().join() + "|" + x.mode;
    // while data is still arriving (the first minute, or nothing to feature yet) the newest plan always wins
    const settling = Date.now() - this._born < 60e3 || !cur || !cur.p.feat.length;
    if (settling || cur.sig === sig || urgent(p) !== urgent(cur.p)) { this._plan = { sig, p }; return p; }
    if (cur.cand !== sig) { cur.cand = sig; cur.candAt = this.now; return cur.p; }
    if (this.now - (cur.candAt || 0) >= 90e3) { this._plan = { sig, p }; return p; }
    return cur.p;
  }
  /** A hike is worth featuring from Thursday through Saturday, and on Sunday while one can still be finished in daylight. */
  private hikeDoable(): boolean {
    const wd = new Date(this.now).getDay();
    if (wd === 4 || wd === 5) return true;
    if (wd !== 6 && wd !== 0) return false;
    const set = Date.parse(String(this.S(this.C.sun)?.attributes.next_setting || ""));
    if (!isFinite(set) || set - this.now > 14 * 3600e3) return false;
    // the same rule as the tile's "Leave by": the drive, the hike and 15 minutes to spare before sunset
    return this.hikes().some((h) => { const hr = (h.miles ? h.miles / 2.5 : 0) + (h.gain ? (h.gain / 1000) * 0.5 : 0); return !h.done && hr > 0 && set - hr * 3600e3 - 15 * 60e3 - (h.drive || 0) * 60e3 > this.now; });
  }
  /** What the hybrid page is showing, so Up next doesn't repeat it (deliveries, a trip, hikes, dinners). */
  private _hyShown: string[] = [];
  private _midWeek = false;
  private hybridGrid(lift: string, busyCal: boolean): TemplateResult {
    this._accents = 0;
    const e = this.energy();
    const pl = this.hyPlanStable(busyCal);
    this._hyShown = [...pl.feat, ...pl.mid, ...pl.strips, ...pl.under, "outside", ...(this.cellarItems.length && this.wineTime ? ["cellar"] : [])];
    const mp = this.C.echo && this.S(this.C.echo.media_player);
    const playing = !!mp && mp.state === "playing";
    const feat = (id: string): TemplateResult => {
      const hero = pl.mode === "priority";
      if (id === "trip") return this.edWrap(id, lift, this.edTrip(hero), "f-trip" + (hero ? " hero" : ""));
      if (id === "plants") return this.edWrap(id, lift, this.edPlants(true, pl.mode === "busy"), "f-plants");
      if (id === "energy" && e) {
        // energy alone in the feature column stretches its chart over a mostly empty tile: it shares the
        // space with a second changing tile instead (Spanish, unless the middle slot already has it) (2026-12-13)
        const pair = flex !== "phrase" ? "phrase" : this.tonalPeople().length ? "tonal" : this.groceryItems.some((i) => i.status !== "completed") ? "grocery" : "";
        const en = this.edWrap(id, lift, this.edEnergy(e), "f-energy m-energy");
        if (!pair) return en;
        return html`<div class="hypair">${en}${this.edWrap(pair, lift, pair === "grocery" ? this.groceryTile() : pair === "tonal" ? this.tonalTile() : this.spanishTile(), "f-pair")}</div>`;
      }
      // the richer cards from the classic home: trail notes, drive and leave-by on dark cards
      if (id === "hikes") return this.edWrap(id, lift, this.hikesTile(true), "f-hikes c-hikes");
      if (id === "cellar") return this.edWrap(id, lift, this.cellarTile(), "f-cellar c-cellar");
      if (id === "smoker") return this.edWrap(id, lift, this.edSmoker(), "f-smoker");
      if (id === "deliveries") return this.edWrap(id, lift, this.edDeliveries(), "f-del");
      if (id === "dinners") return this.edWrap(id, lift, this.edDinners(), "f-din");
      if (id === "ahead") return this.edWrap(id, lift, this.edAhead(), "f-ahead");
      if (id === "week") return this.edWrap(id, lift, this.edWeek(), "f-week");
      return html``;
    };
    // the middle column: plants and energy at steady sizes, then the week (busy or travelling) or the next trip ahead
    const third0 = pl.mode === "quiet" ? (this.tripAhead() ? "ahead" : this.week() || this.calEvents.length ? "week" : "") : this.week() || this.calEvents.length ? "week" : "";
    // never the same plan twice: if the week is on screen, its flight is too
    const third = pl.feat.includes(third0) ? (third0 === "ahead" ? "week" : "") : pl.feat.includes("week") && third0 === "ahead" ? "" : third0;
    // the cellar sits under energy when it isn't featured, so the middle column isn't one tall, mostly empty chart
    const cel = this.cellarItems.length && this.wineTime && !pl.feat.includes("cellar") && pl.mode !== "busy" ? ["cellar"] : [];
    const mids = pl.mid.filter((x) => x !== "week" && x !== "ahead").concat(cel, third && (!cel.length || !pl.mid.length) ? [third] : []);
    // the week tile in the middle column stands in for the small week strip on the left
    this._midWeek = mids.includes("week") || pl.feat.includes("week");
    // a light week leaves room under the calendar: something that changes through the day takes it
    // so does a middle column of just two tiles (plants and energy): a third tile instead of a gap
    const flex = !mids.includes("cellar") && (mids.includes("week") ? this.weekCount() <= 2 : mids.length <= 2) && this._noFlex !== this.flexKey() ? this.flexPick() : "";
    if (flex) mids.push("flex");
    const mid = (id: string): TemplateResult => {
      if (id === "plants") return this.edWrap(id, lift, this.edPlants(), "m-plants");
      if (id === "energy" && e) return this.edWrap(id, lift, this.edEnergy(e), "m-energy");
      if (id === "week") return this.edWrap(id, lift, this.edWeek(), "m-week");
      if (id === "ahead") return this.edWrap(id, lift, this.edAhead(), "m-ahead");
      if (id === "cellar") return this.edWrap(id, lift, this.cellarTile(), "m-cellar c-cellar");
      if (id === "flex") return this.edWrap(flex, lift, flex === "grocery" ? this.groceryTile() : flex === "tonal" ? this.tonalTile() : this.spanishTile(), "m-flex");
      return html``;
    };
    const strips = pl.mode === "busy" ? pl.strips.filter((x) => x !== "ahead").slice(0, 1) : [];
    // music playing on the screen: its tile takes the outside and Prime Video spots (the outside temperature stays up top)
    const bigMusic = playing && !!this.C.screen_media && !!this.C.echo && this.C.echo.media_player === SCREEN_MEDIA;
    return html`<div class=${"hyg ed-on mode-" + pl.mode + (playing ? " playing" : "")}>
<div class=${"hyf" + (this._tight.feat ? " tight" : "")}>${pl.feat.map(feat)}${pl.under.length ? html`<div class="hystrips">${pl.under.map((id) => this.edStrip(id))}</div>` : nothing}</div>
<div class=${"hym" + (mids.length < 3 && !strips.length ? " two" : "") + (this._tight.mid ? " tight" : "")}>${mids.map(mid)}${strips.map((id) => this.edStrip(id))}</div>
<div class=${"hyr" + (this._tight.rail ? " tight" : "") + (bigMusic ? " bigmus" : "")}>${this.S(this.C.thermostat) ? this.edWrap("inside", lift, this.edInside(), "r-inside") : nothing}
${this.S(this.C.weather) && !bigMusic ? this.edWrap("weather", lift, this.edOutside(), "r-out") : nothing}
${(this.C.lights || []).length ? this.edWrap("lights", lift, this.edLights(), "r-lights") : nothing}
${mp ? this.edWrap("music", lift, this.dotMusic() ? this.dotMusicTile() : this.C.screen_media && this.C.echo && this.C.echo.media_player === SCREEN_MEDIA ? this.railMusic() : this.musicTile(), "r-music c-music") : nothing}
${this.C.screen_media && !bigMusic ? this.edWrap("video", lift, this.videoTile(), "r-video c-video") : nothing}</div>
</div>`;
  }
  /** The flex slot was dropped for not fitting: tried again when the calendar, the pick or the column changes. */
  private _noFlex = "";
  private flexKey(): string { return [this.weekCount(), this.flexPick(), this._tight.midH, this.groceryItems.length].join("|"); }
  /** Plans still ahead in the next seven days (today's past ones don't count). */
  private weekCount(): number {
    const end = new Date(this.now); end.setHours(0, 0, 0, 0); end.setDate(end.getDate() + 7);
    return this.calEvents.filter((e) => endMs(e) > this.now && startMs(e) < end.getTime()).length;
  }
  /** What the flex slot shows: the grocery list when there's something on it, the day's Spanish phrase otherwise;
   *  in the afternoon they trade places every 20 minutes so the screen doesn't sit still. */
  private flexPick(): "grocery" | "phrase" | "tonal" {
    const open = this.groceryItems.filter((i) => i.status !== "completed");
    const pool: Array<"grocery" | "phrase" | "tonal"> = [];
    if (open.length && this.C.grocery) pool.push("grocery");
    if (this.tonalPeople().length) pool.push("tonal");
    pool.push("phrase");
    const h = new Date(this.now).getHours();
    // the grocery list leads the morning; a workout done today keeps Tonal up; otherwise they take turns
    if (h < 11 && pool[0] === "grocery") return "grocery";
    const ymd0 = ((d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`)(new Date(this.now));
    if (pool.includes("tonal") && this.tonalPeople().some((p) => p.today || p.plan.some((d) => d.date === ymd0 && d.prog))) return "tonal";
    return pool[Math.floor(this.now / (20 * 60e3)) % pool.length];
  }
  /** Each Tonal account connected in Home Assistant (custom_components/tonal), found by its sensors. */
  private tonalPeople(): Array<{ name: string; week: number; days: number[]; mins: number; last: Record<string, unknown> | null; lastAt: number; streak: number | null; best: number | null; score: number | null; fresh: string[]; tired: string[]; today: boolean; plan: Array<{ date: string; prog: { title: string; minutes: number; target: string; completed: boolean } | null; recover: { title: string; minutes: number } | null }> }> {
    if (!this.H) return [];
    const ids = Object.keys(this.H.states).filter((e) => /^sensor\.(?:.*_)?tonal(?:_.*)?_workouts_this_week$/.test(e));
    return ids.map((id) => {
      const pre = id.replace(/_workouts_this_week$/, "");
      const w = this.S(id)!, l = this.S(pre + "_last_workout"), st = this.S(pre + "_weekly_streak"), sc = this.S(pre + "_strength_score"), rd = this.S(pre + "_muscle_readiness"), pl = this.S(pre + "_today_s_workout");
      type PT = { title: string; minutes: number; target: string; type: string; completed: boolean };
      const plan = (((pl ? (pl.attributes as Record<string, unknown>).days : []) || []) as Array<{ date: string; tiles: PT[] }>).map((d) => {
        const prog = d.tiles.find((t) => t.type === "PROGRAM_WORKOUT");
        return { date: d.date, prog: prog || null, recover: prog ? null : d.tiles[0] || null };
      });
      const wa = w.attributes as Record<string, unknown>, la = (l ? l.attributes : {}) as Record<string, unknown>, ra = (rd ? rd.attributes : {}) as Record<string, unknown>;
      const lastAt = l ? Date.parse(l.state) : NaN;
      const num = (x: HState | undefined) => (x && isFinite(Number(x.state)) ? Number(x.state) : null);
      const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
      return { name: String(w.attributes.friendly_name || "").replace(/^Tonal( · )?/, "").replace(/ ?Workouts this week$/i, "").trim() || "Tonal",
        week: Number(w.state) || 0, days: (wa.days as number[]) || [], mins: Number(wa.minutes) || 0,
        last: l && isFinite(lastAt) ? la : null, lastAt, streak: num(st), best: st ? Number((st.attributes as Record<string, unknown>).best) || null : null,
        score: num(sc), fresh: (ra.fresh as string[]) || [], tired: (ra.tired as string[]) || [], today: isFinite(lastAt) && lastAt >= d0.getTime(), plan };
    });
  }
  /** Tonal: this week's workouts as a row of days, the last session, the streak and strength score. */
  /** Tap the Tonal tile: the whole workout for today (or the next program day), block by block. */
  private tonalSheet(): TemplateResult {
    const close = () => { this.sheet = ""; this.requestUpdate(); };
    const id = Object.keys(this.H.states).find((e) => /^sensor\.(?:.*_)?tonal(?:_.*)?_today_s_workout$/.test(e));
    type Mv = { name: string; sets: number; warm: number; amount: string; timed: boolean; tags: string[]; acc: string };
    type Wk = { title: string; minutes: number; level: string; target: string; about: string; gear: string[]; blocks: Array<{ rounds: number; moves: Mv[] }> };
    type Tl = { title: string; minutes: number; target: string; type: string; completed: boolean; workout_id?: string };
    const a = (id ? this.S(id)!.attributes : {}) as Record<string, unknown>;
    const days = ((a.days as Array<{ date: string; tiles: Tl[] }>) || []).filter((d) => d.tiles.some((t) => t.type === "PROGRAM_WORKOUT"));
    const wks = (a.workouts || {}) as Record<string, Wk>;
    const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
    const ymd = `${d0.getFullYear()}-${p2(d0.getMonth() + 1)}-${p2(d0.getDate())}`;
    const day = days.find((d) => d.date >= ymd);
    const tile = day ? day.tiles.find((t) => t.type === "PROGRAM_WORKOUT")! : null;
    const w = tile && tile.workout_id ? wks[tile.workout_id] : undefined;
    const last = this.tonalPeople().sort((x, y) => y.lastAt - x.lastAt)[0];
    const per = tonalPerWeek(String((last?.last as { name?: string } | null)?.name || ""));
    const when = !day ? "" : day.date === ymd ? "Today" : (() => { const [y, mo, dd] = day.date.split("-").map(Number); const d = new Date(y, mo - 1, dd); return d.getTime() - d0.getTime() === 864e5 ? "Tomorrow" : d.toLocaleDateString([], { weekday: "long" }); })();
    const title = tile ? tonalPos(tile.title, per) || tile.title : "";
    const facts = w ? [w.target, w.minutes ? w.minutes + " min" : "", w.level].filter(Boolean) : tile ? [tile.target, tile.minutes ? tile.minutes + " min" : ""].filter(Boolean) : [];
    const nMoves = w ? w.blocks.reduce((n, b) => n + b.moves.length, 0) : 0;
    return html`<div class="scrim" @click=${close}></div><div class="sheet tnsheet">
<div class="shtop"><div style="flex: 1; min-width: 0"><div class="tneb">${when ? when + " on Tonal" : "Tonal"}${tile && tile.completed ? html` <b>· done</b>` : nothing}</div><h2>${title ? title : "No program workout coming up"}</h2>
${tile ? html`<div class="tnfacts">${tile.title !== title ? html`<span>${tonalName(tile.title).split(" · ")[0]}</span>` : nothing}${facts.map((f) => html`<span>${f}</span>`)}${nMoves ? html`<span>${nMoves} movements</span>` : nothing}${(w?.gear || []).map((g) => html`<span class="gear">${g}</span>`)}</div>` : nothing}</div>
<button type="button" class="done" @click=${close}>Close</button></div>
${w && w.about ? html`<p class="tnabout">${w.about}</p>` : nothing}
${w && w.blocks.length ? html`<div class=${"tnblocks" + (w.blocks.length > 4 ? " many" : "")}>${w.blocks.map((b, i) => html`<div class="tnblock"><div class="tnbh"><b>${i + 1}</b><span>${b.moves.length > 1 ? (b.moves.length === 2 ? "Superset" : "Circuit") : "Block"}${b.rounds > 1 ? " · " + b.rounds + " rounds" : ""}</span></div>
${b.moves.map((m) => html`<div class="tnmv"><div class="tnmn">${m.name}${m.acc ? html`<small> · ${m.acc}</small>` : nothing}</div><div class="tnmr">${m.sets ? (m.sets > 1 ? m.sets + " × " : "") + (m.amount ? m.amount + (m.timed ? "" : m.amount.includes("·") ? " reps" : m.amount === "1" ? " rep" : " reps") : "sets") : ""}${m.warm ? html`<small> + warm-up</small>` : nothing}</div>${m.tags.length ? html`<div class="tntags">${m.tags.map((t) => html`<span>${t}</span>`)}</div>` : nothing}</div>`)}</div>`)}</div>`
      : html`<div class="empty tnwait">${tile ? "Tonal hasn't sent the movements for this one yet. They show up here on its next check-in." : "Nothing's scheduled in your program for the next week."}</div>`}
</div>`;
  }
  private tonalTile(): TemplateResult {
    const ps = this.tonalPeople();
    const p = ps.slice().sort((a, b) => b.lastAt - a.lastAt)[0];
    const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
    const ymd = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    const wd = (d0.getDay() + 6) % 7;
    const mon = new Date(d0); mon.setDate(d0.getDate() - wd);
    const plan = (i: number) => { const d = new Date(mon); d.setDate(mon.getDate() + i); return p.plan.find((x) => x.date === ymd(d)); };
    // the program's name comes from the last program session ("Twelve Weeks to Jacked")
    const prog = p.last ? tonalName(String((p.last as { name?: string }).name || "")).split(" · ")[0] : "";
    const today = plan(wd), next = [1, 2, 3, 4, 5, 6].map((k) => { const d = new Date(d0); d.setDate(d0.getDate() + k); return { d, x: p.plan.find((y) => y.date === ymd(d)) }; }).find((y) => y.x && y.x.prog);
    const done = p.today || !!(today && today.prog && today.prog.completed);
    // where in the program a workout falls: "Workout 14" with 4 workouts a week is week 4, day 2
    const per = tonalPerWeek(String((p.last as { name?: string } | null)?.name || ""));
    const pos = (t: string) => tonalPos(t, per);
    const head = done ? "Done today." : today && today.prog ? (pos(today.prog.title) || today.prog.title) : today ? "Rest day" : p.week ? p.week + (p.week === 1 ? " workout" : " workouts") + " this week" : "A fresh week";
    const sub = done ? (p.last ? tonalName(String((p.last as { name?: string }).name || "")) : "") : today && today.prog ? [prog, today.prog.target, today.prog.minutes ? today.prog.minutes + " min" : ""].filter(Boolean).join(" · ") : today && today.recover ? "Or a light one: " + today.recover.title + (today.recover.minutes ? " · " + today.recover.minutes + " min" : "") : "";
    // Tonal carries an unfinished workout forward, so "tomorrow" can be today's again: no line then (2026-12-16)
    const sameAsToday = !!(next && today && today.prog && !done && next.x!.prog!.title === today.prog.title);
    const nextLine = next && !sameAsToday ? (next.d.getTime() - d0.getTime() === 864e5 ? "Tomorrow" : next.d.toLocaleDateString([], { weekday: "long" })) + ": " + (pos(next.x!.prog!.title) || next.x!.prog!.title) + (next.x!.prog!.target ? " · " + next.x!.prog!.target : "") : "";
    return html`<div class=${"ed edtonal" + (done ? " done" : "")} role="button" tabindex="0" aria-label=${"Tonal: " + head} @click=${() => this.open("cooking", () => { this.sheet = "tonal"; this.requestUpdate(); })}>
<span class="edeb">${today && !done ? "Today on Tonal" : "Tonal"}${ps.length > 1 ? " · " + p.name : ""}${p.streak ? html` <b class="tnstreak">${p.streak}-week streak</b>` : nothing}</span>
<b class="tnhead">${head}</b>${sub ? html`<span class="tnsub">${sub}</span>` : nothing}
<div class="tndays">${["M", "T", "W", "T", "F", "S", "S"].map((d, i) => { const x = plan(i); const did = p.days.includes(i); const cls = did ? "on" : i >= wd && x && x.prog ? "plan" : i > wd ? "later" : ""; return html`<span class=${cls + (i === wd ? " now" : "")} title=${x && x.prog ? x.prog.title : "Rest"}><i>${d}</i></span>`; })}</div>
${nextLine ? html`<span class="tnlast">${nextLine}</span>` : nothing}
${this.tonalMore(p, next ? next.x!.prog as { title: string; workout_id?: string } : today && today.prog && !done ? today.prog as { title: string; workout_id?: string } : null, next && !(today && today.prog && !done) ? (next.d.getTime() - d0.getTime() === 864e5 ? "Tomorrow" : next.d.toLocaleDateString([], { weekday: "long" })) : "Today")}
</div>`;
  }
  /** The rest of a big Tonal tile (2026-12-13): the week in numbers, strength by body area, how recovered each
   *  muscle is, and the first moves of the next workout. Sections that don't fit the tile's height wrap out of
   *  view whole (a column-wrapping box clipped at its edge), so a small tile shows only the top of the original. */
  private tonalMore(p: ReturnType<PikHomeCard["tonalPeople"]>[number], nx: { title: string; workout_id?: string } | null, when: string): TemplateResult {
    const idOf = (suffix: string) => Object.keys(this.H.states).find((e) => new RegExp("^sensor\\.(?:.*_)?tonal(?:_.*)?_" + suffix + "$").test(e));
    const sc = this.S(idOf("strength_score") || ""), rd = this.S(idOf("muscle_readiness") || ""), tw = this.S(idOf("today_s_workout") || ""), wk = this.S(idOf("workouts_this_week") || "");
    const sa = (sc ? sc.attributes : {}) as Record<string, number>;
    const muscles = Object.entries(((rd ? (rd.attributes as Record<string, unknown>).muscles : null) || {}) as Record<string, number>).sort((a, b) => b[1] - a[1]);
    const vol = Number((wk ? (wk.attributes as Record<string, unknown>).volume : 0) || 0);
    type Mv = { name: string; sets: number; amount: string; timed: boolean };
    const wo = nx && nx.workout_id && tw ? (((tw.attributes as Record<string, unknown>).workouts || {}) as Record<string, { minutes: number; target: string; blocks: Array<{ moves: Mv[] }> }>)[nx.workout_id] : undefined;
    const moves = wo ? wo.blocks.flatMap((b) => b.moves) : [];
    const amt = (m: Mv) => (m.sets > 1 ? m.sets + " × " : "") + (m.amount || "");
    const lvl = (v: number) => (v >= 75 ? "hi" : v >= 45 ? "mid" : "lo");
    return html`<div class="tnmore"><i class="tnlead" aria-hidden="true"></i>
<div class="tnstats"><span><b>${p.week}</b><i>${p.week === 1 ? "workout" : "workouts"} · ${p.mins} min</i></span>${p.score != null ? html`<span title=${sa.upper ? "Upper " + sa.upper + " · Lower " + sa.lower + " · Core " + sa.core : ""}><b>${p.score}</b><i>strength score</i></span>` : nothing}${vol ? html`<span><b>${vol >= 1000 ? (vol / 1000).toFixed(1) + "k" : vol}</b><i>lb lifted this week</i></span>` : html`<span><b>${p.best || p.streak || 0}</b><i>best streak, weeks</i></span>`}</div>
${muscles.length ? html`<div class="tnrdline"><b>Ready</b> ${muscles.filter(([, v]) => v >= 75).slice(0, 3).map(([m]) => m).join(", ") || "nothing fully"}<span> · </span><b>Tired</b> ${[...muscles].reverse().filter(([, v]) => v < 45).slice(0, 3).map(([m]) => m).join(", ") || "nothing"}</div>` : nothing}
${muscles.length ? html`<div class="tnrd"><span class="tnsec">Muscle readiness${rd ? " · " + rd.state + "%" : ""}</span><div class="tnbars">${muscles.map(([m, v]) => html`<span class="tnbar"><i>${m}</i><em><u class=${lvl(v)} style=${"width:" + Math.max(4, Math.min(100, v)) + "%"}></u></em><b>${v}</b></span>`)}</div></div>` : nothing}
${moves.length ? html`<div class="tnup"><span class="tnsec">${when} · ${wo!.target}${wo!.minutes ? " · " + wo!.minutes + " min" : ""}</span>${moves.slice(0, 5).map((m) => html`<span class="tnmove"><i>${m.name}</i><b>${amt(m)}</b></span>`)}${moves.length > 5 ? html`<span class="tnmoremv">+ ${moves.length - 5} more · tap for the whole workout</span>` : nothing}</div>` : nothing}
</div>`;
  }

  /** The grocery list: what's still to buy; tap one to tick it off (it can be added back in the list). */
  private groceryTile(): TemplateResult {
    const open = this.groceryItems.filter((i) => i.status !== "completed");
    const shown = open.slice(0, 6);
    const tick = (ev: Event, it: TodoItem) => {
      ev.stopPropagation();
      this.log("dinners", "tap");
      this.svc("todo", "update_item", { item: it.uid || it.summary, status: "completed" }, { entity_id: this.C.grocery });
      this.flash("Got " + it.summary.toLowerCase() + ". It's ticked off the grocery list.");
    };
    return html`<div class="ed edgro" role="button" tabindex="0" aria-label="Grocery list: open it" @click=${() => this.moreInfo(this.C.grocery!)}>
<span class="edeb">Grocery list · ${open.length} to get</span>
<div class="grol">${shown.map((it) => html`<button type="button" class="groi" aria-label=${"Tick off " + it.summary} @click=${(ev: Event) => tick(ev, it)}><i aria-hidden="true"></i><span>${it.summary}</span></button>`)}</div>
${open.length > shown.length ? html`<span class="grom">and ${open.length - shown.length} more</span>` : nothing}</div>`;
  }
  /** One useful Spanish phrase a day, the same on every screen. */
  /** Frase del día, to practise with: tap the Spanish to hear it (Home Assistant Cloud's Mexican voice, played
   *  on the screen), "Despacio" plays it slower, the meaning stays hidden until you've had a guess, and "Otra"
   *  moves on to another phrase. (Made interactive 2026-12-13.) */
  private _phOff = 0;
  private _phShow = false;
  private _phDay = -1;
  private _phAudio = new Map<string, string>();
  private _phPlaying = "";
  private async phSpeak(text: string, slow: boolean): Promise<void> {
    // on the kitchen Echo Dot when the hub has the script (2026-12-13); the screen's own speaker otherwise
    if (this.H.states["script.sofia_say"]) {
      try {
        this._phPlaying = slow ? "slow" : "normal"; this.requestUpdate();
        await this.H.callService("script", "sofia_say", { text, slow });
        window.setTimeout(() => { this._phPlaying = ""; this.requestUpdate(); }, Math.min(9000, 1800 + text.length * (slow ? 110 : 75)));
        return;
      } catch (_) { /* fall back to the screen */ }
    }
    try {
      this._phPlaying = slow ? "slow" : "normal"; this.requestUpdate();
      let url = this._phAudio.get(text);
      if (!url) {
        const api = (this.H as unknown as { callApi?: <T>(m: string, p: string, b?: unknown) => Promise<T> }).callApi;
        if (!api) throw new Error("no api");
        const r = await api.call(this.H, "POST", "tts_get_url", { engine_id: "tts.home_assistant_cloud", message: text, language: "es-MX", options: { voice: "DaliaNeural" } }) as { path?: string; url?: string };
        url = r.path || r.url || "";
        if (url) this._phAudio.set(text, url);
      }
      if (!url) throw new Error("no audio");
      const au = new Audio(url);
      au.playbackRate = slow ? 0.72 : 1;
      au.onended = au.onerror = () => { this._phPlaying = ""; this.requestUpdate(); };
      await au.play();
    } catch (_) { this._phPlaying = ""; this.requestUpdate(); }
  }
  private phraseTile(): TemplateResult {
    const d = new Date(this.now);
    const day = Math.floor((d.getTime() - d.getTimezoneOffset() * 60e3) / 864e5);
    if (day !== this._phDay) { this._phDay = day; this._phOff = 0; this._phShow = false; }
    const [es, say, en, when] = PHRASES[(day + this._phOff) % PHRASES.length];
    const stop = (ev: Event) => ev.stopPropagation();
    const spk = (ev: Event, slow: boolean) => { stop(ev); this.touched = Date.now(); void this.phSpeak(es, slow); };
    return html`<div class="ed edphrase"><span class="edeb sohead"><span>${this._phOff ? "Otra frase" : "Frase del día"}</span>${PikHomeCard._so ? html`<button type="button" class="sotab" @click=${(ev: Event) => { stop(ev); this.touched = Date.now(); this._soMode = "sofia"; this.requestUpdate(); }}>Sofía</button>` : ""}</span>
<button type="button" class=${"phes" + (this._phPlaying ? " on" : "")} aria-label=${"Hear it: " + es} @click=${(ev: Event) => spk(ev, false)}>${es}<svg class="phspk" viewBox="0 0 24 24" aria-hidden="true">${svg`<path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"></path><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round"></path>`}</svg></button>
<span class="phsay">${say}</span>
${this._phShow ? html`<span class="phen">${en}</span><span class="phwhen">${when}</span>`
      : html`<button type="button" class="phreveal" @click=${(ev: Event) => { stop(ev); this.touched = Date.now(); this._phShow = true; this.requestUpdate(); }}>¿Qué significa? <b>Tap to see</b></button>`}
<span class="phbtns"><button type="button" class="phb" ?aria-pressed=${this._phPlaying === "normal"} @click=${(ev: Event) => spk(ev, false)}>Escuchar</button><button type="button" class="phb" ?aria-pressed=${this._phPlaying === "slow"} @click=${(ev: Event) => spk(ev, true)}>Despacio</button><button type="button" class="phb" @click=${(ev: Event) => { stop(ev); this.touched = Date.now(); this._phOff++; this._phShow = false; this.requestUpdate(); }}>Otra →</button></span></div>`;
  }
  /** Sofía on the kitchen screen (2026-12-13): the Spanish tile reviews Tyler's own Sofía course. The review
   *  moments (a barrio situation, Spanish answers, Sofía's feedback) come from the hub's pik_sofia endpoint,
   *  behind login, because the course is private. It draws from the module in input_text.sofia_module (Pik sets
   *  it: "I'm on A1 module 3") and mixes in earlier modules every third card; with no module set it mixes A0–A1.
   *  "Frase" switches back to the phrase of the day; if the review file can't load, the tile is the phrase. */
  private static _so: SofiaData | null = null;
  private static _soAt = 0;
  private static _soLoading = false;
  private _soOff = 0;
  private _soPick = -1;
  private _soDay = -1;
  private _soMode: "sofia" | "frase" = "sofia";
  private _soLog: boolean[] = [];
  /** A daily goal of 10 answers (2026-12-13): "4/10" by the Frase tab, "Listo por hoy" once it's met, with
   *  "Una más" to keep going. The day's count lives in localStorage on the screen, so reloads don't reset it. */
  private static SO_GOAL = 10;
  private _soMore = false;
  private soDay(): { d: string; n: number; ok: number } {
    const today = new Date(this.now).toDateString();
    let v: { d: string; n: number; ok: number } = { d: today, n: 0, ok: 0 };
    try { const x = JSON.parse(localStorage.getItem("pikSofiaDay:v1") || "null"); if (x && x.d === today) v = x; } catch (_) { /* none yet */ }
    return v;
  }
  private soCount(ok: boolean): void {
    const v = this.soDay(); v.n++; if (ok) v.ok++;
    try { localStorage.setItem("pikSofiaDay:v1", JSON.stringify(v)); } catch (_) { /* storage can be unavailable */ }
  }
  /** After an answer the tile moves on by itself once there's been time to hear it and read Sofía's line
   *  (a bar counts down); Escuchar/Despacio restart the wait, Otra goes at once. (2026-12-13) */
  private _soTimer = 0;
  private _soWait = 0;
  private _soTick = 0;
  private soSchedule(ms: number): void {
    window.clearTimeout(this._soTimer);
    this._soWait = ms; this._soTick++;
    this._soTimer = window.setTimeout(() => { if (this._soPick >= 0) { this._soOff++; this._soPick = -1; this.requestUpdate(); } }, ms);
  }
  private loadSofia(): void {
    const C = PikHomeCard;
    if (C._soLoading || Date.now() - C._soAt < (C._so ? 6 * 3600e3 : 10 * 60e3)) return;
    const api = (this.H as unknown as { callApi?: <T>(m: string, p: string) => Promise<T> }).callApi;
    if (!api) return;
    C._soLoading = true; C._soAt = Date.now();
    api.call(this.H, "GET", "pik_sofia/review")
      .then((d) => { const x = d as SofiaData; if (x && Array.isArray(x.items) && x.items.length) { C._so = x; this.requestUpdate(); } })
      .catch(() => undefined)
      .finally(() => { C._soLoading = false; });
  }
  /** Fresh questions first (2026-12-13): the screen remembers every question it has shown (localStorage on the
   *  kitchen screen, keyed by module and prompt so a rebuilt course keeps the history). It picks one never seen,
   *  from Tyler's module, then earlier modules (every third card, when there are some), never later ones; once all
   *  of those are seen, the missed or skipped ones come back first, then the longest-ago. */
  private static _soSeen: Record<string, [number, number]> | null = null;
  private _soKey = "";
  private _soFor = "";
  private soSeen(): Record<string, [number, number]> {
    const C = PikHomeCard;
    if (!C._soSeen) { try { C._soSeen = JSON.parse(localStorage.getItem("pikSofiaSeen:v1") || "{}") || {}; } catch (_) { C._soSeen = {}; } }
    return C._soSeen!;
  }
  private soMark(key: string, ok: boolean): void {
    const seen = this.soSeen(); seen[key] = [Date.now(), ok ? 1 : 0];
    try { localStorage.setItem("pikSofiaSeen:v1", JSON.stringify(seen)); } catch (_) { /* storage can be unavailable */ }
  }
  private soKeyOf(data: SofiaData, it: SofiaItem): string {
    return data.modules[it[0]].id + "|" + it[1].map((x) => x[1]).join("").slice(0, 80);
  }
  private sofiaCard(data: SofiaData): { item: SofiaItem; key: string; mod: SofiaModule; fromEarlier: boolean } {
    const mods = data.modules;
    const want = String(this.H.states["input_text.sofia_module"]?.state || "").trim();
    const ci = mods.findIndex((m) => m.id === want);
    const a2 = mods.findIndex((m) => m.level === "A2");
    let cur: SofiaItem[]; let earlier: SofiaItem[];
    if (ci < 0) { cur = data.items.filter((it) => a2 < 0 || it[0] < a2); earlier = []; }
    else { cur = data.items.filter((it) => it[0] === ci); earlier = data.items.filter((it) => it[0] < ci); }
    const forKey = want + "#" + this._soOff;
    const keep = this._soKey && this._soFor === forKey ? [...cur, ...earlier].find((it) => this.soKeyOf(data, it) === this._soKey) : undefined;
    let item = keep;
    if (!item) {
      const seen = this.soSeen();
      const unseen = (xs: SofiaItem[]) => xs.filter((it) => !seen[this.soKeyOf(data, it)]);
      const any = (xs: SofiaItem[]) => xs[Math.floor(Math.random() * xs.length)];
      const uc = unseen(cur), ue = unseen(earlier);
      if (ue.length && (this._soOff % 3 === 2 || !uc.length)) item = any(ue);
      else if (uc.length) item = any(uc);
      else {
        // everything at this level has been seen: misses and skips first, then the longest ago
        const all = [...cur, ...earlier].map((it) => ({ it, s: seen[this.soKeyOf(data, it)] || [0, 0] }));
        all.sort((x, y) => (x.s[1] - y.s[1]) || (x.s[0] - y.s[0]));
        item = all.length ? all[Math.floor(Math.random() * Math.min(5, all.length))].it : data.items[0];
      }
      this._soKey = this.soKeyOf(data, item); this._soFor = forKey;
    }
    return { item, key: this._soKey, mod: mods[item[0]], fromEarlier: ci >= 0 && item[0] !== ci };
  }
  private soSegs(segs: SofiaSeg[]): TemplateResult {
    return html`${segs.map(([lang, t]) => lang === "es" ? html`<i class="soes">${t}</i>` : html`${t}`)}`;
  }
  private spanishTile(): TemplateResult {
    this.loadSofia();
    const data = PikHomeCard._so;
    if (!data || this._soMode === "frase") return this.phraseTile();
    const d = new Date(this.now);
    const day = Math.floor((d.getTime() - d.getTimezoneOffset() * 60e3) / 864e5);
    if (day !== this._soDay) { this._soDay = day; this._soOff = 0; this._soPick = -1; this._soLog = []; this._soMore = false; }
    const { item, key, mod, fromEarlier } = this.sofiaCard(data);
    const [, prompt, choices] = item;
    const seed = data.items.indexOf(item) + 1;
    const order = choices.map((_, i) => i).sort((a, b) => (((seed * 31 + a) * 2654435761) >>> 0) % 997 - (((seed * 31 + b) * 2654435761) >>> 0) % 997);
    const right = choices.findIndex((c) => c[1] === 1);
    const picked = this._soPick;
    const stop = (ev: Event) => ev.stopPropagation();
    const pick = (ev: Event, i: number) => {
      stop(ev); this.touched = Date.now();
      if (this._soPick < 0) {
        this._soPick = i; this._soLog.push(choices[i][1] === 1); this.soMark(key, choices[i][1] === 1); this.soCount(choices[i][1] === 1);
        const fb = choices[i][2].map((x) => x[1]).join("");
        this.soSchedule(Math.max(6000, Math.min(12000, 3500 + fb.length * 55 + (choices[i][1] === 1 ? 0 : 1500))));
      }
      this.requestUpdate(); void this.phSpeak(choices[i][0], false);
    };
    // a skip counts as seen but not got right, so it comes back before the ones answered correctly
    const next = (ev: Event) => { stop(ev); this.touched = Date.now(); window.clearTimeout(this._soTimer); if (this._soPick < 0) this.soMark(key, false); this._soOff++; this._soPick = -1; this.requestUpdate(); };
    const again = (slow: boolean) => (ev: Event) => { stop(ev); this.touched = Date.now(); void this.phSpeak(choices[right][0], slow); if (this._soPick >= 0) this.soSchedule(Math.max(this._soWait, 6000)); };
    const where = `${mod.level} · ${mod.title}`;
    const tally = this.soDay(), GOAL = PikHomeCard.SO_GOAL;
    const count = html`<span class=${"socount" + (tally.n >= GOAL ? " met" : "")}>${tally.n}/${GOAL}</span>`;
    const tab = html`<button type="button" class="sotab" @click=${(ev: Event) => { stop(ev); this.touched = Date.now(); this._soMode = "frase"; this.requestUpdate(); }}>Frase</button>`;
    // the goal met and no question open: done for the day, unless Tyler asks for more
    if (tally.n >= GOAL && picked < 0 && !this._soMore) {
      return html`<div class="ed edphrase edsofia sodone"><span class="edeb sohead"><span>Sofía · Repaso</span><span class="sohr">${count}${tab}</span></span>
<b class="sodoneh">Listo por hoy.</b>
<span class="sodones">${tally.ok} de ${tally.n} correctas</span>
<span class="sofoot"><span class="solinks"><button type="button" class="solink" @click=${(ev: Event) => { stop(ev); this.touched = Date.now(); this._soMore = true; this.requestUpdate(); }}>Una más →</button></span></span></div>`;
    }
    // answered: the question, the right answer (tap to hear it again), Sofía's line, the countdown; nothing else
    const body = picked < 0
      ? html`<span class="sochoices">${order.map((i) => html`<button type="button" class="sochoice" @click=${(ev: Event) => pick(ev, i)}>${choices[i][0]}</button>`)}</span>
<span class="sofoot"><span class="solinks"><button type="button" class="solink" @click=${next}>Skip →</button></span></span>`
      : html`<span class="soans"><span class="soverdict">${picked === right ? "¡Eso!" : "Era:"}</span><button type="button" class=${"sochoice ok" + (this._phPlaying ? " on" : "")} aria-label=${"Hear it: " + choices[right][0]} @click=${again(false)}>${choices[right][0]}</button></span>
<span class="sofb">${this.soSegs(choices[picked][2])}</span>
<span class="sofoot">${keyed(this._soTick, html`<span class="sonext" style=${"animation-duration:" + this._soWait + "ms"}></span>`)}<span class="solinks"><button type="button" class="solink" @click=${again(true)}>Despacio</button><button type="button" class="solink" @click=${next}>Otra →</button></span></span>`;
    return html`<div class="ed edphrase edsofia"><span class="edeb sohead"><span>Sofía · Repaso</span><span class="sohr">${count}${tab}</span></span>
<span class="somod">${fromEarlier ? "From earlier · " : ""}${where}</span>
<span class="soprompt">${this.soSegs(prompt)}</span>
${body}</div>`;
  }
  /** The week at a glance: seven days, the flight and plans marked, Pik's week headline. Tap for the full week. */
  private weekMini(): TemplateResult {
    const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
    const ymd = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    const days = [...Array(7)].map((_, i) => { const d = new Date(d0); d.setDate(d0.getDate() + i); return d; });
    const on = (d: Date) => { const k = ymd(d); return this.calEvents.filter((e) => (/T/.test(e.start) ? ymd(new Date(e.start)) === k : e.start <= k && String(e.end || e.start) > k)); };
    const w = this.week();
    return html`<button type="button" class="tile wkmini" @click=${() => this.openWeekStory()}>
<span class="eb">${ico("plans")}This week</span>${w ? html`<b class="wkmh">${w.head}</b>` : nothing}
<div class="wkms">${days.map((d, i) => { const ev = on(d), fl = ev.some((e) => /\bflight\b/i.test(e.summary)); return html`<span class=${"wkmd" + (i === 0 ? " today" : "") + (fl ? " fl" : ev.length ? " on" : "")}><i>${d.toLocaleDateString([], { weekday: "narrow" })}</i><b>${d.getDate()}</b><em>${fl ? ico("trip", 12) : ev.length ? html`${[...Array(Math.min(3, ev.length))].map(() => html`<u></u>`)}` : nothing}</em></span>`; })}</div></button>`;
  }
  // ------------------------------------------------------------------ editorial tiles (hybrid home, finish pass)
  /** Italic is an accent, not a template: at most two headlines per screen get one (the feature and one supporting story). */
  private _accents = 0;
  private edH(a: string, b = "", cls = "edh", accent = false): TemplateResult {
    const it = accent && !!b && this._accents < 2;
    if (it) this._accents++;
    return html`<h2 class=${cls}>${a}${b ? html` ${it ? html`<em>${b}</em>` : b}` : nothing}</h2>`;
  }
  private edWrap(id: string, lift: string, body: TemplateResult, cls = ""): TemplateResult {
    return html`<div class=${"slot hyed " + cls + (lift === id ? " lift" : "")}>${body}${lift === id ? html`<span class="liftbadge">Pik is talking about this</span>` : nothing}</div>`;
  }
  private edLeaf(): TemplateResult {
    return html`<svg class="edleaf" viewBox="0 0 160 210" aria-hidden="true">${svg`<g fill="#e0e6b9"><path d="M74 205Q20 40 148 0Q175 138 74 205Z"></path><path d="M74 205Q-10 169 5 68Q91 91 74 205Z"></path></g><path d="M74 205Q102 78 144 12M74 205Q40 118 12 82" stroke="#eef0d4" stroke-width="1.5" fill="none"></path>`}</svg>`;
  }
  /** A small leaf for a plant group: its colour is never the only signal (the row says it in words too). */
  private edSprig(state: "ok" | "next" | "dry" | "off"): TemplateResult {
    const c = state === "off" ? "#A7AC9F" : state === "dry" ? "#F2B37A" : state === "next" ? "#EFCB93" : "#BFD6A8";
    return html`<svg class="edsprig" viewBox="0 0 28 30" aria-hidden="true">${svg`<g fill=${state === "off" ? "none" : c} stroke=${c} stroke-width="1.6"><path d="M14 27Q-2 15 5 5Q17 10 14 27Z"></path><path d="M14 27Q30 12 23 2Q11 9 14 27Z"></path></g>`}</svg>`;
  }
  /** "Watered" is a promise about one group, so it says which, confirms what it did, and can be undone for a while. */
  /** The last "Mark watered" from this screen, kept for Undo for 10 minutes (survives a reload on this screen). */
  private _watered: { ids: string[]; names: string; at: number; prev: string; was: Record<string, number>; until: number } | null = (() => { try { const j = JSON.parse(localStorage.getItem("pik-home-watered") || "null"); return j && Date.now() - j.at < 10 * 60e3 && j.was ? j : null; } catch (_) { return null; } })();
  private markWatered(ev: Event, which: Array<{ id: string; room: string }>): void {
    ev.stopPropagation();
    if (!this.C.plants_quiet) return;
    const prev = this.S(this.C.plants_quiet)?.state || "";
    const q = parseQuiet(prev), until = Math.round((Date.now() + 12 * 3600e3) / 1000) * 1000; // stored to the second
    which.forEach((g) => { q[g.id] = until; });
    this.log("plants", "tap");
    const pq = this.C.plants_quiet, names = which.map((g) => g.room.toLowerCase()).join(" and ");
    const wrote = writeQuiet(q);
    // remember only these groups' previous values, so Undo never overwrites a change made on another screen
    const was = Object.fromEntries(which.map((g) => [g.id, parseQuiet(prev)[g.id] || 0]));
    this.cmds.run("water", { doing: "Marking the " + names + " watered", fail: "Couldn't mark the " + names + " watered", ok: "", needs: [pq], timeout: 10000, retry: true,
      call: () => this.H.callService("input_text", "set_value", { value: wrote }, { entity_id: pq }),
      confirm: () => { const cur = parseQuiet(this.S(pq)?.state || ""); return which.every((g) => cur[g.id] === until); },
      now: () => "The list hasn't changed" });
    this._watered = { ids: which.map((g) => g.id), names, at: Date.now(), prev, was, until };
    try { localStorage.setItem("pik-home-watered", JSON.stringify(this._watered)); } catch (_) { /* private mode */ }
    this.requestUpdate();
  }
  private undoWatered(ev: Event): void {
    ev.stopPropagation();
    const w = this._watered;
    if (!w || !this.C.plants_quiet) return;
    const pq = this.C.plants_quiet;
    const cur = parseQuiet(this.S(pq)?.state || "");
    // put back only what this screen changed, and only if nobody changed it since
    w.ids.forEach((id) => { if (cur[id] === w.until) { if (w.was[id]) cur[id] = w.was[id]; else delete cur[id]; } });
    const val = writeQuiet(cur);
    this.cmds.run("water", { doing: "Undoing", fail: "Couldn't undo", ok: "Undone. The " + w.names + " are back on the list.", needs: [pq], timeout: 10000, retry: true,
      call: () => this.H.callService("input_text", "set_value", { value: val }, { entity_id: pq }),
      confirm: () => { const now = parseQuiet(this.S(pq)?.state || ""); return w.ids.every((id) => now[id] !== w.until); } });
    this._watered = null;
    try { localStorage.removeItem("pik-home-watered"); } catch (_) { /* private mode */ }
    this.requestUpdate();
  }
  /** Plants. Calm: the plain fact and the next group to check, every group named. Attention: real readings against real lines. */
  private edPlants(feature = false, tight = false, all = false): TemplateResult {
    const gs = this.groups(), dry = gs.filter((g) => g.dry), off = gs.filter((g) => g.state === "offline");
    const live = gs.filter((g) => g.live && !g.dry).sort((x, y) => (x.m - x.thr) - (y.m - y.thr));
    const next = live[0];
    const allOff = gs.length > 0 && off.length === gs.length;
    const go = () => this.open("plants", () => this.openPlants());
    const w = this._watered && Date.now() - this._watered.at < 10 * 60e3 ? this._watered : null;
    const names = dry.map((g) => g.room.toLowerCase());
    const list = names.length > 2 ? names.slice(0, -1).join(", ") + " and " + names.slice(-1) : names.join(" and ");
    const wc = this.cmds.get("water");
    const ack = wc && wc.st !== "ok" ? html`<div class="edack">${this.cmdNote("water", "dark")}</div>`
      : w ? html`<div class="edack" role="status"><span>Marked the ${w.names} watered · ${hmA(new Date(w.at))}</span><button type="button" class="edlink" aria-label=${"Undo marking the " + w.names + " watered (on this screen until " + hmA(new Date(w.at + 10 * 60e3)) + ")"} @click=${(ev: Event) => this.undoWatered(ev)}>Undo</button></div>`
      : wc ? html`<div class="edack">${this.cmdNote("water", "dark")}</div>` : nothing;
    const ackOn = !!(wc || w);
    const foot = html`<div class="edfoot"><span>${gs.length} groups · ${allOff ? "no sensors reporting" : off.length ? off.length + " not reporting" : "all reporting"}</span><span class="edlink">View garden ›</span></div>`;
    if (dry.length) {
      // alone in the feature column: every group gets its bar, so the tile fills the column
      const bars = feature && (all || (!tight && dry.length < 2)) ? gs : dry.concat(off.filter((g) => !dry.includes(g)));
      const fine = gs.length - bars.length;
      const wbtn = !!this.C.plants_quiet && !ackOn;
      return html`<div class=${"ed edplant act" + (wbtn ? " wb" : "") + (feature ? " feat" : "")} role="button" tabindex="0" aria-label="Plants: open the garden" @click=${go}>${this.edLeaf()}
<span class="edeb">The indoor garden · Needs a look</span>
${feature ? this.edH("Check the", list + ".", "edh", true) : this.edH("Check the " + list + ".", "", "edh sm")}
<p class="eds">${dry.length > 1 ? "Their indicator sensors read" : "Its indicator sensor reads"} below the watering line. Check the soil; water if it's dry.</p>
<div class="edbars" role="list">${bars.map((g) => html`<div role="listitem" class=${"edbar" + (g.dry ? " dry" : "") + (g.state === "offline" ? " off" : "")} aria-label=${g.room + ": " + (g.live ? g.m + "% moisture, line at " + g.thr + "%" : "sensor not reporting")}><span>${g.room}</span>${g.live ? html`<span class="edtrack" aria-hidden="true"><i style=${"width: " + Math.min(100, (g.m / 60) * 100) + "%"}></i><b style=${"left: " + Math.min(100, (g.thr / 60) * 100) + "%"}></b></span>` : nothing}${g.live ? html`<span class="num">${g.m}%</span>` : html`<span class="edoffl">Not reporting</span>`}${wbtn ? (g.dry ? html`<button type="button" class="edwbtn" aria-label=${"Mark " + g.room.toLowerCase() + " watered"} @click=${(ev: Event) => this.markWatered(ev, [g])}><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5 L6.5 12 L13 4.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>Watered</button>` : html`<span></span>`) : nothing}</div>`)}</div>
${feature ? html`<p class="edscale">${fine > 0 ? fine + " other groups are above their lines · " : ""}Soil moisture, 0–60% · tick = watering line</p>` : nothing}
${ackOn ? ack : html`<div class="edfoot"><span>${dry.length === 1 ? "1 group" : dry.length + " groups"} below the line${off.length ? " · " + off.length + " not reporting" : ""}</span><span class="edlink">View garden ›</span></div>`}</div>`;
    }
    return html`<div class="ed edplant" role="button" tabindex="0" aria-label="Plants: open the garden" @click=${go}>${this.edLeaf()}
<span class="edeb">The indoor garden</span>
${allOff ? this.edH("Garden readings unavailable.", "", "edh sm") : this.edH("No watering due today.", "", "edh sm")}
<p class="eds">${allOff ? "The plant sensors aren't reporting, so nothing here can say whether they're dry." : next ? html`Next to check: <b>${next.room}</b>, ${next.m - next.thr} points above its line.` : "No readings close to a watering line."}</p>
<div class=${"edgroups" + (off.length > 1 ? " one" : "")} role="list">${allOff ? nothing : gs.map((g) => { const st = g.state === "offline" ? "off" : g === next ? "next" : "ok"; return html`<span role="listitem" class=${"edg " + st}>${this.edSprig(st)}<span>${g.room}</span>${st === "off" ? html`<i>not reporting</i>` : st === "next" ? html`<i>next</i>` : nothing}</span>`; })}</div>
${ackOn ? ack : foot}</div>`;
  }
  private edSrc(e: Energy): string {
    const buying = e.grid !== null && e.grid < -0.05, sunny = e.solar > 0.1, draining = e.bat < -0.05;
    if (e.out) return "Grid down · running on the Powerwall";
    if (sunny && buying) return "Solar and grid power";
    if (sunny && draining) return "Solar and the Powerwall";
    if (sunny) return (e.grid || 0) > 0.05 ? "Solar · sending extra to the grid" : "Running on solar";
    if (draining && buying) return "Powerwall and grid power";
    if (draining) return "Running on the Powerwall";
    if (buying) return "Running on grid power";
    return e.grid === null ? "Grid reading unavailable" : "Balanced";
  }
  /**
   * Solar output, 6 AM–6 PM. Home Assistant records a value when it changes, so a reading holds until the next one:
   * a flat zero is drawn as a line, not a gap. Only unavailable readings break the line. Past 6 PM the range is
   * complete (no "now"); before it, the rest of the day is a dashed, empty future.
   */
  private edSpark(): TemplateResult {
    const d0 = new Date(this.now); d0.setHours(6, 0, 0, 0);
    const a = d0.getTime(), b = a + 12 * 3600e3, W = 320, H = 58, base = H - 6;
    const end = Math.min(b, this.now);
    const raw = ((this.hist && this.hist.solar) || []).filter((p) => p[0] <= end).sort((x, y) => x[0] - y[0]);
    // the reading in force at 6 AM, then every change after it
    const before = raw.filter((p) => p[0] < a).slice(-1);
    const pts = before.map((p) => [a, p[1]] as [number, number]).concat(raw.filter((p) => p[0] >= a) as Array<[number, number]>);
    const peak = Math.max(0, ...pts.filter((p) => isFinite(p[1])).map((p) => p[1]));
    const top = Math.max(1, Math.ceil(peak)); // whole kilowatts: the scale only moves when a new record is set
    const X = (t: number) => ((t - a) / (b - a)) * W, Y = (v: number) => base - (Math.max(0, v) / top) * (H - 14);
    let d = "", pen = false;
    pts.forEach((p, i) => {
      const nx = i + 1 < pts.length ? pts[i + 1][0] : end;
      if (!isFinite(p[1])) { pen = false; return; }
      d += (pen ? "L" : "M") + X(p[0]).toFixed(1) + " " + Y(p[1]).toFixed(1) + "L" + X(nx).toFixed(1) + " " + Y(p[1]).toFixed(1);
      pen = true;
    });
    const live = this.now >= a && this.now < b;
    const nx = X(end);
    const lastV = pts.length ? pts[pts.length - 1][1] : NaN;
    return html`<div class="edsparkw"><span class="edcap">Solar output · 6 AM–6 PM${live ? "" : this.now >= b ? " · today" : ""}</span><span class="edtop num">${top} kW</span>
<div class="edsvgw"><svg class="edspark" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label=${"Solar output today, peak " + peak.toFixed(1) + " kilowatts"}>${svg`
<defs><linearGradient id="edsun" x2="0" y2="1"><stop stop-color="#f3ce9a" stop-opacity=".3"></stop><stop offset="1" stop-color="#f3ce9a" stop-opacity="0"></stop></linearGradient></defs>
<path d=${"M0 " + base + "H" + W} stroke="rgba(255,255,255,.16)" vector-effect="non-scaling-stroke"></path>
${d ? svg`<path d=${d + "L" + nx.toFixed(1) + " " + base + "L" + X(pts[0][0]).toFixed(1) + " " + base + "Z"} fill="url(#edsun)"></path><path d=${d} stroke="#F2D19C" stroke-width="2" fill="none" stroke-linejoin="round" vector-effect="non-scaling-stroke"></path>` : nothing}
${live ? svg`<path d=${"M" + nx.toFixed(1) + " " + base + "H" + W} stroke="#B9C6D0" opacity=".32" vector-effect="non-scaling-stroke"></path>` : nothing}`}</svg>
${live && isFinite(lastV) ? html`<i class="ednow" style=${"left: " + ((nx / W) * 100).toFixed(1) + "%; top: " + ((Y(lastV) / H) * 100).toFixed(1) + "%"} aria-hidden="true"></i>` : nothing}</div>
<div class="edaxis"><span>6 AM</span><span>Noon</span><span>6 PM</span></div></div>`;
  }
  private edEnergy(e: Energy): TemplateResult {
    const t = this.energyToday();
    const p = Math.max(0, Math.min(100, e.pct));
    return html`<button type="button" class="ed edenergy" aria-label="Energy: open details" @click=${() => this.open("energy", () => { this.sheet = "energy"; })}>
<span class="edeb">The house · Energy</span>
<div class="edrow"><div style="min-width: 0"><div class="edread num">${e.house.toFixed(1)}<small> kW</small></div><p class="eds">House load · ${this.edSrc(e).replace(/^Running on /, "")}</p></div>
<div class="edbat" aria-label=${"Powerwall " + e.pct + "%"}><svg viewBox="0 0 30 58" aria-hidden="true">${svg`<rect x="10" y="1" width="10" height="5" rx="2" fill="#bdc9c8"></rect><rect x="3" y="7" width="24" height="48" rx="6" fill="#344c51" stroke="#9fb9b0"></rect><rect x="7" y=${11 + 40 * (1 - p / 100)} width="16" height=${40 * (p / 100)} rx="4" fill="#b0cfa6"></rect>`}</svg><span class="num">${e.pct}%</span><small>Powerwall</small></div></div>
${this.edSpark()}
${t ? html`<div class="edstats"><span><b class="num">${t.solar.toFixed(1)}<small> kWh</small></b>Solar today</span><span><b class="num">${t.usage.toFixed(1)}<small> kWh</small></b>Used today</span><span><b class="num">${t.self}%</b>From solar or battery</span></div>` : nothing}</button>`;
  }
  private edCellarPick(): { w: Wine | undefined; dfi: { name: string; by: number; past: boolean } | null; kind: string } {
    const all = this.wines(); const dfi = this.drinkFirstInfo();
    const w = (dfi && all.find((x) => x.name === dfi.name)) || all[0];
    return { w, dfi, kind: !w ? "wine" : w.kind === "rose" ? "rosé" : w.kind };
  }
  private edCellar(): TemplateResult {
    const { w, dfi, kind } = this.edCellarPick();
    const short = (x: string) => x.replace(/^(19|20)\d\d\s+/, "");
    const eve = new Date(this.now).getHours() >= 14;
    return html`<button type="button" class="ed edwine" aria-label="Cellar: open the wine list" @click=${() => this.open("cellar", () => this.C.cellar && this.C.cellar.path && this.navigate(this.C.cellar.path))}>
<span class="edarch">${w && w.image ? html`<img src=${w.image} alt="" referrerpolicy="no-referrer" style=${bottleCrop(w.image)}>` : w ? bottleArt(w, 150) : nothing}</span>
<div class="edwtx"><span class="edeb">From the cellar${eve ? " · For tonight" : ""}</span>
${dfi ? this.edH("A " + kind + " worth", "opening.", "edh", true) : this.edH("From the cellar.", "", "edh")}
<p class="edname">${w ? short(w.name) : ""}</p>
<p class="edmeta">${[w && w.vintage, dfi ? (dfi.past ? "Past its suggested drinking window" : dfi.by ? "Drink by " + dfi.by : "") : ""].filter(Boolean).join(" · ")}</p></div><i class="edchev" aria-hidden="true">›</i></button>`;
  }
  /**
   * Hikes. A trail counts as doable only if, leaving now plus 10 minutes to get going, the drive and an estimated hike
   * still end 30 minutes before sunset. The estimate is an estimate (2.5 mph plus half an hour per 1,000 ft) and says so.
   */
  private edHikes(): TemplateResult {
    const hs = this.hikes();
    const hours = (h: Hike) => (h.miles ? h.miles / 2.5 : 0) + (h.gain ? (h.gain / 1000) * 0.5 : 0);
    const dur = (x: number) => { const m = Math.round((x * 60) / 15) * 15; return m < 60 ? m + " min" : Math.floor(m / 60) + "h" + (m % 60 ? " " + (m % 60) + "m" : ""); };
    const set = Date.parse(String(this.S(this.C.sun)?.attributes.next_setting || ""));
    const wd = new Date(this.now).getDay();
    const weekend = wd === 6 || wd === 0;
    const today = weekend && isFinite(set) && set - this.now < 14 * 3600e3;
    const leaveBy = (h: Hike) => set - 30 * 60e3 - hours(h) * 3600e3 - (h.drive || 0) * 60e3 - 10 * 60e3;
    const ok = (h: Hike) => today && !h.done && hours(h) > 0 && leaveBy(h) > this.now;
    const open = hs.filter((h) => !h.done);
    const can = open.filter(ok);
    const ord = can.concat(hs.filter((h) => !can.includes(h)));
    const tight = can.length > 0 && leaveBy(can[0]) - this.now < 45 * 60e3;
    const [a, b] = !today ? ["Trails for", "the weekend."] : !can.length ? ["Too late for a hike", "before dark."] : tight ? ["One more chance", "to get outside."] : can.length > 1 ? ["Two ways", "to get outside."] : ["A good afternoon", "for a hike."];
    const hr = new Date(this.now).getHours();
    const part = hr >= 17 ? "evening" : hr >= 12 ? "afternoon" : "morning";
    const day = new Date(this.now).toLocaleDateString([], { weekday: "long" });
    const sunset = isFinite(set) && set - this.now < 20 * 3600e3 ? "Sunset " + hmA(new Date(set)) : "";
    // pins are numbered in the order the trails are listed, so the one to do first is always 1
    const mt = this.mapTrails(ord), bx = this._mapBox.tile;
    return html`<div class="ed edhike">
<span class="edeb">The outdoors · ${today ? day + " " + part : "This weekend"}</span>
${this.edH(a, b, "edh big", true)}
<p class="eds">${[this.outTemp() + " and " + this.wxWord().toLowerCase(), sunset].filter(Boolean).join(" · ")}</p>
${mt.length ? html`<div class="hmapw edmap" data-mapbox="tile">${bx ? trailMap(mt, bx[0], bx[1], { pad: 30, bleed: 0, homeEdge: this.homeEdge(hs), flat: true }) : nothing}</div>`
      // no mapped path for these trails (OpenStreetMap has none by these names): a quiet ridge instead of an empty gap
      : html`<svg class="edridge" viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${svg`<path d="M0 120 L0 78 L46 52 L84 70 L132 30 L176 62 L214 44 L262 74 L300 40 L346 66 L400 48 L400 120Z" fill="#FBE6D2" fill-opacity=".28"></path><path d="M0 120 L0 92 L60 74 L110 90 L168 64 L220 86 L280 70 L330 88 L400 72 L400 120Z" fill="#7A5A58" fill-opacity=".22"></path>`}</svg>`}
<div class="edtrails">${ord.map((h, i) => { const fine = ok(h), lb = leaveBy(h), soon = lb - this.now < 20 * 60e3; const n = i + 1; const p = i === 0 && fine;
      const mark = h.done ? nothing : html`<button type="button" class="edbtn2" aria-label=${"Mark " + h.name + " done"} @click=${() => { this.rateHike = h.uid; this.requestUpdate(); }}>Mark done</button>`;
      return html`<div class=${"edtrail" + (p ? " p" : "") + (h.done ? " done" : "")}>
<i class=${"edpin " + (h.kind === "moderate" ? "mod" : "easy")} aria-hidden="true">${n}</i>
<div class="edtm"><button type="button" class="edto" @click=${() => this.openHike(h)} aria-label=${"Trail " + n + ", " + h.name + ", open in AllTrails"}><b>${h.name.replace(/\s+Trail$/i, "").replace(/\s+and\s+/g, " & ").replace(/\s+Loop$/i, "")}</b>
<span>${[h.miles ? h.miles + " mi" : "", h.gain ? h.gain.toLocaleString() + " ft up" : "", hours(h) ? "about " + dur(hours(h)) : "", h.drive ? h.drive + " min drive" : ""].filter(Boolean).join(" · ")}${!p ? (h.done ? html` · <b class="edok">Hiked${h.stars ? " " + "★".repeat(h.stars) : ""}</b>` : today && !fine ? html` · <span class="edno">too late to finish before dark</span>` : fine ? html` · leave by ${hmA(new Date(lb))}` : nothing) : nothing}</span></button>
${p ? html`<div class="edtacts"><span class=${"edtag" + (soon ? " soon" : "")}>${soon ? "Leave now · limited daylight" : "Leave by " + hmA(new Date(lb))}</span>${mark}</div>` : nothing}${this.cmds.get("hike:" + h.uid) ? this.cmdNote("hike:" + h.uid) : nothing}</div>${p ? nothing : mark}</div>`; })}</div>
${can.length ? html`<p class="edfine">Times are estimates and leave a 30-minute daylight buffer.</p>` : nothing}${this.hikeRater(hs)}</div>`;
  }
  /** The itinerary: a schematic arc over a ridgeline (not a map), airport labels set in HTML so they never shrink below reading size. */
  private edRoute(t: { e: CalEvent; dep: number }): TemplateResult {
    const ls = legs(t.e.summary + "\n" + (t.e.description || ""));
    const mins = (s: string) => { const m = /(\d{1,2}):(\d{2})\s*([AP]M)/i.exec(s); return m ? ((+m[1] % 12) + (/p/i.test(m[3]) ? 12 : 0)) * 60 + +m[2] : NaN; };
    const pts: Array<{ code: string; time: string; what: string }> = [];
    if (ls.length) {
      pts.push({ code: ls[0].from, time: ls[0].dep, what: "Departs" });
      ls.forEach((l, i) => {
        const nx = ls[i + 1];
        let what = "Arrives";
        if (nx) { const d = mins(nx.dep) - mins(l.arr); what = isFinite(d) && d > 0 ? Math.floor(d / 60) + "h " + (d % 60) + "m layover · out " + nx.dep.replace(/\s+/, " ") : "Connection"; }
        pts.push({ code: l.to, time: l.arr, what });
      });
    } else {
      pts.push({ code: (this.C.airport && this.C.airport.name) || "RNO", time: hmA(new Date(t.dep)), what: "Departs" });
      stops(t.e.summary + "\n" + (t.e.description || "")).forEach((st) => pts.push({ code: st.code, time: st.at || "", what: st.final ? "Arrives" : "Connection" }));
    }
    const n = pts.length;
    const X = (i: number) => (n < 2 ? 50 : 9 + (82 * i) / (n - 1)), Y = (i: number) => [22, 34, 18, 30][i % 4];
    const d = pts.map((_, i) => (i ? `Q ${(X(i - 1) + X(i)) / 2} ${i % 2 ? -4 : 52} ${X(i)} ${Y(i)}` : `M ${X(0)} ${Y(0)}`)).join(" ");
    return html`<div class="edroutew" role="img" aria-label=${pts.map((p) => p.code + " " + p.time + " " + p.what).join(", ")}>
<svg class="edridge" viewBox="0 0 470 100" preserveAspectRatio="none" aria-hidden="true">${svg`<defs><linearGradient id="edfade" x2="0" y2="1"><stop offset=".3" stop-color="#b6c6d5" stop-opacity=".16"></stop><stop offset="1" stop-color="#b6c6d5" stop-opacity="0"></stop></linearGradient></defs>
<path d="M0 54L64 14L109 45L159 1L212 44L260 26L321 54L381 13L470 52V100H0Z" fill="url(#edfade)"></path><path d="M0 74L66 50L120 72L188 40L240 70L307 44L375 68L435 40L470 56V100H0Z" fill="url(#edfade)"></path>`}</svg>
<svg class="edarc" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${svg`<path d=${d} stroke="#F5D0A1" stroke-width="1.6" fill="none" vector-effect="non-scaling-stroke"></path>`}</svg>
${pts.map((p, i) => html`<div class=${"edstop" + (i === 0 ? " first" : i === n - 1 ? " last" : "")} style=${"left: " + X(i) + "%; top: " + Y(i) + "%"}><i></i><b>${p.code}</b><span class="num">${p.time}${((z) => (z ? " " + z : ""))(tzAbbr(p.code, t.dep))}</span><small>${p.what}</small></div>`)}</div>`;
  }
  private edTrip(big: boolean): TemplateResult {
    const t = this.trip()!;
    const leave = new Date(t.leave || t.dep - 3600e3);
    const wx = this.tripWx(t).filter((w) => w.ready);
    const fin = stops(t.e.summary + "\n" + (t.e.description || "")).slice(-1)[0];
    const lotsRaw = ((this.C.airport && this.C.airport.lots) || []).map((l) => ({ n: l.short || l.name, st: this.S(l.entity), v: num(this.S(l.entity)) }));
    const lots = lotsRaw.filter((x) => x.v !== null && (x.v as number) > 0).slice(0, 2);
    const lotAt = Math.max(0, ...lots.map((l) => Date.parse(String((l.st as unknown as { last_updated?: string; last_changed?: string } | undefined)?.last_updated || l.st?.last_changed || "")) || 0));
    // a reading stamped in the future (a clock off somewhere) has no trustworthy age: call it last known, without an age
    const future = lotAt > this.now + 60e3;
    const stale = !!lotAt && (future || this.now - lotAt > 45 * 60e3);
    const lotWhen = !lotAt || future ? "" : ((d: Date) => { const t0 = new Date(this.now); t0.setHours(0, 0, 0, 0); const days = Math.round((t0.getTime() - new Date(d).setHours(0, 0, 0, 0)) / 864e5); return days === 0 ? hmA(d) : days === 1 ? "yesterday " + hmA(d) : d.toLocaleDateString([], { month: "short", day: "numeric" }) + " " + hmA(d); })(new Date(lotAt));
    const ls = legs(t.e.summary + "\n" + (t.e.description || ""));
    const pn = this.packNotes(t);
    const when = whenWord(t.e.start, this.now).replace(/\s+\d.*$/, "");
    const acc = this._accents < 2;
    if (acc) this._accents++;
    return html`<button type="button" class=${"ed edtrip" + (big ? " big" : "")} aria-label="Trip: open the itinerary" @click=${() => this.openStory("trip")}>
<span class="edeb">${when}${fin ? " · " + fin.city : ""}</span>
<h2 class="edh edleave">Leave at ${acc ? html`<em>${hmA(leave)}.</em>` : hmA(leave) + "."}</h2>
<p class="eds">${new Date(t.dep).toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" })} · One hour before takeoff${t.drive ? " · " + t.drive + " drive right now" : ""}</p>
${t.change ? html`<p class="edalert">${t.change.title}</p>` : nothing}
${t.delays.length ? html`<p class="edalert">${(this.C.airport && this.C.airport.name) || "Airport"}: ${t.delays[0].toLowerCase()}</p>` : nothing}
${this.edRoute(t)}
${big && wx.length ? html`<div class="eddests">${wx.map((w) => html`<div class=${"eddest" + (rough(w.code ?? 0) ? " rough" : "")}><span class="edeb">${w.s.city} ${w.s.final ? "arrival" : "layover"}</span><b class="num">${w.temp ?? w.hi}°</b><span>Forecast: ${wmoWord(w.code ?? 0).toLowerCase()} · <span class="nw">H ${w.hi}° / L ${w.lo}°</span></span></div>`)}</div>` : nothing}
${pn.length ? html`<div class="edpack"><span>Pik's packing note</span>${pn.join(" ")}</div>` : nothing}
<p class="edtfoot"><span>${ls.map((l) => l.flight).join(" · ")}</span>${lots.length ? html`<span>${stale ? "Last known open spaces" : "Open spaces"}: ${lots.map((l) => l.v + " " + l.n.toLowerCase()).join(" · ")}${lotWhen ? " · " + lotWhen : ""}</span>` : nothing}</p></button>`;
  }
  /** Looking ahead: the next flight this week, as a quiet travel card. */
  private edAhead(): TemplateResult {
    const t = this.tripAhead()!;
    const st = stops(t.e.summary + "\n" + (t.e.description || "")).slice(-1)[0];
    return html`<button type="button" class="ed edahead" aria-label="Upcoming trip" @click=${() => this.flash((st ? st.city + " · " : "") + hmA(new Date(t.dep)) + " departure")}>
<span class="edeb">Looking ahead · ${this.tripAheadWord()}</span>
<b class="edserif">Leave at ${hmA(new Date(t.dep - 3600e3))}</b>
<p class="eds">${st ? st.city + " · " : ""}${hmA(new Date(t.dep))} flight</p><i class="edchev" aria-hidden="true">›</i></button>`;
  }
  /** A concise label for a calendar entry: flights become "Washington · 9 AM flight". */
  private edWhat(e: CalEvent): string {
    if (/\bflight\b/i.test(e.summary)) {
      const st = stops(e.summary + "\n" + (e.description || "")).slice(-1)[0];
      if (st) return st.city + (/T/.test(e.start) ? " · " + hmA(new Date(startMs(e))) + " flight" : " flight");
    }
    return e.summary.replace(/\s*\(.*?\)\s*$/, "");
  }
  /** The week ahead: seven days with what's on them, then the plans themselves. */
  private edWeek(): TemplateResult {
    const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
    const ymd = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
    const days = [...Array(7)].map((_, i) => { const d = new Date(d0); d.setDate(d0.getDate() + i); return d; });
    const on = (d: Date) => { const k = ymd(d); return this.calEvents.filter((e) => (/T/.test(e.start) ? ymd(new Date(e.start)) === k : e.start <= k && String(e.end || e.start) > k)); };
    const w = this.week();
    // today's still-to-come plans first, then the rest of the week, each with its time
    let rest = days.flatMap((d, i) => on(d).filter((e) => i > 0 || endMs(e) > this.now).map((e) => ({ d, e, today: i === 0, next: false })));
    // a light week: next week's plans fill the list, marked with their date
    if (rest.length < 4) {
      const later = [...Array(7)].map((_, i) => { const d = new Date(d0); d.setDate(d0.getDate() + 7 + i); return d; });
      rest = rest.concat(later.flatMap((d) => on(d).map((e) => ({ d, e, today: false, next: true }))));
    }
    return html`<button type="button" class="ed edweek" aria-label="The calendar: open the week" @click=${() => this.openWeekStory()}>
<span class="edeb">The calendar · this week</span>
${w ? this.edH(w.head, "", "edh wk") : nothing}
<div class="eddays" role="list">${days.map((d, i) => { const ev = on(d), fl = ev.some((e) => /\bflight\b/i.test(e.summary)); return html`<span role="listitem" class=${"edday" + (fl ? " fl" : "") + (i === 0 ? " today" : "")} aria-label=${d.toLocaleDateString([], { weekday: "long" }) + ": " + (ev.length ? ev.length + (ev.length === 1 ? " plan" : " plans") : "nothing planned")}><i>${d.toLocaleDateString([], { weekday: "narrow" })}</i><b class="num">${d.getDate()}</b><u>${fl ? ico("trip", 11) : ev.length ? html`${[...Array(Math.min(3, ev.length))].map(() => html`<s></s>`)}` : nothing}</u></span>`; })}</div>
${rest.length ? html`<div class="edwlist">${rest.slice(0, 7).map((x) => html`<span class=${x.today ? "tdy" : x.next ? "nxt" : ""}><i>${x.today ? "Today" : x.next ? x.d.toLocaleDateString([], { month: "short", day: "numeric" }) : x.d.toLocaleDateString([], { weekday: "short" })}</i><em>${this.edWhat(x.e)}</em><small>${/T/.test(x.e.start) ? hmA(new Date(startMs(x.e))) : "All day"}</small></span>`)}${rest.length > 7 ? html`<span class="more">and ${rest.length - 7} more</span>` : nothing}</div>` : this.calFailed && !this.calEvents.length ? html`<p class="eds">The calendar couldn't be reached, so plans may be missing here.</p>` : html`<p class="eds">Nothing else on the calendar this week.</p>`}</button>`;
  }
  private edInside(): TemplateResult {
    const c = this.S(this.C.thermostat)!;
    const na = ["unavailable", "unknown"].includes(c.state);
    const cur = na ? NaN : Number(c.attributes.current_temperature), sp = na ? NaN : Number(c.attributes.temperature);
    const act = na ? "" : String(c.attributes.hvac_action || "");
    const nudge = (d: number) => this.setTemp(d);
    return html`<div class=${"ed edinside" + (act === "heating" ? " heat" : act === "cooling" ? " cool" : "")}><span class="edlb">Inside${act === "heating" ? " · heating" : act === "cooling" ? " · cooling" : ""}</span>
<div class="edctl"><button type="button" class="edbtn" ?disabled=${!isFinite(sp)} aria-label=${isFinite(sp) ? "Cooler: set to " + (sp - 0.5) + "°" : "Cooler (thermostat unavailable)"} @click=${() => nudge(-0.5)}>−</button><button type="button" class="edread num" aria-label=${isFinite(cur) ? "Thermostat: " + Math.round(cur) + "° inside. More controls" : "Thermostat: no reading. More controls"} @click=${() => this.moreInfo(this.C.thermostat!)}>${isFinite(cur) ? Math.round(cur) + "°" : "—"}</button><button type="button" class="edbtn" ?disabled=${!isFinite(sp)} aria-label=${isFinite(sp) ? "Warmer: set to " + (sp + 0.5) + "°" : "Warmer (thermostat unavailable)"} @click=${() => nudge(0.5)}>+</button></div>
${this.cmds.get("thermo") ? this.cmdNote("thermo", "dark") : html`<span class="eds num">${isFinite(sp) ? (act === "heating" ? "Heating to " : act === "cooling" ? "Cooling to " : "Set to ") + sp + "°" : na ? "Thermostat unavailable" : "Setpoint unavailable"}</span>`}
</div>`;
  }
  /** The air outside (Ecowitt PM2.5 sensor, moved outdoors 2026-12-09) as the US AQI word and number with a
   *  coloured dot, on the weather tile. A span: the weather tile is already a button. */
  private airLine(): TemplateResult | typeof nothing {
    const id = (this.C as { air?: string }).air || Object.keys(this.H.states).find((e) => /^sensor\..*pm2_5(_\d+)?$/.test(e) && !/average|battery/.test(e));
    const s = id ? this.S(id) : undefined;
    const pm = s ? Number(s.state) : NaN;
    if (!isFinite(pm)) return nothing;
    const a = pmAqi(pm);
    const [word, cls] = a <= 50 ? ["Air good", "good"] : a <= 100 ? ["Air moderate", "mod"] : a <= 150 ? ["Air poor", "poor"] : a <= 200 ? ["Air unhealthy", "bad"] : a <= 300 ? ["Air very unhealthy", "vbad"] : ["Air hazardous", "haz"];
    return html`<span class=${"edair " + cls} role="button" tabindex="0" aria-label=${word + " outside, AQI " + a + " (" + Math.round(pm) + " µg/m³ fine particles). More detail"} @click=${(ev: Event) => { ev.stopPropagation(); this.moreInfo(id!); }}><i aria-hidden="true"></i>${word}<b class="num">${a}</b></span>`;
  }
  private edOutside(): TemplateResult {
    const w = this.S(this.C.weather);
    const st = w ? w.state : "";
    const night = this.S("sun.sun")?.state === "below_horizon";
    const kind = /rain|pour|lightning/.test(st) ? "rain" : /snow|hail/.test(st) ? "snow" : /cloud|fog/.test(st) ? "cloud" : night ? "night" : "sun";
    const alert = this.outside()[0];
    const mp0 = this.C.echo && this.S(this.C.echo.media_player);
    const hrs = this.hours(14).filter((x) => x.t > this.now).filter((_, i) => i % 2 === 1).slice(0, this.narrow && !(mp0 && mp0.state === "playing") ? 6 : 3);
    const sa = (this.S(this.C.sun)?.attributes || {}) as Record<string, unknown>;
    const set = Date.parse(String(sa.next_setting || "")), rise = Date.parse(String(sa.next_rising || ""));
    const mo = moon(this.now);
    const air = this.airLine();
    const sunLine = night ? [isFinite(rise) ? "Sunrise " + hmA(new Date(rise)) : "", mo.name].filter(Boolean).join(" · ") : isFinite(set) ? "Sunset " + hmA(new Date(set)) : "";
    return html`<button type="button" class=${"ed edout " + (night ? "night" : kind) + (alert ? " warn" : "")} aria-label="Weather: open the forecast" @click=${() => w && this.moreInfo(this.C.weather!)}><span class="edlb">${night ? "Tonight" : "Outside"}${alert ? " · " + alert.eb : ""}</span>
<div class="edrow"><b class="edread num">${this.outTemp()}</b><svg class="edcloud" viewBox="0 0 90 60" aria-hidden="true">${night && (kind === "night" || kind === "sun") ? svg`<circle cx="52" cy="28" r="15" fill="#3B4766"></circle><path d=${mo.path} fill="#F3E7C8"></path>` : kind === "sun" && !night ? svg`<circle cx="52" cy="28" r="15" fill="#F7D79C"></circle><circle cx="52" cy="28" r="24" fill="#F7D79C" opacity=".25"></circle>` : kind === "night" || (night && kind === "sun") ? svg`<path d="M58 10 a18 18 0 1 0 12 30 a14 14 0 1 1 -12 -30z" fill="#F3E7C6"></path>` : svg`<ellipse cx="39" cy="36" rx="31" ry="15" fill=${night ? "#9FB0C4" : "#e4ebed"}></ellipse><ellipse cx="59" cy="26" rx="28" ry="17" fill=${night ? "#C3CFDC" : "#f7faf6"}></ellipse><ellipse cx="37" cy="29" rx="17" ry="18" fill=${night ? "#B3C1D1" : "#eff3ee"}></ellipse>${kind === "rain" ? svg`<path d="M30 52l-3 6M46 52l-3 6M62 52l-3 6" stroke="#7E9CB4" stroke-width="2" stroke-linecap="round"></path>` : kind === "snow" ? svg`<circle cx="30" cy="55" r="2" fill="#fff"></circle><circle cx="46" cy="57" r="2" fill="#fff"></circle><circle cx="62" cy="55" r="2" fill="#fff"></circle>` : nothing}`}</svg></div>
<span class="eds">${alert ? html`<b class="edwarn">${alert.big}</b>` : html`${night && /^(sunny|clear-night)$/.test(st) ? "Clear" : condWord(st)}${this.hi !== null ? " · H " + this.hi + "°" : ""}${this.low !== null ? " / L " + this.low + "°" : ""}`}</span>
${air !== nothing ? html`<span class="edairrow">${air}</span>` : nothing}
${hrs.length ? html`<div class="edhrs">${hrs.map((x) => html`<span>${new Date(x.t).toLocaleTimeString([], { hour: "numeric" })}<b class="num">${x.temp}°</b></span>`)}</div>` : nothing}
${sunLine ? html`<span class="edsun">${sunLine}</span>` : nothing}</button>`;
  }
  /** Lights: a summary of the rooms that are on and one clear way into every control. */
  private edLights(): TemplateResult {
    const gs = (this.C.lights || []).map((g) => ({ name: g.name, on: g.entities.filter((id) => this.S(id)?.state === "on").length, n: g.entities.length }));
    const n = gs.reduce((a, g) => a + g.on, 0), lit = gs.filter((g) => g.on);
    const open = (room: string) => { this.log("inside", "open"); this.lightsRoom = room; this.sheet = "lights"; this.requestUpdate(); };
    const line = !n ? "All lights are off." : lit.length === 1 ? "Just the " + lit[0].name.toLowerCase() + "." : "On in " + lit.length + " rooms.";
    // a little house at night: one window per room, lit where the lights are on (room names in the labels)
    const cols = Math.min(gs.length, Math.max(3, Math.ceil(Math.sqrt(gs.length * 2.2)))), rows = Math.ceil(gs.length / cols);
    const W = 26, Hh = 18, G = 7, padX = 12, top = 30;
    const bw = cols * W + (cols - 1) * G + padX * 2, bh = top + rows * Hh + (rows - 1) * G + 12;
    const roof = `M${-6} ${top - 4} L${bw / 2} 2 L${bw + 6} ${top - 4}`;
    return html`<div class="ed edlights tap" role="button" tabindex="0" aria-label=${"Lights: " + line + " Open the room controls"} @click=${() => open("")}><span class="edlb">Lights · ${n ? n + " on" : "all off"}</span><b class="edserif">${line}</b>
${gs.length ? html`<svg class="edhouse" viewBox=${`-8 0 ${bw + 16} ${bh}`} role="img" aria-label=${lit.length ? "Lit: " + lit.map((g) => g.name).join(", ") : "Every room is dark"}>${svg`
<defs><radialGradient id="lwin" cx="50%" cy="45%" r="70%"><stop offset="0" stop-color="#FFF1C9"></stop><stop offset=".55" stop-color="#FFC861"></stop><stop offset="1" stop-color="#E8962F"></stop></radialGradient></defs>
<path d=${roof} fill="none" stroke="#C9A97F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path>
<rect x="0" y=${top - 6} width=${bw} height=${bh - top + 4} rx="6" fill="#3A2D20" stroke="#5E4A35" stroke-width="1.5"></rect>
${gs.map((g, i) => { const c = i % cols, r = Math.floor(i / cols); const inRow = Math.min(cols, gs.length - r * cols); const x = padX + ((cols - inRow) * (W + G)) / 2 + c * (W + G), y = top + 2 + r * (Hh + G);
  return svg`<g><title>${g.name}: ${g.on ? g.on + (g.on < g.n ? " of " + g.n : "") + " on" : "off"}</title>${g.on ? svg`<rect x=${x - 3} y=${y - 3} width=${W + 6} height=${Hh + 6} rx="6" fill="#FFC861" opacity=".22"></rect>` : nothing}<rect x=${x} y=${y} width=${W} height=${Hh} rx="3.5" fill=${g.on ? "url(#lwin)" : "#251C14"} stroke=${g.on ? "#FFE3A3" : "#4E3E2E"} stroke-width="1"></rect><path d=${`M${x + W / 2} ${y} V${y + Hh} M${x} ${y + Hh / 2} H${x + W}`} stroke=${g.on ? "rgba(140,80,20,.35)" : "rgba(255,255,255,.05)"} stroke-width="1"></path></g>`; })}`}</svg>` : nothing}</div>`;
  }
  /** Music: compact while idle with the cover and a real play button; the full tile only while something plays. */
  private edMusic(): TemplateResult {
    const id = this.C.echo!.media_player!;
    const st = this.S(id);
    if (st && st.state === "playing") return this.musicTile();
    if (Date.now() - this._lastAt > 600000) { this._lastAt = Date.now(); void this.loadLast(id); }
    const last = this.C.music_device ? this.lastPlayed : null;
    const a = (st ? st.attributes : {}) as Record<string, unknown>;
    const title = last ? last.title : String(a.media_title || "");
    const artist = last ? last.artist : String(a.media_artist || "");
    const pic = last ? this.artFor(last.title, last.artist) : st && st.state === "paused" && a.entity_picture ? String(a.entity_picture) : "";
    const play = () => { this.log("music", "tap"); if (last) this.playAgain(last); else this.mediaCmd("media_play"); };
    const t = title.replace(/\s*\(feat\..*?\)/i, "");
    return html`<div class="ed edmusic"><span class="edlb">${title ? "Recently played" : "Music"}</span>
<b class="edserif edmtitle">${t || "Nothing yet"}</b>
<div class="edrow">${pic ? html`<img src=${pic} alt="" referrerpolicy="no-referrer">` : html`<span class="edcover" aria-hidden="true"><i>${t}</i></span>`}<span class="edmt"><span title=${[title, artist].filter(Boolean).join(" · ")}>${title ? artist || "Play again" : "Say “Hey Luna, play…”"}</span></span>
${title ? html`<button type="button" class="edplay" aria-busy=${this.cmds.busy("music") ? "true" : "false"} aria-label=${"Play " + t + (artist ? " by " + artist : "") + " again"} @click=${play}><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M2 1.5v11l9-5.5z" fill="currentColor"></path></svg></button>` : nothing}</div>${this.cmdNote("music", "dark")}</div>`;
  }
  /**
   * The smoker during a cook. Live probe values lead; every number says how fresh it is; a probe that stops
   * reading mid-cook says so (it isn't hidden, and it isn't treated as the cook ending). The tile only exists
   * while input_boolean.smoke_on is on, so a finished or abandoned cook never shows here as a fault.
   */
  private smokeProbes(): Array<{ id: string; n: number; food: string; short: string; rate: number; kind: string; v: number; target: number; age: number; eta: number; flat: boolean; reading: boolean; named: boolean }> {
    const sm = this.C.smoke!;
    const st0 = this.S("input_datetime.smoke_started");
    const ts0 = st0 ? Number(st0.attributes.timestamp) : NaN;
    const began = isFinite(ts0) && ts0 > 0 ? ts0 * 1000 : NaN;
    return sm.probes.map((id, i) => {
      const e = this.S(id);
      const at = (e?.attributes || {}) as Record<string, unknown>;
      const raw = String(at.food || this.S("input_text.smoke_probe_" + (i + 1) + "_food")?.state || "");
      const named = !!raw && !["unknown", "unavailable"].includes(raw);
      const v = e ? parseFloat(e.state) : NaN;
      const upd = e ? Date.parse(e.last_updated || e.last_changed || "") : NaN;
      // a named probe that went quiet before this cook began is left over from an earlier cook, not a fault now
      const quietSince = e && !isFinite(v) ? Date.parse(e.last_changed || "") : NaN;
      const leftover = !isFinite(v) && isFinite(began) && isFinite(quietSince) && quietSince < began;
      return { id, n: i + 1, food: named ? raw : "Probe " + (i + 1), short: named ? shortFood(raw) : "Probe " + (i + 1), rate: Number(at.rate), kind: String(at.kind || (/^(smoker|pit|grill)$/i.test(raw) ? "smoker" : "food")), v, target: Number(at.target) || 0, age: isFinite(upd) ? Math.max(0, this.now - upd) : NaN, eta: Number(at.eta_min), flat: !!at.flat, reading: isFinite(v), named: named && !leftover };
    }).filter((p) => p.reading || p.named);
  }
  private edSmoker(): TemplateResult {
    const sm = this.C.smoke!;
    const ps = this.smokeProbes();
    const pit = ps.find((p) => p.kind === "smoker");
    const foods = ps.filter((p) => p.kind !== "smoker");
    const st = this.S("input_datetime.smoke_started");
    const ts = st ? Number(st.attributes.timestamp) : NaN;
    const since = isFinite(ts) && ts > 0 ? ts * 1000 : st && st.state && !["unknown", "unavailable"].includes(st.state) ? Date.parse(st.state.replace(" ", "T")) : NaN;
    const mins = isFinite(since) ? Math.max(0, Math.round((this.now - since) / 60000)) : NaN;
    const dur = (m: number) => (m >= 60 ? Math.floor(m / 60) + "h " + p2(m % 60) + "m" : Math.round(m) + " min");
    // the hub reads each probe once a minute: a reading older than 3 minutes is "last known", never live
    const FRESH = 3 * 60e3;
    const stale = (p: { age: number; reading: boolean }) => p.reading && isFinite(p.age) && p.age > FRESH;
    const ago = (p: { age: number }) => { const m = Math.round(p.age / 60000); return m < 60 ? m + " min ago" : Math.floor(m / 60) + " h " + (m % 60) + " min ago"; };
    const done = foods.filter((p) => p.reading && !stale(p) && p.target > 0 && p.v >= p.target);
    const lost = ps.filter((p) => !p.reading);
    const lead = done[0] || foods.filter((p) => p.reading && p.target).sort((a, b) => (b.v / b.target) - (a.v / a.target))[0] || foods.find((p) => p.reading);
    const leadStale = !!lead && stale(lead);
    const nm = (p: { short: string }) => p.short.toLowerCase();
    // targets are the cook's own numbers, not a safety check: the copy says "reached your target", never "done" or "safe"
    const head = done.length ? [cap1(done[0].short) + " reached", done[0].target + "°."] : lead && leadStale ? [cap1(lead.short) + " last read", Math.round(lead.v) + "°."] : lead ? [cap1(lead.short) + " at", Math.round(lead.v) + "°."] : pit && pit.reading ? ["Smoker at", Math.round(pit.v) + "°."] : ["Waiting for", "the Inkbird."];
    // a time estimate only from a current reading with a steady trend
    const sub = done.length ? "That's the target you set. Check it with a thermometer before you pull it."
      : lead && leadStale ? "That reading is " + ago(lead) + ", so there's no time estimate. Check the Inkbird and its connection."
      : lead && lead.target ? "Target " + lead.target + "°" + (lead.flat ? " · holding steady (the stall), so no time estimate" : isFinite(lead.eta) && lead.eta > 0 ? " · roughly " + dur(lead.eta) + " at the last hour's pace" : "")
      : lead ? "No target set for it." : pit && pit.reading ? "Plug a probe into the food and it shows up here." : "No probe is reading yet.";
    const pitStale = !!pit && stale(pit);
    return html`<button type="button" class=${"ed edsmoke" + (done.length ? " done" : "") + (lost.length || pitStale || leadStale ? " warn" : "")} aria-label="Smoker: open the smoking page" @click=${() => this.open("smoker", () => sm.path && this.navigate(sm.path))}>
<svg class="edwisp" viewBox="0 0 120 200" aria-hidden="true">${svg`${[22, 60, 98].map((x, i) => svg`<path d=${`M${x} 210 C${x - 16} 160 ${x + 18} 120 ${x} 76 C${x - 12} 46 ${x + 8} 24 ${x} -6`} fill="none" stroke="#FFE7CF" stroke-opacity=${0.09 - i * 0.02} stroke-width=${9 - i * 2} stroke-linecap="round"></path>`)}`}</svg>
<span class="edeb">The smoker${isFinite(mins) ? " · " + dur(mins) + " in" : ""}</span>
${this.edH(head[0], head[1], "edh", true)}
<p class="eds">${sub}</p>
${pitStale ? html`<div class="edstale" role="status"><b>Smoker ${Math.round(pit!.v)}° · last known</b><span>Updated ${ago(pit!)}${pit!.target ? " · target " + pit!.target + "°" : ""} · check the connection</span></div>` : pit && !pit.reading ? html`<div class="edstale" role="status"><b>Smoker probe not reading</b><span>Check the probe and the Inkbird</span></div>` : nothing}
<div class="edprobes" role="list">${foods.map((p) => { const f = p.reading && p.target ? Math.max(0, Math.min(1, (p.v - 40) / (p.target - 40))) : 0; const fin = p.reading && !stale(p) && p.target > 0 && p.v >= p.target;
      return html`<div role="listitem" class=${"edprobe" + (fin ? " fin" : "") + (!p.reading ? " lost" : stale(p) ? " stale" : "")} aria-label=${p.food + ": " + (p.reading ? Math.round(p.v) + "°" + (stale(p) ? ", last known, " + ago(p) : "") + (p.target ? ", target " + p.target + "°" : "") : "probe not reading")}>
<span class="edpn" title=${p.food}>${p.short}</span>
${p.reading ? html`<b class=${"num" + (stale(p) ? " old" : "")}>${Math.round(p.v)}°${stale(p) ? html`<small> last known</small>` : nothing}</b>` : html`<b class="edpl">Not reading</b>`}
${p.reading && p.target ? html`<span class="edtrack" aria-hidden="true"><i style=${"width: " + f * 100 + "%"}></i><b style="left: 100%"></b></span>` : html`<span></span>`}
<span class="edpt">${!p.reading ? "Check the probe and the Inkbird" : stale(p) ? "Updated " + ago(p) + " · check the connection" : fin ? "Reached your " + p.target + "° target" : (p.target ? "target " + p.target + "°" : "no target") + (p.flat ? " · holding steady" : isFinite(p.rate) && Math.abs(p.rate) >= 1 ? " · " + (p.rate > 0 ? "rising " : "falling ") + Math.round(Math.abs(p.rate)) + "°/hr" : "")}</span></div>`; })}</div>
<div class="edfoot"><span>${pit ? (pit.reading && !pitStale ? "Smoker " + Math.round(pit.v) + "°" + (pit.target ? " · target " + pit.target + "°" : "") : "Smoker: see above") : "No smoker probe set"}${isFinite(since) ? " · started " + hmA(new Date(since)) : ""}</span><span class="edlink">Smoking page ›</span></div></button>`;
  }
  /** Deliveries on the way: what, when, the live map if the app gave one, and "Got it" (confirmed by the list). */
  /** Delivered, from the app's own words ("delivered", "dropped off", "left at"), never from a promise ("will be delivered"). */
  private isDelivered(f: FeedRow): boolean {
    const t = (f.title + " " + (f.detail || "")).toLowerCase();
    return /:\s*delivered\b/.test(f.title.toLowerCase()) || (/\b(delivered|dropped off|left at|left your order)\b|delivery is complete|order (is )?complete|thanks for using/.test(t) && !/\b(will be|to be|being|should be|expected to be) delivered\b/.test(t));
  }
  /**
   * Deliveries. The eyebrow and headline count the same things. "Got it" is only offered on something that has
   * arrived (it clears it); an order still on the way offers the live map, and "It's here" for when it shows up
   * before the app says so: an explicit receipt, not a silent dismissal.
   */
  private edDeliveries(): TemplateResult {
    const ds = this.deliveries();
    if (ds.length === 1) return this.edDeliveryHero(ds[0]);
    const done = ds.filter((f) => this.isDelivered(f)), coming = ds.filter((f) => !this.isDelivered(f));
    const eb = !ds.length ? "Deliveries" : !done.length ? "On the way · " + coming.length : !coming.length ? "Delivered · " + done.length : "Deliveries · " + ds.length;
    const num = (n: number) => (n === 1 ? "One" : n === 2 ? "Two" : String(n));
    const head = !ds.length ? this.edH("Nothing on the way.", "", "edh sm")
      : ds.length === 1 ? ((f) => {
        // name the restaurant from the order email ("Thanks for your Bawarchi Indian Cuisine order") rather than "order on the way"
        const place = (f.detail.match(/order from (.{2,50}?)(?:\s+(?:is|has|was|will)\b|[.,]|$)/i) || f.detail.match(/your (.{2,60}?) order/i) || [])[1] || "";
        const eta = (f.title.match(/arriving (.+?)\.?$/i) || [])[1] || "";
        return this.edH(place ? place + (done.length ? " is here." : eta ? ", arriving " + eta + "." : " is on the way.") : (done.length ? "Delivered: " : "On the way: ") + f.title.replace(/^[^:]*:\s*/, "").replace(/\.$/, "") + ".", "", "edh sm");
      })(ds[0])
      : done.length && coming.length ? this.edH(num(coming.length) + " on the way,", num(done.length).toLowerCase() + " delivered.", "edh", true)
      : done.length ? this.edH(num(done.length) + " deliveries", "delivered.", "edh", true) : this.edH(num(coming.length) + " deliveries", "on the way.", "edh", true);
    const row = (f: FeedRow) => {
      const arrived = this.isDelivered(f), key = "feed:" + f.uid;
      const clear = (doing: string, ok: string) => { this.log("deliveries", "tap"); this.act(key, doing, ok, "todo", "update_item", { item: f.uid, status: "completed" }, { entity_id: this.C.feed_list }, { fail: "Couldn't update the list", retry: true }); };
      return html`<div role="listitem" class=${"eddrow" + (arrived ? " in" : "")}><span class="edtx"><b title=${f.title}>${f.title}</b>${f.detail ? html`<span title=${f.detail}>${f.detail}</span>` : nothing}</span>
<span class="edacts">${!arrived && f.open ? html`<button type="button" class="edbtn2" @click=${() => { this.log("deliveries", "open"); window.open(f.open, "_blank", "noopener"); }}>Live map</button>` : nothing}${arrived
        ? html`<button type="button" class="edpill" ?disabled=${this.cmds.busy(key)} aria-label=${"Got it: clear " + f.title} @click=${() => clear("Clearing it", "Cleared")}>Got it</button>`
        : html`<button type="button" class="edbtn2" ?disabled=${this.cmds.busy(key)} aria-label=${"It's here: mark " + f.title + " as received"} @click=${() => clear("Marking it received", "Marked received")}>It's here</button>`}</span>
${this.cmds.get(key) ? this.cmdNote(key) : nothing}</div>`;
    };
    return html`<div class="ed eddel">${this.edParcel()}
<span class="edeb">${eb}</span>
${head}
<div class="eddrows" role="list">${coming.concat(done).map(row)}</div></div>`;
  }
  /** One order on its way: the tile takes on the delivery app's own colours, with a countdown to the
   *  arrival window and where the order is (ordered, being made, on the way, delivered). */
  private edDeliveryHero(f: FeedRow): TemplateResult {
    const app = f.title.split(":")[0].trim() || "Delivery";
    const brand = /grubhub/i.test(app) ? "gh" : /doordash/i.test(app) ? "dd" : /instacart/i.test(app) ? "ic" : "gen";
    // "…order from Sprouts Farmers Market is confirmed" (Instacart), "Thanks for your Bawarchi order" (Grubhub)
    const place = (f.detail.match(/order from (.{2,50}?)(?:\s+(?:is|has|was|will)\b|[.,]|$)/i) || f.detail.match(/your (.{2,60}?) order/i) || [])[1] || "";
    const grocery = brand === "ic";
    const arrived = this.isDelivered(f), key = "feed:" + f.uid;
    const text = (f.title + " " + f.detail).toLowerCase();
    // groceries: nothing happens until a shopper picks the order up, so it starts at "Ordered"
    const stage = arrived ? 3 : /on (its|the) way|picked up|heading (to|your)|driver|dasher|out for delivery|almost there|nearby|minutes? away/.test(text) ? 2
      : !grocery || /shopping|shopped|shopper|replac|substitut|out of stock|checking out|checked out/.test(text) ? 1 : 0;
    // "arriving 5:55–6:10 PM" → minutes until the window opens
    const eta = (f.title.match(/arriving (.+?)\.?$/i) || [])[1] || "";
    const at = (hm: string, ap: string): number => { const [h, m] = hm.split(":").map(Number); const d = new Date(this.now); d.setHours((h % 12) + (/p/i.test(ap) ? 12 : 0), m || 0, 0, 0); return d.getTime(); };
    const w = eta.match(/(\d{1,2}:\d{2})\s*(?:(AM|PM))?(?:\s*[–-]\s*(\d{1,2}:\d{2}))?\s*(AM|PM)?/i);
    const start = w ? at(w[1], w[2] || w[4] || "PM") : NaN, end = w && w[3] ? at(w[3], w[4] || "PM") : start;
    const mins = isFinite(start) ? Math.round((start - this.now) / 60000) : NaN;
    // past the window with no newer time from the app: say so, rather than "any minute" forever
    const big = arrived ? "It's here" : !isFinite(mins) ? (stage >= 2 ? "On its way" : grocery ? (stage ? "Shopping" : "Ordered") : "Being made") : mins > 1 ? String(mins) : this.now <= end ? "Due now" : "Late";
    const unit = !arrived && isFinite(mins) && mins > 1 ? (mins === 1 ? "min" : "min") : "";
    const late = !arrived && isFinite(end) && this.now > end;
    const sub = arrived ? (place ? place + " was delivered." : "Your order was delivered.") : late ? "Was due " + eta + " · no newer time yet" : eta ? "Arriving " + eta : "No arrival time yet";
    const steps = ["Ordered", grocery ? "Shopping" : "Being made", "On the way", "Delivered"];
    const clear = (doing: string, ok: string) => { this.log("deliveries", "tap"); this.act(key, doing, ok, "todo", "update_item", { item: f.uid, status: "completed" }, { entity_id: this.C.feed_list }, { fail: "Couldn't update the list", retry: true }); };
    return html`<div class=${"ed eddel dhero " + brand + (arrived ? " in" : "")}>
<svg class="dbag" viewBox="0 0 120 120" aria-hidden="true">${svg`<path d="M30 46 H90 L84 108 H36 Z" fill="currentColor" opacity=".16"></path><path d="M44 46 V36 a16 16 0 0 1 32 0 V46" fill="none" stroke="currentColor" stroke-width="5" opacity=".16"></path><path d="M50 20 q-6 -8 0 -14 M60 22 q-6 -9 0 -17 M70 20 q-6 -8 0 -14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".22"></path>`}</svg>
<div class="dtop"><span class="dapp">${app}</span><span class="dplace" title=${place}>${place || "Your order"}</span></div>
<div class="dmain"><b class="dbig">${big}</b>${unit ? html`<span class="dunit">${unit}</span>` : nothing}<span class="dsub">${sub}</span></div>
<div class="dsteps" role="list" aria-label=${"Order status: " + steps[stage]}>${steps.map((t, i) => html`<span role="listitem" class=${i < stage ? "dk" : i === stage ? "dn" : ""}><i></i>${t}</span>`)}</div>
<div class="dacts">${!arrived && f.open ? html`<button type="button" class="dbtn solid" @click=${() => { this.log("deliveries", "open"); window.open(f.open, "_blank", "noopener"); }}>${grocery ? "Track order" : "Live map"}</button>` : nothing}${arrived
      ? html`<button type="button" class="dbtn solid" ?disabled=${this.cmds.busy(key)} @click=${() => clear("Clearing it", "Cleared")}>Got it</button>`
      : html`<button type="button" class="dbtn" ?disabled=${this.cmds.busy(key)} @click=${() => clear("Marking it received", "Marked received")}>It's here</button>`}</div>
${this.cmds.get(key) ? this.cmdNote(key) : nothing}</div>`;
  }
  private edParcel(): TemplateResult {
    return html`<svg class="edparcel" viewBox="0 0 120 100" aria-hidden="true">${svg`<path d="M20 34 L60 16 L100 34 L100 78 L60 96 L20 78 Z" fill="#E9C99D"></path><path d="M20 34 L60 52 L100 34" fill="none" stroke="#C99A69" stroke-width="2"></path><path d="M60 52 V96" stroke="#C99A69" stroke-width="2"></path><path d="M40 25 L80 43 V58" fill="none" stroke="#F6E6CC" stroke-width="7"></path>`}</svg>`;
  }
  /** Dinners: tonight first (with its recipe), anything to do tonight for tomorrow, then the rest of the week. */
  private edDinners(): TemplateResult {
    const ds = this.dinners();
    const tonight = ds.find((d) => this.dayWord(d.day) === "Tonight");
    const tmrw = ds.find((d) => this.dayWord(d.day) === "Tomorrow");
    const prep = tmrw && /thaw|soak|marinat|brine|overnight|defrost/i.test(tmrw.notes) ? tmrw.notes : "";
    const rest = ds.filter((d) => d !== tonight).slice(0, 4);
    const open = (d: { title: string; url: string; notes: string }) => { this.log("dinners", "open"); if (d.url) window.open(d.url, "_blank", "noopener"); else this.openStory("dinners"); };
    return html`<div class="ed eddin2">${this.edPot()}
<span class="edeb">Dinners${tonight ? " · tonight" : ""}</span>
${tonight ? this.edH("Tonight:", tonight.title + ".", "edh", true) : this.edH("Nothing planned", "tonight.", "edh sm")}
${tonight && tonight.notes ? html`<p class="eds">${tonight.notes}</p>` : nothing}
${prep ? html`<p class="edprep"><b>For tomorrow</b> ${prep}</p>` : nothing}
<div class="eddlist" role="list">${rest.map((d) => html`<button type="button" role="listitem" class="eddl" @click=${() => open(d)}><i>${this.dayWord(d.day)}</i><span title=${d.title}>${d.title}</span>${d.url ? html`<u>Recipe ›</u>` : nothing}</button>`)}</div>
<div class="edfoot">${tonight && tonight.url ? html`<button type="button" class="edpill" @click=${() => open(tonight)}>Tonight's recipe</button>` : html`<span>${ds.length ? ds.length + (ds.length === 1 ? " dinner" : " dinners") + " planned" : "Plan dinners by asking Pik"}</span>`}<button type="button" class="edlink" @click=${() => this.openStory("dinners")}>The week's dinners ›</button></div></div>`;
  }
  private edPot(): TemplateResult {
    return html`<svg class="edpot" viewBox="0 0 140 110" aria-hidden="true">${svg`<path d="M30 52 H110 V78 Q110 98 90 98 H50 Q30 98 30 78 Z" fill="#C8644A"></path><rect x="24" y="46" width="92" height="9" rx="4.5" fill="#E2896B"></rect><path d="M30 60 H14 M110 60 H126" stroke="#C8644A" stroke-width="6" stroke-linecap="round"></path><path d="M58 38 C52 28 64 22 58 10 M78 38 C72 28 84 22 78 10" fill="none" stroke="#F7D9C4" stroke-width="3" stroke-linecap="round" opacity=".7"></path>`}</svg>`;
  }
  /** A low-relevance subject as a small editorial strip, still recognisable by its artwork. */
  private edStrip(id: string): TemplateResult {
    if (id === "cellar") {
      const { w, dfi, kind } = this.edCellarPick();
      const short = (x: string) => x.replace(/^(19|20)\d\d\s+/, "");
      return html`<button type="button" class="ed edstrip edwine" aria-label="Cellar: open the wine list" @click=${() => this.open("cellar", () => this.C.cellar && this.C.cellar.path && this.navigate(this.C.cellar.path))}>
<span class="edarch sm">${w && w.image ? html`<img src=${w.image} alt="" referrerpolicy="no-referrer" style=${bottleCrop(w.image)}>` : w ? bottleArt(w, 48) : nothing}</span>
<span class="edstx"><span class="edeb">From the cellar</span><b class="edserif">${dfi ? "A " + kind + " worth opening." : "From the cellar."}</b><span>${w ? short(w.name) : ""}</span></span><i class="edchev" aria-hidden="true">›</i></button>`;
    }
    if (id === "hikes") {
      const hs = this.hikes().filter((h) => !h.done);
      return html`<button type="button" class="ed edstrip edhike" aria-label="Hikes: open the trails" @click=${() => this.openStory("hikes")}>
<svg class="edmtn" viewBox="0 0 48 32" aria-hidden="true">${svg`<path d="M2 30L16 10L24 20L32 8L46 30Z" fill="rgba(90,60,40,.18)"></path><path d="M2 30L16 10L24 20L32 8L46 30" fill="none" stroke="#5A3C2A" stroke-width="1.6" stroke-linejoin="round"></path>`}</svg>
<span class="edstx"><span class="edeb">Hikes</span><b class="edserif">${hs.length > 1 ? hs.length + " trails picked for the weekend" : "A trail for the weekend"}</b><span>${hs.map((h) => h.name.replace(/\s+Trail$/i, "")).slice(0, 2).join(" · ")}</span></span><i class="edchev" aria-hidden="true">›</i></button>`;
    }
    if (id === "dinners") {
      const d = this.dinners()[0];
      return html`<button type="button" class="ed edstrip eddin" @click=${() => this.openStory("dinners")}><span class="edstx"><span class="edeb">Dinners</span><b class="edserif">${d ? this.dayWord(d.day) + ": " + d.title : "Dinners this week"}</b></span><i class="edchev" aria-hidden="true">›</i></button>`;
    }
    return this.edAhead();
  }
  /** A low-relevance subject, small but recognisable: its own colour, a miniature of its artwork, one line. */
  private hyStrip(id: string): TemplateResult {
    const chev = html`<i class="hyx" aria-hidden="true">›</i>`;
    if (id === "cellar") {
      const all = this.wines(); const dfi = this.drinkFirstInfo();
      const w = (dfi && all.find((x) => x.name === dfi.name)) || all[0];
      const short = (x: string) => x.replace(/^(19|20)\d\d\s+/, "");
      return html`<button type="button" class="hys s-cellar" @click=${() => this.open("cellar", () => this.C.cellar && this.C.cellar.path && this.navigate(this.C.cellar.path))}>
<span class="hyart arch">${w && w.image ? html`<img src=${w.image} alt="" referrerpolicy="no-referrer" style=${bottleCrop(w.image)}>` : w ? bottleArt(w, 44) : nothing}</span>
<span class="hytx"><span class="eb">${dfi ? "Open soon" : "The cellar"}</span><b>${w ? short(w.name) : "The cellar"}</b></span>${chev}</button>`;
    }
    if (id === "hikes") {
      const hs = this.hikes().filter((h) => !h.done);
      const h = hs[0];
      return html`<button type="button" class="hys s-hikes" @click=${() => this.openStory("hikes")}>${ridge()}
<span class="hyart">${h ? this.hikeHill(h) : nothing}</span>
<span class="hytx"><span class="eb">${ico("hikes")}${hs.length > 1 ? hs.length + " hikes" : "Hike"}</span><b>${h ? h.name.replace(/\s+Trail$/i, "") + (h.miles ? " · " + h.miles + " mi" : "") : ""}</b></span>${chev}</button>`;
    }
    if (id === "dinners") {
      const ds = this.dinners(); const d = ds[0];
      return html`<button type="button" class="hys s-dinners" @click=${() => this.openStory("dinners")}>
<span class="hyart">${ico("plans", 22)}</span><span class="hytx"><span class="eb">Dinners</span><b>${d ? this.dayWord(d.day) + ": " + d.title : ""}</b></span>${chev}</button>`;
    }
    // looking ahead: the next flight this week
    const t = this.tripAhead()!;
    const st = stops(t.e.summary + "\n" + (t.e.description || "")).slice(-1)[0];
    return html`<button type="button" class="hys s-ahead" @click=${() => this.flash((st ? st.city + " · " : "") + hmA(new Date(t.dep)) + " departure")}>
<span class="hyart plane">${ico("trip", 24)}</span>
<span class="hytx"><span class="eb">${this.tripAheadWord()}${st ? " · " + st.city : ""}</span><b>Leave at ${hmA(new Date(t.dep - 3600e3))}</b></span>${chev}</button>`;
  }
  private houseTile(id: string, e: Energy | null, timers: PoolTimer[]): TemplateResult {
    if (id === "timers") return this.timersTile(timers);
    if (id === "smoker") return this.smokeTile();
    if (id === "deliveries") return this.deliveriesTile();
    if (id === "outside") return this.outside().length ? this.outsideTile() : this.weatherTile();
    if (id === "inside") return this.insideTile();
    if (id === "lights") return this.lightsTile();
    if (id === "energy" && e) { this.tsize = "S"; const t = this.energyTile(e); this.tsize = "W"; return t; }
    if (id === "music") return this.musicTile();
    return html``;
  }
  /** Outside on an ordinary day: the sky as it is (day, night, clouds, rain or snow), the temperature and the high. */
  private weatherTile(): TemplateResult {
    const w = this.S(this.C.weather);
    const st = w ? w.state : "";
    const night = this.S("sun.sun")?.state === "below_horizon";
    const kind = /rain|pour|lightning/.test(st) ? "rain" : /snow|hail/.test(st) ? "snow" : /cloud|fog/.test(st) ? "cloud" : night ? "night" : "sun";
    const a = (w ? w.attributes : {}) as Record<string, unknown>;
    const lo = this.low;
    const hrs = this.hours(14).filter((x) => x.t > this.now).filter((_, i) => i % 2 === 1).slice(0, 5);
    return html`<button type="button" class=${"tile wtile " + kind + (night ? " dark" : "")} @click=${() => w && this.moreInfo(this.C.weather!)}>
<svg class="wart" viewBox="0 0 120 90" aria-hidden="true">${kind === "sun" ? svg`<circle cx="86" cy="30" r="17" fill="#FFD48A"></circle><circle cx="86" cy="30" r="26" fill="#FFD48A" opacity=".22"></circle>` : kind === "night" ? svg`<path d="M92 14 a18 18 0 1 0 12 30 a14 14 0 1 1 -12 -30z" fill="#F3E7C6"></path><circle cx="40" cy="20" r="1.4" fill="#F3E7C6"></circle><circle cx="58" cy="10" r="1" fill="#F3E7C6"></circle><circle cx="22" cy="34" r="1.1" fill="#F3E7C6"></circle>` : svg`<ellipse cx="78" cy="34" rx="30" ry="14" fill="#FFFFFF" opacity=".85"></ellipse><ellipse cx="62" cy="40" rx="22" ry="11" fill="#FFFFFF" opacity=".7"></ellipse>${kind === "rain" ? svg`<path d="M60 56 l-4 10 M74 56 l-4 10 M88 56 l-4 10" stroke="#BFD8F2" stroke-width="2.4" stroke-linecap="round"></path>` : kind === "snow" ? svg`<circle cx="60" cy="60" r="2.2" fill="#fff"></circle><circle cx="74" cy="66" r="2.2" fill="#fff"></circle><circle cx="88" cy="60" r="2.2" fill="#fff"></circle>` : nothing}`}</svg>
<span class="eb">${ico("weather")}Outside</span>
<div class="wbig">${this.outTemp()}</div>
<div class="wsub">${this.S(this.C.sun)?.state === "below_horizon" && /^(sunny|clear-night)$/.test(st) ? "Clear" : condWord(st)}${this.hi !== null ? " · high " + this.hi + "°" : ""}${lo !== null ? " · low " + lo + "°" : ""}${typeof a.wind_speed === "number" && (a.wind_speed as number) >= 15 ? " · windy" : ""}</div>
${hrs.length ? html`<div class="whrs">${hrs.map((x) => html`<span><small>${new Date(x.t).toLocaleTimeString([], { hour: "numeric" }).replace(/\s/g, "").toLowerCase()}</small>${x.temp}°</span>`)}</div>` : nothing}
</button>`;
  }

  /**
   * The phone, in the same editorial system as the kitchen screen: the same tiles, stacked for one hand.
   * Order: what needs doing (the plan's features), Up next, then the house at a glance, then the rest.
   * Nothing auto-rotates; every tile opens its full view, and stories open as a sheet with Close.
   */
  /** Which compact phone summaries someone has opened (they stay open until closed or the page reloads). */
  private phOpen = new Set<string>();
  /** The next timed plan today (or the one happening now), for the phone's lead card. */
  private phLead(): CalEvent | null {
    const d0 = new Date(this.now); d0.setHours(0, 0, 0, 0);
    const eod = d0.getTime() + 864e5;
    return this.calEvents.filter((e) => /T/.test(e.start) && endMs(e) > this.now && startMs(e) < eod).sort((a, b) => startMs(a) - startMs(b))[0] || null;
  }
  private phLeadCard(e: CalEvent): TemplateResult {
    const st = startMs(e), mins = Math.round((st - this.now) / 60000);
    const when = st <= this.now ? "Now · until " + hmA(new Date(endMs(e))) : mins < 60 ? "In " + Math.max(1, mins) + " min" : mins < 180 ? "In " + Math.floor(mins / 60) + " h" + (mins % 60 ? " " + (mins % 60) + " min" : "") : "Later today";
    const w = forWho(e), who = w === "both" ? "Both" : w ? this.person(w)?.name || cap1(w) : "Unassigned";
    const place = e.location ? e.location.split(",")[0] : "";
    return html`<button type="button" class=${"ed phlead" + (mins <= 30 ? " soon" : "")} aria-label=${"Up next, " + when + ": " + e.summary + " at " + hmA(new Date(st)) + ", " + who + (place ? ", " + place : "") + ". Open the whole day"} @click=${() => this.openStory("day")}>
<span class="edeb">Up next · ${when}</span>
<b class="phltime num">${hmA(new Date(st))}</b>
<span class="phlwhat">${e.summary}</span>
<span class="phlmeta"><span><i class=${"pdot" + (w ? "" : " unk")} style=${w ? "background: " + this.colorFor(w) : ""} aria-hidden="true"></i>${who}</span>${place ? html`<span>${place}</span>` : nothing}<span class="phlgo">View the day ›</span></span></button>`;
  }
  /** A feature as a compact line on the phone; tapping it opens the full tile in place (same tile as the kitchen). */
  private phSummary(id: string): { cls: string; eb: string; line: string; sub: string; urgent: boolean } | null {
    if (id === "trip") {
      const t = this.trip(); if (!t) return null;
      const leave = t.leave || t.dep - 3600e3, fin = stopsFrom(t.e.summary + "\n" + (t.e.description || "")).slice(-1)[0];
      return { cls: "edtrip", eb: whenWord(t.e.start, this.now).replace(/\s+\d.*$/, "") + (fin ? " · " + fin.city : ""), line: "Leave at " + hmA(new Date(leave)), sub: "One hour before takeoff", urgent: leave - this.now < 3 * 3600e3 };
    }
    if (id === "plants") {
      const gs = this.groups(), dry = gs.filter((g) => g.dry), off = gs.filter((g) => g.state === "offline");
      if (!dry.length) return null;
      return { cls: "edplant", eb: "The indoor garden", line: dry.length === 1 ? "Check the " + dry[0].room.toLowerCase() : dry.length + " groups to check", sub: off.length ? off.length + (off.length === 1 ? " sensor" : " sensors") + " not reporting" : "Their sensors read below the line", urgent: false };
    }
    if (id === "smoker") {
      const ps = this.smokeProbes(), foods = ps.filter((p) => p.kind !== "smoker" && p.reading);
      const old = ps.some((p) => p.reading && isFinite(p.age) && p.age > 3 * 60e3), lost = ps.some((p) => !p.reading);
      const lead = foods[0];
      return { cls: "edsmoke", eb: "The smoker", line: lead ? cap1(lead.short) + " " + (isFinite(lead.age) && lead.age > 3 * 60e3 ? "last read " : "at ") + Math.round(lead.v) + "°" : "Waiting for the Inkbird", sub: lost ? "A probe isn't reading" : old ? "A reading is out of date" : lead && lead.target ? "Target " + lead.target + "°" : "", urgent: lost || old || foods.some((p) => p.target && p.v >= p.target) };
    }
    if (id === "deliveries") {
      const ds = this.deliveries(); if (!ds.length) return null;
      const done = ds.filter((f) => this.isDelivered(f)).length, coming = ds.length - done;
      return { cls: "eddel", eb: done && coming ? "Deliveries · " + ds.length : done ? "Delivered" : "On the way", line: done && coming ? coming + " on the way, " + done + " delivered" : done ? (done === 1 ? "One delivered" : done + " delivered") : coming === 1 ? "One on the way" : coming + " on the way", sub: ds[0].detail || "", urgent: false };
    }
    if (id === "dinners") {
      const t = this.dinners().find((d) => this.dayWord(d.day) === "Tonight");
      return { cls: "eddin2", eb: "Dinners", line: t ? "Tonight: " + t.title : "Nothing planned tonight", sub: t && t.notes ? t.notes : "", urgent: false };
    }
    if (id === "hikes") {
      const hs = this.hikes().filter((h) => !h.done); if (!hs.length) return null;
      return { cls: "edhike", eb: "The outdoors", line: hs.length === 1 ? hs[0].name.replace(/\s+Trail$/i, "") : hs.length + " trails to try", sub: "", urgent: false };
    }
    return null;
  }
  /**
   * The phone, in the same editorial system as the kitchen screen, ordered by time: urgent moments (banners), then
   * the next plan today, then Pik and who's home, then everything else as compact lines that open to the full tile
   * in place, then the rest of the day, then the house. Nothing auto-rotates.
   */
  private phoneEd(): TemplateResult {
    const d = new Date(this.now);
    this._accents = 0;
    const people = this.C.people || [];
    const lead = this.phLead();
    const today = this.today().filter((r) => !lead || r.key !== lead.start + lead.summary);
    const feed = this.feed().slice(0, 10);
    const moms = this.moments();
    const e = this.energy();
    const pl = this.hyPlan(false);
    const mp = this.C.echo && this.S(this.C.echo.media_player);
    const sug = this.rules().filter((r) => r.state === "suggested").length;
    const feats = pl.feat.filter((x) => x !== "week" && x !== "ahead");
    const extras = ["hikes", "dinners"].filter((x) => !feats.includes(x) && (x === "hikes" ? this.hikes().some((h) => !h.done) : this.dinners().length > 0));
    const lines = feats.concat(extras);
    const shown = [...lines, "plants", "energy", "outside", "deliveries"];
    const full = (id: string): TemplateResult => {
      if (id === "trip") return this.edTrip(false);
      if (id === "plants") return this.edPlants(true, true);
      if (id === "hikes") return this.edHikes();
      if (id === "smoker") return this.edSmoker();
      if (id === "deliveries") return this.edDeliveries();
      if (id === "dinners") return this.edDinners();
      return html``;
    };
    const item = (id: string): TemplateResult => {
      const sm = this.phSummary(id);
      if (!sm) return id === "cellar" ? html`<div class="ph-ed">${this.edStrip("cellar")}</div>` : html``;
      // something that needs action now opens on its own; anything else stays a line until tapped
      const open = sm.urgent || this.phOpen.has(id);
      const toggle = () => { if (this.phOpen.has(id)) this.phOpen.delete(id); else this.phOpen.add(id); this.requestUpdate(); };
      if (open) return html`<div class=${"ph-ed pf-" + id}>${full(id)}</div>${!sm.urgent ? html`<button type="button" class="phless" @click=${toggle} aria-expanded="true">Show less</button>` : nothing}`;
      return html`<button type="button" class=${"ed phsum " + sm.cls} aria-expanded="false" aria-label=${sm.eb + ": " + sm.line + (sm.sub ? ". " + sm.sub : "") + ". Show details"} @click=${toggle}>
<span class="edeb">${sm.eb}</span><span class="phsl"><b>${sm.line}</b><i aria-hidden="true">›</i></span>${sm.sub ? html`<span class="phss">${sm.sub}</span>` : nothing}</button>`;
    };
    return html`<div class="phonewrap phed">
<div class="ph-top">
<div class="halo ph-halo"><button type="button" class="pikbtn pik p-rest" aria-label="Pik">${pikArt("Pik")}</button></div>
<div style="min-width: 0"><div class="ph-clock">${hm(d)}<small>${d.toLocaleTimeString([], { hour: "numeric" }).replace(/^\d+\s?/, "")}</small> <span>${d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</span></div>
<div class="wxl">${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi !== null ? ", high " + this.hi : ""}</div></div>
</div>
${moms.map((m) => this.banner(m))}
${lead ? this.phLeadCard(lead) : nothing}
<div class="bubble ph-bub"><div class="who"><span>A word from Pik</span></div><div class="line">${this.headline()}</div>${this.weekNote()}</div>
${lines.map(item)}
${this.nowPanel(today, feed, shown, lead ? "Later today" : "Up next")}
<div class="ph-lbl">The house</div>
<div class="ph-edgrid">
${this.S(this.C.thermostat) ? html`<div class="ph-ed half">${this.edInside()}</div>` : nothing}
${this.S(this.C.weather) ? html`<div class="ph-ed half">${this.edOutside()}</div>` : nothing}
${!lines.includes("plants") && this.groups().length ? html`<div class="ph-ed full">${this.edPlants()}</div>` : nothing}
${e ? html`<div class="ph-ed full">${this.edEnergy(e)}</div>` : nothing}
${(this.C.lights || []).length ? html`<div class="ph-ed half">${this.edLights()}</div>` : nothing}
${mp ? html`<div class="ph-ed half">${this.edMusic()}</div>` : nothing}
</div>
${this.calEvents.length || this.cellarItems.length ? html`<div class="ph-lbl">Coming up</div>` : nothing}
${this.calEvents.length ? html`<div class="ph-ed full">${this.edWeek()}</div>` : nothing}
${this.cellarItems.length && !lines.includes("cellar") ? html`<div class="ph-ed full">${this.edStrip("cellar")}</div>` : nothing}
<div style="display: flex; justify-content: center; padding: 10px 0 22px"><button type="button" class="chip" @click=${() => { this.sheet = "notes"; this.requestUpdate(); }}>Pik's notes${sug ? html` <b style="color: var(--clay)">· ${sug} new</b>` : nothing}</button></div>
</div>`;
  }
  private phoneLayer(): TemplateResult {
    if (this.hy) return this.phoneEd();
    const d = new Date(this.now);
    const people = this.C.people || [];
    const today = this.today();
    const feed = this.feed().filter((f) => f.cat !== "package" && !this.isDelivery(f)).slice(0, 10);
    const moms = this.moments();
    const e = this.energy();
    const timers = poolTimers(this.H, this.C.timers || 12);
    const mp = this.C.echo && this.S(this.C.echo.media_player);
    const smokeOn = !!this.C.smoke && this.S(this.C.smoke.active)?.state === "on";
    // two themed rows that swipe on their own: the house right now (small glance tiles), and plans and picks (big cards)
    const house: Array<{ id: string; show: boolean }> = [
      { id: "timers", show: timers.length > 0 },
      { id: "smoker", show: smokeOn },
      { id: "deliveries", show: this.deliveries().length > 0 },
      { id: "outside", show: !!this.S(this.C.weather) },
      { id: "inside", show: !!this.S(this.C.thermostat) },
      { id: "plants", show: this.groups().length > 0 },
      { id: "lights", show: (this.C.lights || []).length > 0 },
      { id: "energy", show: !!e },
      { id: "music", show: !!mp },
    ];
    const picks: Array<{ id: string; score: number; body: () => TemplateResult }> = [
      { id: "trip", score: this.tripScore(), body: () => this.tripTile() },
      { id: "dinners", score: this.dinnersScore(), body: () => this.dinnersTile() },
      { id: "hikes", score: this.hikes().length ? this.rank("hikes", 0.9 + this.hikeBoost()) : -99, body: () => this.hikesTile() },
      { id: "cellar", score: this.cellarItems.length ? this.rank("cellar", 1 + (this.dayPart === "evening" ? 1 : 0)) : -99, body: () => this.cellarTile() },
    ];
    const houseRow = house.filter((h) => h.show).map((h) => h.id);
    const pickRow = picks.filter((c) => c.score > -50).sort((a, b) => b.score - a.score);
    const row = houseRow.map((id) => ({ id })).concat(pickRow.map((c) => ({ id: c.id })));
    const sug = this.rules().filter((r) => r.state === "suggested").length;
    // a trip in the next day and a half, or tonight's dinner in the afternoon, gets the full width above Up next
    const tr = this.trip();
    const feat = pickRow.find((c) => (c.id === "trip" && !!tr && tr.dep - this.now < 36 * 3600e3) || (c.id === "dinners" && c.score >= 5));
    const rest = pickRow.filter((c) => c !== feat);
    return html`<div class="phonewrap">
<div class="ph-top">
<div class="halo ph-halo"><button type="button" class="pikbtn pik p-rest" aria-label="Pik">${pikArt("Pik")}</button></div>
<div style="min-width: 0"><div class="ph-clock">${hm(d)} <span>${d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" })}</span></div>
<div class="wxl">${this.outTemp()} ${this.wxWord().toLowerCase()}${this.hi !== null ? ", high " + this.hi : ""}${this.S(this.C.thermostat) ? " · " + Math.round(Number(this.S(this.C.thermostat)!.attributes.current_temperature || 0)) + "° inside" : ""}</div></div>
</div>
<div class="bubble ph-bub"><div class="who"><span>Pik</span></div><div class="line">${this.headline()}</div>${this.weekNote()}</div>
${moms.map((m) => this.banner(m))}
${feat ? html`<div class="ph-feat">${feat.body()}</div>` : nothing}
${this.nowPanel(today, feed, row.map((c) => c.id))}
<div class="ph-lbl">The house</div>
<div class=${"ph-grid" + (houseRow.filter((id) => ["outside", "inside", "plants", "lights", "energy"].includes(id)).length % 2 ? " odd" : "")}>${houseRow.map((id) => this.phCard(id, e, timers))}</div>
${rest.length ? html`<div class="ph-lbl">Plans and picks</div>
<div class="ph-row">${rest.map((c) => html`<div class="ph-card">${c.body()}</div>`)}</div>` : nothing}
<div style="display: flex; justify-content: center; padding: 4px 0 18px"><button type="button" class="chip" @click=${() => { this.sheet = "notes"; this.requestUpdate(); }}>Pik's notes${sug ? html` <b style="color: var(--clay)">· ${sug} new</b>` : nothing}</button></div>
</div>`;
  }

  /** Simpler effects: no grain overlays, frosted glass or looping animation. Some Android wall screens leave white
   *  scraps behind when they redraw those. Off unless a screen turns it on in Pik's notes. */
  private get lite(): boolean {
    let v: string | null = null;
    try { v = localStorage.getItem("pik-lite"); } catch { /* storage blocked */ }
    // opt-in only: on the Apolosign it made the white scraps worse, so no screen gets it by default
    return v === "1";
  }
  private setLite(on: boolean): void {
    try { localStorage.setItem("pik-lite", on ? "1" : "0"); } catch { /* storage blocked */ }
    this.flash(on ? "Simpler effects on for this screen" : "Full effects on for this screen");
    this.requestUpdate();
  }
  render() {
    this.toggleAttribute("lite", this.lite);
    if (this.narrow && this.H) return html`<div class="root phone" @keydown=${this.onKey} @pointerdown=${() => { this.touched = Date.now(); }}>${this.phoneLayer()}
${this.pinned ? this.phoneStory() : nothing}
${this.sheet === "energy" ? this.energySheet() : nothing}
${this.sheet === "notes" ? this.notesSheet() : nothing}
${this.sheet === "lights" ? this.lightsSheet() : nothing}
${this.sheet === "tonal" ? this.tonalSheet() : nothing}
${this.toast ? html`<div class="toast" role="status">${this.toast}</div>` : nothing}${this.cmdToast()}${this.offlineBar()}</div>`;
    if (!this.H) return html`<div class="root"><div class="empty" style="padding: 60px">Waiting for Home Assistant…</div></div>`;
    const moms = this.moments();
    const m = moms[0];
    let body: TemplateResult;
    if (m) body = m.body();
    else if (this.layer === "ambient") {
      const pin = this.pinned ? this.stories(true).find((x) => x.id === this.pinned) : undefined;
      const list = pin ? [pin] : this.stories();
      if (!list.length) body = this.homeLayer();
      else {
        const i = pin ? 0 : this.storyAt0(list);
        const s = list[i];
        const dark = ["energy", "cellar", "night", "trail", "music"].includes(s.theme);
        const BG: Record<string, string> = { morning: "linear-gradient(180deg, #F7E3C8 0%, #F3EADD 70%)", energy: "#0F1720", garden: "#EEF0E4", cellar: "radial-gradient(ellipse at 70% 30%, #4A2A22 0%, #2B1A16 55%, #1C110E 100%)", night: "radial-gradient(ellipse at 30% 20%, #26305A 0%, #1B2240 45%, #121730 100%)", music: "#17131F", trail: "linear-gradient(180deg, #F2C48D 0%, #D98E5B 38%, #6E5A6B 70%, #2E3340 100%)" };
        body = html`<div class="amb" style=${"background: " + (BG[s.theme] || "#F3EADD")} @click=${() => this.wake()}>${s.render()}${s.id !== "night" ? this.sfoot(list, i, dark) : nothing}</div>`;
      }
    } else body = this.homeLayer();
    return html`<div class="root" @keydown=${this.onKey} @pointerdown=${() => { this.touched = Date.now(); }}>
${body}
${m ? html`<button type="button" class=${"mexit" + (["leave", "storm", "doorbell"].includes(m.kind) ? " light" : "")} @click=${() => this.dismissMoment(m)} aria-label="Back to home">Home <span aria-hidden="true">×</span></button>` : nothing}
${m && moms.length > 1 ? html`<div class=${"mqueue" + (["leave", "storm", "doorbell"].includes(m.kind) ? " light" : "")} role="status">Also waiting: ${moms.slice(1, 4).map((x) => MOMENT_NAME[x.kind] || x.kind).join(" · ")}</div>` : nothing}
${m && m.kind !== "cooking" ? this.voiceBubble() : nothing}
${!m && this.sheet === "energy" ? this.energySheet() : nothing}
${!m && this.sheet === "notes" ? this.notesSheet() : nothing}
${!m && this.sheet === "lights" ? this.lightsSheet() : nothing}
${!m && this.sheet === "tonal" ? this.tonalSheet() : nothing}
${this.toast ? html`<div class="toast" role="status">${this.toast}</div>` : nothing}${this.cmdToast()}${this.offlineBar()}
</div>`;
  }
  /** Keyboard: Enter and Space work on tiles that act as buttons; Escape closes a sheet or an opened story. */
  private onKey = (e: KeyboardEvent): void => {
    this.touched = Date.now();
    const t = e.composedPath()[0] as HTMLElement;
    if ((e.key === "Enter" || e.key === " ") && t && t.getAttribute && t.getAttribute("role") === "button" && t.tagName !== "BUTTON") { e.preventDefault(); t.click(); return; }
    if (e.key === "Escape") {
      if (this.sheet) { this.sheet = ""; this.lightsRoom = ""; this.requestUpdate(); }
      else if (this.pinned) { this.pinned = ""; this.wake(); }
      else if (this.rateHike) { this.rateHike = null; this.requestUpdate(); }
    }
  };
  /** While the connection to Home Assistant is down: say so, and say how old what's on screen is. */
  private offlineBar(): TemplateResult | typeof nothing {
    if (!this.H || this.H.connected !== false) return nothing;
    const mins = Math.max(0, Math.round((Date.now() - this._seenAt) / 60000));
    return html`<div class="offbar" role="alert"><i class="cmdspin" aria-hidden="true"></i><span>Reconnecting to the house. What you see is from ${mins < 1 ? "just now" : hmA(new Date(this._seenAt))}; controls are paused.</span></div>`;
  }
}

/** "Brisket (the big 14 lb packer)" → "Brisket": what fits a headline; the full name stays in the tooltip and the smoking page. */
function shortFood(s: string): string {
  const t = s.replace(/\s*\(.*?\)\s*/g, " ").split(/,| with | from /i)[0].trim();
  return t.length > 26 ? t.slice(0, 25).replace(/\s+\S*$/, "") + "…" : t || s;
}
const MOMENT_NAME: Record<string, string> = { storm: "a weather alert", leave: "time to leave", timer: "a kitchen timer", doorbell: "the doorbell", cooking: "a cooking step", weather: "the weather" };
function cap1(s: string): string { return s ? s[0].toUpperCase() + s.slice(1) : s; }
const LAYOUT_KEY = "pik-home-layout";
let _devLayout: "" | "new" | "classic" | null = null;
/** Read once per page load: a ?pik_home= link sets this browser's choice; otherwise what it chose before. */
function deviceLayout(): "" | "new" | "classic" {
  if (_devLayout !== null) return _devLayout;
  let v = "";
  try {
    const q = new URLSearchParams(location.search).get("pik_home");
    if (q === "new" || q === "classic") localStorage.setItem(LAYOUT_KEY, q);
    else if (q === "reset") localStorage.removeItem(LAYOUT_KEY);
    v = localStorage.getItem(LAYOUT_KEY) || "";
  } catch (_) { /* private mode: follow the house setting */ }
  _devLayout = v === "new" || v === "classic" ? v : "";
  return _devLayout;
}
function setDeviceLayout(v: "" | "new" | "classic"): void {
  try { if (v) localStorage.setItem(LAYOUT_KEY, v); else localStorage.removeItem(LAYOUT_KEY); } catch (_) { /* private mode */ }
  _devLayout = v;
}

function loadFonts(): void {
  if (document.querySelector("link[data-pik-home-fonts]")) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = FONTS;
  link.dataset.pikHomeFonts = "";
  document.head.appendChild(link);
}

if (!customElements.get("pik-home-card")) {
  customElements.define("pik-home-card", PikHomeCard);
  const w = window as unknown as { customCards?: Array<Record<string, unknown>> };
  w.customCards = w.customCards || [];
  w.customCards.push({ type: "pik-home-card", name: "Pik House system", description: "The kitchen screen: Home, Ambient stories and Moments, and it learns.", preview: false });
}

/** Spanish phrases worth having at hand: Spanish, how it sounds, English, when you'd use it. */
type SofiaSeg = [string, string];
type SofiaItem = [number, SofiaSeg[], Array<[string, number, SofiaSeg[]]>];
interface SofiaModule { id: string; level: string; num: number; title: string; n: number }
interface SofiaData { v: number; version: string; modules: SofiaModule[]; items: SofiaItem[] }

const PHRASES: Array<[string, string, string, string]> = [
  ["¿Qué se te antoja?", "keh seh teh ahn-TOH-hah", "What are you in the mood for?", "Deciding on dinner"],
  ["Ya casi llegamos", "yah KAH-see yeh-GAH-mohs", "We're almost there", "In the car"],
  ["¿Me pasas la sal?", "meh PAH-sahs lah sahl", "Can you pass me the salt?", "At the table"],
  ["Qué rico huele", "keh REE-koh WEH-leh", "It smells so good", "When something's cooking"],
  ["No hay prisa", "noh eye PREE-sah", "There's no rush", "Easing someone's mind"],
  ["¿A qué hora salimos?", "ah keh OH-rah sah-LEE-mohs", "What time do we leave?", "Before heading out"],
  ["Hace un frío tremendo", "AH-seh oon FREE-oh treh-MEHN-doh", "It's freezing out", "A Reno winter morning"],
  ["¡Buen provecho!", "bwehn proh-VEH-choh", "Enjoy your meal!", "When food arrives"],
  ["Me da igual", "meh dah ee-GWAHL", "I don't mind either way", "Picking a movie"],
  ["¿Dónde dejé las llaves?", "DOHN-deh deh-HEH lahs YAH-vehs", "Where did I leave the keys?", "Every morning"],
  ["Ahorita vengo", "ah-oh-REE-tah VEHN-goh", "I'll be right back", "Stepping out (Mexico)"],
  ["¿Me echas la mano?", "meh EH-chahs lah MAH-noh", "Can you give me a hand?", "Carrying groceries (Mexico)"],
  ["Está padrísimo", "ehs-TAH pah-DREE-see-moh", "It's awesome", "Something great (Mexico)"],
  ["Salud", "sah-LOOD", "Cheers", "Opening a bottle"],
  ["¿Qué onda?", "keh OHN-dah", "What's up?", "Greeting a friend (Mexico)"],
  ["Hay que regar las plantas", "eye keh reh-GAHR lahs PLAHN-tahs", "We need to water the plants", "Around the house"],
  ["Vamos de excursión", "VAH-mohs deh ex-koor-SYOHN", "Let's go on a hike", "Weekend plans"],
  ["La cuenta, por favor", "lah KWEHN-tah por fah-VOHR", "The check, please", "At a restaurant"],
  ["¿Cuánto cuesta?", "KWAHN-toh KWEHS-tah", "How much is it?", "At the market"],
  ["Estoy muerto de hambre", "ehs-TOY MWEHR-toh deh AHM-breh", "I'm starving", "Before dinner"],
  ["Qué flojera", "keh floh-HEH-rah", "I can't be bothered", "A lazy Sunday (Mexico)"],
  ["Con permiso", "kohn pehr-MEE-soh", "Excuse me (coming through)", "Squeezing past someone"],
  ["¿Me lo puedes repetir?", "meh loh PWEH-dehs reh-peh-TEER", "Can you say that again?", "When it was too fast"],
  ["Más despacio, por favor", "mahs dehs-PAH-syoh por fah-VOHR", "Slower, please", "Learning the language"],
  ["Que te vaya bien", "keh teh VAH-yah byehn", "Have a good one", "Saying goodbye"],
  ["Nos vemos al rato", "nohs VEH-mohs ahl RAH-toh", "See you in a bit", "Heading out (Mexico)"],
  ["Está nublado", "ehs-TAH noo-BLAH-doh", "It's cloudy", "Looking outside"],
  ["¿Ya comiste?", "yah koh-MEES-teh", "Did you eat yet?", "Checking in"],
  ["Me encanta esta canción", "meh ehn-KAHN-tah EHS-tah kahn-SYOHN", "I love this song", "Music on"],
  ["Abre una botella", "AH-breh OO-nah boh-TEH-yah", "Open a bottle", "Friday night"],
];

/** The moon's phase now: 0 new, 0.5 full. Its lit shape as a path on a 15-px circle at (52, 28), and its name. */
function moon(now: number): { p: number; path: string; name: string } {
  const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14);
  const p = ((((now - ref) / 864e5) / syn) % 1 + 1) % 1;
  const cx = 52, cy = 28, r = 15, rx = Math.abs(Math.cos(2 * Math.PI * p)) * r;
  const wax = p < 0.5, cres = p < 0.25 || p > 0.75;
  const outer = wax ? 1 : 0, inner = wax ? (cres ? 0 : 1) : (cres ? 1 : 0);
  const path = `M ${cx} ${cy - r} A ${r} ${r} 0 0 ${outer} ${cx} ${cy + r} A ${rx.toFixed(2)} ${r} 0 0 ${inner} ${cx} ${cy - r} Z`;
  const names = ["New moon", "Waxing crescent", "First quarter", "Waxing gibbous", "Full moon", "Waning gibbous", "Last quarter", "Waning crescent"];
  return { p, path, name: names[Math.round(p * 8) % 8] };
}

/** A Tonal program workout's name, readable: "SL: Twelve Weeks to Jacked (Joe) - Part 1/Weeks1-4 - WO13 (W4D1)"
 *  becomes "Twelve Weeks to Jacked · week 4, day 1". */
/** Program workouts per week, from a session name like "... - WO13 (W4D1)": (13 - 1) / (4 - 1) = 4. */
/** US EPA AQI (2024 breakpoints) from a PM2.5 reading in µg/m³. */
function pmAqi(pm: number): number {
  const c = Math.floor(pm * 10) / 10;
  const bands: Array<[number, number, number, number]> = [[0, 9.0, 0, 50], [9.1, 35.4, 51, 100], [35.5, 55.4, 101, 150], [55.5, 125.4, 151, 200], [125.5, 225.4, 201, 300], [225.5, 325.4, 301, 500]];
  for (const [lo, hi, alo, ahi] of bands) if (c <= hi) return Math.round(((ahi - alo) / (hi - lo)) * (Math.max(c, lo) - lo) + alo);
  return 500;
}
function tonalPerWeek(n: string): number {
  const m = n.match(/WO(\d+)\s*\(W(\d+)D(\d+)\)/i);
  if (!m) return 0;
  const wo = +m[1], w = +m[2], d = +m[3];
  return w > 1 ? Math.round((wo - d) / (w - 1)) : Math.max(d, 1);
}
/** "Workout 14" (or "... (W4D2)") as "Week 4 · Day 2" when the program's pace is known; "" otherwise. */
function tonalPos(title: string, per: number): string {
  const wd = title.match(/\(W(\d+)D(\d+)\)/i);
  if (wd) return "Week " + wd[1] + " · Day " + wd[2];
  const n = title.match(/(?:workout|WO)\s*(\d+)/i);
  if (!n || !per) return "";
  const k = +n[1];
  return "Week " + Math.ceil(k / per) + " · Day " + (((k - 1) % per) + 1);
}
function tonalName(n: string): string {
  const wd = n.match(/\(W(\d+)D(\d+)\)/i);
  const base = n.replace(/^[A-Z]{1,3}:\s*/, "").split(" - ")[0].replace(/\s*\([^)]*\)\s*$/, "").trim();
  return wd ? base + " · week " + wd[1] + ", day " + wd[2] : base;
}
