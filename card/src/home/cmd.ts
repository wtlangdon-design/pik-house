/**
 * Every write the screen makes goes through here, so what the screen says matches what actually happened.
 *
 *   pending      the request is on its way (the control is locked against a second tap)
 *   slow         sent and accepted, still waiting for the device to report the new state
 *   ok           confirmed: the device (or helper) now reports the state we asked for
 *   fail         Home Assistant refused or errored; nothing changed as far as we know
 *   timeout      accepted, but the device never reported the new state within the limit
 *   unavailable  not sent: the house isn't connected, or the device is unavailable
 *
 * "Confirmed" always means a state read back from Home Assistant, never just "the request was sent". For
 * helpers and to-do lists the service call itself only returns once the write is stored, so a resolved call
 * there is the confirmation; devices that report asynchronously (thermostat, lights, speakers) pass `confirm`.
 */
export type CmdSt = "pending" | "slow" | "ok" | "fail" | "timeout" | "unavailable";

export interface Cmd {
  key: string;
  st: CmdSt;
  msg: string;
  at: number;
  retry?: () => void;
}

export interface RunOpts {
  /** What's being done, for the pending line: "Setting 71°". */
  doing: string;
  /** The confirmed line: "Set to 71°". */
  ok: string;
  /** The failure line, without the reason: "Couldn't set 71°". Defaults to "That didn't go through". */
  fail?: string;
  /** Sends the request. */
  call: () => Promise<unknown>;
  /** True once Home Assistant reports the state we asked for. Omit when a resolved call is the confirmation. */
  confirm?: () => boolean;
  /** Entities that must be reachable first (missing or "unavailable" blocks the command). */
  needs?: string[];
  /** How long to wait for `confirm` (ms). */
  timeout?: number;
  /** After this long without confirmation, say we're waiting on the device (ms). */
  slowAfter?: number;
  /** What the device reports now, for the failure and timeout lines: "Still set to 70°". */
  now?: () => string;
  /** Who we're waiting on: "the thermostat". */
  device?: string;
  /** Offer Retry on failure (only for idempotent commands: set-to-value, not toggles). */
  retry?: boolean;
  /** A newer command for the same control replaces a pending one (thermostat steps) instead of being ignored. */
  replace?: boolean;
}

interface Live extends Cmd { o: RunOpts; deadline: number; slowAt: number; gen: number }

export class Commands {
  private m = new Map<string, Live>();
  private gen = 0;
  constructor(private changed: () => void, private connected: () => boolean, private exists: (id: string) => "ok" | "missing" | "unavailable") {}

  get(key: string): Cmd | undefined { return this.m.get(key); }
  busy(key: string): boolean { const c = this.m.get(key); return !!c && (c.st === "pending" || c.st === "slow"); }
  clear(key: string): void { if (this.m.delete(key)) this.changed(); }
  /** Any command whose key starts with this (for a whole tile). */
  any(prefix: string): Cmd | undefined { for (const [k, c] of this.m) if (k.startsWith(prefix)) return c; return undefined; }

  run(key: string, o: RunOpts): void {
    const cur = this.m.get(key);
    if (cur && (cur.st === "pending" || cur.st === "slow") && !o.replace) return; // no double submit
    const now = Date.now();
    const again = o.retry ? () => this.run(key, o) : undefined;
    if (!this.connected()) { this.set(key, o, "unavailable", "Not connected to the house right now. Nothing was sent.", again); return; }
    const gone = (o.needs || []).find((id) => this.exists(id) !== "ok");
    if (gone) { this.set(key, o, "unavailable", (o.device ? cap(o.device) : "That device") + (this.exists(gone) === "missing" ? " isn't set up on the hub." : " is unavailable right now. Nothing was sent."), undefined); return; }
    const gen = ++this.gen;
    const c: Live = { key, st: "pending", msg: o.doing + "…", at: now, o, deadline: now + (o.timeout || 15000), slowAt: now + (o.slowAfter || 4000), gen, retry: again };
    this.m.set(key, c);
    this.changed();
    o.call().then(() => {
      if (this.m.get(key) !== c) return; // replaced by a newer command
      if (!o.confirm || o.confirm()) this.done(c);
      // otherwise check() watches for the state, the slow point and the deadline
    }, (e: unknown) => {
      if (this.m.get(key) !== c) return;
      const why = reason(e);
      this.set(key, o, "fail", (o.fail || "That didn't go through") + (why ? ": " + why : "") + "." + (o.now && o.now() ? " " + o.now() + "." : ""), again);
    });
  }

  /** Call on every Home Assistant update and once a second. */
  check(): void {
    const now = Date.now();
    let dirty = false;
    for (const [k, c] of this.m) {
      if (c.st === "pending" || c.st === "slow") {
        if (c.o.confirm && c.o.confirm()) { this.done(c); continue; }
        if (now > c.deadline) {
          this.set(k, c.o, "timeout", "No confirmation from " + (c.o.device || "the house") + "." + (c.o.now && c.o.now() ? " " + c.o.now() + "." : ""), c.retry);
          continue;
        }
        if (c.st === "pending" && now > c.slowAt) { c.st = "slow"; c.msg = "Sent. Waiting for " + (c.o.device || "the house") + " to confirm…"; dirty = true; }
      } else if (c.st === "timeout" && c.o.confirm && c.o.confirm()) {
        // the device got there after all: say so instead of leaving a stale "no confirmation"
        this.m.set(k, Object.assign(c, { st: "ok" as CmdSt, msg: c.o.ok + " (confirmed late)", at: now, retry: undefined })); dirty = true;
      } else if (c.st === "ok" && now - c.at > 4000) { this.m.delete(k); dirty = true; }
      else if ((c.st === "fail" || c.st === "timeout" || c.st === "unavailable") && now - c.at > 45000) { this.m.delete(k); dirty = true; }
    }
    if (dirty) this.changed();
  }

  private done(c: Live): void { this.m.set(c.key, Object.assign(c, { st: "ok" as CmdSt, msg: c.o.ok, at: Date.now(), retry: undefined })); this.changed(); }
  private set(key: string, o: RunOpts, st: CmdSt, msg: string, retry?: () => void): void {
    this.m.set(key, { key, st, msg, at: Date.now(), o, deadline: 0, slowAt: 0, gen: ++this.gen, retry });
    this.changed();
  }
}

function cap(s: string): string { return s ? s[0].toUpperCase() + s.slice(1) : s; }
/** A short, human reason from a Home Assistant error, without internals. */
export function reason(e: unknown): string {
  const m = String((e as { message?: string; code?: string })?.message || (e as { code?: string })?.code || "").trim();
  if (!m) return "";
  if (/timeout|timed out/i.test(m)) return "Home Assistant took too long";
  if (/not.?found|unknown service|service_not_found/i.test(m)) return "that action isn't set up on the hub";
  if (/unavailable|not available/i.test(m)) return "it's unavailable";
  if (/unauthori[sz]ed|permission/i.test(m)) return "this screen isn't allowed to do that";
  if (/connection|socket|lost/i.test(m)) return "the connection to the house dropped";
  return m.length > 80 ? m.slice(0, 77) + "…" : m;
}
