(() => {
const P = window.P = window.P || {};
P.ha = () => document.querySelector('home-assistant').hass;
P.ing = '/api/hassio_ingress/HjBzz5gh7mN-yMHETMb3R-SL5v_SmRR618N8S2J_LuU/';
P.session = async () => { const r = await P.ha().callWS({ type: 'supervisor/api', endpoint: '/ingress/session', method: 'post' }); document.cookie = 'ingress_session=' + r.session + ';path=/api/hassio_ingress/;secure;samesite=strict'; };
P.save = async (path, text) => { await P.session(); const b = new URLSearchParams(); b.set('filename', path); b.set('text', text); const r = await fetch(P.ing + 'api/save', { method: 'POST', body: b, credentials: 'same-origin' }); return r.status; };
P.get = async (sha, file) => { const c = new AbortController(); const t = setTimeout(() => c.abort(), 38000); const r = await fetch('https://raw.githubusercontent.com/wtlangdon-design/pik-house/' + sha + '/' + (file || 'docs/pik-house-card.js'), { signal: c.signal, cache: 'no-store' }); clearTimeout(t); if (!r.ok) throw new Error('raw ' + r.status); return r.text(); };
// stage an RC build under its own file name; does NOT touch the dashboard resources
P.stage = async (sha, must) => { const t = await P.get(sha); if (must && !t.includes(must)) return 'MISSING ' + must; const name = 'pik-rc-' + sha.slice(0, 7) + '.js'; const st = await P.save('/homeassistant/www/' + name, t); P.url = '/local/' + name; return st + ' ' + name + ' ' + t.length; };
P.cfg = async () => { if (P._cfg) return P._cfg; const l = await P.ha().callWS({ type: 'lovelace/config', url_path: 'dashboard-house' }); const find = (o) => { if (!o || typeof o !== 'object') return null; if (o.type === 'custom:pik-home-card') return o; for (const k in o) { const r = find(o[k]); if (r) return r; } return null; }; P._cfg = find(l); return P._cfg; };
// every write is captured here instead of reaching the house
P.calls = [];
P.mode = 'ok'; // ok | fail | hang | slow
P.fakeHass = (over) => {
  const h = P.ha();
  const states = Object.assign({}, h.states, over || {});
  const call = (d, s, data, target) => { P.calls.push([d, s, JSON.stringify(data || {}), JSON.stringify(target || {})]); if (P.mode === 'fail') return Promise.reject(new Error('Entity is unavailable')); if (P.mode === 'hang') return new Promise(() => {}); if (P.mode === 'slow') return new Promise((r) => setTimeout(r, 6000)); return Promise.resolve({}); };
  const ws = (m) => { if (m && m.type === 'call_service' && /^get_/.test(m.service || '') && m.domain !== 'google_travel_time') return h.callWS(m); if (m && (m.type === 'call_service' || m.type === 'fire_event' || m.type === 'execute_script')) { P.calls.push(['ws', m.type, JSON.stringify(m.service || m.event_type || ''), '']); return m.type === 'call_service' ? call(m.domain, m.service, m.service_data, m.target) : Promise.resolve({}); } return h.callWS(m); };
  return Object.assign(Object.create(Object.getPrototypeOf(h)), h, { states, callService: call, callWS: ws, callApi: (meth, path, body) => (meth === 'GET' ? h.callApi(meth, path, body) : (P.calls.push(['api', meth, path, '']), Promise.resolve({}))), connected: P.offline ? false : true });
};
P.st = (id, state, attrs) => { const h = P.ha(); const o = h.states[id] || { entity_id: id, attributes: {}, last_changed: new Date().toISOString(), last_updated: new Date().toISOString(), context: {} }; return { [id]: Object.assign({}, o, { state: String(state), attributes: Object.assign({}, o.attributes, attrs || {}) }) }; };
// a fresh frame with its own clock, its own element registry and the RC build
P.frame = async (w, h) => {
  document.querySelectorAll('iframe.tst').forEach((f) => f.remove());
  const f = document.createElement('iframe'); f.className = 'tst';
  f.style.cssText = 'position:fixed;left:0;top:0;border:0;z-index:99999;background:#F3EADD;transform-origin:0 0;width:' + w + 'px;height:' + h + 'px';
  document.body.appendChild(f);
  const win = f.contentWindow;
  win.document.open(); win.document.write('<!doctype html><html><head><meta name="viewport" content="width=device-width"><style>html,body{margin:0;height:100%;background:#F3EADD}</style></head><body></body></html>'); win.document.close();
  win.eval("(()=>{const R=Date;let off=0;class D extends R{constructor(...a){if(a.length)super(...a);else super(R.now()+off)}static now(){return R.now()+off}};window.__setNow=(t)=>{off=t-R.now()};window.Date=D})()");
  await win.eval("import('" + location.origin + P.url + "')");
  P.f = f; P.w = win; P.fit();
  return win.customElements.get('pik-home-card') ? 'ok' : 'no element';
};
P.fit = () => { const f = P.f; const w = parseFloat(f.style.width), h = parseFloat(f.style.height); const s = Math.min(1, innerWidth / w, innerHeight / h); f.style.transform = 'scale(' + s + ')'; f.style.left = '0px'; f.style.top = '0px'; };
P.pos = (x, y) => { P.f.style.transform = 'none'; P.f.style.left = -x + 'px'; P.f.style.top = -y + 'px'; return 1; };
P.card = async (iso, over, setup) => {
  if (iso) P.w.__setNow(Date.parse(iso));
  const d = P.w.document; d.body.innerHTML = '';
  const c = d.createElement('pik-home-card');
  c.style.cssText = 'position:fixed;inset:0;display:block';
  c.setConfig(await P.cfg());
  c.hybrid = P.hy !== false;
  c.hass = P.fakeHass(over);
  d.body.appendChild(c);
  if (setup) setup(c);
  P.c = c;
  await new Promise((r) => setTimeout(r, 1800));
  if (setup) setup(c);
  c.requestUpdate(); await c.updateComplete; await new Promise((r) => setTimeout(r, 600));
  return c;
};
// calendar fixture: day offset from the fake today, hour, minute
P.ev = (day, h, m, summary, desc, loc, durMin, allDay) => { const d = new P.w.Date(); d.setDate(d.getDate() + day); if (allDay) { const ymd = (x) => x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); const e = new P.w.Date(d); e.setDate(e.getDate() + 1); return { summary, start: ymd(d), end: ymd(e), description: desc || '', location: loc || '' }; } d.setHours(h, m, 0, 0); const e = new P.w.Date(d.getTime() + (durMin || 60) * 60000); return { summary, start: d.toISOString(), end: e.toISOString(), description: desc || '', location: loc || '' }; };
P.cal = (c, evs) => { c.calEvents = evs; c.calAt = 9e15; c.calOkAt = P.w.Date.now(); c.calFailed = false; };
// clipped content inside tiles (ignores absolutely positioned art)
P.overflow = (c) => { const R = c.shadowRoot; return [...R.querySelectorAll('.hyed, .slot, .tile')].map((w) => { const t = w.getBoundingClientRect(); let mx = 0, mr = 0; w.querySelectorAll('*').forEach((e) => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); if (b.height && cs.position !== 'absolute' && cs.position !== 'fixed' && cs.visibility !== 'hidden' && cs.display !== 'none') { if (b.bottom > mx) mx = b.bottom; if (b.right > mr) mr = b.right; } }); return [w.className.split(' ').filter((x) => /^(f-|m-|r-|s-)/.test(x)).join('') || w.className.slice(0, 18), Math.round(mx - t.bottom), Math.round(mr - t.right)]; }).filter((x) => x[1] > 1 || x[2] > 1); };
P.text = (c, sel) => [...c.shadowRoot.querySelectorAll(sel)].map((e) => e.textContent.replace(/\s+/g, ' ').trim());
P.click = async (c, sel, i) => { const e = c.shadowRoot.querySelectorAll(sel)[i || 0]; if (!e) return 'no ' + sel; e.click(); await c.updateComplete; return 'clicked'; };
return 'harness ready';
})();

(() => {
const P = window.P;
const S = (id, st, a) => P.st(id, st, a);
const M = (...xs) => Object.assign({}, ...xs);
const plantIds = [1, 2, 3, 4, 5, 6, 7].map((i) => 'sensor.gw1200b_soil_moisture_' + i);
P.plants = (vals) => M(...plantIds.map((id, i) => S(id, vals[i] === undefined ? 40 : vals[i], { unit_of_measurement: '%' })));
P.people = (t, c) => M(S('person.tyler_langdon', t), S('person.charlie_finlayson', c));
P.lightsSet = (on) => { const ids = ['light.kitchen_cans', 'light.kitchen_chandelier', 'light.bar', 'light.living_room_chandelier', 'light.living_room_cans', 'light.dining_room_chandelier', 'light.dining_room_cans', 'light.master_bedroom', 'light.master_closet', 'light.bathroom', 'light.vanity', 'light.shower', 'light.office', 'light.office_cans', 'light.entryway', 'light.hallway', 'light.front_door']; return M(...ids.map((id) => S(id, on.includes(id) || on === 'all' ? 'on' : 'off', { brightness: 200 }))); };
P.music = (st, title, artist) => S('media_player.tyler_s_echo_show_15', st, { media_title: title, media_artist: artist, media_duration: 245, media_position: 61, media_position_updated_at: new P.w.Date().toISOString() });
P.todo = (uid, summary, desc, due, status) => ({ uid, summary, status: status || 'needs_action', description: typeof desc === 'string' ? desc : JSON.stringify(desc || {}), due: due || null });
const ymd = (day) => { const d = new P.w.Date(); d.setDate(d.getDate() + day); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const flight = (day) => P.ev(day, 9, 0, 'Flight to Washington UA 347', 'UA 347 RNO 9:00 AM to DEN 12:20 PM. UA 421 DEN 4:11 PM to IAD 9:24 PM. For: both');
const probe = (n, v, a, ago) => { const o = S('sensor.smoke_probe_' + n, v, a); const t = new P.w.Date(P.w.Date.now() - (ago || 30) * 1000).toISOString(); o['sensor.smoke_probe_' + n].last_updated = t; o['sensor.smoke_probe_' + n].last_changed = t; return o; };
P.sc = {
  quiet: { iso: '2026-11-29T12:40:00-08:00', over: () => M(P.people('home', 'home'), P.plants([30, 28, 33, 35, 20, 18, 12])), setup: (c) => P.cal(c, [flight(2), P.ev(6, 18, 0, 'Shop for Bennett meal train', 'For: both')]) },
  flight: { iso: '2026-11-30T19:30:00-08:00', over: () => M(P.people('home', 'home'), P.plants([30, 28, 33, 35, 20, 18, 12])), setup: (c) => P.cal(c, [flight(1), P.ev(6, 18, 0, 'Shop for Bennett meal train', 'For: both')]) },
  busy: { iso: '2026-11-30T09:30:00-08:00', over: () => M(P.people('home', 'not_home'), P.plants([30, 22, 33, 35, 20, 18, 12])), setup: (c) => P.cal(c, [P.ev(0, 10, 30, 'Dentist', 'For: Tyler', 'Reno Dental'), P.ev(0, 12, 0, 'Lunch with Sam'), P.ev(0, 14, 0, 'Call with the campaign', 'For: Tyler'), P.ev(0, 16, 30, 'Pick up dry cleaning'), P.ev(0, 18, 30, "Dinner at Lulou's", 'For: both'), flight(1), P.ev(6, 18, 0, 'Shop for Bennett meal train', 'For: both')]) },
  stress: { iso: '2026-11-30T15:10:00-08:00', over: () => M(P.people('not_home', 'not_home'), P.plants([30, 22, 33, 35, 20, 8, 'unavailable']), P.lightsSet('all'), P.music('playing', 'The Long and Winding Road (Remastered 2009 Anniversary Edition)', 'The Extraordinarily Long Name Orchestra and Friends')), setup: (c) => P.cal(c, [P.ev(0, 15, 30, 'Pick up the rental car keys from the office on Kietzke Lane before they close', 'For: Charlie'), P.ev(0, 16, 0, 'Quarterly board call with the campaign finance committee and the treasurer', 'For: Tyler'), P.ev(0, 16, 45, 'Vet appointment for the cat (annual shots and the dental cleaning)', '', 'Sierra Veterinary Hospital, 3400 Kietzke Lane'), P.ev(0, 17, 30, 'Grocery run: everything for the Bennett meal train and the week ahead', 'For: both'), P.ev(0, 18, 0, 'Call Mom back about the holiday travel plans', 'For: Tyler'), P.ev(0, 18, 30, 'Pick up the prescription refill at the pharmacy', 'For: Charlie'), P.ev(0, 19, 0, 'Neighborhood association meeting (zoning variance for the lot)', ''), P.ev(0, 20, 0, 'Pack for Washington', 'For: both'), P.ev(0, 20, 30, 'Set out the recycling and the yard waste bins', 'For: Tyler'), P.ev(0, 21, 0, 'Confirm the dog sitter for Tuesday through Sunday', 'For: Charlie'), flight(1)]) },
  cook: { iso: '2026-12-05T14:15:00-08:00', over: () => M(P.people('home', 'home'), S('input_boolean.smoke_on', 'on'), S('input_datetime.smoke_started', '2026-12-05 08:02:00', { timestamp: Date.parse('2026-12-05T08:02:00-08:00') / 1000 }), probe(1, 171, { food: 'Brisket (the big 14 lb packer from Butcher Boy)', kind: 'food', target: 203, eta_min: 95 }), probe(2, 168, { food: 'Pork shoulder', kind: 'food', target: 203, flat: true }), S('sensor.smoke_probe_3', 'unavailable', { food: 'Ribs', kind: 'food', target: 198 }), probe(4, 251, { food: 'Smoker', kind: 'smoker', target: 250 }, 420)), setup: (c) => P.cal(c, [P.ev(0, 18, 0, 'Friends over for barbecue', 'For: both')]) },
  cookdone: { iso: '2026-12-05T17:40:00-08:00', over: () => M(P.people('home', 'home'), S('input_boolean.smoke_on', 'on'), S('input_datetime.smoke_started', '2026-12-05 08:02:00', { timestamp: Date.parse('2026-12-05T08:02:00-08:00') / 1000 }), probe(1, 204, { food: 'Brisket', kind: 'food', target: 203 }), probe(4, 249, { food: 'Smoker', kind: 'smoker', target: 250 })), setup: (c) => P.cal(c, [P.ev(0, 18, 0, 'Friends over for barbecue', 'For: both')]) },
  deliveries: { iso: '2026-12-01T13:20:00-08:00', over: () => M(P.people('home', 'not_home')), setup: (c) => { P.cal(c, [P.ev(0, 16, 0, 'Call with the campaign', 'For: Tyler')]); c.feedItems = [P.todo('d1', 'Groceries from Raley’s: 23 items, including the oat milk and the big bag of rice', { id: 'delivery-instacart-1', category: 'package', detail: 'Arriving 1:45–2:15 PM · driver is 3 stops away', primary: { open: 'https://www.instacart.com/store/orders' } }), P.todo('d2', 'Amazon package', { id: 'delivery-amazon-2', category: 'package', detail: 'Delivered to the front porch at 12:58 PM' })]; } },
  dinner: { iso: '2026-12-02T16:30:00-08:00', over: () => M(P.people('home', 'home')), setup: (c) => { P.cal(c, []); c.dinnerItems = [P.todo('n1', 'Chicken tikka masala with saffron rice and garlic naan', { notes: 'Marinate the chicken by 5', url: 'https://www.seriouseats.com/chicken-tikka-masala' }, ymd(0)), P.todo('n2', 'Cedar-plank salmon', { notes: 'Thaw the salmon in the fridge tonight' }, ymd(1)), P.todo('n3', 'Leftovers', {}, ymd(2)), P.todo('n4', 'Mushroom risotto', { url: 'https://www.bonappetit.com/recipe/mushroom-risotto' }, ymd(3)), P.todo('n5', 'Pizza night', {}, ymd(4))]; } },
  night: { iso: '2026-12-01T23:40:00-08:00', over: () => M(P.people('home', 'home'), P.lightsSet(['light.master_bedroom'])), setup: (c) => P.cal(c, [P.ev(1, 9, 0, 'Dentist', 'For: Tyler')]) },
  sensorsdown: { iso: '2026-12-01T10:00:00-08:00', over: () => M(P.people('unknown', 'home'), P.plants(['unavailable', 'unavailable', 'unavailable', 'unavailable', 'unavailable', 'unavailable', 'unavailable']), S('climate.hallway_thermostat', 'unavailable', {}), S('weather.hallway_thermostat', 'unavailable', {}), S('sensor.home_load_power', 'unavailable'), S('sensor.home_solar_power', 'unavailable'), S('sensor.home_percentage_charged', 'unavailable'), S('media_player.tyler_s_echo_show_15', 'unavailable')), setup: (c) => P.cal(c, [P.ev(0, 13, 0, 'Lunch with Sam')]) },
  calfail: { iso: '2026-12-01T10:00:00-08:00', over: () => M(P.people('home', 'home')), setup: (c) => { c.calEvents = []; c.calAt = 9e15; c.calOkAt = 0; c.calFailed = true; } },
};
P.run = async (name, extra) => { const s = P.sc[name]; P.offline = !!(extra && extra.offline); P.calls = []; P.w.__setNow(Date.parse(s.iso)); const c = await P.card(null, s.over(), s.setup); return c; };
return 'scenarios: ' + Object.keys(P.sc).join(',');
})();


(() => {
const P = window.P;
P.overflow = (c) => { const R = c.shadowRoot; return [...R.querySelectorAll('.hyed, .slot, .tile')].map((w) => { const t = w.getBoundingClientRect(); let mx = 0, mr = 0; w.querySelectorAll('*').forEach((e) => { if (e.ownerSVGElement) return; const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); if (b.height && cs.position !== 'absolute' && cs.position !== 'fixed' && cs.visibility !== 'hidden' && cs.display !== 'none') { if (b.bottom > mx) mx = b.bottom; if (b.right > mr) mr = b.right; } }); return [w.className.split(' ').filter((x) => /^(f-|m-|r-|s-)/.test(x)).join('') || w.className.slice(0, 18), Math.round(mx - t.bottom), Math.round(mr - t.right)]; }).filter((x) => x[1] > 1 || x[2] > 1); };
const _fh = P.fakeHass;
P.fakeHass = (over) => { const h = _fh(over); const real = P.ha().connection; h.connection = { subscribeMessage: (cb, msg) => { if (msg && msg.type === 'todo/item/subscribe' && P.todos && P.todos[msg.entity_id]) { setTimeout(() => cb({ items: P.todos[msg.entity_id] }), 50); return Promise.resolve(() => {}); } return real.subscribeMessage(cb, msg); }, subscribeEvents: (cb, t) => real.subscribeEvents(cb, t), sendMessagePromise: (m) => real.sendMessagePromise(m) }; return h; };
P.ymd = (day) => { const d = new P.w.Date(); d.setDate(d.getDate() + day); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const fl = (day) => P.ev(day, 9, 0, 'Flight to Washington UA 347', 'UA 347 RNO 9:00 AM to DEN 12:20 PM. UA 421 DEN 4:11 PM to IAD 9:24 PM.\nFor: both');
P.sc.flight.setup = (c) => P.cal(c, [fl(1), P.ev(6, 18, 0, 'Shop for Bennett meal train', 'For: both')]);
P.sc.quiet.setup = (c) => P.cal(c, [fl(2), P.ev(6, 18, 0, 'Shop for Bennett meal train', 'For: both')]);
P.sc.dinner.todos = () => ({ 'todo.dinners': [P.todo('n1', 'Chicken tikka masala with saffron rice and garlic naan', { notes: 'Marinate the chicken by 5', url: 'https://www.seriouseats.com/chicken-tikka-masala' }, P.ymd(0)), P.todo('n2', 'Cedar-plank salmon', { notes: 'Thaw the salmon in the fridge tonight' }, P.ymd(1)), P.todo('n3', 'Leftovers', {}, P.ymd(2)), P.todo('n4', 'Mushroom risotto', { url: 'https://www.bonappetit.com/recipe/mushroom-risotto' }, P.ymd(3)), P.todo('n5', 'Pizza night', {}, P.ymd(4))] });
P.sc.dinner.setup = (c) => P.cal(c, []);
P.sc.deliveries.todos = () => ({ 'todo.house_feed': [P.todo('d1', 'Groceries from Raley’s: 23 items, including the oat milk and the big bag of rice', { id: 'delivery-instacart-1', category: 'package', detail: 'Arriving 1:45–2:15 PM · driver is 3 stops away', primary: { open: 'https://www.instacart.com/store/orders' } }), P.todo('d2', 'Amazon package', { id: 'delivery-amazon-2', category: 'package', detail: 'Delivered to the front porch at 12:58 PM' })] });
P.sc.deliveries.setup = (c) => P.cal(c, [P.ev(0, 16, 0, 'Call with the campaign', 'For: Tyler')]);
P.sc.urgent = { iso: '2026-12-01T17:20:00-08:00', over: () => { const t = new P.w.Date(P.w.Date.now() - 120000).toISOString(); const tm = P.st('timer.kitchen_1', 'idle', { duration: '0:10:00' }); tm['timer.kitchen_1'].last_changed = t; return Object.assign(P.people('home', 'home'), tm, P.st('input_text.kitchen_timer_1', 'done|Pasta: drain it'), P.st('input_text.pik_leave_moment', JSON.stringify({ t: 'Dinner at Lulou’s', at: new P.w.Date(P.w.Date.now() + 20 * 60000).toISOString(), start: new P.w.Date(P.w.Date.now() + 40 * 60000).toISOString(), drive: '14 min', f: false })), P.st('sensor.weather_alert_storm', 'Winter Storm Warning', { severity: 'Severe' })); }, setup: (c) => P.cal(c, [P.ev(0, 18, 0, 'Dinner at Lulou’s', 'For: both')]) };
const o = P.sc.cook.over; P.sc.cook.over = () => { const x = o(); const t = new P.w.Date(P.w.Date.now() - 25 * 60000).toISOString(); x['sensor.smoke_probe_3'] = Object.assign({}, x['sensor.smoke_probe_3'], { last_changed: t, last_updated: t }); return x; };
P.sc.travelToday = { iso: '2026-12-01T06:40:00-08:00', over: () => Object.assign(P.people('home', 'home')), setup: (c) => P.cal(c, [P.ev(0, 9, 0, 'Flight to Washington UA 347', 'UA 347 RNO 9:00 AM to DEN 12:20 PM. UA 421 DEN 4:11 PM to IAD 9:24 PM.\nFor: both'), P.ev(0, 7, 15, 'Coffee with Sam', '')]) };
P.sc.awayImminent = { iso: '2026-11-30T15:10:00-08:00', over: () => Object.assign(P.people('not_home', 'not_home')), setup: (c) => P.cal(c, [P.ev(0, 15, 30, 'Pick up the rental car keys', 'For: Charlie', 'Hertz, Kietzke Lane'), P.ev(0, 16, 0, 'Quarterly board call', 'For: Tyler')]) };
P.sc.noEvents = { iso: '2026-12-03T11:00:00-08:00', over: () => Object.assign(P.people('home', 'home')), setup: (c) => P.cal(c, [P.ev(2, 18, 0, 'Dinner with friends', 'For: both')]) };
P.run = async (name, extra) => { const s = P.sc[name]; P.offline = !!(extra && extra.offline); P.calls = []; P.w.__setNow(Date.parse(s.iso)); P.todos = s.todos ? s.todos() : {}; return P.card(null, s.over(), s.setup); };
P.go = async (sha, must, w, h) => { const s = await P.stage(sha, must); const f = await P.frame(w || 1920, h || 1080); return s + ' ' + f; };
P.prep = async (sc, w, h, extra) => { P.f.style.width = w + 'px'; P.f.style.height = h + 'px'; const c = await P.run(sc, extra); await new Promise(x => setTimeout(x, 3000)); P.fit(); P.f.style.left = '0px'; P.f.style.top = '0px'; return (c._tight.mid ? 'M' : '-') + (c._tight.rail ? 'R' : '-') + ' ' + JSON.stringify(P.overflow(c)); };
P.small = (c) => [...new Set([...c.shadowRoot.querySelectorAll('button, [role=button], input')].filter((b) => { const r = b.getBoundingClientRect(); const cs = getComputedStyle(b); return r.width && cs.visibility !== 'hidden' && (r.height < 44 || r.width < 44); }).map((b) => String(b.getAttribute('class') || b.tagName).slice(0, 16) + ':' + Math.round(b.getBoundingClientRect().width) + 'x' + Math.round(b.getBoundingClientRect().height)))];
return 'extra ready';
})();
