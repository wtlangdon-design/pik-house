# Pik House: release candidate rollout and rollback

## How the screens load the dashboard

There is one dashboard resource: `/local/pik-loader.js` (source: `ha/www/pik-loader.js`). On every page load it
picks a build for that browser:

| This browser's setting (`pik-home-layout` in its local storage) | Build it loads | What it shows |
|---|---|---|
| not set (every screen today) | `/local/pik-house-card-2dbdf6b.js`, the **stable** build (388e42a, with home/away removed) | the current dashboard, unchanged |
| `classic` | the stable build | the current dashboard |
| `new` | `/local/pik-rc-<sha7>.js`, the **release candidate** | the new home |

The dashboard-wide switch (`home_layout: hybrid` in the House dashboard's card config) stays **off**. Nothing changes
on a screen unless that one screen opts in. If the release candidate fails to load on an opted-in screen, the loader
falls back to the stable build by itself.

## Preview on one screen

On the screen you want to preview (start with the Chromebook):

1. Open `https://<your Home Assistant address>/dashboard-house/0?pik_home=new`
2. The page loads the release candidate. The choice is remembered by that browser only.

## Switch a screen back (per-screen rollback)

Any one of these, on that screen:

- In Pik's notes, under **This screen**, tap **Use the classic home here**. The page reloads on the stable build.
- Or open `…/dashboard-house/0?pik_home=classic`.
- Or open `…/dashboard-house/0?pik_home=reset` to forget the choice (it then follows the house setting: classic).

## Full rollback (every screen, if the loader itself misbehaves)

1. Settings → Dashboards → ⋮ (top right) → Resources.
2. Edit the resource `/local/pik-loader.js?v=…` and change its URL to `/local/pik-house-card-388e42a.js`.
3. Reload each screen. This is exactly the setup before the loader.

Both builds read and write shared data the same way (check-offs, plant snoozes, hikes, dinners, cellar, rules,
timers), so screens on different builds can run side by side and switching back loses nothing.

## Back-end changes already live (both builds use them)

Pik's line (`ha/packages/pik_screen.yaml`, automation `pik_screen_headline`) and the weekly note
(`ha/packages/pik_week.yaml`) use the new prompt and facts. To undo: restore those two files from commit `388e42a`
with the File editor, then Developer tools → YAML → Automations (reload).

## Turning the new home on everywhere (only after review)

Not done. When approved: opt each screen in with `?pik_home=new`, or set `home_layout: hybrid` in the House
dashboard's card config and point the loader's STABLE at the release candidate.
