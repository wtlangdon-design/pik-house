// Pik House loader: the one dashboard resource. Each browser picks its build:
//   - every screen gets the new home (the release candidate, RC below) ...
//   - ... unless that browser chose the classic build (pik-home-layout = "classic").
// Choose classic on a screen:  open the dashboard once with ?pik_home=classic (or "Use the classic home here" in Pik's notes)
// Back to the new home:        ?pik_home=new, or ?pik_home=reset
// If the new build fails to load it retries, falls back to the classic build, and reloads a few minutes later.
const STABLE = "/local/pik-house-card-2dbdf6b.js";   // classic: 388e42a with home/away removed (branch stable-no-presence)
const RC = "/local/pik-rc-ea00ff0.js";   // new home (pilot), home/away removed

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
// Before, a screen whose opt-in was lost, or whose one try at loading the new build hit a network blip (a
// restart, the WebView waking), quietly fell back to the months-old stable build and stayed there: the
// kitchen screen showed long-fixed bugs (an empty feature column, an alert's raw timestamp). Now it retries,
// and if it still has to fall back it reloads itself after a few minutes to get back on the new build.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function loadNew() {
  for (const ms of [0, 2000, 6000, 15000]) {
    if (ms) await wait(ms);
    try { await import(RC + (ms ? "?try=" + ms : "")); return true; } catch (e) { console.error("Pik House: the new build didn't load", e); }
  }
  return false;
}
if (choice === "classic") {
  await import(STABLE);
} else if (!(await loadNew())) {
  await import(STABLE);
  setTimeout(() => location.reload(), 5 * 60 * 1000);
}
