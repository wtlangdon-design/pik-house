// Pik House loader: the one dashboard resource. Each browser picks its build:
//   - every screen gets the new home (the release candidate, RC below) ...
//   - ... unless that browser chose the classic build (pik-home-layout = "classic").
// Choose classic on a screen:  open the dashboard once with ?pik_home=classic (or "Use the classic home here" in Pik's notes)
// Back to the new home:        ?pik_home=new, or ?pik_home=reset
// If the new build fails to load it retries, falls back to the classic build, and reloads once the new one can load.
const STABLE = "/local/pik-house-card-2dbdf6b.js";   // classic: 388e42a with home/away removed (branch stable-no-presence)
const RC = "/local/pik-rc-e176b87.js";   // new home (pilot), home/away removed

let choice = null;
try {
  const q = new URLSearchParams(location.search).get("pik_home");
  if (q === "new" || q === "classic") localStorage.setItem("pik-home-layout", q);
  else if (q === "reset") localStorage.removeItem("pik-home-layout");
  choice = localStorage.getItem("pik-home-layout");
  // take the switch out of the address once it's remembered, so a later reload can't undo a choice made on screen
  if (q) { const u = new URL(location.href); u.searchParams.delete("pik_home"); history.replaceState(history.state, "", u.pathname + u.search + u.hash); }
} catch (e) { /* private mode or blocked storage: stable */ }

// Since 2026-12-16 the new home is the dashboard: every screen runs it unless that screen chose "classic".
// The kitchen screen still dropped to the old build (12-16 and 12-17 mornings) with no way to see why, so:
//   - it retries the new build, and on a fallback keeps checking every minute and reloads once the new
//     build's file can be fetched again (at most once every 5 minutes);
//   - it tells the hub what it loaded and why (input_text.pik_screen_build), so a fallback can be traced.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function report(text) {
  for (let i = 0; i < 60; i++) {
    const hass = document.querySelector("home-assistant")?.hass;
    if (hass && hass.callService) {
      try { await hass.callService("input_text", "set_value", { entity_id: "input_text.pik_screen_build", value: String(text).slice(0, 250) }); } catch (e) { /* not on this hub */ }
      return;
    }
    await wait(2000);
  }
}
const stamp = () => new Date().toLocaleString([], { month: "numeric", day: "numeric", hour: "numeric", minute: "2-digit" })
  + " · " + (/Android/.test(navigator.userAgent) ? "Android" : /CrOS/.test(navigator.userAgent) ? "Chromebook" : "browser")
  + " " + window.innerWidth + "x" + window.innerHeight;
const sha = (u) => (u.match(/-([0-9a-f]{7})\.js/) || [])[1] || u;
let lastErr = "";
async function loadNew() {
  // patient enough to outlast a hub restart (~1-2 min): falling back during one is what put the old build on
  // the kitchen screen on 12-17 at 8:30 PM
  for (const ms of [0, 2000, 6000, 15000, 30000, 45000, 60000, 60000]) {
    if (ms) await wait(ms);
    try { await import(RC + (ms ? "?try=" + ms : "")); return true; } catch (e) { lastErr = String(e && e.message || e); console.error("Pik House: the new build didn't load", e); }
  }
  return false;
}
if (choice === "classic") {
  await import(STABLE);
  report("classic (chosen on this screen) " + sha(STABLE) + " · " + stamp());
} else if (await loadNew()) {
  report("new " + sha(RC) + " · " + stamp());
} else {
  await import(STABLE);
  report("FELL BACK to classic " + sha(STABLE) + " · " + stamp() + " · " + lastErr);
  let last = 0;
  try { last = Number(sessionStorage.getItem("pik-rc-reload") || 0); } catch (e) { /* none */ }
  setInterval(async () => {
    if (Date.now() - last < 5 * 60 * 1000) return;
    try {
      const r = await fetch(RC, { cache: "reload" });
      if (r.ok) { try { sessionStorage.setItem("pik-rc-reload", String(Date.now())); } catch (e) { /* none */ } location.reload(); }
    } catch (e) { /* still unreachable: try again next minute */ }
  }, 60 * 1000);
}
