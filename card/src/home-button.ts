// A "Home ×" button on every other Pik page (the cellar, plants, smoking and holiday dashboards), so the
// kitchen screen always has a way back to the home screen. It sits in Home Assistant's top bar, left of the
// search and Assist icons; on a phone it floats at the bottom right instead.

const HOME_DEFAULT = "/dashboard-house/house";

function homePath(): string {
  try { return sessionStorage.getItem("pik-home-path") || HOME_DEFAULT; } catch { return HOME_DEFAULT; }
}

function update(): void {
  const p = location.pathname;
  if (p.startsWith("/dashboard-house")) {
    try { sessionStorage.setItem("pik-home-path", p); } catch { /* storage blocked: fall back to the default */ }
  }
  // other Pik dashboards only (not settings, history and the like)
  const show = /^\/dashboard-/.test(p) && !p.startsWith("/dashboard-house");
  let b = document.getElementById("pik-home-btn") as HTMLButtonElement | null;
  if (!show) { if (b) b.remove(); return; }
  if (!b) {
    b = document.createElement("button");
    b.id = "pik-home-btn";
    b.type = "button";
    b.setAttribute("aria-label", "Back to the home screen");
    b.innerHTML = 'Home <span aria-hidden="true" style="font-size:22px;line-height:1;margin-top:-2px">×</span>';
    b.addEventListener("click", () => {
      history.pushState(null, "", homePath());
      window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
    });
    document.body.appendChild(b);
  }
  const wide = window.innerWidth >= 900;
  b.style.cssText = [
    "position:fixed", "z-index:9999", "display:flex", "align-items:center", "gap:8px",
    wide ? "top:8px" : "bottom:18px", wide ? "right:112px" : "right:18px",
    "height:44px", "padding:0 16px 0 20px", "border-radius:999px", "border:0", "cursor:pointer",
    "background:#2A221B", "color:#FFF4E7", "font:600 16px/1 'DM Sans',system-ui,sans-serif",
    "box-shadow:0 2px 10px rgba(42,34,27,.25)",
  ].join(";");
}

if (!(window as unknown as { __pikHomeBtn?: boolean }).__pikHomeBtn) {
  (window as unknown as { __pikHomeBtn?: boolean }).__pikHomeBtn = true;
  window.addEventListener("location-changed", () => setTimeout(update, 50));
  window.addEventListener("popstate", () => setTimeout(update, 50));
  window.addEventListener("resize", update);
  setInterval(update, 1500);
  update();
}
