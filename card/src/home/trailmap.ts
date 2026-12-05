// Trail maps for the hikes tile and story: each trail's path from OpenStreetMap (Overpass), drawn over
// OpenTopoMap terrain tiles, with a pin at the trailhead and, on the regional view, the house.
// Paths are looked up once per screen and kept for a month (Overpass is slow and shared).
import { html, nothing, svg, type TemplateResult } from "lit";

export type LL = [number, number]; // [lat, lng]
export interface TrailGeo { lines: LL[][]; head: LL; ends?: LL[]; fixed?: boolean }

const KEY = "pik_trail_geo_v3";
type Cache = Record<string, { at: number; geo: TrailGeo | null; fail?: boolean }>;
let cache: Cache = {};
try { cache = JSON.parse(localStorage.getItem(KEY) || "{}") as Cache; } catch { /* no storage */ }
const pending = new Set<string>();
const watchers = new Set<() => void>();
export function onTrailGeo(cb: () => void): () => void { watchers.add(cb); return () => watchers.delete(cb); }

const R = 6371000;
function dist(a: LL, b: LL): number {
  const dLat = ((b[0] - a[0]) * Math.PI) / 180, dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos((a[0] * Math.PI) / 180) * Math.cos((b[0] * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\"]/g, "\\$&");

/** The parts of a trail's name to look for: "Tom Cooke and Steamboat Ditch Loop" → Tom Cooke, Steamboat Ditch. */
function parts(name: string): string[] {
  return name.replace(/\b(trail|loop|path|hike|trailhead|out and back)\b/gi, " ").split(/\s+(?:and|&|to|via)\s+/i).map((p) => p.replace(/\s+/g, " ").trim()).filter((p) => p.length > 2);
}

/** What's known about a trail now (null = looked and found nothing, undefined = still looking). */
export function trailGeo(name: string, home: LL | null, known?: unknown): TrailGeo | null | undefined {
  const k = known as TrailGeo | undefined;
  if (k && Array.isArray(k.lines) && Array.isArray(k.head)) return k;
  const c = cache[name];
  const fresh = c && Date.now() - c.at < (c.geo ? 30 * 864e5 : c.fail ? 20 * 60e3 : 864e5);
  if (fresh) return c.geo;
  if (home) void look(name, home);
  return c ? c.geo : undefined;
}

type OElem = { type?: string; lat?: number; lon?: number; center?: { lat: number; lon: number }; tags?: { name?: string }; geometry?: Array<{ lat: number; lon: number }> };
/** One Overpass query, trying the servers in turn; a server that answers with an error page counts as down. */
async function overpass(q: string): Promise<{ elements?: OElem[] } | null> {
  let extra = ""; try { extra = localStorage.getItem("pik_overpass") || ""; } catch { /* none */ }
  for (const u of [extra, "https://overpass-api.de/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter", "https://overpass.kumi.systems/api/interpreter", "https://overpass.private.coffee/api/interpreter"].filter(Boolean)) {
    try {
      const ac = new AbortController(); const tm = setTimeout(() => ac.abort(), 20000);
      const r = await fetch(u, { method: "POST", body: "data=" + encodeURIComponent(q), signal: ac.signal });
      clearTimeout(tm);
      if (!r.ok) continue;
      const t = await r.text();
      try { return JSON.parse(t) as { elements?: OElem[] }; } catch { continue; }
    } catch { /* next server */ }
  }
  return null;
}
const GENERIC = /^(peak|mountain|mtn|hill|hills|canyon|lake|loop|ridge|falls|highland|highlands|summit|point|creek|valley|park)$/i;
/** No path carries the trail's name: find the peak or park it's named for and take the trails around it.
 *  null = nothing found; undefined = the map servers didn't answer. */
async function around(part: string, home: LL, bb: string): Promise<TrailGeo | null | undefined> {
  const w = part.split(/\s+/);
  const key = w.length > 1 && !GENERIC.test(w[1]) ? w[0] + " " + w[1] : w[0];
  if (key.length < 4) return null;
  const k = esc(key);
  const j = await overpass(`[out:json][timeout:40];(node["natural"~"peak|hill|saddle"]["name"~"^${k}",i](${bb});nwr["leisure"~"park|nature_reserve"]["name"~"^${k}",i](${bb});nwr["boundary"="protected_area"]["name"~"^${k}",i](${bb}););out center 20;`);
  if (!j) return undefined;
  // the one named exactly like the trail first, then the nearest
  const full = part.toLowerCase();
  const spots = (j.elements || []).map((e) => ({ n: ((e.tags && e.tags.name) || "").toLowerCase(), p: (isFinite(Number(e.lat)) ? [Number(e.lat), Number(e.lon)] : e.center ? [e.center.lat, e.center.lon] : null) as LL | null })).filter((x): x is { n: string; p: LL } => !!x.p);
  if (!spots.length) return null;
  const c = spots.sort((a, b) => Number(b.n === full) - Number(a.n === full) || Number(b.n.startsWith(full)) - Number(a.n.startsWith(full)) || dist(a.p, home) - dist(b.p, home))[0].p;
  const R0 = 1800;
  const j2 = await overpass(`[out:json][timeout:40];way["highway"~"path|footway|track|bridleway"](around:${R0},${c[0]},${c[1]});out geom;`);
  if (!j2) return undefined;
  const lines: LL[][] = [];
  (j2.elements || []).filter((e) => e.geometry && e.geometry.length > 1).forEach((e) => {
    let run: LL[] = [];
    e.geometry!.forEach((g) => { const p: LL = [g.lat, g.lon]; if (dist(p, c) < R0) run.push(p); else { if (run.length > 1) lines.push(run); run = []; } });
    if (run.length > 1) lines.push(run);
  });
  if (!lines.length) return null;
  const r5 = (p: LL): LL => [Math.round(p[0] * 1e5) / 1e5, Math.round(p[1] * 1e5) / 1e5];
  const thin = lines.map((l) => { const out: LL[] = []; l.forEach((p, i) => { if (!out.length || i === l.length - 1 || dist(p, out[out.length - 1]) > 25) out.push(r5(p)); }); return out; }).filter((l) => l.length > 1).slice(0, 60);
  const ends = thin.flatMap((l) => [l[0], l[l.length - 1]]);
  const head = ends.slice().sort((a, b) => dist(a, home) - dist(b, home))[0];
  return { lines: thin, head, ends: [c].concat(ends.slice(0, 5)), fixed: false };
}

async function look(name: string, home: LL): Promise<void> {
  if (pending.has(name)) return;
  pending.add(name);
  const save = (geo: TrailGeo | null) => { cache[name] = { at: Date.now(), geo }; try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* full */ } watchers.forEach((f) => f()); };
  try {
    const ps = parts(name);
    if (!ps.length) { save(null); return; }
    // a wide box around the area (rounded, so it says nothing precise about where the house is)
    const hl = [Math.round(home[0] * 10) / 10, Math.round(home[1] * 10) / 10];
    const d = 0.7, bb = [hl[0] - d, hl[1] - d, hl[0] + d, hl[1] + d].map((x) => x.toFixed(2)).join(",");
    const q = `[out:json][timeout:40];(way["highway"~"path|footway|track|bridleway|cycleway"]["name"~"^(${ps.map(esc).join("|")})",i](${bb});node["highway"="trailhead"](${bb}););out geom;`;
    const j = await overpass(q);
    if (!j) { cache[name] = { at: Date.now(), geo: cache[name] ? cache[name].geo : null, fail: true }; pending.delete(name); return; }
    const heads = (j.elements || []).filter((e) => e.type === "node" && isFinite(Number(e.lat))).map((e) => ({ n: (e.tags && e.tags.name) || "", p: [Number(e.lat), Number(e.lon)] as LL }));
    const ways = (j.elements || []).filter((e) => e.geometry && e.geometry.length > 1).map((e) => ({ n: (e.tags && e.tags.name) || "", pts: e.geometry!.map((g) => [g.lat, g.lon] as LL) }));
    const isPart = (w: { n: string }, p: string) => w.n.toLowerCase().startsWith(p.toLowerCase());
    let anchors = ways.filter((w) => isPart(w, ps[0]));
    if (!anchors.length) { const g = await around(ps[0], home, bb); if (g === undefined) { cache[name] = { at: Date.now(), geo: null, fail: true }; pending.delete(name); return; } save(g); return; }
    // the stretch of that name nearest the house, and its pieces within 3 km of it
    const near = anchors.slice().sort((a, b) => dist(a.pts[0], home) - dist(b.pts[0], home))[0];
    anchors = anchors.filter((w) => w.pts.some((p) => dist(p, near.pts[0]) < 3000));
    const all = anchors.flatMap((w) => w.pts);
    const mid: LL = [all.reduce((s, p) => s + p[0], 0) / all.length, all.reduce((s, p) => s + p[1], 0) / all.length];
    const lines: LL[][] = anchors.map((w) => w.pts);
    // the other named parts of a loop: only the bits close to the anchor (a ditch trail can run for miles)
    ps.slice(1).forEach((p) => ways.filter((w) => isPart(w, p)).forEach((w) => {
      let run: LL[] = [];
      w.pts.forEach((pt) => { if (dist(pt, mid) < 2500) run.push(pt); else { if (run.length > 1) lines.push(run); run = []; } });
      if (run.length > 1) lines.push(run);
    }));
    // trailhead: a mapped trailhead by the path (one named like the trail first), else the end nearest the house
    const onPath = (p: LL) => anchors.some((w) => w.pts.some((q2) => dist(p, q2) < 350));
    const th = heads.filter((x) => onPath(x.p)).sort((a, b) => Number(b.n.toLowerCase().includes(ps[0].toLowerCase())) - Number(a.n.toLowerCase().includes(ps[0].toLowerCase())))[0];
    const ends = anchors.flatMap((w) => [w.pts[0], w.pts[w.pts.length - 1]]);
    const head = th ? th.p : ends.sort((a, b) => dist(a, home) - dist(b, home))[0];
    // keep it light: drop points closer than ~15 m to the last kept one
    const r5 = (p: LL): LL => [Math.round(p[0] * 1e5) / 1e5, Math.round(p[1] * 1e5) / 1e5];
    const thin = lines.map((l) => { const out: LL[] = []; l.forEach((p, i) => { if (!out.length || i === l.length - 1 || dist(p, out[out.length - 1]) > 25) out.push(r5(p)); }); return out; }).filter((l) => l.length > 1);
    save({ lines: thin, head: r5(head), ends: [...new Map(ends.map((e) => [r5(e).join(","), r5(e)])).values()].slice(0, 6), fixed: !!th });
  } catch { pending.delete(name); }
}

// ---- drawing: web-mercator tiles under an SVG overlay ----
const TS = 256;
function px(ll: LL, z: number): [number, number] {
  const s = TS * 2 ** z, sin = Math.sin((ll[0] * Math.PI) / 180);
  return [((ll[1] + 180) / 360) * s, (0.5 - Math.log((1 + sin) / (1 - sin)) / (4 * Math.PI)) * s];
}

/** A tile that didn't load: try the other two tile servers, a moment apart. */
function retryTile(e: Event): void {
  const im = e.target as HTMLImageElement;
  const n = Number(im.dataset.tries || 0);
  if (n >= 3) return;
  im.dataset.tries = String(n + 1);
  // the topo servers can't draw this one: fill the gap from Esri's light gray map
  if (n === 2 && /opentopomap/.test(im.src)) { const m = /\/(\d+)\/(\d+)\/(\d+)\.png$/.exec(im.src); if (m) im.src = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/" + m[1] + "/" + m[3] + "/" + m[2]; return; }
  if (!/opentopomap/.test(im.src)) return;
  if (n === 2) return;
  setTimeout(() => { im.src = im.src.replace(/https:\/\/([abc])\./, (_m, c: string) => "https://" + "abc"[("abc".indexOf(c) + 1) % 3] + "."); }, 1200 * (n + 1));
}

export interface MapTrail { geo: TrailGeo; color: string; label: string }

/** A map w×h (design px) fitting the given trails (and the house, if given). */
export function trailMap(trails: MapTrail[], w: number, h: number, opts: { home?: LL | null; pad?: number; maxZ?: number; bleed?: number; homeEdge?: { ll: LL; label: string } | null; flat?: boolean } = {}): TemplateResult {
  const pts: LL[] = trails.flatMap((t) => t.geo.lines.flat().concat([t.geo.head]));
  if (opts.home) pts.push(opts.home);
  if (!pts.length) return html``;
  const pad = opts.pad ?? 28;
  let z = opts.maxZ ?? 15;
  for (; z > 6; z--) {
    const xy = pts.map((p) => px(p, z));
    const wx = Math.max(...xy.map((p) => p[0])) - Math.min(...xy.map((p) => p[0])), hy = Math.max(...xy.map((p) => p[1])) - Math.min(...xy.map((p) => p[1]));
    if (wx <= w - 2 * pad && hy <= h - 2 * pad) break;
  }
  const xy = pts.map((p) => px(p, z));
  const cx = (Math.max(...xy.map((p) => p[0])) + Math.min(...xy.map((p) => p[0]))) / 2;
  const cy = (Math.max(...xy.map((p) => p[1])) + Math.min(...xy.map((p) => p[1]))) / 2;
  // fit to w×h, but draw a margin around it so a bigger box shows more terrain instead of blank edges
  const b = opts.bleed ?? 160;
  w += 2 * b; h += 2 * b;
  const x0 = cx - w / 2, y0 = cy - h / 2;
  const tiles: TemplateResult[] = [];
  for (let tx = Math.floor(x0 / TS); tx <= Math.floor((x0 + w) / TS); tx++) {
    for (let ty = Math.floor(y0 / TS); ty <= Math.floor((y0 + h) / TS); ty++) {
      const sub = "abc"[(tx + ty) % 3];
      // flat: Esri's light gray canvas (quiet streets, no terrain); otherwise OpenTopoMap's terrain
      const src = opts.flat ? `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/${z}/${ty}/${tx}` : `https://${sub}.tile.opentopomap.org/${z}/${tx}/${ty}.png`;
      const pos = `left: ${Math.floor(tx * TS - x0)}px; top: ${Math.floor(ty * TS - y0)}px`;
      tiles.push(html`<img class=${"tmt" + (opts.flat ? " flat" : "")} alt="" referrerpolicy="no-referrer" style=${pos} src=${src} @error=${retryTile}>`);
      // place names over the flat map, so there's a town to read
      if (opts.flat) tiles.push(html`<img class="tmt lbl" alt="" referrerpolicy="no-referrer" style=${pos} src=${`https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/${z}/${ty}/${tx}`}>`);
    }
  }
  const P = (ll: LL) => { const p = px(ll, z); return [p[0] - x0, p[1] - y0]; };
  const path = (l: LL[]) => l.map((p, i) => (i ? "L" : "M") + P(p).map((v) => v.toFixed(1)).join(" ")).join(" ");
  const home = opts.home ? P(opts.home) : null;
  // the house as one dark pill, "⌂ Home", so it reads as a single marker
  const HOUSE = svg`<path d="M-4.5 1 L0 -3.5 L4.5 1 V4.5 H-4.5Z" fill="#fff"></path>`;
  // home as a cream chip like the ones on the rest of the screen: a clay house badge, the word, and a chevron the way home
  const pill = (cx: number, cy: number, label: string, ang: number | null): TemplateResult => {
    const pw = 36 + 7.6 * label.length + (ang === null ? 0 : 20), ph = 26;
    const x = Math.max(6, Math.min(w - pw - 6, cx - pw / 2)), y = Math.max(6, Math.min(h - ph - 6, cy - ph / 2));
    return svg`<g transform=${`translate(${x} ${y})`}><rect width=${pw} height=${ph} rx="13" fill="#FCF8F1" stroke="#E6DACB"></rect>
<circle cx="13" cy="13" r="9" fill="#9A5530"></circle><g transform="translate(13 13.4) scale(.85)">${HOUSE}</g>
<text x="27" y="17" font-family="Instrument Sans, sans-serif" font-size="12" font-weight="600" fill="#2A221B">${label}</text>
${ang === null ? nothing : svg`<g transform=${`translate(${pw - 13} 13) rotate(${ang})`}><path d="M-2 -4 L2.5 0 L-2 4" fill="none" stroke="#9A5530" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"></path></g>`}</g>`;
  };
  // home off the edge of a close-up map: the pill sits on the border, its arrow pointing the way
  let edge: TemplateResult | typeof nothing = nothing;
  if (opts.homeEdge) {
    const hp = P(opts.homeEdge.ll), cxm = w / 2, cym = h / 2, dx = hp[0] - cxm, dy = hp[1] - cym;
    const inset = 22;
    if (hp[0] > inset && hp[0] < w - inset && hp[1] > inset && hp[1] < h - inset) {
      edge = pill(hp[0], hp[1], opts.homeEdge.label, null);
    } else {
      const t = Math.min((w / 2 - inset) / Math.abs(dx || 1e-6), (h / 2 - inset) / Math.abs(dy || 1e-6));
      edge = pill(cxm + dx * t, cym + dy * t, opts.homeEdge.label, (Math.atan2(dy, dx) * 180) / Math.PI);
    }
  }
  return html`<div class="tmap" style=${`width: ${w}px; height: ${h}px`}>${tiles}
<svg class="tmo" viewBox=${`0 0 ${w} ${h}`} width=${w} height=${h} aria-hidden="true">${svg`
<defs><filter id="hchip" x="-20%" y="-40%" width="140%" height="180%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#3A2414" flood-opacity=".2"></feDropShadow></filter></defs>
${trails.map((t) => t.geo.lines.map((l) => svg`<path d=${path(l)} fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".9"></path><path d=${path(l)} fill="none" stroke=${t.color} stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"></path>`))}
${home ? pill(home[0], home[1], "Home", null) : nothing}
${edge}
${pins(trails.map((t) => P(t.geo.head))).map((q, i) => { const t = trails[i]; const moved = q[2] !== q[0] || q[3] !== q[1];
    // pins whose trailheads nearly touch fan out sideways; a dot and a short leader keep the true trailhead exact
    return svg`${moved ? svg`<path d=${`M${q[0]} ${q[1]} L${q[2]} ${q[3]}`} stroke=${t.color} stroke-width="2" stroke-linecap="round"></path><circle cx=${q[0]} cy=${q[1]} r="3.6" fill=${t.color} stroke="#fff" stroke-width="1.6"></circle>` : nothing}<g transform=${`translate(${q[2]} ${q[3]})`}><path d="M0 0 C-7 -9 -11 -14 -11 -20 A11 11 0 0 1 11 -20 C11 -14 7 -9 0 0Z" fill=${t.color} stroke="#fff" stroke-width="2.5"></path><text x="0" y="-16" text-anchor="middle" font-family="Instrument Sans, sans-serif" font-size="11" font-weight="700" fill="#fff">${t.label}</text></g>`; })}
`}</svg>
<span class="tmattr">© OpenStreetMap · OpenTopoMap</span></div>`;
}

/** Where each pin's tip goes: [trueX, trueY, tipX, tipY]. Pins closer than 30 px spread left and right of their
 *  shared point (and up a little), so both numbers stay readable without moving the trails themselves. */
function pins(ps: number[][]): number[][] {
  const out = ps.map((p) => [p[0], p[1], p[0], p[1]]);
  for (let i = 0; i < out.length; i++) {
    for (let j = i + 1; j < out.length; j++) {
      const dx = out[j][2] - out[i][2], dy = out[j][3] - out[i][3];
      if (Math.hypot(dx, dy) < 30) {
        const side = dx >= 0 ? 1 : -1;
        out[i][2] -= side * 17; out[j][2] += side * 17;
        out[i][3] -= 6; out[j][3] -= 6;
      }
    }
  }
  return out;
}
