// Pik House loader: the one dashboard resource. Each browser picks its build:
//   - every screen gets the STABLE build (today's dashboard, unchanged) ...
//   - ... unless that browser has opted into the release candidate (pik-home-layout = "new").
// Opt a screen in:   open the dashboard once with ?pik_home=new   (or "Preview the new home here" in Pik's notes)
// Opt it back out:   ?pik_home=classic, or "Use the classic home here" in Pik's notes
// Forget the choice: ?pik_home=reset
// If the release candidate fails to load, the screen falls back to the stable build by itself.
const STABLE = "/local/pik-house-card-2dbdf6b.js";   // classic: 388e42a with home/away removed (branch stable-no-presence)
const RC = "/local/pik-rc-b4bc6cd.js";   // new home (pilot), home/away removed

let choice = null;
try {
  const q = new URLSearchParams(location.search).get("pik_home");
  if (q === "new" || q === "classic") localStorage.setItem("pik-home-layout", q);
  else if (q === "reset") localStorage.removeItem("pik-home-layout");
  choice = localStorage.getItem("pik-home-layout");
  // take the switch out of the address once it's remembered, so a later reload can't undo a choice made on screen
  if (q) { const u = new URL(location.href); u.searchParams.delete("pik_home"); history.replaceState(history.state, "", u.pathname + u.search + u.hash); }
} catch (e) { /* private mode or blocked storage: stable */ }

try {
  await import(choice === "new" ? RC : STABLE);
} catch (e) {
  console.error("Pik House: the preview build didn't load; using the stable one.", e);
  if (choice === "new") await import(STABLE);
}
