// The Pik House system screen: Home, Ambient stories and Moments (designed at 1280×800; scaled to fit and stretched to fill any screen).
import { css } from "lit";

export const homeStyles = css`
:host{display:block;--cream:#F3EADD;--card:#FCF8F0;--ink:#3C3025;--mute:#685A4D;--attn:#B85E32;--r-card:24px;--r-inner:14px;--ok:#66845C;--warn:#C18B48;--urgent:#B54B35;--offline:#938B80;--mute2:#5E5145;--line:#E6DACB;--line2:#EFE5D8;--clay:#9A5530;--sun:#F0B25E;--green:#5E8A5A;--blue:#3F6E9A;--serif:'Instrument Serif',Georgia,serif;--sans:'Instrument Sans',system-ui,sans-serif;font-family:var(--sans);color:var(--ink)}
*{box-sizing:border-box}
button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.root{width:var(--pw,1280px);height:var(--ph,800px);position:relative;overflow:hidden;background:var(--cream)}
.eb{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute);font-weight:600}
.eb .ico{flex:none;width:1.2em;height:1.2em;margin:-2px .45em 0 0;vertical-align:middle;opacity:.9}
button:focus-visible,[role=button]:focus-visible,a:focus-visible{outline:2px solid var(--clay);outline-offset:3px}
.num,.enum,.big,.tdays b,.twxd b{font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion: reduce){*{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
.serif{font-family:var(--serif);font-weight:400}

/* ---------- Home ---------- */
.home{position:absolute;inset:0;padding:22px 24px;display:grid;grid-template-columns:312px minmax(0,1fr);gap:18px}
.uschips{display:flex;gap:8px;flex-wrap:wrap}
.uchip{display:inline-flex;align-items:center;gap:7px;border:1px solid var(--line);background:var(--card);border-radius:999px;padding:4px 12px 4px 4px;min-height:40px;font-size:13.5px;color:var(--ink)}
.av.xs{width:26px;height:26px;font-size:12px}.av.xs .dot{width:10px;height:10px;right:-2px;bottom:-2px}
.halo{align-self:center;width:172px;height:172px;border-radius:50%;background:#F7EEDF;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;flex:none;margin:2px 0}
.halo .pikbtn{margin:0}.halo .pikbtn svg{width:152px;height:152px}
.panel.now{flex:1;min-height:0;padding:14px 16px}.panel.now .rows{flex:1}
.phonewrap .panel.now{flex:none}
.ph-halo{width:88px;height:88px;margin:0}.ph-halo .pikbtn svg{width:76px;height:76px}
.ph-card .tile.itile.compact{height:100%}
.nrow{display:flex;align-items:flex-start;gap:10px;padding:8px 0;border-top:1px solid var(--line2);width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left;color:inherit}
.nrow .t{width:58px;flex:none;font-size:13px;font-weight:600;padding-top:2px;line-height:1.2}
.nrow .t small{display:block;font-size:10.5px;font-weight:500;color:var(--mute);letter-spacing:.5px;text-transform:uppercase}
.nrow .c{width:10px;height:10px;border-radius:50%;flex:none;margin:5px 8px 0}
.nrow .av.xs{margin-top:-1px}
.nrow .w{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px;background:none;border:0;padding:0;text-align:left;color:inherit}
.nrow .w b{font-weight:400;font-size:15px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.nrow .w small{font-size:12px;color:var(--mute);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.nrow.past{opacity:.45}.nrow.urgent .w b{color:#A2412B;font-weight:600}
.nrow .nmain{display:flex;align-items:flex-start;gap:10px;flex:1;min-width:0;background:none;border:0;padding:0;text-align:left;color:inherit}
.nck{width:26px;height:26px;border-radius:50%;border:2px solid #C9BBA8;background:transparent;flex:none;position:relative;padding:0;margin-top:-2px}
.nck.on{background:#5E8A5A;border-color:#5E8A5A}.nck.on::after{content:"";position:absolute;left:7px;top:3px;width:6px;height:11px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
.nrow.ticked{padding:6px 0}.nrow.ticked .w b{text-decoration:line-through;text-decoration-color:rgba(60,50,40,.45);color:var(--mute);-webkit-line-clamp:1}.nrow.ticked .t,.nrow.ticked .c{opacity:.4}.nrow.ticked .w small{display:none}
.nrow .fx{width:32px;height:32px;border-radius:50%;border:0;background:transparent;color:var(--mute);font-size:18px;flex:none;margin-top:-4px}
.tgrid{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,1fr);gap:14px;min-height:0}
.tgrid.nostack{grid-template-columns:minmax(0,1fr)}
.tmain{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(6,minmax(0,1fr));gap:14px;min-height:0}
.tstack{display:flex;flex-direction:column;gap:14px;min-height:0}
.slot{position:relative;display:flex;min-height:0;min-width:0;border-radius:24px}
.slot>.tile{flex:1;min-height:0}
.tstack .slot{flex:1}.tstack .slot.sC{flex:none}
.tstack .slot.sS:has(.wtile){flex:.85}.tstack .slot.sS:has(.lightsT){flex:.95}.tstack .slot.sS:has(.mtile){flex:1.45}
.tstack .slot.sS{overflow:hidden;border-radius:24px}
.slot>.zw{zoom:.8;width:100%;height:100%;flex:none;display:flex}.zw>.tile{flex:1;min-height:0;min-width:0}
.slot.lift{z-index:16;transform:scale(1.02);box-shadow:0 0 0 4px #F6D49A,0 24px 60px rgba(0,0,0,.35);transition:transform .3s}
.liftbadge{position:absolute;top:10px;right:12px;z-index:2;background:#2B1A12;color:#F6D49A;font-size:11px;letter-spacing:1.1px;text-transform:uppercase;font-weight:600;padding:4px 9px;border-radius:99px;pointer-events:none}
.tile.itile.compact{justify-content:center;gap:6px;padding:10px 12px}
.itile .crow{display:flex;align-items:center;justify-content:space-between;width:100%}
.cnum{border:0;background:none;color:#fff;font-family:var(--serif);font-size:40px;line-height:1;padding:0}
@keyframes sring{0%{transform:scale(1);opacity:.6}100%{transform:scale(1.28);opacity:0}}
@keyframes wv{0%,100%{transform:scaleY(.4)}50%{transform:scaleY(1)}}
.stscrim{position:absolute;inset:0;z-index:15;background:rgba(28,20,14,.6);animation:fade .25s}
.stage{--sw:min(600px,calc((100% - 400px) * .58));--half:calc(((100% - 392px) * .8 - 14px) / 2);--stw:calc((100% - 392px) * .2);position:absolute;z-index:17;top:50%;transform:translateY(-50%);width:var(--sw);background:var(--card);border-radius:34px;padding:30px 34px 28px;box-sizing:border-box;display:flex;flex-direction:column;gap:16px;box-shadow:0 40px 90px rgba(0,0,0,.4);animation:fade .25s}
.stage.right{right:24px}.stage.left{right:calc(24px + var(--stw) + 14px + var(--half) + 22px)}.stage.leftmost{right:calc(24px + var(--stw) + 22px)}.stage.mid{left:calc(354px + (100% - 378px - var(--sw)) / 2)}
.sthead{display:flex;align-items:center;gap:20px}
.sthalo{position:relative;width:124px;height:124px;flex:none;border-radius:50%;background:#F7EEDF;border:2px solid #F0B25E;display:flex;align-items:center;justify-content:center}
.sthalo .pik{width:108px;height:108px;display:block}.sthalo .pik svg{width:100%!important;height:100%!important}
.sring{position:absolute;inset:-6px;border-radius:50%;border:3px solid #F0B25E;animation:sring 1.6s ease-out infinite;pointer-events:none}.sring.r2{animation-delay:.8s}
.stwho{display:flex;align-items:center;gap:10px}.stwho .eb{color:var(--clay);font-size:13px}
.wave{display:flex;gap:3px;align-items:center;height:16px}.wave i{width:4px;height:16px;border-radius:2px;background:#C9774A;animation:wv .9s ease-in-out infinite}
.wave i:nth-child(2){animation-delay:.15s}.wave i:nth-child(3){animation-delay:.3s}.wave i:nth-child(4){animation-delay:.45s}.wave i:nth-child(5){animation-delay:.6s}
.stq{font-size:15px;color:var(--mute);line-height:1.4;margin-top:6px}
.stline{font-family:var(--serif);font-size:38px;line-height:1.16}.stline.s2{font-size:33px}.stline.s3{font-size:29px}.stline.dim{color:var(--mute)}
.stprog{display:flex;gap:6px}.stprog i{flex:1;height:5px;border-radius:3px;background:var(--line2)}.stprog i.on{background:#C9774A}
@media (prefers-reduced-motion: reduce){.sring,.wave i{animation:none!important}}
.left{display:flex;flex-direction:column;gap:10px;min-height:0}
.clock{display:flex;align-items:baseline;gap:10px}
.clock b{font-family:var(--serif);font-weight:400;font-size:58px;line-height:.9}
.clock span{font-size:14px;color:var(--mute)}
.wxl{font-size:14px;color:var(--mute2)}
.pikbtn{background:none;border:0;padding:0;align-self:center;margin:2px 0;border-radius:50%}
.pikbtn svg{width:184px;height:184px}
.mini{display:block}.mini svg{width:100%!important;height:100%!important}
.bubble{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:15px 18px;display:flex;flex-direction:column;gap:6px;min-height:0;overflow:hidden}
.wknote{display:flex;align-items:baseline;gap:10px;width:100%;margin-top:6px;padding:10px 0 0;border:0;border-top:1px solid var(--line);background:none;text-align:left;font:inherit;color:var(--ink);cursor:pointer}
.wknote span{flex:none;font-size:11px;letter-spacing:1.3px;text-transform:uppercase;font-weight:700;color:var(--clay)}
.wknote b{flex:1;min-width:0;font-size:14px;font-weight:500;line-height:1.35;color:var(--mute2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.wknote i{flex:none;font-style:normal;font-size:18px;color:var(--clay)}
.bubble .who{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--clay);font-weight:600;display:flex;justify-content:space-between;align-items:center}
.bubble .line{font-family:var(--serif);font-size:23px;line-height:1.16}
.bubble .line.s2{font-size:20px}.bubble .line.s3{font-size:18px}
.bubble .q{font-size:14px;color:var(--mute2);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.cdots{display:flex;gap:4px}.cdots i{width:6px;height:6px;border-radius:50%;background:#D6C8B6}.cdots i.on{background:var(--clay)}
.leftfoot{margin-top:auto;display:flex;gap:8px;align-items:center;justify-content:center;font-size:13px;color:var(--mute)}
.chip{border:1px solid var(--line);background:transparent;border-radius:999px;padding:0 14px;min-height:40px;font-size:13px;color:var(--mute2);display:inline-flex;align-items:center;gap:6px}
.chip.on{background:var(--ink);color:var(--card);border-color:var(--ink)}
.main{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:16px;min-height:0}
.us{grid-column:span 2;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.person{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:13px 18px;display:flex;align-items:center;gap:14px;min-width:0;text-align:left}
.av{width:46px;height:46px;border-radius:50%;color:#FCF8F1;display:flex;align-items:center;justify-content:center;font-weight:600;flex:none;position:relative}
.av.sm{width:28px;height:28px;font-size:13px}
.av .dot{position:absolute;right:-1px;bottom:-1px;width:13px;height:13px;border-radius:50%;border:2px solid var(--card)}
.person b{font-size:16px;font-weight:600;display:block}
.person span{font-size:14px;color:var(--mute2);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.panel{background:var(--card);border:1px solid var(--line);border-radius:26px;padding:16px 20px;display:flex;flex-direction:column;min-height:0;overflow:hidden}
.phead{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;gap:8px}
.legend{font-size:13px;color:var(--mute);white-space:nowrap}
.legend i{display:inline-block;width:8px;height:8px;border-radius:50%;margin:0 4px 0 10px}
.rows{overflow:hidden;min-height:0}
.row{display:flex;align-items:center;gap:14px;padding:9px 0;border-top:1px solid var(--line2);width:100%;background:none;border-left:0;border-right:0;border-bottom:0;text-align:left}
.row .t{width:74px;flex:none;font-size:15px;font-weight:600}
.row .t small{display:block;font-size:11px;font-weight:500;color:var(--mute);letter-spacing:.5px;text-transform:uppercase}
.row .c{width:10px;height:10px;border-radius:50%;flex:none}
.row .w{flex:1;min-width:0;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row .n{font-size:13px;color:var(--mute);text-align:right;max-width:40%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.row.past{opacity:.45}
.empty{font-size:15px;color:var(--mute);padding:14px 0;line-height:1.5}
.fitem{display:flex;gap:12px;padding:10px 0;border-top:1px solid var(--line2);align-items:flex-start}
.fitem .fb{flex:1;min-width:0;background:none;border:0;padding:0;text-align:left}
.fitem .ft{font-size:15px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fitem .fs{font-size:12px;color:var(--mute);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fitem .fx{width:34px;height:34px;border-radius:50%;border:0;background:transparent;color:var(--mute);font-size:18px;flex:none}
.fitem.urgent .ft{color:#A2412B;font-weight:600}
.house{background:#E9DFD0;color:var(--mute2)}
.tiles{grid-column:1 / -1;display:grid;gap:12px;min-height:0}
.tile{border-radius:24px;padding:15px 17px;display:flex;flex-direction:column;gap:6px;min-width:0;overflow:hidden;text-align:left;border:1px solid var(--line);background:var(--card)}
.tile .big{font-family:var(--serif);font-size:28px;line-height:1.02}
.tile .sub{font-size:13px;color:var(--mute2);line-height:1.38}
.tile.dark{background:#1F2A2E;color:#F3EDE3;border-color:#1F2A2E}.tile.dark .eb{color:#9FB4BC}.tile.dark .sub{color:#C9D3D6}
.tile.wine{background:#2B1B1E;color:#F5ECE4;border-color:#2B1B1E}.tile.wine .eb{color:#E2A6A0}.tile.wine .sub{color:#D8C6C1}
.tile.smoke{background:#2E2520;color:#F5ECE4;border-color:#2E2520}.tile.smoke .eb{color:#E9C08C}.tile.smoke .sub{color:#D9CBBE}
.tile.tmr{background:var(--ink);color:#F5ECE4;border-color:var(--ink)}.tile.tmr .eb{color:#E9C08C}
.pots{display:flex;gap:5px;align-items:flex-end}
.pot{width:18px;display:flex;flex-direction:column;align-items:center;gap:3px}
.pot i{display:block;width:15px;height:24px;border-radius:8px 8px 3px 3px;background:var(--green)}
.pot u{display:block;width:17px;height:8px;border-radius:2px 2px 5px 5px;background:#C98F65}
.pot s{display:block;width:6px;height:6px;border-radius:50%;background:#6FA3C7}
.pot.dry i{background:#7D8F5A}.pot.dry s{background:#E39B4B}
.shelf{display:flex;gap:2px;align-items:flex-end;height:40px;border-bottom:2px solid #6B4A3A}
.shelf i{display:block;width:6px;height:36px;border-radius:3px 3px 1px 1px}
.mbtns{display:flex;gap:6px;margin-top:auto}
.rb{width:44px;height:44px;border-radius:50%;border:1px solid #D6C8B6;background:transparent;display:flex;align-items:center;justify-content:center}
.rb.ink{background:var(--ink);color:#FCF8F1;border-color:var(--ink)}
.trow{display:flex;justify-content:space-between;align-items:baseline;font-size:14px}
.trow b{font-family:var(--serif);font-weight:400;font-size:24px}
.trow.rang b{color:#FFB58A}
@keyframes flow{to{stroke-dashoffset:-24}}
.flow{stroke-dasharray:3 9;animation:flow .9s linear infinite}
.flow.off{animation:none;opacity:.18}

/* ---------- Ambient stories ---------- */
.amb{position:absolute;inset:0;display:flex;flex-direction:column;animation:fade .7s ease}
@keyframes fade{from{opacity:0}to{opacity:1}}
.story{flex:1;min-height:0;padding:46px 60px 0;display:flex;flex-direction:column;gap:22px}
.sfoot{display:flex;align-items:center;justify-content:space-between;padding:14px 60px 26px;font-size:13px}
.sdots{display:flex;gap:6px;align-items:center}.sdots i{width:6px;height:6px;border-radius:3px;background:currentColor;opacity:.3;transition:width .4s,opacity .4s}.sdots i.on{width:22px;opacity:.9}
.skip{border:0;background:transparent;font-size:13px;min-height:40px;padding:0 6px;opacity:.75}
.shead{display:flex;align-items:center;gap:26px}
.shead svg{width:140px;height:140px;flex:none}
.kicker{font-size:13px;letter-spacing:1.8px;text-transform:uppercase;font-weight:600}
.h1{font-family:var(--serif);font-weight:400;font-size:56px;line-height:1.02;margin:8px 0 0}
.glass{background:rgba(252,248,241,.75);border:1px solid var(--line);border-radius:28px;padding:22px 28px}
.lanes{display:flex;flex-direction:column;gap:14px}
.allday{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}
.allday span{font-size:12px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;color:var(--mute);margin-right:4px}
.allday b{display:inline-flex;align-items:center;gap:7px;font-size:15px;font-weight:600;background:#fff;border:1px solid var(--line);border-radius:99px;padding:5px 13px 5px 10px}
.allday b::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--c)}
.lane{display:grid;grid-template-columns:96px minmax(0,1fr);align-items:center}
.lane b{font-weight:600}
.track{position:relative;height:50px;border-radius:12px}
.ev{position:absolute;top:0;bottom:0;border-radius:10px;color:#FCF8F1;font-size:13px;padding:0 10px;display:flex;align-items:center;white-space:nowrap;overflow:hidden;min-width:10px}
.nowline{position:absolute;top:-6px;bottom:-6px;width:2px;background:var(--clay);border-radius:1px}
.hours{display:grid;grid-template-columns:96px minmax(0,1fr);font-size:13px;color:var(--mute);margin-bottom:8px}
.hours i{display:block}.hours div{position:relative;height:16px}.hours span{position:absolute;transform:translateX(-50%)}
.cards4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}
.sc{border-radius:24px;padding:18px 22px;background:rgba(252,248,241,.75);border:1px solid var(--line)}
.sc .big{font-family:var(--serif);font-size:36px;line-height:1.02;margin-top:6px}
.sc .sub{font-size:15px;color:var(--mute2);margin-top:6px;line-height:1.4}
.dark-s{color:#F3EDE3}
.dark-s .glass,.dark-s .sc{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.1)}
.dark-s .sc .sub{color:#C7CEE3}
.bigplants{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:14px;align-items:end}
.bp{display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}
.bp .bar{width:22px;height:300px;border-radius:9px;background:rgba(94,138,90,.14);position:relative;overflow:hidden}
.bp .bar i{position:absolute;left:0;right:0;bottom:0;background:var(--green);border-radius:9px}
.bp .bar u{position:absolute;left:-4px;right:-4px;height:2px;background:#E39B4B}
.bp.dry .bar i{background:#E39B4B}
.bp b{font-size:15px}.bp span{font-size:13px;color:var(--mute)}
.bigshelf{display:flex;gap:8px;align-items:flex-end;justify-content:center;border-bottom:4px solid #6B4A3A;padding:0 20px}
.bigshelf svg{width:34px;height:118px}

/* ---------- Moments ---------- */
.mom{position:absolute;inset:0;display:flex;flex-direction:column;animation:fade .45s ease;z-index:5}
.mom.navy{background:#17213A;color:#F3EDE3}
.mom.paper{background:#F4E9DA}
.mom.storm{background:#20262E;color:#EEF0F2}
.mom.ring{background:radial-gradient(ellipse at 30% 20%,#26305A 0%,#1B2240 45%,#121730 100%);color:#E9E6F2}
.mpad{flex:1;min-height:0;padding:72px 56px 30px;display:flex;flex-direction:column;gap:20px}
.mbar{display:flex;align-items:center;gap:14px}
.mbar .grow{flex:1;font-size:16px;opacity:.85}
.pill{font:600 17px var(--sans);border:0;border-radius:999px;padding:0 28px;min-height:56px}
.pill.sun{background:var(--sun);color:#17213A}
.pill.ink{background:var(--ink);color:#FCF8F1}
.pill.ghost{background:transparent;border:1px solid currentColor;opacity:.85;font-weight:500}
.cnt{width:220px;height:220px;flex:none;position:relative;display:flex;align-items:center;justify-content:center}
.cnt svg{position:absolute;inset:0}
.cnt b{font-family:var(--serif);font-weight:400;font-size:84px;line-height:.9;display:block;text-align:center}
.cnt span{font-size:15px;opacity:.8;display:block;text-align:center}
.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.mcard{border-radius:26px;padding:20px 24px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
.mcard .big{font-family:var(--serif);font-size:36px;line-height:1.05;margin-top:8px}
.mcard .sub{font-size:16px;opacity:.8;margin-top:6px;line-height:1.5}
.paper .mcard{background:var(--card);border-color:var(--line)}
.camwrap{position:relative;border-radius:22px;overflow:hidden;background:#20263A;flex:1;min-height:0}
.camwrap img{width:100%;height:100%;object-fit:cover;display:block}
.camtag{position:absolute;left:16px;top:14px;font-size:13px;display:flex;gap:8px;align-items:center;background:rgba(0,0,0,.35);padding:4px 10px;border-radius:999px}
.camtag i{width:8px;height:8px;border-radius:50%;background:#E0645A}

/* ---------- Sheets (Energy, Pik's notes) ---------- */
.scrim{position:absolute;inset:0;background:rgba(42,34,27,.35);z-index:8;animation:fade .3s}
.sheet{position:absolute;left:40px;right:40px;bottom:0;top:70px;background:var(--card);border-radius:30px 30px 0 0;z-index:9;padding:26px 34px;display:flex;flex-direction:column;gap:16px;animation:up .35s ease;overflow:hidden}
@keyframes up{from{transform:translateY(100%)}to{transform:none}}
.sheet.darkx{background:#1F2A2E;color:#F3EDE3}
.shtop{display:flex;align-items:center;gap:14px}
.shtop h2{font-family:var(--serif);font-weight:400;font-size:40px;margin:0;flex:1}
.done{min-height:48px;padding:0 22px;border-radius:999px;border:1px solid currentColor;background:transparent;opacity:.85}
.rule{display:flex;align-items:center;gap:12px;padding:12px 0;border-top:1px solid var(--line2)}
.rule .rw{flex:1;font-size:17px}
.rule small{display:block;font-size:13px;color:var(--mute)}
.bars{display:flex;flex-direction:column;gap:8px}
.lbar{display:grid;grid-template-columns:110px minmax(0,1fr) 54px;gap:10px;align-items:center;font-size:14px}
.lbar .tk{height:10px;border-radius:5px;background:var(--line2);position:relative}
.lbar .tk i{position:absolute;top:0;bottom:0;border-radius:5px}
.vbub{position:absolute;left:50%;bottom:112px;transform:translateX(-50%);width:720px;max-width:calc(100% - 80px);background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:26px;padding:16px 22px;z-index:7;box-shadow:0 30px 60px -20px rgba(0,0,0,.35);display:flex;flex-direction:column;gap:6px;animation:fade .3s}
.vbub.inline{position:static;transform:none;width:auto;max-width:none;box-shadow:none;animation:none}.vbub.inline .line{font-size:22px}
.vbub .who{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--clay);font-weight:600;display:flex;justify-content:space-between}
.vbub .q{font-size:14px;color:var(--mute2)}
.vbub .line{font-family:var(--serif);font-size:26px;line-height:1.15}
.mexit{position:absolute;top:18px;right:22px;z-index:8;min-height:44px;padding:0 18px;border-radius:999px;border:1px solid rgba(42,34,27,.25);background:rgba(252,248,241,.85);color:var(--ink);font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px}
.mexit span{font-size:20px;line-height:1}
.mexit.light{background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.35)}
.toast{position:absolute;left:50%;top:22px;transform:translateX(-50%);background:var(--ink);color:#FCF8F1;padding:12px 22px;border-radius:999px;font-size:15px;z-index:20;animation:fade .3s}

/* ---------- Illustrated pieces ---------- */
.tile.scene,.tile.photo,.tile.wall{position:relative;padding:0;border:0}
.tile.scene{background:#0F1720}
.tile.scene svg{position:absolute;inset:0}
.sov{position:absolute;left:0;right:0;top:0;padding:14px 16px 26px;background:linear-gradient(180deg,rgba(10,14,22,.62),rgba(10,14,22,0));color:#fff}
.sov .eb{color:rgba(255,255,255,.8)}
.sov .big{font-family:var(--serif);font-size:26px;line-height:1.02;color:#fff}
.sov .sub{font-size:12.5px;color:rgba(255,255,255,.86);margin-top:2px}
.sov.low{top:auto;bottom:0;padding:26px 16px 13px;background:linear-gradient(0deg,rgba(18,26,16,.78),rgba(18,26,16,0))}
.tile.photo{background:#3F5A38}
.tile.photo .hero{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:kb 24s ease-in-out infinite alternate}
@keyframes kb{from{transform:scale(1.02)}to{transform:scale(1.12) translate(-2%,-2%)}}
.pshade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.25),rgba(0,0,0,0) 40%)}
.prow{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:3px;justify-content:space-between}
.pring{position:relative;flex:none;border-radius:50%}
.pring img,.pring .noimg{position:absolute;border-radius:50%;object-fit:cover;background:#5E8A5A;display:block}
.pring svg{position:absolute;inset:0}
.pring.dry{animation:thirst 2.2s ease-in-out infinite}
@keyframes thirst{0%,100%{opacity:1}50%{opacity:.62}}
.pring .drop{position:absolute;right:-2px;top:-2px;width:22px;height:22px;border-radius:50%;background:#E3893B;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.25)}
.prow .pring .drop{width:14px;height:14px;right:-3px;top:-3px}.prow .pring .drop svg{width:9px;height:9px}
.rlab{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:8px;width:112px;text-align:center;font-size:12px;line-height:1.25;color:var(--mute)}
.rlab b{display:block;font-size:13px;color:var(--ink)}
.ringgrid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;justify-items:center;padding-bottom:44px}
.thumbs{display:flex;gap:10px;overflow:hidden}
.thumb{width:78px;flex:none;text-align:center;font-size:11px;color:var(--mute2)}
.thumb img{width:78px;height:78px;border-radius:16px;object-fit:cover;display:block;margin-bottom:4px}
.mosaic{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
.thumb.big{width:auto;font-size:13px}.thumb.big img{width:100%;height:auto;aspect-ratio:1;border-radius:20px}
.thumb span{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.wall{background:linear-gradient(180deg,#3B2418,#24150F);color:#F5ECE4;padding:10px 10px 12px;display:flex;flex-direction:column;gap:8px}
.minirack{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;flex:1;min-height:0}
.minirack .niche{height:auto!important;min-height:0;flex:1}
.tile.etile.mini{padding:12px 14px 0;gap:6px;background:radial-gradient(130% 90% at 85% -10%,#2B3F5E 0%,#15213A 50%,#0C1320 100%)}
.ehero{display:flex;align-items:center;justify-content:space-between;gap:8px}
.enow{display:flex;align-items:center;gap:8px;min-width:0}
.enow b{font-family:var(--serif);font-weight:400;font-size:36px;line-height:1;color:#fff;white-space:nowrap}.enow b small{font-family:var(--sans);font-size:13px;color:#C9D3DE}
.enow span{font-size:11.5px;line-height:1.3;color:#9FB0C2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ebat{display:flex;align-items:center;gap:5px;flex:none;font-size:12px;font-weight:700;color:#A8E6A0}
.mflow{display:flex;align-items:center;gap:6px}
.mflow .mf svg{width:15px!important;height:15px!important;flex:none}
.mf{display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;color:#7F8EA0;padding:3px 8px;border-radius:99px;background:rgba(255,255,255,.05);white-space:nowrap}
.mf.k-home{padding:4px 7px;color:#F3EDE3;background:rgba(255,255,255,.12)}
.mf.k-sun.on{color:#FFC861;background:rgba(255,200,97,.12)}.mf.k-grid.on{color:#8FC2F0;background:rgba(143,194,240,.12)}
.ml{flex:1;height:2px;border-radius:2px;background:rgba(255,255,255,.1);position:relative;overflow:hidden;min-width:14px}
.ml.on::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(90deg,var(--mc) 0 6px,transparent 6px 12px);animation:mlf 1.1s linear infinite}
.ml.k-sun{--mc:#FFC861}.ml.k-grid{--mc:#8FC2F0}.ml.in::after{animation-direction:reverse}
@keyframes mlf{from{background-position:0 0}to{background-position:12px 0}}
.echart.mini{flex:1;min-height:36px;margin:0 -14px}
.eaxis{position:relative;height:16px;margin:0 -14px}
.esun{font-style:normal}
.estats{display:none;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}
.estats span{display:flex;flex-direction:column;gap:2px;font-size:11.5px;color:#A9B8C9;line-height:1.2;padding:9px 10px;border-radius:12px;background:rgba(255,255,255,.06);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.estats b small{font-family:var(--sans);font-size:10.5px;color:#9FB0C2}
.estats b{font-family:var(--serif);font-weight:400;font-size:21px;color:#fff;line-height:1.05}
.eaxis span{position:absolute;top:1px;transform:translateX(-50%);font-size:10px;color:#6F7F93;letter-spacing:.3px}
.eaxis span:first-child{transform:none;left:max(16px,var(--x0,0px))!important}
@media (prefers-reduced-motion: reduce){.ml.on::after{animation:none}}
.ehead{display:flex;justify-content:space-between;align-items:center;gap:6px}
.epill{font-size:10.5px;font-weight:700;letter-spacing:.3px;color:#0C1320;background:#8FC2F0;padding:3px 8px;border-radius:99px;white-space:nowrap}
.epill.sun{background:#FFC861}.epill.bat{background:#8EDB9A}
.olbl{font-size:10.5px;letter-spacing:1.1px;text-transform:uppercase;font-weight:600;color:#BFD6EA;margin-top:6px}
.ochk{display:flex;flex-wrap:wrap;gap:5px;min-height:0;overflow:hidden}
.ock{display:inline-flex;align-items:center;gap:6px;border:0;background:rgba(255,255,255,.1);border-radius:99px;padding:5px 10px 5px 6px;color:#F2F6FA;text-align:left;font-size:12.5px;line-height:1.2;white-space:nowrap}
.ock .box{width:16px;height:16px;flex:none;border-radius:50%;border:2px solid #BFD6EA;position:relative}
.ock.on{background:rgba(255,255,255,.04)}.ock.on .otx{text-decoration:line-through;opacity:.6}
.ock.on .box{background:#8FC2F0;border-color:#8FC2F0}.ock.on .box::after{content:"";position:absolute;left:3.5px;top:0.5px;width:4px;height:8px;border:solid #1A2B3E;border-width:0 2.2px 2.2px 0;transform:rotate(45deg)}
.whrs{position:relative;display:flex;justify-content:space-between;margin-top:8px;padding-top:7px;border-top:1px solid rgba(20,36,58,.16);font-size:14px;font-weight:600}
.whrs span{display:flex;flex-direction:column;align-items:center;gap:1px}.whrs small{font-size:10.5px;font-weight:500;opacity:.75}
.tile.wtile.dark .whrs,.tile.wtile.rain .whrs{border-top-color:rgba(255,255,255,.22)}
.tile.itile.heat::after,.tile.itile.cool::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;animation:iglow 3.2s ease-in-out infinite alternate}
.tile.itile.heat::after{box-shadow:inset 0 0 38px 6px rgba(240,120,60,.55)}
.tile.itile.cool::after{box-shadow:inset 0 0 38px 6px rgba(110,170,230,.55)}
@keyframes iglow{from{opacity:.4}to{opacity:1}}
@media (prefers-reduced-motion: reduce){.tile.itile.heat::after,.tile.itile.cool::after{animation:none}}
.mtile.idle .mmeta{margin-top:6px}
.mtile.idle.hasart .mfull{filter:saturate(.8) brightness(.8)}
.magain .mplay svg,.mctl .rb svg{width:11px!important;height:12px!important}
.mctl .rb.big svg{width:16px!important;height:16px!important}
.mrow2{display:flex;align-items:center;gap:12px}
.mrow2 .mtxt{display:flex;flex-direction:column;min-width:0;flex:1}.mrow2 .mtitle{display:-webkit-box}.mrow2 .msub{display:block}
.mrec{flex:none;width:58px;height:58px;filter:drop-shadow(0 8px 16px rgba(0,0,0,.5))}.mrec svg{width:100%!important;height:100%!important;display:block}
.mart2{position:relative;flex:none;width:56px;height:56px;margin-right:18px}
.mart2 .mrec{position:absolute;width:92%;height:92%;top:4%;left:36%;filter:drop-shadow(0 6px 12px rgba(0,0,0,.45))}
.mcov{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:8px;box-shadow:0 10px 24px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.08)}
.mtype{display:flex;flex-direction:column;justify-content:flex-end;gap:2px;padding:7px;text-align:left;overflow:hidden;background:linear-gradient(160deg,hsl(var(--mh,280) 62% 62%) 0%,hsl(var(--mh,280) 55% 38%) 100%)}
.mtype b{font-family:var(--serif);font-weight:400;font-size:9px;line-height:1.02;color:#fff;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.mtype i{font-style:normal;font-size:5px;letter-spacing:.6px;text-transform:uppercase;color:rgba(255,255,255,.8);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.mtile.idle.hasart .mfull{filter:blur(28px) saturate(1.25) brightness(.5);transform:scale(1.35)}
.mtile.idle.noart{background:radial-gradient(120% 90% at 20% 10%,hsl(var(--mh,280) 32% 30%) 0%,hsl(var(--mh,280) 28% 15%) 55%,#120F17 100%)}
.midle{position:relative;display:flex;flex-direction:column;gap:8px;margin-top:auto}
.magain{display:inline-flex;align-items:center;gap:10px;align-self:flex-start;border:0;border-radius:99px;background:#fff;color:#221A33;font-weight:700;font-size:14px;padding:4px 18px 4px 4px;box-shadow:0 6px 16px rgba(0,0,0,.3)}
.magain .mplay{width:34px;height:34px;border-radius:50%;background:#2A1F3D;color:#fff;display:grid;place-items:center;padding-left:2px;flex:none}
.wcell{display:flex;flex-direction:column;gap:5px;min-width:0;min-height:0}
.wtag{text-align:center;line-height:1.15;min-width:0;padding:0 1px}
.wtag b{display:block;font-family:var(--serif);font-weight:400;font-size:14px;color:#F7E9DF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wtag span{display:block;font-size:10.5px;color:#CDB6AE;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wtag.red b::before,.wtag.rose b::before,.wtag.white b::before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:4px;vertical-align:2px;background:#9B2C3E}
.wtag.rose b::before{background:#E7A08B}.wtag.white b::before{background:#E3D28E}
.wtxt .eb{color:#E2A6A0}.wtxt .sub{color:#D8C6C1;font-size:12.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.niche{position:relative;border:0;padding:6px 4px 4px;border-radius:10px;overflow:hidden;background:radial-gradient(ellipse at 50% 18%,#FFF4E2 0%,#F1DEC2 55%,#C9A983 100%);box-shadow:inset 0 0 0 2px rgba(60,34,20,.55),inset 0 -10px 18px rgba(80,45,20,.25);display:flex;align-items:flex-end;justify-content:center}
.niche img{height:88%;width:100%;object-fit:contain;object-position:50% 100%;mix-blend-mode:multiply;filter:saturate(1.05) contrast(1.05);position:relative;z-index:1}
.niche .nart{display:flex;align-items:flex-end;justify-content:center;height:88%;width:100%;position:relative;z-index:1}
.niche .nart svg{height:100%;width:auto;max-width:100%;filter:drop-shadow(0 4px 4px rgba(0,0,0,.25))}
.niche .nlight{position:absolute;left:15%;right:15%;top:0;height:8px;border-radius:0 0 50% 50%;background:rgba(255,236,190,.9);filter:blur(3px)}
.niche .ncount{position:absolute;right:5px;top:5px;z-index:2;background:#5A1626;color:#FCF8F1;font-size:11px;font-weight:600;border-radius:999px;padding:2px 7px}
.niche.hot{box-shadow:inset 0 0 0 2px #F0B25E,0 0 18px rgba(240,178,94,.55)}
.winestory{flex-direction:row;gap:44px;align-items:stretch}
.wfeat{width:380px;flex:none;display:flex;flex-direction:column;gap:12px}
.wwin{align-self:flex-start;font-size:14px;font-weight:600;color:#2B1A12;background:#F0B25E;border-radius:99px;padding:4px 12px}
.wglow{display:flex;align-items:center;gap:10px;margin-top:14px;font-size:15px;color:#E9D5C8}
.wglow i{width:16px;height:16px;border-radius:5px;border:2px solid #F0B25E;box-shadow:0 0 10px rgba(240,178,94,.7)}
.wbig .niche{width:100%;border-radius:22px;padding:18px 18px 10px}
.wmeta{font-size:16px;color:#D8C6C1;line-height:1.5}.wmeta b{color:#fff;font-weight:600}
.wright{flex:1;min-width:0;display:flex;flex-direction:column;gap:16px}
.rack{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:12px;padding:16px;border-radius:22px;background:linear-gradient(180deg,#5A3726,#3A2218);box-shadow:inset 0 2px 0 rgba(255,255,255,.08),0 30px 60px -30px rgba(0,0,0,.6)}
.scenestory{position:relative;padding:0!important}
.amb.over .sfoot{position:absolute;left:0;right:0;bottom:0;z-index:2;color:#fff!important;background:linear-gradient(0deg,rgba(8,12,20,.5),rgba(8,12,20,0))}
.scenebg{position:absolute;inset:0}
.sceneov{position:relative;z-index:1;display:flex;flex-direction:column;gap:12px;padding:46px 60px 0;max-width:720px;height:100%}
.scenestory .sceneov{background:linear-gradient(90deg,rgba(8,12,20,.6),rgba(8,12,20,.25) 70%,rgba(8,12,20,0));max-width:none;width:52%}
.chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}
.echip{background:rgba(255,255,255,.16);backdrop-filter:blur(6px);color:#fff;border-radius:999px;padding:8px 16px;font-size:15px}
.echip b{font-family:var(--serif);font-weight:400;font-size:22px;margin-right:4px}
@media (prefers-reduced-motion: reduce){.tile.photo .hero,.pring.dry{animation:none!important}}

/* ---------- Phone ---------- */
.root.phone{width:auto;height:auto;overflow:visible;background:var(--cream);min-height:100vh}
.phonewrap{display:flex;flex-direction:column;gap:12px;padding:14px 12px 24px;max-width:760px;margin:0 auto}
.ph-top{display:flex;align-items:center;gap:12px}
.ph-clock{font-family:var(--serif);font-size:40px;line-height:1}.ph-clock span{font-family:var(--sans);font-size:14px;color:var(--mute)}
.ph-bub .line{font-size:20px}
.ph-us{grid-column:auto}
.phone .us{display:grid;grid-template-columns:1fr;gap:8px}
@media (min-width:560px){.phone .us{grid-template-columns:1fr 1fr}}
.phone .person{padding:11px 14px}.phone .av{width:40px;height:40px}
.ph-row{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0 -12px;padding:0 12px 4px;scrollbar-width:none;overscroll-behavior-x:contain}
.ph-row::-webkit-scrollbar{display:none}
.ph-card{flex:none;width:min(78vw,340px);height:200px;scroll-snap-align:start;display:flex}
.ph-lbl{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;color:var(--mute);font-weight:600;margin:4px 2px -4px}
.ph-mini{flex:none;width:min(58vw,240px);height:164px;scroll-snap-align:start;display:flex;overflow:hidden;border-radius:20px}
.ph-mini>.zw{zoom:.8;width:100%;height:100%;flex:none;display:flex}
.ph-mini>.zw>*{flex:1;width:100%;height:100%}
/* the phone row stretches every svg to fill its box: keep the weather art up in its corner, clear of the words */
.ph-mini .wtile .wart{width:50%!important;height:52%!important;top:4px;right:6px;left:auto}
/* playing music on the phone: one line of title so the controls fit */
.ph-mini .tile.mtile:not(.idle) .mshade{background:linear-gradient(180deg,rgba(16,12,24,.62) 0%,rgba(16,12,24,.5) 45%,rgba(16,12,24,.9) 100%)}.ph-mini .tile.mtile:not(.idle){padding:12px 14px;gap:2px}.ph-mini .tile.mtile:not(.idle) .mtitle{-webkit-line-clamp:1;font-size:22px}.ph-mini .tile.mtile:not(.idle) .mctl{margin-top:2px}
.tile.wtile{position:relative;border:0;color:#14243A;text-align:left;justify-content:flex-end;gap:2px;overflow:hidden;background:linear-gradient(180deg,#8EC0E6 0%,#C9E2F3 100%)}
.tile.wtile.cloud{background:linear-gradient(180deg,#9AA9B8 0%,#D3DCE4 100%)}
.tile.wtile.rain{background:linear-gradient(180deg,#5D6F82 0%,#93A3B3 100%);color:#F2F6FA}
.tile.wtile.snow{background:linear-gradient(180deg,#B9C8D8 0%,#EEF3F8 100%)}
.tile.wtile.dark{background:linear-gradient(180deg,#141D33 0%,#2D3B5E 100%);color:#EEF1F8}
.wtile .wart{position:absolute;right:0;top:0;width:62%;height:auto}
.wtile .eb{position:relative;color:inherit;opacity:.75}
.wbig{position:relative;font-family:var(--serif);font-size:46px;line-height:1}
.wsub{position:relative;font-size:13px;opacity:.85;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ph-card>*{flex:1;width:100%;height:100%}
.ph-row{scroll-padding-inline:12px}
.ph-row:has(.ptile) .ph-card{height:292px}
.ph-card>.tile.ptile{padding:16px 18px 14px;gap:10px}
.ph-card .ptile .prows{justify-content:space-between}
.ph-card .ptile .prow2{grid-template-columns:18px minmax(0,1fr) 30% 34px;gap:8px;font-size:14px}
.phone .panel{padding:14px 16px}
.phone .row .n{display:none}
.phone .sheet{position:fixed;left:0;right:0;top:56px;bottom:0;border-radius:24px 24px 0 0;padding:20px;z-index:20}
.phone .sheet .shtop h2{font-size:28px}
.phone .scrim{position:fixed;z-index:19}
.phone .sheet [style*="grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr)"]{grid-template-columns:1fr!important;overflow:auto}
.phone .toast{position:fixed;top:70px}
.ban{border-radius:24px;padding:16px 18px;display:flex;flex-direction:column;gap:6px}
.ban .bk{font-size:12px;letter-spacing:1.5px;text-transform:uppercase;font-weight:600;opacity:.8}
.ban .bt{font-family:var(--serif);font-size:28px;line-height:1.08}
.ban .bs{font-size:14px;opacity:.85}
.ban .bb{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}
.ban .pill{min-height:44px;font-size:15px;padding:0 18px}
.ban.navy{background:#17213A;color:#F3EDE3}.ban.storm{background:#20262E;color:#EEF0F2}
.ban.ring{background:#1B2240;color:#E9E6F2}.ban.paper{background:var(--card);border:1px solid var(--line)}
.ban.paper .pill.ghost{color:var(--ink)}
.bimg{width:100%;border-radius:14px;margin-top:4px;cursor:pointer}
.lightsT{gap:8px}
.lgrid{display:grid;grid-template-columns:1fr 1fr;gap:6px;overflow:auto;min-height:0}
.lg{border:1px solid var(--line);background:transparent;border-radius:12px;padding:6px 10px;text-align:left;display:flex;justify-content:space-between;gap:6px;font-size:13px;min-height:40px;align-items:center}
.lg b{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lg span{color:var(--mute);font-size:12px;flex:none}
.lg.on{background:#FFF1D6;border-color:#F0B25E}

/* ---------- Energy (live chart) & plants (no photos) ---------- */
.tile.etile{position:relative;background:radial-gradient(120% 90% at 80% 0%,#22324A 0%,#121B2B 55%,#0C1320 100%);color:#F3EDE3;border:0;padding:13px 15px 0;gap:4px}
.tile.etile:not(.mini){padding-bottom:10px}.eaxis.wide{margin:2px -15px 0}
.estats.wide{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:8px 0 2px}.estats.wide span{padding:7px 8px;font-size:10.5px}.estats.wide b{font-size:19px}
.etop{display:flex;justify-content:space-between;gap:8px}
.etile .eb{color:#9FB0C4}
.enum{font-family:var(--serif);font-size:30px;line-height:1.02;color:#fff;white-space:nowrap}.enum small{font-family:var(--sans);font-size:12px;color:#C9D3DE}
.esub{font-size:12.5px;color:#C9D3DE;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.egauge{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;color:#A8E6A0;font-weight:600;flex:none}
.echart{flex:1;min-height:0;margin:0 -15px;position:relative}
.echw{position:relative;display:block;width:100%;height:100%}
/* the "now" dot sits over the chart as a real circle, so stretching the chart can't squash it */
.edot{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#FFF3CF;box-shadow:0 0 0 2px #FFB25A;pointer-events:none}
.edot::before{content:"";position:absolute;left:50%;top:50%;width:24px;height:24px;margin:-12px 0 0 -12px;border-radius:50%;background:#FFD27A;animation:edot 2.4s ease-in-out infinite}
.edot.big{width:11px;height:11px;margin:-5.5px 0 0 -5.5px}.edot.big::before{width:36px;height:36px;margin:-18px 0 0 -18px}
@keyframes edot{0%,100%{transform:scale(.4);opacity:.55}50%{transform:scale(1);opacity:0}}
@media (prefers-reduced-motion: reduce){.edot::before{animation:none;opacity:.25}}
.mtile.idle .magain{min-height:0}
.ebig{display:flex;flex-direction:column;gap:16px;height:100%;min-height:0;color:#F3EDE3}
.ebhead{display:flex;align-items:flex-start;gap:16px}
.ebchart{flex:1;min-height:180px;position:relative;background:linear-gradient(180deg,rgba(255,255,255,.04),rgba(255,255,255,0));border:1px solid rgba(255,255,255,.07);border-radius:22px;padding:14px 8px 4px}
.elegend{position:absolute;right:52px;top:12px;display:flex;gap:14px;font-size:12px;color:#C9D3DE}
.elegend i{display:inline-block;width:14px;height:3px;border-radius:2px;margin-right:6px;vertical-align:middle}
.elegend i.ghost{background:repeating-linear-gradient(90deg,rgba(255,200,97,.6) 0 2px,transparent 2px 5px)}
.elegend i.dash{background:repeating-linear-gradient(90deg,#DDE7F3 0 4px,transparent 4px 7px)}
.flowrow{display:flex;align-items:center;gap:0}
.fnode{display:flex;align-items:center;gap:10px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:18px;padding:10px 14px;flex:none}
.fnode .fi{width:40px;height:40px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none}
.fnode.fn-sun .fi{background:rgba(255,200,97,.16);color:#FFC861}.fnode.fn-home .fi{background:rgba(255,255,255,.1);color:#F3EDE3}
.fnode.fn-bat .fi{background:rgba(142,219,154,.16);color:#8EDB9A}.fnode.fn-grid .fi{background:rgba(143,194,240,.16);color:#8FC2F0}
.fk{display:block;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#9FB0C4}
.fnode b{display:block;font-family:var(--serif);font-weight:400;font-size:24px;line-height:1.05;color:#fff}
.fs2{display:block;font-size:12px;color:#C9D3DE}
.flink{flex:1;min-width:24px;height:3px;border-radius:2px;margin:0 8px;background:rgba(255,255,255,.12);position:relative;overflow:hidden}
.flink.on{background:linear-gradient(90deg,transparent 0 30%,var(--fc) 30% 45%,transparent 45% 100%);background-size:60px 3px;animation:flowx 1.1s linear infinite;box-shadow:0 0 8px var(--fc)}
.flink.on.rev{animation-direction:reverse}
@keyframes flowx{from{background-position:0 0}to{background-position:60px 0}}
.sheet.esheet{padding:26px 34px}
.tile.ptile{position:relative;gap:8px;padding:13px 16px;cursor:pointer;border:0;color:#EAF3E4;background:radial-gradient(120% 100% at 100% 100%,#3E6B3C 0%,#22402A 45%,#152A1C 100%)}
.leaves{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.ptile .prows{position:relative}
.prows{display:flex;flex-direction:column;gap:clamp(4px,1.4cqh,12px);flex:1;justify-content:center;min-height:0}
.prow2{display:grid;grid-template-columns:16px minmax(0,1fr) minmax(56px,36%) 32px;align-items:center;gap:8px;font-size:13px;line-height:18px}
.pfoot{position:relative;display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:8px;border-top:1px solid rgba(234,243,228,.12);font-size:12px;color:#BFD8B4;min-height:30px}
.pfoot span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pwater{flex:none;display:inline-flex;align-items:center;gap:5px;border:0;border-radius:99px;background:#FFB27A;color:#2B1A12;font-size:12.5px;font-weight:700;padding:5px 12px 5px 9px}.pwater svg{width:12px;height:12px}
.prow2 .pn{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:#EAF3E4}
.prow2 .pb{position:relative;height:7px;border-radius:4px;background:rgba(255,255,255,.12)}
.prow2 .pb i{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:linear-gradient(90deg,#6FB36A,#A8D99A)}
.prow2 .pb u{position:absolute;top:-3px;bottom:-3px;width:2px;background:#FFB27A;border-radius:1px}
.prow2 b{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.prow2.dry .pn,.prow2.dry b{color:#FFB27A;font-weight:600}.prow2.dry .pb i{background:linear-gradient(90deg,#E3893B,#FFB27A);box-shadow:0 0 8px rgba(255,178,122,.6)}
.gring{position:relative;flex:none}
.gring svg{display:block}
.gring .gicon{position:absolute;inset:0;display:flex;align-items:center;justify-content:center}
.gring.dry{animation:thirst 2.2s ease-in-out infinite;border-radius:50%}
.gcell{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.gcell b{font-size:13px;line-height:1.2}.gcell span{font-family:var(--serif);font-size:24px;line-height:1}.gcell span.hot{color:#C2671F}
.ringgrid{padding-bottom:0}
.bigpct{font-family:var(--serif);font-size:56px;line-height:1}.bigpct small{font-family:var(--sans);font-size:14px;color:var(--mute)}
.plantstory{flex-direction:row;gap:52px;align-items:stretch;padding-bottom:72px}
.pfocus{width:400px;flex:none;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;text-align:center}
.pfsub{font-size:18px;line-height:1.4;color:var(--mute2);margin-top:8px;max-width:360px}
.pright{flex:1;min-width:0;display:flex;flex-direction:column;gap:22px}
.pgrid{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:14px}
.pcard{display:flex;align-items:center;gap:18px;background:rgba(252,248,241,.62);border:1px solid rgba(94,138,90,.18);border-radius:22px;padding:12px 20px;min-height:0;backdrop-filter:blur(6px)}
.pcard.dry{background:rgba(255,236,214,.8);border-color:rgba(227,137,59,.45)}
.pcard.soon{border-color:rgba(227,137,59,.3)}
.pcmain{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}
.pchead{display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.pchead b{font-size:18px}.pcpct{font-family:var(--serif);font-size:30px;line-height:1}
.pcard.dry .pcpct,.pcard.dry .pcstat{color:#C2671F}
.pcsub{font-size:13px;color:var(--mute2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pkey .pcsub{white-space:normal;line-height:1.4}
.mbar{position:relative;height:8px;border-radius:99px;background:rgba(94,138,90,.15);margin-top:2px}
.mbar i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#8DB37F,#4F7D4B)}
.pcard.dry .mbar i{background:linear-gradient(90deg,#F0B25E,#E3893B)}
.mbar em{position:absolute;top:-4px;bottom:-4px;width:2px;margin-left:-1px;background:#C2671F;border-radius:2px}
.pcstat{font-size:13px;font-weight:600;color:var(--green)}
.namechips{display:flex;flex-wrap:wrap;gap:6px}.namechips span{background:var(--card);border:1px solid var(--line);border-radius:999px;padding:5px 12px;font-size:13px}

/* ---------- Inside & music ---------- */
.tile.itile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:space-between;gap:2px;padding:11px 10px 12px;border:0;color:#F3EDE3;background:radial-gradient(110% 90% at 50% 45%,#2C3344 0%,#1B2130 55%,#121722 100%)}
.itile .eb{color:#AEB7C8}.itile .isub{color:#C9D0DC}.itile .dialnum{color:#fff}
.tile.itile.heat{background:radial-gradient(110% 90% at 50% 45%,#5A2E1C 0%,#2E1C16 50%,#17110F 100%)}
.tile.itile.cool{background:radial-gradient(110% 90% at 50% 45%,#1E3A55 0%,#152536 50%,#0F1824 100%)}
.itile .eb{align-self:flex-start;margin-left:4px}
.dialrow{display:flex;align-items:center;justify-content:center;gap:2px}
.nudge{width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);font-size:20px;line-height:1;color:#fff;padding:0;flex:none}
.dialbtn{position:relative;border:0;background:none;padding:0;width:118px;height:118px;flex:none}
.dialbtn svg{position:absolute;inset:0}
.dialnum{position:absolute;left:0;right:0;top:37px;text-align:center;font-family:var(--serif);font-size:40px;line-height:1}
.itext{min-width:0;align-self:start;padding-top:4px}
.isub{font-size:12.5px;color:var(--mute2);line-height:1.3;text-align:center;white-space:nowrap}
.bulbs{grid-column:1 / -1;display:flex;align-items:center;gap:5px;margin-top:6px}
.bulbs span{margin-left:auto;font-size:12px;color:var(--mute2);white-space:nowrap}
.bulb{width:22px;height:22px;border-radius:50%;border:1px solid rgba(42,34,27,.15);background:rgba(255,255,255,.6);padding:0;display:flex;align-items:center;justify-content:center}
.bulb i{display:block;width:8px;height:8px;border-radius:50%;background:#CDBFAE}
.bulb.on{background:#FFF1D2;border-color:#F0B25E;box-shadow:0 0 10px rgba(240,178,94,.75)}.bulb.on i{background:#F0B25E}
.tile.mtile{position:relative;border:0;color:#F5EFF8;background:radial-gradient(130% 100% at 100% 0%,#3B2A55 0%,#221A33 55%,#16111F 100%);padding:14px 16px;gap:4px;overflow:hidden}
.mtile .eb{color:#E2D3F2;position:relative}
.mfull{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.02)}
.mtile.playing .mfull{animation:kb 30s ease-in-out infinite alternate}
.mshade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(16,12,24,.55) 0%,rgba(16,12,24,.05) 30%,rgba(16,12,24,.55) 58%,rgba(16,12,24,.92) 100%)}
.mvinyl{position:absolute;width:150px;height:150px;right:-38px;top:-34px;opacity:.95;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45))}
.mtile.playing .mvinyl{animation:spin 3.2s linear infinite}
.mhead{position:relative;display:flex;align-items:center;justify-content:space-between;height:22px}
.mmeta{position:relative;margin-top:auto;border:0;background:none;padding:0;text-align:left;color:inherit;min-width:0}
.mtitle{position:relative;font-family:var(--serif);font-size:24px;line-height:1.05;color:#fff;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 1px 10px rgba(0,0,0,.35)}
.msub{position:relative;font-size:13px;color:#E6DCF0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px}
.msub.wrap{white-space:normal}
.mprog{position:relative;margin-top:6px}
.mbar2{position:relative;height:4px;border-radius:2px;background:rgba(255,255,255,.22)}.mbar2 i{position:absolute;left:0;top:0;bottom:0;border-radius:2px;background:#fff}
.mtimes{display:flex;justify-content:space-between;font-size:11px;color:#D9CDE8;margin-top:3px;font-variant-numeric:tabular-nums}
.mctl{position:relative;display:flex;align-items:center;justify-content:center;gap:14px;margin-top:4px}
.mtile .rb{width:40px;height:40px;border:0;background:rgba(255,255,255,.14);color:#fff}
.mtile .rb.ink.big{width:52px;height:52px;background:#fff;color:#221A33}
@keyframes spin{to{transform:rotate(360deg)}}
.eq{display:flex;align-items:flex-end;gap:3px;height:22px}
.eq i{display:block;width:4px;border-radius:2px;background:#E7B8F0;animation:eq 1s ease-in-out infinite}
.eq i:nth-child(2){animation-delay:-.3s}.eq i:nth-child(3){animation-delay:-.6s}.eq i:nth-child(4){animation-delay:-.15s}
@keyframes eq{0%,100%{height:5px}50%{height:22px}}
.mpicks{position:relative;display:flex;flex-wrap:wrap;gap:6px;height:30px;overflow:hidden}
.mpick{flex:none;height:30px;border-radius:99px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#F5EFF8;font-size:12.5px;font-weight:600;padding:0 12px;white-space:nowrap}
.mpick:active{background:rgba(231,184,240,.3)}
.mctl{position:relative;display:flex;gap:6px;margin-top:6px}
.mtile .rb{width:36px;height:36px;border-color:rgba(255,255,255,.3);color:#fff}.mtile .rb.ink{background:#fff;color:#221A33;border-color:#fff}
@media (prefers-reduced-motion: reduce){.eq i,.mtile.playing .mvinyl,.mtile.playing .mfull{animation:none!important}}

/* ---------- Smoker & timers ---------- */
.tile.stile{position:relative;border:0;color:#F5ECE4;background:radial-gradient(120% 90% at 50% 120%,#7A2E12 0%,#3A1A10 40%,#1A110D 75%,#120C0A 100%);padding:12px 14px;gap:6px}
.wisps{position:absolute;inset:0;width:100%;height:100%;opacity:.5;pointer-events:none}
.wisp{opacity:0;stroke-opacity:.12;filter:blur(3px);animation:rise 7s ease-in infinite}
.wisp.w1{animation-delay:-2.3s}.wisp.w2{animation-delay:-4.6s}
@keyframes rise{0%{opacity:0;transform:translateY(30px)}25%{opacity:1}100%{opacity:0;transform:translateY(-40px)}}
.shead2{position:relative;display:flex;justify-content:space-between;align-items:baseline;gap:6px}.shead2 .eb{white-space:nowrap;flex:none}
.stile .eb{color:#F2B27A}
.pit{font-size:12px;color:#F5ECE4;background:rgba(255,255,255,.1);border-radius:999px;padding:2px 8px;white-space:nowrap}.pit small{color:#D9CBBE}
.probes{position:relative;display:flex;flex-direction:column;gap:7px;flex:1;justify-content:center}
.pl{display:flex;justify-content:space-between;align-items:baseline;gap:6px}
.pl span{font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pl b{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1}
.pbar{height:5px;border-radius:3px;background:rgba(255,255,255,.12);margin-top:3px;overflow:hidden}
.pbar i{display:block;height:100%;border-radius:3px;background:linear-gradient(90deg,#F0B25E,#FF6B3D);box-shadow:0 0 8px rgba(255,107,61,.7)}
.pt{font-size:11px;color:#D9CBBE;margin-top:2px}
.probe.done .pl b,.probe.done .pt{color:#9FE0A0}.probe.done .pbar i{background:#7CCB86;box-shadow:none}
.tile.ttile{border:0;color:#F5ECE4;background:radial-gradient(120% 100% at 0% 0%,#3A2F25 0%,#221B16 60%,#17120E 100%);padding:12px 14px;gap:6px}
.ttile .eb{color:#E9C08C}
.trings{display:flex;flex-direction:column;gap:6px;flex:1;justify-content:center}
.tring{display:flex;align-items:center;gap:10px;border:0;background:none;color:inherit;padding:0;text-align:left;min-height:44px}
.tring svg{flex:none}
.tl{min-width:0}.tl b{display:block;font-family:var(--serif);font-weight:400;font-size:24px;line-height:1}.tl span{display:block;font-size:12.5px;color:#D9CBBE;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tring.rang svg{animation:thirst 1.2s ease-in-out infinite}.tring.rang b{color:#FF9C6B}
@media (prefers-reduced-motion: reduce){.wisp{animation:none!important;opacity:.6}}

/* ---------- Lights ---------- */
.tile.lightsT{border:0;color:#F5ECE4;background:radial-gradient(120% 100% at 0% 0%,#4A3A1E 0%,#2A2116 55%,#17120D 100%)}
.lightsT .eb{color:#F0C988}
.lhead{display:flex;justify-content:space-between;align-items:baseline;border:0;background:none;color:inherit;padding:0;width:100%;text-align:left;min-height:32px}
.lall{font-size:12.5px;color:#F0C988;font-weight:600}
.lightsT .lg{border-color:rgba(255,255,255,.14);background:rgba(255,255,255,.05);color:#F5ECE4}.lightsT .lg span{color:#CFC2B2}
.lightsT .lg.on{background:linear-gradient(90deg,rgba(240,178,94,.34),rgba(240,178,94,.14));border-color:transparent;box-shadow:0 0 14px rgba(240,178,94,.2)}
.lightsT .lg:not(.on) b{color:#B3A595;font-weight:500}
.lcnt{display:inline-flex;align-items:center;gap:3px;flex:none;font-size:12.5px;font-weight:700;color:#FFD9A0}.lightsT .lcnt svg{width:12px!important;height:12px!important;flex:none}
.lightsT.col .lgrid{display:flex;flex-flow:column wrap;overflow:hidden;gap:5px 24px;flex:1;min-height:0;align-content:flex-start}.lightsT.col .lg{width:100%;flex:none}.lightsT.col .lg{min-height:29px;padding:3px 10px}.lightsT.col .lhead{min-height:24px}
.lsheet{gap:10px}
.lsheet .shtop{gap:10px}
.lrooms{overflow-y:auto;min-height:0;flex:1;display:flex;flex-direction:column;gap:18px;padding-bottom:20px}
.lroom{display:flex;flex-direction:column;gap:6px}
.lrh{display:flex;align-items:center;gap:10px;padding:4px 2px}
.lrh b{font-family:var(--serif);font-weight:400;font-size:24px}.lrh span{flex:1;font-size:13px;color:var(--mute)}
.lrow{background:#fff;border:1px solid var(--line);border-radius:16px;padding:4px 6px 4px 4px}
.lrow.on{background:#FFF6E6;border-color:#F0D3A0}
.lrow.na{opacity:.5}
.ltog{display:flex;align-items:center;gap:12px;width:100%;min-height:52px;border:0;background:none;padding:0 8px;text-align:left}
.lbulb{width:28px;height:28px;border-radius:50%;background:#E8DED0;flex:none}
.lrow.on .lbulb{background:#FFD27A;box-shadow:0 0 14px rgba(240,178,94,.8)}
.lname{flex:1;font-size:16px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lstate{font-size:13px;color:var(--mute)}
.sw{width:46px;height:28px;border-radius:14px;background:#D8CDBE;position:relative;flex:none;transition:background .2s}
.sw i{position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .2s;box-shadow:0 1px 3px rgba(0,0,0,.25)}
.lrow.on .sw{background:#E3A24A}.lrow.on .sw i{left:21px}
.ldim{width:calc(100% - 28px);margin:0 14px 10px;accent-color:#E3A24A;height:28px}
@media (prefers-reduced-motion: reduce){.flow,.amb,.mom,.sheet,.flink{animation:none!important}}
.tile.htile{container-type:size;position:relative;border:0;color:#FFF7EC;padding:11px 12px 10px;gap:7px;background:linear-gradient(180deg,#E7A66C 0%,#B8664A 42%,#5B4A5E 78%,#2F3141 100%)}
.ridge{position:absolute;left:0;right:0;bottom:0;width:100%;height:58%;pointer-events:none}
.ridge.big{height:46%}
.hhead{position:relative;display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.htile .eb{color:#FFE3C4;white-space:nowrap;flex:none}
.hfc{font-size:12px;color:#FFE9D2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hrows{position:relative;display:flex;flex-direction:column;gap:6px;flex:1;min-height:0;justify-content:flex-end}
.hrow{position:relative;display:flex;align-items:center;border-radius:16px;min-height:44px;background:rgba(24,20,30,.42);backdrop-filter:blur(3px);box-shadow:inset 0 0 0 1px rgba(255,236,214,.08)}
.hopen{position:relative;flex:1;min-width:0;display:flex;align-items:center;gap:10px;text-align:left;border:0;background:none;color:#FFF7EC;padding:8px 6px 8px 8px}
.hdid{flex:none;margin-right:8px;width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(255,227,196,.5);background:rgba(255,255,255,.07);color:#FFE3C4;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:9px;font-weight:600;letter-spacing:.2px;line-height:1.05;padding:0}
.hdid svg{width:15px;height:15px}.hdid .hbig{font-size:15px;line-height:1}
.hrow.done .hdid{background:#F0B25E;border-color:#F0B25E;color:#2B1A12}
.hrow.done .hhill{opacity:.45}.hrow.done b{opacity:.85}
.hst5{color:#F6C76A;letter-spacing:1px}.hst5 i{font-style:normal;color:rgba(255,236,214,.3)}
.hrate{position:absolute;inset:0;z-index:5;border-radius:inherit;background:rgba(30,22,30,.86);backdrop-filter:blur(4px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;text-align:center}
.hrq{font-family:var(--serif);font-size:22px;line-height:1.15;color:#FFF7EC}
.hstars{display:flex;gap:4px}.hstars button{width:44px;height:44px;border:0;background:none;font-size:34px;line-height:1;color:rgba(255,236,214,.35);padding:0}.hstars button.on{color:#F6C76A}
.hrbtns{display:flex;gap:8px}.hrbtns button{border:0;border-radius:99px;padding:7px 14px;background:rgba(255,255,255,.12);color:#FFE9D2;font-size:13px;font-weight:600}
.htile.big .hopen{display:block;padding:14px 8px 14px 16px;overflow:hidden;border-radius:20px;align-self:stretch}
.htile.big .hrow{border-radius:20px}
.htile.big .hopen{padding:14px 8px 14px 18px}
.htile.big .hwhy{margin-top:8px}
.htile.big .hhill{position:absolute;right:0;bottom:6px;width:52%;height:58%;background:none;opacity:.5}
.htile.big .hrow.done .hhill{opacity:.25}
.htile.big .hmain{position:relative}
.htile.big .hdid{width:56px;height:56px;font-size:10.5px;margin-right:14px}.htile.big .hdid svg{width:18px;height:18px}.htile.big .hdid .hbig{font-size:19px}
.htile.big .hrq{font-size:28px}.htile.big .hstars button{width:54px;height:54px;font-size:44px}
.hrow .hhill{flex:none;width:58px;height:40px;border-radius:10px;background:rgba(255,236,214,.07)}
.hrow.easy .hhill path:first-child{fill:rgba(190,222,170,.28)}.hrow.easy .hhill path:nth-child(2){stroke:#D5EBC4}
.hmain{display:flex;flex-direction:column;min-width:0;flex:1;gap:1px}
.hrow b{font-family:var(--serif);font-weight:400;font-size:19px;line-height:1.05;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hst{display:flex;gap:8px;font-size:12px;color:#F1DCCB;white-space:nowrap;overflow:hidden}
.hs{display:inline-flex;align-items:center;gap:4px}.hs svg{width:13px;height:13px;flex:none;opacity:.85}
.hkind{font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;font-weight:600;color:#FFD3A6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hkind em{font-style:normal;color:#FFE9D2;opacity:.85}
.hrow.easy .hkind{color:#CFE7BD}
.hsun{position:absolute;width:90px;height:90px;border-radius:50%;left:58%;top:26%;background:radial-gradient(circle,#FFE6B8 0%,#FFC98A 38%,rgba(255,190,120,0) 70%);opacity:.8;pointer-events:none}
.hset{font-size:12.5px;color:#FFE9D2;margin-top:2px}
.hfc{background:rgba(24,20,30,.28);padding:3px 9px;border-radius:99px}
.htile.big{padding:20px 22px;gap:12px}
.htile.big .eb{font-size:13px}.htile.big .hfc{font-size:14px}.htile.big .hset{font-size:14px}
.htile.big .hsun{width:190px;height:190px;top:30%;left:48%}
.hhero{position:relative;margin-top:10px}
.hh1{font-family:var(--serif);font-size:clamp(26px,9.5cqw,38px);line-height:1.02;color:#FFF7EC;max-width:85%;text-shadow:0 2px 18px rgba(120,50,20,.35)}
.hh2{display:flex;flex-wrap:wrap;gap:4px 8px;margin-top:10px;font-size:15px;font-weight:600;color:#FFEBD6}.hh2 i{font-style:normal;opacity:.6}
.hmapw{position:relative;flex:1;min-height:90px;margin:12px 0 10px;border-radius:18px;overflow:hidden;box-shadow:0 8px 22px rgba(60,25,10,.25),inset 0 0 0 1px rgba(255,255,255,.25)}
.hmapw .tmap,.hsmap .tmap{position:absolute;left:0;top:0}
.htile.big .hrows{flex:none}
.htile.big:has(.hmapw) .hwhy,.htile.big:has(.hmapw) .hsun{display:none}
.htile.big .hmapw{min-height:150px}
.htile:has(.hmapw) .hsun{display:none}

.hsmaps{display:grid;grid-template-columns:1fr;grid-template-rows:minmax(0,1fr);gap:22px;margin-top:6px;flex:1;min-height:180px}
.hsml{position:absolute;left:14px;top:12px;font-size:12px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;color:#2B1A12;background:rgba(255,248,238,.85);padding:4px 10px;border-radius:99px}
.hsmap{position:relative;min-height:0;border-radius:26px;overflow:hidden;box-shadow:0 14px 34px rgba(60,25,10,.28),inset 0 0 0 1px rgba(255,255,255,.3)}
.tmap{overflow:hidden}.tmt{position:absolute;width:257px;height:257px;filter:saturate(.7) brightness(1.06) contrast(.95)}
.tmt.flat{filter:sepia(.2) saturate(1.05) brightness(1.03)}
.tmt.lbl{filter:none;opacity:.85}
.tmo{position:absolute;left:0;top:0}
.tmattr{position:absolute;right:50%;bottom:50%;transform:translate(calc(var(--tw,0px)),0);display:none}
.hmapw::after,.hsmap::after{content:"© Esri · OpenStreetMap";position:absolute;left:8px;bottom:6px;font-size:8.5px;color:#5B4A3E;background:rgba(255,250,242,.85);padding:1px 5px;border-radius:4px;pointer-events:none}
.hpin{display:inline-grid;place-items:center;width:15px;height:15px;border-radius:50%;margin-right:6px;font-style:normal;font-size:9.5px;font-weight:700;color:#fff;vertical-align:1px;letter-spacing:0}
.hpin.mod{background:#E2703A}.hpin.easy{background:#3F8F58}
.hlog{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.hchip{display:inline-flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;color:#F6E2D0;background:rgba(255,236,214,.1);border-radius:99px;padding:3px 10px 3px 8px;white-space:nowrap}
.hchip .hs{gap:5px}.hchip.go{background:#F0B25E;color:#2B1A12;font-weight:700}.hchip.go.late{background:rgba(246,184,160,.2);color:#F6B8A0}
.htile.big .hrows{gap:12px}
.htile.big .hrow b{font-size:30px;white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
.htile.big .hst{font-size:14px;gap:14px;margin-top:4px}.htile.big .hs svg{width:15px;height:15px}
.htile.big .hkind{font-size:12px}
.htile .hwhy{font-size:13.5px;color:#F6E2D0;line-height:1.35;margin-top:6px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.hikestory{position:relative;padding-bottom:28px}
.hbody{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:22px;flex:1;min-height:0;margin-top:6px}
.hbody .hcards{grid-template-columns:1fr;align-content:start;margin-top:0}
.hbody .hsmaps{margin-top:0}
.phone .hbody{grid-template-columns:1fr}
.hikestory>*:not(.ridge){position:relative}
.hcards{display:grid;grid-template-columns:1fr 1fr;gap:22px;margin-top:6px}
.hcard{display:flex;flex-direction:column;gap:8px;text-align:left;border:0;border-radius:26px;padding:22px 26px;background:rgba(28,22,34,.42);color:#FFF7EC;backdrop-filter:blur(3px)}
.hcard .hkind{font-size:13px}
.hname{font-family:var(--serif);font-size:40px;line-height:1.02}
.hcard .hst{font-size:18px;color:#F6E2D0}
.hwhy{font-size:17px;line-height:1.4;color:#F1E4DA}
.hgo{margin-top:4px;font-size:14px;font-weight:600;color:#FFD3A6}
.phone .hcards{grid-template-columns:1fr}
.tile.trtile{border:0;color:#EEF1FA;gap:5px;background:radial-gradient(120% 100% at 100% 0%,#2F3F6B 0%,#1C2644 55%,#121933 100%)}
.trtile .eb{color:#A9B6D6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.trtile .hhead .tchip{flex:none}
.trtile .big{font-size:24px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.trtile .sub{color:#C7CEE3}.trtile .sub b{color:#F0B25E;font-weight:600}
.tchip{font-size:11px;font-weight:600;color:#1C2644;background:#F0B25E;border-radius:999px;padding:2px 8px;white-space:nowrap}
.tchg{font-size:12.5px;color:#FFD9A8;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.twx{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.twx span{display:inline-flex;align-items:baseline;gap:6px;font-size:12.5px;color:#DCE2F2;background:rgba(255,255,255,.08);border-radius:999px;padding:3px 10px;white-space:nowrap}
.twx b{font-weight:600;color:#fff}.twx span.rough{background:rgba(240,178,94,.22);color:#FFE2B8}
.tile.trtile{text-align:left;font:inherit;cursor:pointer}
.trtile.big .big,.slot.sL .trtile .big{white-space:normal;font-size:30px;line-height:1.1}
.twxl{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;margin:12px 0 10px}
.twxs{background:rgba(255,255,255,.07);border-radius:18px;padding:12px 16px}.twxs .eb{color:#A9B6D6}
.twxs.rough{background:rgba(240,178,94,.16);box-shadow:inset 0 0 0 1px rgba(240,178,94,.45)}.twxs.rough .eb{color:#F0B25E}
.twxt{font-family:var(--serif);font-size:44px;line-height:1.05;color:#fff;display:flex;align-items:baseline;gap:10px}.twxt small{font-family:var(--sans);font-size:16px;color:#DCE2F2}
.twxhl{font-size:13px;color:#C7CEE3;margin-top:2px}
.twxdl{margin-top:auto;color:#A9B6D6}.twxd{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}
.twxd span{display:flex;flex-direction:column;align-items:center;background:rgba(255,255,255,.05);border-radius:14px;padding:6px 0}
.twxd i{font-style:normal;font-size:11px;letter-spacing:1px;text-transform:uppercase;color:#A9B6D6}.twxd b{font-family:var(--serif);font-weight:400;font-size:24px;color:#fff;line-height:1.1}.twxd small{font-size:12px;color:#A9B6D6}
.tripstory .sc.rough{border-color:#F0B25E;background:rgba(255,236,206,.8)}
.tdays{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;padding:18px 22px}
.tdays div{display:flex;flex-direction:column;gap:2px}.tdays span{font-size:13px;letter-spacing:1px;text-transform:uppercase;color:var(--mute);font-weight:600}
.tdays b{font-family:var(--serif);font-weight:400;font-size:34px;line-height:1.05}.tdays small{font-size:13.5px;color:var(--mute2)}
.tnote{font-size:17px;line-height:1.5;color:var(--ink);background:rgba(252,248,241,.75);border:1px solid var(--line);border-radius:22px;padding:16px 22px}
.tnote b{display:block;font-size:12px;letter-spacing:1.3px;text-transform:uppercase;color:var(--clay);margin-bottom:4px}
.tlots{display:flex;gap:6px;margin-top:auto}
.tlots span{flex:1;min-width:0;background:rgba(255,255,255,.08);border-radius:12px;padding:5px 7px;font-size:11px;color:#C7CEE3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tlots b{display:block;font-family:var(--serif);font-weight:400;font-size:20px;color:#fff;line-height:1.05}
.tile.dtile{border:0;color:#F3EFE6;gap:6px;background:radial-gradient(120% 100% at 0% 0%,#3D5A3A 0%,#263A26 55%,#18251A 100%)}
.dtile .eb{color:#B8D3A8}
.drow{display:flex;flex-direction:column;gap:3px;min-height:0}
.drow b{font-family:var(--serif);font-weight:400;font-size:21px;line-height:1.08}
.dsub{font-size:12.5px;color:#D3DECB;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.dbtn{display:flex;gap:6px;margin-top:3px}.dbtn .pill{min-height:36px;padding:6px 12px;font-size:13px}
.tile.otile{border:0;color:#F2F6FA;gap:4px;background:radial-gradient(120% 100% at 100% 0%,#4C6E8E 0%,#2B4560 55%,#1A2B3E 100%)}
.otile .eb{color:#BFD6EA}.otile .sub{color:#DCE7F1}
.otile.smoke{background:radial-gradient(120% 100% at 100% 0%,#9A6A3A 0%,#5E4330 55%,#352820 100%)}.otile.smoke .eb{color:#F2CF9E}
.otile.alert{background:radial-gradient(120% 100% at 100% 0%,#5B5F73 0%,#3A3D4C 55%,#25272F 100%)}
.otile.fire{background:radial-gradient(120% 100% at 100% 0%,#B1462A 0%,#6E2A1C 55%,#3A1712 100%)}.otile.fire .eb{color:#FFC2A6}
.oxtra{font-size:12px;color:#E4ECF3;margin-top:auto;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.ditile{border:0;color:#2B1A12;gap:6px;background:linear-gradient(180deg,#F6E6CC 0%,#EFD3AE 100%)}
.ditile .eb{color:#8A4320}
.dtonight>*{flex:none}
.dtonight{flex:none;display:flex;flex-direction:column;align-items:flex-start;gap:1px;text-align:left;border:0;border-radius:14px;padding:7px 10px;min-height:44px;background:rgba(255,255,255,.55);color:#2B1A12}
.dtonight span{font-size:10.5px;letter-spacing:1.2px;text-transform:uppercase;font-weight:600;color:#A0522D}
.dtonight b{font-family:var(--serif);font-weight:400;font-size:22px;line-height:1.05;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dtonight i{font-style:normal;font-size:12px;font-weight:600;color:#A0522D}
.dtonight.none b{color:#7A6C5E}
.dprep{flex:none;font-size:12.5px;color:#7A3A18;font-weight:600;line-height:1.3}
.dlist{display:flex;flex-direction:column;gap:2px;margin-top:auto}
.dlist span{font-size:13px;color:#4A3426;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dlist i{font-style:normal;display:inline-block;min-width:84px;font-size:11px;letter-spacing:1px;text-transform:uppercase;font-weight:600;color:#A0522D}
.tile.wktile{border:0;gap:6px;color:var(--ink);background:linear-gradient(180deg,#F7E3C8 0%,#F3EADD 100%)}
.wktile .eb{color:var(--clay)}
.wkhead{font-family:var(--serif);font-size:23px;line-height:1.08}
.wkline{font-size:12.5px;color:var(--mute2);line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wklist{display:flex;flex-direction:column;gap:14px;font-size:24px;line-height:1.4;color:var(--mute2);max-width:1050px}
.wklist div{padding-left:22px;border-left:3px solid var(--clay)}

/* tiles that end up tall (a tall screen, or few tiles): grow the content instead of leaving gaps */
.tile.etile.mini,.tile.mtile.idle,.tile.ptile,.tile.wall,.tile.wtile{container-type:size}
@container (max-height: 250px){.pfoot{display:none}}
@container (max-height: 640px){.htile.big .hwhy{display:none}.htile.big .hsun{display:none}}
@container (min-aspect-ratio: 5/2){
.wtile .wart{width:auto;height:120%;top:-10%;right:auto;left:26%}
.wtile .whrs{position:absolute;right:22px;bottom:18px;width:48%;margin:0;padding:0 0 0 18px;border-top:0;border-left:1px solid rgba(20,36,58,.16);font-size:20px}
.wtile .whrs small{font-size:12px}
.tile.wtile.dark .whrs,.tile.wtile.rain .whrs{border-left-color:rgba(255,255,255,.22)}
.wtile .wbig{font-size:56px}.wtile .wsub{font-size:15px;max-width:44%}
}
.minirack .wcell:nth-child(n+5){display:none}
@container (max-aspect-ratio: 5/4){.minirack{grid-template-rows:1fr 1fr;row-gap:10px}.minirack .wcell:nth-child(n+5){display:flex}}
@container (max-width: 270px){.ehero .enow{flex-direction:column;align-items:flex-start;gap:3px}.ehero{align-items:flex-start}}
}
@container (min-height: 330px){
.ehero .enow{flex-direction:column;align-items:flex-start;gap:4px}.ehero{align-items:flex-start}.enow b{font-size:46px}.enow span{font-size:13px}
.mflow,.esun{display:none}.echart.mini{flex:none;height:26%;margin-top:auto}.estats{display:grid}.tile.etile.mini{padding-bottom:6px}.enow span{font-size:13px}
.mrow2{flex-direction:column;align-items:flex-start;text-align:left;gap:16px;margin-top:12px}.mrow2 .mtxt{align-items:flex-start;width:100%}.mart2{width:min(70%,180px);height:auto;aspect-ratio:1;margin-right:24%}.mart2 .mrec{width:94%;height:94%}.mrow2>.mrec{width:min(78%,180px);height:auto;aspect-ratio:1}.mtype{padding:16px;gap:6px}.mtype b{font-size:24px}.mtype i{font-size:10px}.mcov{border-radius:12px}.mtile.idle .midle{align-items:flex-start}.mtile.idle .mpicks{justify-content:flex-start}.mtile.idle .magain{align-self:flex-start}
.mtile.idle .mtitle{font-size:30px}.mtile.idle .msub{font-size:14px}.mpicks{height:30px}
}
@container (min-height: 420px){
.prows{justify-content:center}.prow2{grid-template-columns:22px minmax(0,1fr) 38% 44px;font-size:17px;line-height:24px;gap:10px}
.prow2 .pb{height:10px;border-radius:5px}.prow2 .pb i{border-radius:5px}
}
@container (min-height: 220px){
.mtile.idle .mrow2{flex:1 1 0;min-height:0;flex-direction:column;align-items:center;text-align:center;gap:10px;margin-top:10px}
.mtile.idle .mart2{flex:1 1 0;min-height:56px;width:auto;height:auto;max-width:70%;aspect-ratio:1;margin-right:0;transform:translateX(-15%)}
.mtile.idle .mart2 .mrec{width:94%;height:94%;top:3%;left:30%}
.mtile.idle .mrow2>.mrec{flex:1 1 0;min-height:56px;width:auto;height:auto;aspect-ratio:1}
.mtile.idle .mrow2 .mtxt{flex:none;width:100%;align-items:center}
.mtile.idle .midle{margin-top:12px;align-items:flex-start}
.mtile.idle .mtitle{font-size:24px}
.mtile.idle .mpicks{display:none}
.mtile.idle .midle{align-items:stretch}.mtile.idle .magain{align-self:stretch;justify-content:center;position:relative;padding:4px 18px}.mtile.idle .magain .mplay{position:absolute;left:4px;top:50%;transform:translateY(-50%)}.mtile.idle .magain{min-height:42px}
}

/* ---- the cellar tile ---- */
.vdot{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:5px;vertical-align:1px}.vdot.red{background:#8E2236}.vdot.rose{background:#E99AA6}.vdot.white{background:#E8D58C}
.tile.wall.vc{flex-direction:row;align-items:stretch;gap:16px;padding:14px 18px 14px 14px;background:radial-gradient(120% 100% at 0% 0%,#5A1F2B 0%,#35121C 55%,#1F0A10 100%);color:#F7E6E8}
.varch{position:relative;flex:none;width:36%;border-radius:999px 999px 18px 18px;background:radial-gradient(90% 70% at 50% 30%,#FFF6EC,#F1DDCF);display:flex;align-items:flex-end;justify-content:center;padding:10% 0 6%;overflow:hidden;box-shadow:0 0 30px rgba(240,178,94,.18)}
.varch .vimg{height:100%;max-width:90%;object-fit:contain;mix-blend-mode:multiply}.varch .vimg.drawn{height:100%;display:flex;align-items:flex-end}.varch .vimg.drawn svg{height:100%;width:auto}
.vside{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:6px;text-align:left}.vc .eb{color:#F0B25E}
.vname{font-family:var(--serif);font-size:clamp(22px,9cqh,32px);line-height:1.05;color:#FFF4F0;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.vwhy{font-size:13px;color:#E7AEB6}
.vbar{display:flex;gap:3px;height:8px;margin-top:8px}.vbar i{border-radius:4px}.vbar .red{background:#B23A4E}.vbar .rose{background:#E99AA6}.vbar .white{background:#E8D58C}
.vkeys{display:flex;gap:10px;font-size:11.5px;color:#E3C9CC}.vkeys .vdot.red{background:#B23A4E}
.vtot{font-size:12px;color:#BFA3A7;margin-top:2px}

/* ---- a story opened on the phone: a full-screen sheet ---- */
.pstory{position:fixed;inset:0;z-index:60;overflow-y:auto;-webkit-overflow-scrolling:touch;color:var(--ink)}
.pstory.dark{color:#F3EDE3}
.pclose{position:fixed;top:12px;right:12px;z-index:62;box-shadow:0 2px 10px rgba(0,0,0,.12);min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(0,0,0,.12);background:rgba(252,248,241,.92);font:inherit;font-size:15px;font-weight:600;color:var(--ink);cursor:pointer}
.pstory .shead>.pik{display:none}.pstory .story{padding:66px 18px 40px!important;gap:16px!important;justify-content:flex-start!important;min-height:auto}
.pstory .h1{font-size:30px!important;line-height:1.1;max-width:none!important}
.pstory .shead{gap:12px;align-items:flex-start}.pstory .shead .pik{width:52px!important;height:52px!important;flex:none}
.pstory .kicker{font-size:11px;letter-spacing:1.3px}
.pstory .cards4,.pstory .hbody,.pstory .hsmaps,.pstory .hcards{grid-template-columns:1fr!important}
.pstory .sc{padding:14px 16px}.pstory .sc .big{font-size:28px}.pstory .sc .sub{font-size:14px}
.pstory .tdays{grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;padding:12px}.pstory .tdays b{font-size:22px}.pstory .tdays small{font-size:11px}.pstory .tdays span{font-size:11px}
.pstory .tnote{font-size:15px;padding:14px 16px}
.pstory .wklist{font-size:17px;gap:12px}.pstory .wklist div{padding-left:14px}
.pstory .hsmap{min-height:260px}

.nmore{display:block;width:100%;margin-top:6px;padding:9px 0 2px;border:0;border-top:1px solid var(--line);background:none;font:inherit;font-size:13.5px;font-weight:600;color:var(--clay);text-align:left;cursor:pointer}
.now .empty small{display:block;margin-top:6px;font-size:13px;color:var(--mute)}
.calstale{margin-top:6px;font-size:12px;color:var(--mute)}

/* ---- energy: the house in the middle ---- */
.hflow{display:grid;grid-template-columns:minmax(0,1fr) 72px minmax(0,1.1fr) 72px minmax(0,1fr);grid-template-rows:auto 44px auto;align-items:center;justify-items:center;color:#F3EDE3}
.hn{display:flex;flex-direction:column;align-items:center;gap:2px;min-width:150px;padding:14px 18px;border-radius:var(--r-inner);background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);text-align:center}
.hn .ico{opacity:.9;margin-bottom:2px}.hn .hk{font-size:11px;letter-spacing:1.3px;text-transform:uppercase;font-weight:700;color:#A9B6C8}
.hn b{font-family:var(--serif);font-weight:400;font-size:34px;line-height:1.05;color:#fff;font-variant-numeric:tabular-nums}.hn .hs{font-size:13px;color:#C9D3DE}
.hn.dim{opacity:.55}
.h-sun{grid-column:3;grid-row:1;background:rgba(255,200,97,.10);border-color:rgba(255,200,97,.25)}.h-sun .ico{color:#FFC861}
.h-bat{grid-column:1;grid-row:3;background:rgba(142,219,154,.08);border-color:rgba(142,219,154,.22)}.h-bat .ico{color:#8EDB9A}
.h-home{grid-column:3;grid-row:3;min-width:190px;padding:18px 22px;background:rgba(255,255,255,.11);border-color:rgba(255,255,255,.2)}.h-home b{font-size:42px}
.h-grid{grid-column:5;grid-row:3;background:rgba(143,194,240,.08);border-color:rgba(143,194,240,.22)}.h-grid .ico{color:#8FC2F0}
.hl{position:relative;display:flex;align-items:center;justify-content:center}
.hl i{display:block;background-image:linear-gradient(90deg,rgba(255,255,255,.22) 50%,transparent 0);background-size:8px 2px;height:2px;width:100%}
.l-sun{grid-column:3;grid-row:2;height:100%;width:2px}.l-sun i{width:2px;height:100%;background-image:linear-gradient(180deg,rgba(255,255,255,.22) 50%,transparent 0);background-size:2px 8px}
.l-bat{grid-column:2;grid-row:3;width:100%}.l-grid{grid-column:4;grid-row:3;width:100%}
.hl.on i{background-image:none;background:var(--hc);box-shadow:0 0 8px var(--hc)}
.l-sun{--hc:#FFC861}.l-bat{--hc:#8EDB9A}.l-grid{--hc:#8FC2F0}
.hl em{position:absolute;font-style:normal;font-size:22px;font-weight:700;line-height:1;color:var(--hc);text-shadow:0 0 6px rgba(0,0,0,.4)}
/* arrows point toward the house (in) or away from it (out) */
.l-bat em.in{transform:none}.l-bat em.out{transform:scaleX(-1)}.l-grid em.in{transform:scaleX(-1)}.l-grid em.out{transform:none}.l-sun em.in{transform:rotate(90deg)}
.edaily{display:flex;gap:12px}.edaily div{flex:1;display:flex;flex-direction:column;gap:2px;padding:12px 16px;border-radius:var(--r-inner);background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08)}
.edaily b{font-family:var(--serif);font-weight:400;font-size:28px;color:#fff;font-variant-numeric:tabular-nums}.edaily b small{font-family:var(--sans);font-size:13px;color:#C9D3DE}.edaily span{font-size:13px;color:#A9B6C8}
.ebig{gap:14px!important}

.emid .ebchart{grid-column:1 / -1;min-height:0;height:100%}.emid{flex:1;min-height:0;grid-template-rows:auto minmax(140px,1fr);display:grid;grid-template-columns:minmax(0,1.9fr) minmax(220px,.8fr);gap:18px;align-items:stretch}
.edaily.col{flex-direction:column;gap:10px}.edaily.col div{justify-content:center}
.emid .hflow{grid-template-rows:auto 26px auto;grid-template-columns:minmax(0,1fr) 56px minmax(0,1.1fr) 56px minmax(0,1fr);padding:6px 0}
.emid .hn{min-width:0;width:100%;padding:10px 12px}.emid .hn b{font-size:28px}.emid .h-home b{font-size:34px}.emid .h-sun{width:auto;min-width:150px}

/* ---- travel: leave time first ---- */
.tleave{font-family:var(--serif);font-size:clamp(30px,8cqw,44px);line-height:1.02;color:#F5C48A;margin-top:4px}
.trtile{container-type:inline-size}
.troute{display:flex;align-items:flex-start;gap:6px;margin:10px 0 4px}
.trstop{display:flex;flex-direction:column;min-width:0}.trstop b{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1;color:#fff}
.trstop span{font-size:13px;font-weight:600;color:#E5E9F4;font-variant-numeric:tabular-nums}.trstop small{font-size:11px;color:#A9B6D6}
.trline{flex:1;min-width:16px;display:flex;align-items:center;gap:4px;margin-top:8px;color:#A9B6D6}.trline::before{content:"";flex:1;border-top:1px solid rgba(169,182,214,.28)}
.tfoot{display:flex;justify-content:space-between;gap:10px;margin-top:auto;padding-top:8px;font-size:12px;color:#A9B6D6;border-top:1px solid rgba(255,255,255,.1)}
.tfoot span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hl em{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--hc);color:#0F1720!important;font-size:17px!important;text-shadow:none!important}

.tshead{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:28px;align-items:end;background:#253451;color:#fff;border-radius:var(--r-card);padding:26px 30px}
.tshead .tsleave{color:#F5C48A;font-size:60px}.tshead .tssub{font-size:16px;color:#C7CEE3;margin-top:4px}.tshead .kicker{color:#A9B6D6!important}
.tshead .troute{margin:0}.tshead .trstop b{font-size:34px}
.tsfoot{display:flex;justify-content:space-between;gap:16px;font-size:14px;color:var(--mute);flex-wrap:wrap}
.pstory .tshead{grid-template-columns:1fr;padding:18px}.pstory .tshead .tsleave{font-size:40px!important}.pstory .tshead .trstop b{font-size:24px}
.tpack{font-size:14px;line-height:1.4;color:#E5E9F4;background:rgba(255,255,255,.06);border-radius:14px;padding:10px 14px}.tpack b{display:block;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;color:#F5C48A;margin-bottom:3px}

/* ---- the week: a household newspaper ---- */
.wkstory{gap:18px!important}.wkh{font-size:54px!important;max-width:1100px}
.wkstrip{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:10px}
.wkd{display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 6px;border-radius:16px;background:var(--card);border:1px solid var(--line)}
.wkd span{font-size:12px;letter-spacing:1.3px;text-transform:uppercase;font-weight:700;color:var(--mute)}.wkd b{font-family:var(--serif);font-weight:400;font-size:36px;line-height:1}
.wkd i{font-style:normal;font-size:12.5px;color:var(--mute);height:18px;display:flex;align-items:center}
.wkd.on{background:#FFF6EA;border-color:#E9C9A6}.wkd.on i{color:var(--clay);font-weight:600}
.wkd.fl{background:var(--clay);border-color:var(--clay);color:#fff}.wkd.fl span,.wkd.fl i{color:#FBE7D3}
.wkhl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 28px}
.wkhl div{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-bottom:1px solid var(--line);font-size:17px;line-height:1.4;color:var(--mute2)}
.wkhl .ico{color:var(--clay);flex:none;margin-top:2px}.wkhl b{display:block;color:var(--ink);font-weight:600}
.pstory .wkh{font-size:30px!important}.pstory .wkstrip{gap:4px}.pstory .wkd{padding:8px 2px;border-radius:10px}.pstory .wkd b{font-size:22px}.pstory .wkd span{font-size:10px;letter-spacing:.5px}.pstory .wkd i{font-size:10px}
.pstory .wkhl{grid-template-columns:1fr}.pstory .wkhl div{font-size:15px}
.wkpik{margin-top:4px;padding:16px 22px;border-radius:18px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:6px}.wkpik .eb{color:var(--clay)}.wkpik p{margin:0;font-family:var(--serif);font-size:20px;line-height:1.35;color:var(--ink)}.pstory .wkpik p{font-size:16px}

/* ---- phone: utility first ---- */
.ph-feat{display:flex;min-height:300px;border-radius:var(--r-card);overflow:hidden}.ph-feat>*{flex:1}
.ph-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.pc{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;gap:4px;min-height:128px;padding:14px 14px 12px;border-radius:20px;background:var(--card);border:1px solid var(--line);color:var(--ink);cursor:pointer;overflow:hidden;-webkit-tap-highlight-color:transparent}
.pc:focus-visible{outline:2px solid var(--clay);outline-offset:2px}
.pc .eb{display:flex;align-items:center;gap:6px;font-size:11px}.pc .eb .ico{color:var(--clay)}
.pc .pcbig{all:unset;font-family:var(--serif);font-weight:400;font-size:40px;line-height:1;margin-top:auto}.pc .pcbig small{font-family:inherit;font-size:20px;color:var(--mute)}
.pc .pcsub{font-size:13px;line-height:1.3;color:var(--mute);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.pc-in{background:#1F2636;border-color:#1F2636;color:#F4EEE4}.pc-in .eb,.pc-in .pcsub{color:#AEB7C8}.pc-in .eb .ico{color:#F0B25E}
.pc-in.heat{background:linear-gradient(160deg,#3A2A26,#1F2636)}.pc-in.cool{background:linear-gradient(160deg,#20344A,#1F2636)}
.pcrow{display:flex;align-items:center;justify-content:space-between;margin-top:auto}.pcrow .pcbig{cursor:pointer;margin:0}
.pcn{all:unset;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font-size:22px;background:rgba(255,255,255,.1);color:#F4EEE4;cursor:pointer}
.pc-out{background:linear-gradient(170deg,#DCE7F2,#F2F0EA)}.pc-out.warn{background:linear-gradient(170deg,#F6DFC6,#F6EEE2)}
.pc-li.on{background:linear-gradient(165deg,#5A4527,#2F2619);border-color:#3A2F20;color:#FBEFD8}.pc-li.on .eb,.pc-li.on .pcsub{color:#E6CFA6}.pc-li.on .eb .ico{color:#F5C46A}
.pc-en{background:#0F1720;border-color:#0F1720;color:#EEF2F6}.pc-en .eb,.pc-en .pcsub{color:#9AA8B6}.pc-en .eb .ico{color:#F5C46A}.pc-en .pcbig small{color:#9AA8B6}
.pcbat{position:absolute;top:12px;right:14px;display:flex;align-items:center;gap:6px;font-size:12px;font-weight:600;color:#9FD3A2}
.pcbat i{position:relative;width:12px;height:22px;border-radius:3px;border:1.5px solid #6FBF73;overflow:hidden}.pcbat i::before{content:"";position:absolute;left:0;right:0;bottom:0;height:var(--p);background:#6FBF73;opacity:.85}
.pc-wide .mpicks{display:none}
.pc-wide{grid-column:1/-1;padding:0;min-height:0;border:none;background:none;display:flex;cursor:default}.pc-wide>*{flex:1;min-height:180px}
.pc-pl{background:linear-gradient(165deg,#2F4A33,#1E3324);border-color:#1E3324;color:#EEF3E6}.pc-pl .eb,.pc-pl .pcsub{color:#B9CDB0}.pc-pl .eb .ico{color:#A8D58C}.pc-pl.warn{background:linear-gradient(165deg,#6A4A22,#3C2B17)}
.ph-grid.odd .pc-en{grid-column:1/-1}
.pcn{flex:none}.pcrow{gap:4px}.pcrow .pcbig{min-width:0;text-align:center;flex:1}
.ph-feat .tfoot{flex-direction:column;align-items:flex-start;gap:2px;white-space:normal}.ph-feat .tfoot>*{white-space:normal;overflow:visible}
.lhead{display:flex;align-items:center;gap:14px}.lhtx{min-width:0;display:flex;flex-direction:column;gap:8px}
.halo.sm{width:96px;height:96px;margin:0}.halo.sm .pikbtn svg{width:84px;height:84px}
.home.busy .clock b{font-size:50px}
.plhead{display:none;position:relative;flex-direction:column;gap:6px;margin-top:10px}.plhead b{font-family:var(--serif);font-weight:400;font-size:38px;line-height:1.05;color:#F4F8EE}.plhead span{font-size:15px;color:#B9CDB0;line-height:1.35}
@container (min-height: 560px){.ptile .plhead{display:flex}.ptile .prows{justify-content:flex-end;padding-bottom:6px}}

/* ---- hybrid home (prototype): sized by what matters ---- */
.home.hy .halo.big{width:212px;height:212px}.home.hy .halo.big .pikbtn svg{width:190px;height:190px}
.home.hy.roomy .halo{margin:auto 0}.home.hy.roomy .panel.now{flex:none}.home.hy.roomy .panel.now .rows{flex:none}
.hyg{display:grid;grid-template-columns:minmax(0,2.45fr) minmax(0,1.55fr) minmax(0,1fr);gap:14px;min-height:0}
.hyf,.hym{display:flex;flex-direction:column;gap:14px;min-height:0;min-width:0}
.hyw{display:flex;min-height:0;min-width:0}.hyw>.slot{flex:1}
.hystrips{display:flex;gap:14px;flex:none}.hystrips>.hys{flex:1;min-width:0}
.hystack{display:flex;flex-direction:column;gap:12px;flex:none}
.hys{all:unset;box-sizing:border-box;position:relative;overflow:hidden;display:flex;align-items:center;gap:14px;height:76px;padding:0 16px 0 12px;border-radius:20px;cursor:pointer;color:#FFF8F0;-webkit-tap-highlight-color:transparent}
.hys:focus-visible{outline:2px solid var(--clay);outline-offset:2px}
.hys .eb{font-size:10.5px;letter-spacing:1.3px;color:rgba(255,240,225,.78);display:flex;align-items:center;gap:5px}
.hytx{position:relative;display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.hytx b{font-weight:500;font-size:16.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hyx{position:relative;font-style:normal;font-size:26px;line-height:1;opacity:.75}
.hyart{position:relative;flex:none;width:52px;height:52px;display:grid;place-items:center}
.hyart.arch{width:42px;height:56px;border-radius:21px 21px 8px 8px;background:linear-gradient(180deg,#FBF1E6,#EBD9C9);overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,.25)}.hyart.arch img{width:100%;height:100%;object-fit:cover}.hyart.arch svg{height:52px;width:auto}
.hyart.plane{border-radius:50%;background:rgba(245,196,138,.16);color:#F5C48A}
.s-cellar{background:radial-gradient(ellipse at 20% 30%,#6A3038 0%,#4A2228 55%,#2E1519 100%)}
.s-hikes{background:linear-gradient(100deg,#E7A66C 0%,#C27652 45%,#6E5468 100%)}.s-hikes .ridge{position:absolute;left:0;right:0;bottom:0;width:100%;height:70%;opacity:.8}
.s-hikes .hyart svg{width:52px;height:40px}
.s-ahead{background:linear-gradient(120deg,#2F416A 0%,#253451 55%,#1C2741 100%)}
.s-dinners{background:linear-gradient(120deg,#7A5A34,#4D3E2A)}
.home.hy .ptile .plhead{display:flex}.home.hy .hym .ptile .plhead b{font-size:32px}.home.hy .hym .ptile .plhead span{font-size:14px}
.home.hy .hym .ptile .prows{justify-content:space-evenly;gap:0}.home.hy .hym .ptile .pfoot{display:none}.home.hy .hym .ptile .plhead{margin-top:2px;gap:2px}.home.hy .hym .ptile .prow2{font-size:15px;line-height:20px}
.home.hy .f-hikes .htile.big{gap:8px;padding:18px 20px}.home.hy .f-hikes .htile.big .hopen{padding:10px 8px 10px 16px}.home.hy .f-hikes .hmapw{margin:8px 0 6px}.home.hy .f-hikes .hh1{font-size:34px}
.home.hy .hym .estats span{font-size:11px}.home.hy .hym .estats b{font-size:20px}
.home.hy .hym .estats.wide{grid-template-columns:repeat(3,minmax(0,1fr))}
.home.hy .f-hikes .hmain>b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:26px}
/* hybrid: the travel hero */
.home.hy .f-trip.hero .trtile{padding:22px 26px 16px;gap:10px;background:radial-gradient(120% 90% at 85% 0%,#33467A 0%,#253451 45%,#1B2640 100%)}
.home.hy .f-trip.hero .tleave{font-size:80px;line-height:.95;letter-spacing:-.5px}
.home.hy .f-trip.hero .sub{font-size:15px;color:#C9D2E8}
.trart{position:relative;flex:1 1 0;min-height:130px;margin:0 -26px}.trsky{position:absolute;inset:0;width:100%;height:100%}
.trpt{position:absolute;transform:translate(-50%,-7px);display:flex;flex-direction:column;align-items:center;text-align:center;color:#F2F0EA;white-space:nowrap}
.trpt i{width:12px;height:12px;border-radius:50%;background:#F5C48A;box-shadow:0 0 0 5px rgba(245,196,138,.18),0 0 18px rgba(245,196,138,.5);margin-bottom:8px}
.trpt b{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1}.trpt span{font-size:14px;font-weight:600;margin-top:3px}.trpt small{font-size:12px;color:#A9B6D6}
.trpt.first{transform:translate(-22%,-7px);align-items:flex-start;text-align:left}.trpt.first i{margin-left:12px}.trpt.last{transform:translate(-78%,-7px);align-items:flex-end;text-align:right}.trpt.last i{margin-right:12px}
.home.hy .f-trip.hero .twxl{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;flex:none;min-width:0}.home.hy .f-trip.hero .twxs{min-width:0}.home.hy .f-trip.hero .twxs .eb{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}.home.hy .f-trip.hero .tpack{grid-column:1/-1}
.home.hy .f-trip.hero .twxdl,.home.hy .f-trip.hero .twxd{display:none}
.tile.wkmini{all:unset;box-sizing:border-box;flex:1;display:flex;flex-direction:column;gap:8px;padding:16px 18px;border-radius:24px;cursor:pointer;background:linear-gradient(170deg,#FCF8F0,#F5ECDD);border:1px solid var(--line);color:var(--ink)}
.wkmini .eb{color:var(--clay)}.wkmh{font-family:var(--serif);font-weight:400;font-size:22px;line-height:1.15}
.wkms{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin-top:auto}
.wkmd{display:flex;flex-direction:column;align-items:center;gap:1px;padding:7px 0 6px;border-radius:12px;background:#fff;border:1px solid #EDE2D2}
.wkmd i{font-style:normal;font-size:10px;font-weight:700;color:var(--mute)}.wkmd b{font-family:var(--serif);font-weight:400;font-size:20px;line-height:1.05}
.wkmd em{height:12px;display:flex;gap:2px;align-items:center;color:var(--clay)}.wkmd u{width:4px;height:4px;border-radius:50%;background:var(--clay)}
.wkmd.today{border-color:var(--clay)}.wkmd.fl{background:var(--clay);border-color:var(--clay);color:#fff}.wkmd.fl i,.wkmd.fl em{color:#FBE7D3}
.home.hy .hyf .trtile:not(.big) .trart{min-height:150px;flex:1 0 150px}.home.hy .hyf .trtile:not(.big){gap:8px}.home.hy .hyf .trtile:not(.big) .tpack{padding:8px 14px;font-size:13.5px}
.wkmini .wkms{margin-top:auto}.tile.wkmini{gap:6px;padding:14px 16px}
.home.hy .f-hikes .htile.big{padding-bottom:14px}.home.hy .f-hikes .hrows{gap:6px}
.home.hy .f-hikes .hmapw{contain:size;min-height:80px}

/* ===== editorial art direction (hybrid home) ===== */
.home.hy{background:#F1E9DC;color:#41362D}
.home.hy::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.83' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23n)' opacity='.10' d='M0 0h180v180H0z'/%3E%3C/svg%3E");mix-blend-mode:multiply;filter:invert(1) opacity(.18)}
.home.hy .clock b{font-size:56px;letter-spacing:-2.5px}
.home.hy .bubble,.home.hy .panel.now{background:#FAF5EA;border:1px solid #E4D8C6;box-shadow:none}
.home.hy .bubble .who span,.home.hy .panel.now .phead .eb{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#956B4D}
.home.hy .bubble .who span::before,.home.hy .panel.now .phead .eb::before{content:"";width:13px;height:1px;background:currentColor;opacity:.8}
.home.hy .panel.now .phead .eb .ico{display:none}
.home.hy .bubble .line{font-size:24px;line-height:1.15}
.home.hy .nrow.next{background:#EEE1CB;border-radius:10px;border-color:transparent}.home.hy .nrow.next .nmain{padding-left:8px}
.hyg.ed-on{grid-template-columns:minmax(0,1.55fr) minmax(0,1fr) 186px}
.hyr{display:flex;flex-direction:column;gap:12px;min-height:0;min-width:0}
.hyed{display:flex;min-height:0;min-width:0;border-radius:22px;position:relative}.hyed>*{flex:1;min-width:0}
.ed{all:unset;box-sizing:border-box;position:relative;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;gap:9px;padding:20px 21px;border-radius:22px;color:#FFF4E7;cursor:pointer;min-width:0;min-height:0;font-family:var(--sans);-webkit-tap-highlight-color:transparent}
.ed::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.38;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.83' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23n)' opacity='.10' d='M0 0h180v180H0z'/%3E%3C/svg%3E");mix-blend-mode:soft-light}
.ed:focus-visible{outline:2px solid #B85E32;outline-offset:2px}
.edeb{font-size:11px;font-weight:700;line-height:1.25;letter-spacing:1.5px;text-transform:uppercase;display:flex;align-items:center;gap:8px}
.edeb::before{content:"";width:13px;height:1px;background:currentColor;opacity:.8;flex:none}
.edlb{font-size:9.5px;font-weight:700;letter-spacing:1.1px;text-transform:uppercase;opacity:.92}
.edh{margin:0;font-family:var(--serif);font-weight:400;font-size:39px;line-height:1.03;letter-spacing:-1.1px}.edh em{font-style:italic}
.edh.big{font-size:40px}.edh.mid{font-size:24px;letter-spacing:-.6px}
.eds{margin:0;font-size:14px;line-height:1.35;opacity:.9}
.edrule{height:1px;background:currentColor;opacity:.22;flex:none}
.edfoot{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;font-size:12px;opacity:.92}
.edserif{font-family:var(--serif);font-weight:400;letter-spacing:-.5px}
.edread{font-family:var(--serif);font-weight:400;font-size:52px;line-height:1;letter-spacing:-1.5px}.edread small{font-size:21px;letter-spacing:0}
.ed .num{font-variant-numeric:tabular-nums}
.edrow{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
/* plants */
.edplant{background:radial-gradient(ellipse at 100% 4%,#71856C 0%,transparent 72%),linear-gradient(150deg,#415D47,#2E4939);color:#F4EFDF}
.edplant .edeb{color:#E0E9CA}
.edleaf{position:absolute;right:-20px;top:10px;width:164px;height:196px;z-index:0!important;opacity:.18}
.edsprigs{display:flex;justify-content:space-between;gap:4px;padding:2px 0;margin-top:auto}.edsprig{width:27px;height:40px}
.edplant .edrule+.edfoot{margin-top:0}
.edbars{display:flex;flex-direction:column;gap:7px}
.edbar{display:grid;grid-template-columns:minmax(0,1fr) 44% 34px;align-items:center;gap:10px;font-size:13px}
.edbar:has(.edmini){grid-template-columns:minmax(0,1fr) 38% 34px auto}
.edtrack{height:5px;background:rgba(184,199,169,.26);border-radius:4px;position:relative}.edtrack i{display:block;height:5px;border-radius:4px;background:#C3D5A6}.edtrack b{position:absolute;top:-3px;width:1px;height:11px;background:#F1D1A0}
.edbar .num{text-align:right}.edbar.dry{color:#F7D7A8}.edbar.dry .edtrack i{background:#EFB97A}.edbar.off{opacity:.55}
.edpill{all:unset;cursor:pointer;background:#F1D5AC;color:#5A3F28;font-weight:700;font-size:12.5px;border-radius:30px;padding:0 16px;height:38px;display:inline-flex;align-items:center}
.edmini{all:unset;cursor:pointer;font-size:11px;padding:4px 9px;border-radius:20px;background:rgba(241,213,172,.25)}
/* hikes */
.edhike{background:radial-gradient(ellipse at 6% 0%,#EAC4A0 0%,transparent 55%),linear-gradient(145deg,#C58D69 0%,#B4785F 50%,#816977 100%);color:#342C27}
.edhike .edeb{color:#6B4636}
.edmap{flex:1 1 0;min-height:100px;contain:size;margin:4px 0 2px;border-radius:14px;overflow:hidden;box-shadow:0 0 0 1px #F6EAD3}
.edtrails{display:flex;flex-direction:column;flex:none}
.edtrail{display:flex;align-items:center;gap:10px;padding:9px 0;border-top:1px solid rgba(94,65,55,.29)}
.edto{all:unset;cursor:pointer;flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.edto b{font-family:var(--serif);font-weight:400;font-size:22px;letter-spacing:-.6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edtrail.p .edto b{font-size:27px}
.edto span{font-size:13px;opacity:.85}.edtrail:not(.p){opacity:.8}
.edtag{font-size:12px;border-radius:30px;background:#F1D5AC;color:#63452D;padding:7px 11px;white-space:nowrap;font-weight:700}
.eddid{all:unset;cursor:pointer;position:relative;width:32px;height:32px;border-radius:50%;box-shadow:inset 0 0 0 1px rgba(52,44,39,.35);display:grid;place-items:center;font-size:13px;flex:none}.eddid::after,.edbtn::after{content:"";position:absolute;inset:-7px}
/* cellar */
.edwine{background:radial-gradient(ellipse at 8% 20%,#95616B 0%,transparent 60%),linear-gradient(135deg,#71434E,#512B37);color:#F9E9DC;flex-direction:row;align-items:center;gap:22px}
.edwine .edeb{color:#F1C3A5}
.edarch{flex:none;width:112px;height:100%;max-height:168px;border-radius:60px 60px 12px 12px;background:linear-gradient(180deg,#FBF1E6,#EBD9C9);overflow:hidden;display:grid;place-items:center;box-shadow:0 0 40px rgba(255,214,190,.18)}
.edarch img{width:100%;height:100%;object-fit:cover}.edarch svg{height:88%;width:auto}
.edwtx{display:flex;flex-direction:column;gap:6px;min-width:0}.edwine .edh{font-size:34px}
.edname{margin:0;font-size:15px}.edmeta{margin:0;font-size:12px;opacity:.82}
/* energy */
.edenergy{background:radial-gradient(ellipse at 12% 0%,#50667B 0%,transparent 72%),linear-gradient(135deg,#35495C,#233649);color:#F5EEE4}
.edenergy .edeb{color:#D5E0E5}
.edbat{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px}.edbat svg{width:22px;height:42px}
.edchart{flex:none;margin-top:auto}.edspark{width:100%;height:62px;display:block}
.edaxis{display:flex;justify-content:space-between;font-size:10px;opacity:.75}
.edstats{display:flex;gap:10px}.edstats span{flex:1;min-width:0;font-size:10.5px;display:flex;flex-direction:column;color:#C7D4DC}.edstats b{font-family:var(--serif);font-weight:400;font-size:21px;letter-spacing:-.5px;color:#F5EEE4;white-space:nowrap}
/* travel */
.edtrip{background:radial-gradient(ellipse at 5% 0%,#637B94 0%,transparent 68%),linear-gradient(150deg,#405873,#2E4059);color:#F8EEE1}
.edtrip .edeb{color:#DBE4EA}
.edleave{color:#FFE0AE;font-size:46px;letter-spacing:-1.5px}.edtrip.big .edleave{font-size:68px;letter-spacing:-2.3px;margin-top:6px}
.edtrip.big{gap:12px;padding:24px 26px}
.edroutew{flex:1 1 0;min-height:104px;display:flex;align-items:center}.edroute{width:100%;height:100%;max-height:210px}
.edrc{font-family:var(--serif);font-size:26px;fill:#F5EEE1}.edrt{font-family:var(--sans);font-size:13px;fill:#E0E8EC}.edrw{font-family:var(--sans);font-size:12px;fill:#B9C7D3}
.eddests{display:flex}.eddest{flex:1;display:flex;flex-direction:column;gap:3px}.eddest+.eddest{border-left:1px solid rgba(219,230,237,.27);padding-left:18px}
.eddest b{font-family:var(--serif);font-weight:400;font-size:36px;line-height:1}.eddest>span:last-child{font-size:14px}.eddest .edeb{color:#DBE4EA;font-size:10.5px}
.edpack{border-left:2px solid #E6BC88;padding:4px 0 4px 12px;font-size:14px;line-height:1.35}.edpack span{display:block;font-size:10px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#F5D0A1;margin-bottom:2px}
.edtfoot{margin:0;font-size:12px;opacity:.78}.edalert{margin:0;font-size:13px;color:#FFD2A6}
.edahead{background:radial-gradient(ellipse at 10% 0%,#6F86A0 0%,transparent 70%),linear-gradient(150deg,#4A6283,#30445D);color:#F4EEE6;justify-content:center}
.edahead .edeb{color:#DBE4EA}.edahead .edeb::before{display:none}.edahead b{font-size:28px}.edchev{position:absolute;right:20px;top:50%;font-style:normal;font-size:22px;opacity:.7;transform:translateY(-50%)}
/* week */
.edweek{background:#FAF5EA;box-shadow:inset 0 0 0 1px #E4D8C6;color:#46382C;justify-content:center}.edweek::before{display:none}
.edweek .edeb{color:#956B4D}.edweek .edrule{opacity:.18}
.eddays{display:flex;justify-content:space-between}.edday{flex:1;text-align:center;display:flex;flex-direction:column;align-items:center;font-size:10.5px;padding-bottom:4px;border-bottom:2px solid transparent}
.edday b{font-family:var(--serif);font-weight:400;font-size:20px;line-height:1.2}.edday u{text-decoration:none;font-size:10px;color:#A66D49;height:12px;line-height:12px}.edday.fl{color:#A66D49;border-color:#A66D49}
/* utilities (right rail) */
.hyr .ed{padding:15px 16px;gap:7px}
.hyr>.r-inside,.hyr>.r-out,.hyr>.r-music{flex:none}.hyr>.r-lights{flex:1}
.hyg.playing .hyr>.r-music{flex:1.25}.hyg.playing .hyr>.r-lights{flex:.8}
.edinside{background:linear-gradient(145deg,#4A5666,#2F3C50)}.edinside.heat{background:linear-gradient(145deg,#6B5249,#3A3448)}.edinside.cool{background:linear-gradient(145deg,#4A6478,#2F3C50)}
.edctl{display:flex;align-items:center;justify-content:space-between}
.edbtn{all:unset;cursor:pointer;position:relative;width:30px;height:30px;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35);border-radius:50%;display:grid;place-items:center;font-size:18px}
.edinside .edread{all:unset;cursor:pointer;font-family:var(--serif);font-size:40px;line-height:1;letter-spacing:-1px}.edinside .eds{text-align:center;font-size:11.5px}
.edout{background:radial-gradient(ellipse at 75% 0%,#E2E7E5,transparent 70%),linear-gradient(140deg,#C6D6DF,#A8BDCC);color:#314A5A}
.edout.night{background:radial-gradient(ellipse at 75% 0%,#5D6E8A,transparent 70%),linear-gradient(140deg,#3E4D68,#2A3550);color:#EAF0F6}
.edout.warn{background:radial-gradient(ellipse at 75% 0%,#F6E3CF,transparent 70%),linear-gradient(140deg,#E9CFB4,#CDA486);color:#4A3424}
.edout .edread{font-size:40px}.edcloud{width:54px;height:36px}.edout .eds{font-size:11.5px}.edwarn{font-weight:600}
.edhrs{display:flex;justify-content:space-between;font-size:10.5px;text-align:center}.edhrs span{display:flex;flex-direction:column}.edhrs b{font-weight:700;font-size:12px}
.edlights{background:radial-gradient(ellipse at 0% 0%,#947651,transparent 75%),linear-gradient(145deg,#695339,#493927)}
.edlights .edserif{font-size:22px;line-height:1.1}
.edrooms{display:flex;flex-direction:column;min-height:0;overflow:hidden;flex:1 1 0}
.edroom{all:unset;cursor:pointer;display:flex;justify-content:space-between;gap:6px;font-size:11.5px;padding:6px 0;border-bottom:1px solid rgba(247,223,182,.16);flex:none}
.edroom span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edroom span:last-child{color:#F0CF9A}.edroom:not(.on){opacity:.58}
.edall{all:unset;cursor:pointer;font-size:11px;opacity:.88;padding-top:4px}
.edmusic{background:linear-gradient(145deg,#8A8C65,#575C49);color:#FFF2DF}
.edmusic .edrow{align-items:center;justify-content:flex-start}
.edmusic img,.edcover{width:40px;height:40px;border-radius:7px;object-fit:cover;flex:none;background:rgba(255,255,255,.15)}
.edmt{display:flex;flex-direction:column;min-width:0}.edmt b{font-size:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edmt span{font-size:11px;opacity:.85}
/* strips */
.edstrip{flex-direction:row;align-items:center;gap:14px;padding:12px 18px 12px 14px;min-height:74px;flex:none}
.edarch.sm{width:40px;height:50px;max-height:none;border-radius:20px 20px 5px 5px}
.edstx{display:flex;flex-direction:column;gap:2px;min-width:0}.edstx b{font-size:21px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.edstx span{font-size:12px;opacity:.85}
.edstrip.edhike .edmtn{width:46px;height:32px;flex:none}
.eddin{background:linear-gradient(135deg,#7A5A34,#4D3E2A)}
/* column rhythm */
.hyf>.f-hikes{flex:2.6 1 0}.hyf>.f-cellar{flex:1 1 0}.hyf>.f-trip{flex:1.1 1 0}.hyf>.f-plants{flex:1 1 0}.hyf>.f-smoker,.hyf>.f-del,.hyf>.f-din{flex:1 1 0}
.hym>.m-plants,.hym>.m-energy{flex:0 0 calc((100% - 28px) * .375)}.hym>.m-week,.hym>.m-ahead{flex:1 1 0}
.hystrips{display:flex;gap:14px;flex:none}.hystrips>.ed{flex:1}
.hyed>.ed,.hystrips>.ed{flex:1 1 auto;width:100%}.hystrips>.ed{width:auto}
.edroutew{position:relative}.edridge{position:absolute;left:-26px;right:-26px;bottom:0;width:calc(100% + 52px);height:62%}.edroute{position:relative}
.edday i{font-style:normal}
.edcover{display:flex;align-items:flex-end;padding:4px;box-sizing:border-box;background:linear-gradient(160deg,#E3D774,#B7AE45)!important;box-shadow:2px 2px 0 rgba(0,0,0,.18)}.edcover i{font-style:normal;font-family:var(--serif);font-size:6.5px;line-height:1.05;color:#4A4520;overflow:hidden;max-height:100%}
.mode-busy .hyf>.f-plants{flex:1.18 1 0}.mode-busy .hyf>.f-trip{flex:1 1 0}
.edplant.act{gap:8px}.edplant.act .edbars{gap:5px}.edplant.act .edfoot{margin-top:auto;padding-top:2px}
.edweek{justify-content:flex-start}.edweek .edeb{margin-top:2px}
.edwlist{display:flex;flex-direction:column;min-height:0;overflow:hidden;flex:1 1 0;margin-top:4px}
.edwlist span{display:flex;gap:12px;align-items:baseline;font-size:13px;padding:7px 0;border-bottom:1px solid rgba(70,56,44,.1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
.edwlist i{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#956B4D;width:30px;flex:none}

/* ===== finish pass: contrast, type rhythm, measured space, explicit controls ===== */
.home.hy .clock b{font-size:58px;letter-spacing:-2px}
.ed{padding:20px 22px;gap:9px}
.edeb{font-size:11.5px;letter-spacing:1.45px}
.edh{font-size:36px;line-height:1.05;letter-spacing:-.9px;text-wrap:balance}
.edh.big{font-size:42px;letter-spacing:-1.2px}.edh.sm{font-size:28px;letter-spacing:-.6px}.edh.wk{font-size:22px;line-height:1.15;letter-spacing:-.4px}
.eds{font-size:14.5px;opacity:1}.eds b{font-weight:600}
.edlink{font-size:13px;font-weight:600;white-space:nowrap}
button.edlink{all:unset;cursor:pointer;font-size:13px;font-weight:700;text-decoration:underline;text-underline-offset:3px;padding:10px 4px;margin:-10px -4px}
/* plants */
.edplant{background:radial-gradient(ellipse at 100% 0%,#6C8366 0%,transparent 55%),linear-gradient(160deg,#3E5A45,#2B4535);color:#F4EFDF}
.edplant .eds,.edplant .edfoot{color:#E8EBDB}
.edgroups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px 14px;margin-top:auto}
.edg{display:flex;align-items:center;gap:6px;font-size:13px;min-width:0}.edg>span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edg i{font-style:normal;font-size:10.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:#EFCB93;flex:none}.edg.off i{color:#C9CCC3}.edg.off>span{color:#C9CCC3}
.edsprig{width:15px;height:16px;flex:none}
.edplant .edfoot{margin-top:6px;padding-top:9px;border-top:1px solid rgba(244,239,223,.2)}
.edplant.act .edbars{gap:6px}.edbar{font-size:13.5px}.edbar.dry{color:#F6D4A6;font-weight:600}.edbar.off{color:#C9CCC3;opacity:1}
.edscale{margin:0;font-size:11.5px;color:#D3DCC7}
.edacts{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end}
.edpill{height:40px;font-size:13px;padding:0 16px}
.edack{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:auto;padding:10px 14px;border-radius:14px;background:rgba(241,213,172,.16);font-size:13px}
.edack .edlink{color:#F6D4A6}
/* energy */
.edenergy{background:radial-gradient(ellipse at 100% 0%,#4E6680 0%,transparent 60%),linear-gradient(150deg,#344A60,#22344A)}
.edbat{gap:2px}.edbat small{font-size:9.5px;letter-spacing:.6px;text-transform:uppercase;color:#C9D5DE}
.edsparkw{position:relative;flex:none;margin-top:auto;padding-top:2px}
.edcap{display:block;font-size:11.5px;color:#C9D5DE;margin-bottom:4px}.edtop{position:absolute;right:0;top:2px;font-size:10.5px;color:#AFC0CD}
.edspark{height:58px}.ednow{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#F5D4A4;box-shadow:0 0 0 3px rgba(245,212,164,.25)}
.edsvgw{position:relative}
.edaxis{font-size:10.5px;color:#AFC0CD;opacity:1;margin-top:2px}
.edstats{padding-top:9px;border-top:1px solid rgba(245,238,228,.18)}.edstats span{font-size:11px;color:#C9D5DE}.edstats b{font-size:22px}.edstats b small{font-family:var(--sans);font-size:11px;color:#C9D5DE;letter-spacing:0}
/* hikes: dark ink on pale peach, nothing translucent under text */
.edhike{background:radial-gradient(ellipse at 100% 0%,#F6DCC1 0%,transparent 55%),linear-gradient(160deg,#ECC3A2 0%,#DDA586 60%,#D49A7C 100%);color:#2B211B}
.edhike .edeb{color:#6A3A26}.edhike .eds{color:#3D2C23}
.edmap{box-shadow:0 0 0 1px rgba(255,248,236,.9),0 6px 18px rgba(80,40,20,.12)}
.edtrails{gap:0}
.edtrail{gap:12px;padding:10px 0;border-top:1px solid rgba(74,50,38,.22);opacity:1!important}
.edpin{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;color:#fff;align-self:flex-start;margin-top:3px}
.edpin.mod{background:#D2632F}.edpin.easy{background:#3E8A5A}
.edto b{font-size:22px;color:#2B211B}.edtrail.p .edto b{font-size:28px}
.edto>span{font-size:13px;opacity:1;color:#4A3226}.edok{font-weight:700;color:#2F5E3E}.edno{color:#6B2514;font-weight:600}
.edtag{font-size:12.5px;background:#F7E1BF;color:#5A3B22;padding:9px 12px}.edtag.soon{background:#2B211B;color:#F7E1BF}
.edbtn2{all:unset;cursor:pointer;flex:none;height:40px;padding:0 14px;border-radius:22px;box-shadow:inset 0 0 0 1.5px rgba(43,33,27,.55);font-size:12.5px;font-weight:700;color:#2B211B;display:inline-flex;align-items:center}
.edbtn2:active{background:rgba(43,33,27,.08)}
.edfine{margin:0;font-size:11.5px;color:#4A3226}
/* cellar */
.edwine{background:radial-gradient(ellipse at 0% 0%,#8D5562 0%,transparent 55%),linear-gradient(150deg,#6A3946,#4A2531)}
.edwine .edmeta{color:#EBD4CB;opacity:1;font-size:12.5px}.edwine .edchev{position:static;transform:none;margin-left:auto;align-self:center}
/* travel */
.edtrip{background:radial-gradient(ellipse at 100% 0%,#5E7795 0%,transparent 55%),linear-gradient(160deg,#405873,#2C3D55)}
.edtrip .eds{color:#DCE4F0}.edleave{font-size:46px}.edtrip.big .edleave{font-size:70px}
.edroutew{position:relative;flex:1 1 0;min-height:118px;margin:2px -22px 0}
.edtrip.big .edroutew{min-height:170px;max-height:230px}
.edroutew .edridge{position:absolute;left:0;right:0;bottom:0;width:100%;height:70%}
.edarc{position:absolute;left:0;top:0;width:100%;height:100%}
.edstop{position:absolute;transform:translate(-50%,-6px);display:flex;flex-direction:column;align-items:center;text-align:center;color:#F7F1E8;white-space:nowrap}
.edstop i{width:10px;height:10px;border-radius:50%;background:#F8D4A0;box-shadow:0 0 0 4px rgba(248,212,160,.2);margin-bottom:6px}
.edstop b{font-family:var(--serif);font-weight:400;font-size:28px;line-height:1}.edstop span{font-size:14px;font-weight:600;margin-top:2px}.edstop small{font-size:12.5px;color:#D3DDE8}
.edstop.first{transform:translate(-14px,-6px);align-items:flex-start;text-align:left}.edstop.first i{margin-left:9px}
.edstop.last{transform:translate(calc(-100% + 14px),-6px);align-items:flex-end;text-align:right}.edstop.last i{margin-right:9px}
.eddests{display:flex;padding:12px 0;border-top:1px solid rgba(219,230,237,.22);border-bottom:1px solid rgba(219,230,237,.22)}
.eddest>span:last-child{font-size:13.5px;color:#DCE4F0}.eddest .edeb{font-size:11px}
.edpack{font-size:14.5px}
.edtfoot{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:12.5px;color:#D3DDE8;opacity:1}
.edahead{background:radial-gradient(ellipse at 100% 0%,#6F86A0 0%,transparent 55%),linear-gradient(160deg,#4A6283,#33496A);color:#EEF2F7}
.edahead .eds{color:#DDE5EF}
/* week */
.edweek{gap:10px;padding:20px 22px}
.eddays{padding:2px 0 8px;border-bottom:1px solid rgba(70,56,44,.14)}
.edday{border-radius:10px;padding:6px 0 4px;border-bottom:none}.edday i{font-size:10.5px;font-weight:700;color:#7A6C5E}.edday b{font-size:21px}
.edday.today{background:#EFE3CF}.edday.fl{background:#F3DCC6;color:#8A4A28}.edday.fl i{color:#8A4A28}
.edday u{display:flex;gap:2px;align-items:center;justify-content:center;height:12px;color:#8A4A28}.edday s{width:4px;height:4px;border-radius:50%;background:#A66D49;text-decoration:none}
.edwlist{flex:0 1 auto;margin-top:0}.edwlist span{display:flex;font-size:13.5px;padding:7px 0;border-bottom:1px solid rgba(70,56,44,.1)}
.edwlist em{font-style:normal;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.edwlist i{color:#8A5E40}
.edwlist .more{color:#7A6C5E;font-size:12.5px;border-bottom:none}
.edwk{margin-top:auto;color:#8A5E40}
/* utilities */
.edlb{font-size:10.5px;letter-spacing:1.2px;opacity:1}
.edinside{background:linear-gradient(150deg,#4A5666,#2F3C50)}.edinside .eds{color:#D7DDE6;font-size:12px}
.edbtn{width:36px;height:36px;font-size:19px;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55)}
.edbtn:active,.edplay:active,.edctlbtn:active{transform:scale(.96)}
.edout .edsun{font-size:11.5px;padding-top:7px;border-top:1px solid rgba(49,74,90,.18)}.edout.night .edsun{border-color:rgba(234,240,246,.2)}
.edhrs{padding-top:7px;border-top:1px solid rgba(49,74,90,.18)}.edout.night .edhrs{border-color:rgba(234,240,246,.2)}
.edlights{background:radial-gradient(ellipse at 100% 0%,#8C714E 0%,transparent 55%),linear-gradient(160deg,#6A5439,#4A3A28);color:#FFF4E7}
.edrooms{flex:0 1 auto}.edroom{all:unset;display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;padding:6px 0;border-bottom:1px solid rgba(247,223,182,.16)}
.edroom .num{display:flex;align-items:center;gap:5px;color:#F6D9A8;font-weight:600}.edroom i{width:6px;height:6px;border-radius:50%;background:#F6D9A8}
.edsub{font-size:11.5px;color:#F0DFC1;padding-top:6px}
.edctlbtn{all:unset;cursor:pointer;margin-top:auto;align-self:flex-start;height:40px;padding:0 14px;border-radius:22px;box-shadow:inset 0 0 0 1.5px rgba(255,244,231,.6);font-size:12.5px;font-weight:700;display:inline-flex;align-items:center}
.edmusic{background:linear-gradient(150deg,#787B58,#555A44)}.edmt span{font-size:11px;opacity:1;color:#F3EBD8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edplay{all:unset;cursor:pointer;flex:none;margin-left:auto;width:40px;height:40px;border-radius:50%;background:#FFF6E6;color:#4C513F;display:grid;place-items:center}.edplay svg{width:12px;height:14px;margin-left:2px}
.hyr .edmusic .edrow{gap:10px}
/* strips */
.edstrip .edeb{font-size:10px}.edstrip .edeb::before{display:none}.edstx b{font-size:20px}.edstrip .edchev{position:static;transform:none;margin-left:auto}
.edstrip.edhike{color:#2B211B}.edstrip.edhike .edstx span{color:#4A3226;opacity:1}
/* left rail */
.home.hy .wklink{display:flex;justify-content:space-between;align-items:center;width:100%}.home.hy .wklink b{font-family:var(--sans);font-size:14px;font-weight:600}
.home.hy .bubble .line{font-size:23px}
.home.hy .now .c.unk{background:transparent!important;border:1.5px solid}
/* focus */
.ed button:focus-visible,.edbtn:focus-visible,.edplay:focus-visible,.edctlbtn:focus-visible,.edbtn2:focus-visible,.edpill:focus-visible{outline:2px solid #F5C48A;outline-offset:2px}
.hym>.m-plants{flex:0 0 calc((100% - 28px) * .35)}.hym>.m-energy{flex:0 0 calc((100% - 28px) * .4)}
.edmtitle{font-size:18px;line-height:1.1;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.edmusic .edrow{align-items:center}.edmusic img,.edmusic .edcover{width:36px;height:36px}.edmt{flex:1}
.edstats b{font-size:20px}
.hyf>.f-ahead,.hyf>.f-week{flex:.8 1 0}.f-ahead .edahead b{font-size:40px}
.hyf .f-cellar .edarch{max-height:min(320px,100%);height:100%;width:auto;aspect-ratio:2/3}.hyf>.f-cellar{flex:1 1 0}.hyf>.f-week{flex:1 1 0}
.hyf .f-week .edh.wk{font-size:30px}.hyf .f-week .edwlist span{font-size:15px}
.hym.two>.m-plants{flex:1 1 0}.hym.two>.m-energy{flex:1.1 1 0}
.edtm{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}
.edtacts{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:40px}.edtacts .edno{font-size:13px}
.edtrail{align-items:flex-start;padding:9px 0}.edtrail:not(.p) .edtacts{min-height:36px}.edtrail:not(.p) .edbtn2{height:36px}
.edtrail:not(.p){align-items:center}.edtrail:not(.p) .edto b{font-size:21px}.hyf>.f-hikes{flex:2.9 1 0}.edmap{min-height:150px}
.edroutew .edridge{height:55%}
.mode-busy .hyf>.f-plants{flex:.92 1 0}.mode-busy .hyf>.f-trip{flex:1.15 1 0}
.hyr>.r-out{flex:1 1 auto}.hyr>.r-lights{flex:0 1 auto}.edlights .edctlbtn{margin-top:8px}
.edout .edhrs{margin-top:auto}
.edfoot.stack{flex-direction:column;align-items:flex-start;gap:8px}.edfoot.stack .edacts{justify-content:flex-start}
.hyr>.r-inside{flex:0 0 auto}.hyr>.r-out{flex:1 1 0;min-height:150px}.hyr>.r-lights{flex:0 0 auto}.hyr>.r-music{flex:0 0 auto}
.hyg.playing .hyr>.r-music{flex:0 0 215px}.hyg.playing .hyr>.r-lights{flex:0 0 auto}
.edhrs{display:grid;grid-template-columns:repeat(3,1fr);row-gap:6px}.edhrs span:nth-child(n+4){display:none}
.hyg.playing .hyr>.r-music{flex:0 0 196px}.hyg.playing .hyr>.r-out{min-height:118px}.hyg.playing .edout .edsun{display:none}
.mode-busy .hyf>.f-plants{flex:0 0 auto}.mode-busy .hyf>.f-plants .edfoot{margin-top:14px}.mode-busy .hyf>.f-trip{flex:1 1 0}

/* command feedback: one look everywhere; the light variant for dark tiles */
.cmdn{display:flex;align-items:center;gap:7px;font:500 12.5px/1.3 "Instrument Sans",system-ui,sans-serif;color:#4A3A2C;margin-top:6px;min-height:20px}
.cmdn>span{min-width:0}
.cmdn.dark{color:#FFF4E7}
.cmdn.fail,.cmdn.timeout,.cmdn.unavailable{color:#7A2E12}
.cmdn.dark.fail,.cmdn.dark.timeout,.cmdn.dark.unavailable{color:#FFE1CF}
.cmdn i{flex:none;font-style:normal}
.cmdspin{width:12px;height:12px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:cmdspin .9s linear infinite;opacity:.8}
@keyframes cmdspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cmdspin{animation:none;border-right-color:currentColor;opacity:.5}}
.cmdok{width:16px;height:16px;border-radius:50%;background:#5E8A5A;color:#fff;display:grid;place-items:center;font-size:10px}
.cmdx{width:16px;height:16px;border-radius:50%;background:#B4532A;color:#fff;display:grid;place-items:center;font-size:11px;font-weight:700}
.cmdr,.cmdc{all:unset;cursor:pointer;flex:none;font-weight:700;text-decoration:underline;text-underline-offset:2px;padding:6px 4px;margin:-6px 0}
.cmdc{text-decoration:none;font-size:15px;padding:6px 8px;opacity:.75}
.cmdr:focus-visible,.cmdc:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:4px}
.cmdn.insheet{margin:2px 0 8px;font-size:13.5px}
.cmdn.row{grid-column:1/-1;margin:2px 0 4px 0;font-size:12px}
.cmdn.mus{position:relative;z-index:2;justify-content:center;margin-top:4px}
.cmdtoast{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);z-index:60;background:#2F261F;color:#FFF4E7;border-radius:999px;padding:8px 16px 8px 14px;box-shadow:0 10px 30px rgba(40,25,15,.25);max-width:min(640px,92%)}
.cmdtoast .cmdn{margin:0;color:#FFF4E7}.cmdtoast .cmdn.fail,.cmdtoast .cmdn.timeout,.cmdtoast .cmdn.unavailable{color:#FFD9C4}
.offbar{position:absolute;left:50%;top:10px;transform:translateX(-50%);z-index:70;display:flex;align-items:center;gap:10px;background:#5A2A16;color:#FFF1E6;font:600 13px/1.3 "Instrument Sans",system-ui,sans-serif;padding:9px 16px;border-radius:999px;box-shadow:0 8px 24px rgba(40,20,10,.3);max-width:92%}
.nck.pend,.ock.pend{opacity:.55;cursor:progress}
.nck.pend::after{content:"";position:absolute;inset:6px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;animation:cmdspin .9s linear infinite}
[aria-busy="true"]{cursor:progress}
button[disabled]{cursor:not-allowed}
.lrow .ltog[disabled]{opacity:.55}
.edoffl{grid-column:2/4;font-size:12px;font-style:italic;opacity:.9;text-align:right}

/* smoker (native): charcoal and ember; live numbers lead, freshness and lost probes in words */
.edsmoke{background:radial-gradient(ellipse at 88% 105%,#9C4D2B 0%,transparent 58%),radial-gradient(ellipse at 0% 0%,#4D3A31 0%,transparent 60%),linear-gradient(160deg,#392A24,#211714);color:#FFF1E4}
.edsmoke .edeb{color:#F4BF97}
.edsmoke .edh em{color:#FFC98F}
.edsmoke.done .edh em{color:#FFD9A0}
.edwisp{position:absolute;right:6px;bottom:0;height:100%;width:auto;z-index:-1;pointer-events:none}
.edprobes{display:flex;flex-direction:column;gap:10px;margin-top:2px;min-height:0;overflow:hidden}
.edprobe{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;row-gap:5px;align-items:baseline}
.edprobe .edpn{font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.edprobe b.num{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1;letter-spacing:-.5px}
.edprobe .edpl{font-size:13px;font-weight:700;color:#FFC2A8}
.edprobe .edtrack{grid-column:1/-1;position:relative;height:6px;border-radius:3px;background:rgba(255,231,207,.16)}
.edprobe .edtrack i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:#F0A868}
.edprobe.fin .edtrack i{background:#FFD38A}
.edprobe .edtrack b{position:absolute;top:-3px;width:2px;height:12px;margin-left:-2px;background:#FFE9CF;border-radius:1px}
.edprobe .edpt{grid-column:1/-1;font-size:12px;color:#EBD3BF}
.edprobe.fin .edpt{color:#FFD9A0;font-weight:700}
.edprobe.lost .edpt,.edprobe.stale .edpt{color:#FFC2A8;font-weight:600}
.edsmoke .edfoot{color:#EBD3BF;border-top-color:rgba(255,231,207,.18)}
/* deliveries (native): cream paper and a small parcel */
.eddel{background:#FAF5EA;box-shadow:inset 0 0 0 1px #E4D8C6;color:#46382C;cursor:default}
.eddel .edeb{color:#8E6447}
.edparcel{position:absolute;right:14px;top:12px;width:92px;height:auto;z-index:-1;opacity:.9}
.eddrows{display:flex;flex-direction:column;gap:10px;margin-top:4px;min-height:0;overflow:hidden}
.eddrow{display:flex;align-items:center;gap:12px;justify-content:space-between;padding-top:10px;border-top:1px solid #E6DACB}
.eddrow .edtx{display:flex;flex-direction:column;min-width:0;gap:2px}
.eddrow .edtx b{font-size:15px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eddrow .edtx span{font-size:13px;color:#6B5A4B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eddrow .edacts{display:flex;gap:8px;flex:none}
.eddel .edpill{background:#6E4A33;color:#FFF4E7}
.eddel .edbtn2{color:#46382C;border-color:#BCA58D}
/* dinners (native): warm kitchen paper and a pot */
.eddin2{background:radial-gradient(ellipse at 100% 0%,#F5D2B4 0%,transparent 62%),linear-gradient(150deg,#F7E7D6,#EECDB2);color:#43281D;cursor:default}
.eddin2 .edeb{color:#8A4A2F}
.eddin2 .edh em{color:#A4462A}
.eddin2 .eds{color:#5C3B2C}
.edpot{position:absolute;right:12px;top:10px;width:110px;height:auto;z-index:-1;opacity:.85}
.edprep{margin:0;font-size:13.5px;line-height:1.35;background:rgba(255,255,255,.55);border-radius:12px;padding:8px 12px;color:#4A2C20}
.edprep b{font-weight:700;margin-right:4px}
.eddlist{display:flex;flex-direction:column;min-height:0;overflow:hidden}
.eddl{all:unset;cursor:pointer;display:grid;grid-template-columns:76px minmax(0,1fr) auto;gap:10px;align-items:baseline;padding:9px 0;border-top:1px solid rgba(124,72,48,.18);font-size:14px}
.eddl i{font-style:normal;font-size:11.5px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#8A4A2F}
.eddl span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eddl u{text-decoration:none;font-size:12.5px;font-weight:700;color:#8A4A2F}
.eddl:focus-visible{outline:2px solid #8A4A2F;outline-offset:2px;border-radius:6px}
.eddin2 .edfoot{color:#5C3B2C;border-top-color:rgba(124,72,48,.2)}
.eddin2 .edpill{background:#7A3B24;color:#FFF4E7}
.hyf>.f-smoker,.hyf>.f-del,.hyf>.f-din{display:flex}
.f-smoker .edprobes{flex:1 1 auto;justify-content:center;gap:20px}
.f-smoker .edprobe b.num{font-size:40px}
.f-smoker .edprobe .edpn{font-size:16px}
.f-smoker .edprobe .edpt{font-size:13px}
.f-smoker .edprobe .edtrack{height:8px}
.legend i.unk{background:transparent!important;border:1.5px solid #8C7D6E;box-sizing:border-box}
.hy .phead{flex-wrap:wrap;row-gap:4px}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.001ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}}
/* release candidate: tiles take the height of their content; the flexible ones (energy chart, music art) take what's left */
.hyg .hyr>.r-inside,.hyg .hyr>.r-out,.hyg .hyr>.r-lights{flex:0 1 auto;min-height:0}
.hyg .hyr>.r-music{flex:1 1 auto;min-height:150px}
.hyg .hym>.m-plants,.hyg .hym>.m-week,.hyg .hym>.m-ahead{flex:0 0 auto}
.hyg .hym>.m-energy{flex:1 1 0;min-height:230px}
.hyg .hym.two>.m-plants{flex:0 0 auto}
.edhrs span:nth-child(n+4){display:flex}
.edweek .edwlist{flex:0 0 auto}
.edweek .edlink.edwk,.edweek .edbtn{margin-top:10px}
.edstop small{font-size:14px}
.edstop span{font-size:15.5px}
.edstop b{font-size:30px}
.edmusic .edrow{margin-top:auto}
.hyed.m-energy .edenergy .edsparkw{flex:1 1 auto;display:flex;flex-direction:column;margin-top:12px;min-height:110px}
.hyed.m-energy .edsvgw{flex:1 1 auto;min-height:58px;max-height:190px}
.hyed.m-energy .edspark{position:absolute;inset:0;height:100%}
.hyg .hyr>.r-music{flex:1 0 auto}
.edpot{top:auto;bottom:62px;right:14px;width:96px;opacity:.55}
.eddin2 .edh{padding-right:8px}
/* phone, editorial: the same tiles stacked; two small ones side by side where they fit */
.phed .ph-ed{display:flex;margin:0 0 12px}
.phed .ph-ed>.ed{flex:1 1 auto;width:100%;min-height:0}
.phed .ph-edgrid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px;margin-bottom:12px}
.phed .ph-edgrid .ph-ed{margin:0}
.phed .ph-edgrid .ph-ed.full{grid-column:1/-1}
.phed .ph-ed .edh{font-size:30px}
.phed .ph-ed .edh.big{font-size:34px}
.phed .ph-ed .edh.sm{font-size:24px}
.phed .pf-trip .edroutew{min-height:150px}
.phed .pf-hikes .edmap,.phed .pf-hikes .hmapw{min-height:170px;height:170px}
.phed .ph-ed.half .ed{padding:15px 15px}
.phed .ph-ed .edsparkw{margin-top:10px}
.phed .ph-lbl{margin:16px 2px 8px}
.phed .edfoot{flex-wrap:wrap;row-gap:6px}
.phed .edacts{flex-wrap:wrap}
.phed .edpill,.phed .edbtn2{min-height:44px}
.phed .edbtn{width:44px;height:44px}
.phed .edplay{width:44px;height:44px}
.phed .nck{width:32px;height:32px}
.phed .nmain,.phed .nmore,.phed .wknote,.phed .edctlbtn,.phed .chip,.phed .eddl,.phed .edlink{min-height:44px;box-sizing:border-box}
.phed .nmore,.phed .wknote,.phed .edlink{display:inline-flex;align-items:center}
.phed .rb{min-width:44px;min-height:44px}
.phed .edread{min-height:44px}
.mqueue{position:absolute;top:22px;right:130px;z-index:40;font:600 13px/1.3 "Instrument Sans",system-ui,sans-serif;color:#4A3A2C;background:rgba(255,248,238,.85);border-radius:999px;padding:9px 16px}
.mqueue.light{color:#FFF1E4;background:rgba(255,255,255,.12)}
.edgroups.one{grid-template-columns:minmax(0,1fr)!important}
.edbtn[disabled]{opacity:.4}
/* contrast pass (measured on rendered pixels): every text pair at or above WCAG AA */
.edg.next i,.edg i{color:#FBE3BC}
.edpin.mod{background:#B4501F}
.edpin.easy{background:#2F7246}
.edtrail .edto>span{opacity:1;color:#3E2C22}
.edno{color:#5A1C0C}
.edroom .num{color:#FFE7C2}
.edroom i{background:#FFE7C2}
.edaxis,.edcap,.edtop{color:#CBD6E0}
.clock span{color:#6B5E51}
.bubble .who span,.home.hy .panel.now .phead .eb{color:#84573A}
.edmusic{background:linear-gradient(150deg,#6B6E4D,#4C513D)}
.av{filter:brightness(.85)}
.hyg .hyr>.r-out{flex:0 0 auto}
.hym.tight .edweek .edh.wk{display:none}
.hym.tight .edweek .edwlist>span:nth-child(n+3),.hym.tight .edweek .edwlist .more{display:none}
.hym.tight .edplant .eds{display:none}
.hym.tight>.m-energy{min-height:0}
.hyr.tight .edhrs{display:none}
.hyr.tight .edrooms .edroom:nth-child(n+3){display:none}
.hyr.tight .edmusic .edmtitle{font-size:18px}
.hym.tight .edenergy .edsparkw{min-height:64px;margin-top:6px}
.hym.tight .edenergy .edsvgw{min-height:38px}
.hym.tight .edweek .edwlist{display:none}
.hym.tight .edweek .edlink.edwk{margin-top:6px}
.hym.tight .ed{gap:6px;padding-top:16px;padding-bottom:16px}
.hyr.tight .mtile .mprog{display:none}
.nw{white-space:nowrap}

.edroom span.num{color:#FFE7C2!important}
.edg i{background:rgba(32,52,36,.55);color:#FFE9C6!important;padding:2px 6px;border-radius:6px}
.bubble .who span,.home.hy .panel.now .phead .eb,.home .bubble .who span{color:#84573A!important}
.edtrail .edto span,.edtrail .edno{opacity:1!important}
.edstx span{opacity:1}
.edstrip .edeb{opacity:1}
.edwine .edeb,.edstrip.edwine .edeb{color:#F7D2BA}
.edstop small,.edstop span{color:#F1F5F9;text-shadow:0 1px 2px rgba(20,32,48,.55)}
.edroom span.num{color:#FFF0D8!important}
.edg i{padding:3px 7px}
.edday i{color:#6B5A4B}
.edplant.act .edleaf{opacity:.35}
.edplant .edleaf{opacity:.6}
.edg i{background:rgba(24,40,28,.72)}
.edweek .edeb,.eddel .edeb{color:#7A5236}
.edplant.act .edleaf{opacity:.14;top:-24px}
.edplant .edleaf{opacity:.3}
.edplant.act{background:radial-gradient(ellipse at 100% 0%,#58705A 0%,transparent 45%),linear-gradient(160deg,#3E5A45,#2B4535)}
.edplant.act::before{opacity:.35}
.edbar .num{color:#FFE2B8}
.edoffl{opacity:1!important;color:#E2E6D6}
.av{filter:brightness(.78)}
.edplant.act .edleaf{top:auto;bottom:-46px;right:-26px;opacity:.2}
.edpot{top:14px!important;bottom:auto!important;right:14px;width:68px;opacity:.5}
.eddin2 .edh{padding-right:66px}
.eddel .edh{padding-right:96px}
/* status lines wrap cleanly in narrow tiles: icon and text on one row, Retry and dismiss under it */
.cmdn{flex-wrap:wrap;align-items:flex-start;row-gap:2px}
.cmdn>i{margin-top:1px}
.cmdn>span{flex:1 1 0;min-width:0;overflow-wrap:break-word}
.cmdn>.cmdr{margin-left:21px}
.hyr .cmdn>span{flex-basis:calc(100% - 26px);font-size:12px}
.hyr .cmdn>.cmdc{margin-left:auto}
.edinside{gap:6px}
.eddrow{flex-wrap:wrap}
.eddrow .cmdn{flex-basis:100%}
.eddrow.in .edtx b::before{content:"✓ ";color:#4F7A4B}
.edstale{display:flex;flex-direction:column;gap:2px;background:rgba(255,205,170,.14);border-left:3px solid #FFB58A;border-radius:10px;padding:9px 12px}
.edstale b{font-family:var(--serif);font-weight:400;font-size:22px;color:#FFE3CC}
.edstale span{font-size:13px;color:#FFD9C2;font-weight:600}
.edprobe b.num.old{color:#FFD2B5}
.edprobe b.num small{font-family:var(--sans);font-size:12px;font-weight:700;letter-spacing:.4px;margin-left:6px;color:#FFC2A8}
/* phone, pilot: time first */
.phed .ph-clock small{font-family:var(--sans);font-size:13px;font-weight:600;margin-left:4px;color:#6B5E51;letter-spacing:.3px}
.phed .phlead{background:#FAF5EA;box-shadow:inset 0 0 0 1px #E4D8C6;color:#3A2E25;margin:0 0 12px;gap:4px;width:100%;text-align:left}
.phed .phlead.soon{box-shadow:inset 0 0 0 2px #C9875A}
.phed .phlead .edeb{color:#8A4E2F}
.phed .phltime{font-family:var(--serif);font-weight:400;font-size:40px;line-height:1.05;letter-spacing:-.6px}
.phed .phlwhat{font-size:19px;font-weight:600;line-height:1.3}
.phed .phlmeta{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:14px;color:#5E5145;margin-top:4px}
.phed .phlmeta span{display:inline-flex;align-items:center;gap:6px}
.phed .phlmeta .pdot{width:9px;height:9px;border-radius:50%;display:inline-block}
.phed .phlmeta .pdot.unk{border:1.5px solid #8C7D6E;box-sizing:border-box}
.phed .phlgo{margin-left:auto;font-weight:700;color:#8A4E2F}
.phed .phsum{width:100%;margin:0 0 10px;padding:14px 16px;gap:3px;min-height:64px;text-align:left}
.phed .phsum .edeb{font-size:11px}
.phed .phsl{display:flex;align-items:baseline;gap:10px}
.phed .phsl b{font-family:var(--serif);font-weight:400;font-size:25px;line-height:1.1;letter-spacing:-.4px;flex:1;min-width:0}
.phed .phsl i{font-style:normal;font-size:22px;opacity:.85}
.phed .phss{font-size:13.5px;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.phed .phsum.edplant .edleaf,.phed .phsum .edwisp,.phed .phsum .edparcel,.phed .phsum .edpot{display:none}
.phed .phless{all:unset;cursor:pointer;display:block;margin:-4px auto 12px;padding:12px 18px;min-height:44px;box-sizing:border-box;font-size:14px;font-weight:700;color:#84573A}
.phed .phless:focus-visible,.phed .phsum:focus-visible,.phed .phlead:focus-visible{outline:2px solid #B85E32;outline-offset:2px}
/* the needs-a-look plant tile: no bright corner behind the readings; the light sits low and left, under the actions */
.edplant.act{background:radial-gradient(ellipse at 0% 100%,#506A55 0%,transparent 50%),linear-gradient(160deg,#3A5541,#28402F)}
.edplant.act .edleaf{opacity:.12}
.edbar .num{color:#FFF1DC}
.edg>span{white-space:normal!important;overflow:visible!important;text-overflow:clip!important;line-height:1.2}
.edg{align-items:flex-start}
.edg i{flex:none}
/* the plants feature is always as tall as what it holds (never clipped); the other feature takes the rest */
.hyg .hyf>.f-plants{flex:0 0 auto}
.edridge{flex:1 1 0;min-height:0;width:calc(100% + 42px);margin:4px -21px 0;display:block}
.hyf.tight .f-plants .eds,.hyf.tight .f-plants .edscale{display:none}
.hyf.tight .hmapw{min-height:100px}
.hyf.tight .edhike .eds{display:none}
/* classic tiles inside the new home: fill their slot */
.hyed.c-hikes>.tile,.hyed.c-cellar>.tile,.hyed.c-music>.tile{flex:1 1 auto;min-height:0;width:100%}
.hyed.c-hikes .htile.big .hwhy{display:block;overflow:visible;line-height:1.38;max-height:none}
.hym>.m-energy{flex:0 1 auto}
.hym>.m-energy .edsvgw{max-height:170px}
.hym>.m-cellar{flex:1 1 0;min-height:150px}
.hym>.m-cellar .tile.wall.vc{min-height:150px}
.lweek{display:flex;min-height:0;flex:0 1 auto;margin-top:12px}
.lweek>.tile{flex:1}
/* Up next: the tick-off circle sits in the middle of its row and reads as a checkbox */
.nrow>.nck{align-self:center;margin-top:0}
.nck:not(.on):not(.pend)::after{content:"";position:absolute;left:7px;top:3px;width:6px;height:11px;border:solid #D9CDBD;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
/* plant story: the key card keeps its own height instead of spilling over the card above */
.pgrid{grid-auto-rows:minmax(min-content,1fr)}
.pkey{overflow:hidden}
/* hike story without a map: the two trails side by side across the page */
.hbody.nomap{grid-template-columns:minmax(0,1fr)}
.hbody.nomap .hcards{grid-template-columns:1fr 1fr;align-content:start}
.hbody.nomap .hcard{min-height:280px}
.hlb{align-self:flex-start;background:#F6C46A;color:#3A230F;font-weight:700;font-size:15px;border-radius:999px;padding:5px 14px}
/* simpler effects (kitchen screen): no grain overlays, frosted glass or looping animation */
:host([lite]) *,:host([lite]) *::before,:host([lite]) *::after{animation-iteration-count:1!important;transition:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;will-change:auto!important}
:host([lite]) .home.hy::after,:host([lite]) .ed::before{display:none!important}
:host([lite]) .varch .vimg,:host([lite]) .niche img{mix-blend-mode:normal!important}
:host([lite]) .hrow,:host([lite]) .hcard{background:rgba(24,20,30,.62)}
:host([lite]) .pcard{background:rgba(252,248,241,.9)}
/* No blur or shadow filters anywhere: the kitchen screen's Android WebView leaves white scraps over text drawn on
   or under them (seen on the hike cards, the blurred album art and the energy glow). Same looks, made without filters. */
.hrow,.hcard,.hrate,.pcard,.echip{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.hrow{background:rgba(24,20,30,.58)}
.hcard{background:rgba(28,22,34,.6)}
.hrate{background:rgba(30,22,30,.95)}
.pcard{background:rgba(252,248,241,.9)}
.echip{background:rgba(255,255,255,.26)}
.mtile.idle.hasart .mfull,.mtile.idle.hasart .mshade{display:none}
.mrec,.mart2 .mrec,.mvinyl,.niche .nart svg,.wisp,.niche .nlight{filter:none!important}
.mrec{border-radius:50%;box-shadow:0 8px 16px rgba(0,0,0,.45)}
.mvinyl{border-radius:50%;box-shadow:0 10px 18px rgba(0,0,0,.4)}
/* the rail's music tile: cover, title and Play again; the quick picks live in the full music view */
.hyed.c-music .mpicks{display:none}
/* Text on see-through panels also leaves white scraps on the kitchen screen's WebView (the music tile cleared once its
   backdrop went solid). Hike rows, hike story cards and plant cards are now solid, mixed to the same colours. */
.hrow{background:#45303A!important;box-shadow:inset 0 0 0 1px rgba(255,236,214,.08)}
.hrow+.hrow,.hrows>.hrow:nth-child(2){background:#382D3B!important}
.hcard{background:#3B2D37!important}
.pcard{background:#FCF8F1!important}
.echip{background:#5A5560!important}
.htile .hsun{display:none}
/* The paper-grain overlays are SVG noise filters blended over the whole page, and the wine arch has a soft glow: both are
   the same kind of effect that leaves white scraps on the kitchen screen. Off everywhere. */
.home.hy::after,.ed::before{display:none!important}
.varch{box-shadow:inset 0 0 0 1px rgba(255,236,214,.35)!important}
/* Hike rows: nothing see-through inside them either (pills, Did it circles, the row edge) */
.hrow{box-shadow:none!important;border:0!important}
.hrow .hchip{background:#58434A}
.hrows>.hrow:nth-child(2) .hchip{background:#4C404B}
.hrow .hdid{background:#523E48;border-color:#A28A7F}
.hrows>.hrow:nth-child(2) .hdid{background:#463B47}
.hrow .hchip.go{background:#F0B25E!important}
.hrow .hchip.go.late{background:#6A4A4A!important}
/* Up next: the tick-off circle keeps clear of the row's edge */
.nrow>.nck{margin-right:10px}
.home.hy .nrow.next>.nck{margin-right:12px}
/* energy page: the flow lines between the nodes are solid and still (the moving dashes left scraps on the kitchen screen) */
.flow{stroke-dasharray:none!important;animation:none!important;stroke-opacity:.45}
.flow.off{stroke-opacity:.15}
/* plant page: the plant-name chips stay inside the key card */
.pkey .namechips{max-height:none;overflow:visible}
/* Home hike tile on the kitchen screen's WebView: separate rounded cards over the gradient, and the mountain outline
   behind them, bring the white scraps back along the card edges (tested Dec 5). One panel, no outline, stays clean.
   The full hike page keeps its mountains and separate cards; it renders cleanly. */
.hyed.c-hikes .htile>.ridge{display:none}
.hyed.c-hikes .htile{background:linear-gradient(180deg,#E7A66C 0%,#B8664A 38%,#5B4A5E 72%,#2F3141 100%)}
.hyed.c-hikes .hrows{gap:0!important}
.hyed.c-hikes .hrow{border-radius:0!important}
.hyed.c-hikes .hrow:first-child{border-radius:20px 20px 0 0!important}
.hyed.c-hikes .hrow:last-child{border-radius:0 0 20px 20px!important}
.hyed.c-hikes .hrow:only-child{border-radius:20px!important}
.hyed.c-hikes .hrow+.hrow{border-top:1px solid #2A2230!important}
.hyed.c-hikes .htile.big .hopen{overflow:visible;border-radius:0}
/* energy page: the dotted connectors between the house and its sources were tiled dashes (the last scraps) and the lit
   ones had a glow; now plain lines. Panels solid. Legend swatches and the listening line solid too. */
.hl i{background-image:none!important;background:rgba(255,255,255,.2)!important}
.hl.on i{background:var(--hc)!important;box-shadow:none!important}
.hn{background:#1E262E!important;border-color:#2B333B!important}
.elegend i.ghost{background:rgba(255,200,97,.45)!important}
.elegend i.dash{background:#B9C6D0!important}
.ml.on::after{background:var(--mc)!important;animation:none!important;opacity:.6}
/* bottle photos sit on white so they don't depend on blending (the kitchen screen showed their white boxes) */
.niche:has(img){background:#fff}
.varch:has(img.vimg){background:#fff}
/* energy page: every surface solid (no see-through panels, no fading pulse) */
.ebchart{background:#18212A!important;border-color:#27313B!important}
.edaily div{background:#1B242D!important;border-color:#29323B!important}
.hn .ico{opacity:1!important}.hn.dim{opacity:1!important}.hn.dim b{color:#9AA5B1!important}.hn.dim .hk,.hn.dim .hs{color:#76818D!important}.hn.dim .ico{color:#6C7884!important}
.ebig .edot::before{animation:none!important;display:none}
.elegend i.ghost{background:#8A7140!important}
/* cellar page: the bottles open their details */
.rack .niche,.wbig .niche{cursor:pointer}
.wtap{font-size:14px;color:#BFA9A2;margin-top:-4px}
/* now playing on the kitchen screen */
.npstory{flex-direction:row;align-items:center;gap:56px;padding:40px 72px 0!important;color:#F4EFF8}
.npart{flex:none;width:min(46vh,440px);aspect-ratio:1;border-radius:24px;overflow:hidden;background:#241D30}
.npart img{width:100%;height:100%;object-fit:cover;display:block}
.npblank{display:flex;width:100%;height:100%;align-items:center;justify-content:center}.npblank svg{width:72%;height:72%}
.npinfo{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}
.nptitle{color:#fff;font-size:clamp(40px,6vw,72px)!important;line-height:1.02}
.npartist{font-size:26px;color:#E2D8F0}.npalbum{font-size:17px;color:#A99CBD}
.npprog{margin-top:18px;max-width:640px}.npbar{height:6px;border-radius:3px;background:#3A3148}.npbar i{display:block;height:100%;border-radius:3px;background:#F4EFF8}
.nptimes{display:flex;justify-content:space-between;font-size:14px;color:#A99CBD;margin-top:8px;font-variant-numeric:tabular-nums}
.npctl{display:flex;align-items:center;gap:22px;margin-top:14px}
.npb{all:unset;box-sizing:border-box;cursor:pointer;width:68px;height:68px;border-radius:50%;background:#2E2640;color:#fff;display:flex;align-items:center;justify-content:center}
.npb.big{width:92px;height:92px;background:#fff;color:#221A33}.npb:active{background:#463B5C}.npb.big:active{background:#E4DCEE}
.npopen{all:unset;box-sizing:border-box;cursor:pointer;align-self:flex-start;margin-top:22px;font-size:16px;font-weight:600;color:#F5EFF8;background:#3A2F4A;border-radius:999px;padding:12px 22px}
.npopen:active{background:#4C3F60}
/* side column: music and Prime Video (solid colours only) */
.hyr>.r-video{flex:none}
.tile.rmus{display:flex;flex-direction:column;gap:12px;padding:14px 16px 16px;background:#221A33;color:#F5EFF8;border:0;overflow:hidden}
.rmhead{display:flex;align-items:center;justify-content:space-between;height:20px}.rmus .eb{color:#D9CBEA}
.rmmeta{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:10px;min-width:0}
.rmtop{display:flex;align-items:center;gap:12px;min-width:0}
.rmart{flex:none;width:64px;height:64px;border-radius:12px;overflow:hidden;display:flex;align-items:center;justify-content:center}
.rmart img{width:100%;height:100%;object-fit:cover;display:block}.rmart svg{width:80%;height:80%}
.rmside{display:flex;flex-direction:column;gap:6px;min-width:0;flex:1}.rmside .eq{position:static}
.rmby{font-size:14px;line-height:1.25;color:#E2D8EE;font-weight:600;overflow-wrap:break-word}
.rmtitle{font-family:var(--serif);font-weight:400;font-size:24px;line-height:1.06;color:#fff;overflow-wrap:break-word}
.rmbar{height:4px;border-radius:2px;background:#3A3049;margin-top:auto}.rmbar i{display:block;height:100%;border-radius:2px;background:#F5EFF8}
.rmctl{display:flex;align-items:center;justify-content:center;gap:16px}
.rmb{all:unset;box-sizing:border-box;cursor:pointer;flex:none;width:40px;height:40px;border-radius:50%;background:#372C49;color:#fff;display:flex;align-items:center;justify-content:center}
.rmb.big{width:50px;height:50px;background:#F5EFF8;color:#221A33}
.rmplay{all:unset;box-sizing:border-box;cursor:pointer;margin-top:auto;height:42px;border-radius:999px;background:#F5EFF8;color:#221A33;font-weight:700;font-size:14px;display:flex;align-items:center;justify-content:center;gap:8px}
.rmb:active{background:#4A3D60}.rmb.big:active,.rmplay:active{background:#DCD2E8}
.tile.rvid{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#0F2433;color:#EAF3F7;border:0}
.rvmain{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;display:flex;align-items:center;gap:14px}
.rvic{flex:none;width:52px;height:52px;border-radius:14px;background:#1A98FF;color:#fff;display:flex;align-items:center;justify-content:center}.rvic svg{width:26px;height:26px}
.rvtx{display:flex;flex-direction:column;gap:2px;min-width:0}.rvtx .eb{color:#8FC6E8}
.rvtx b{font-family:var(--serif);font-weight:400;font-size:23px;line-height:1.08;color:#fff;overflow-wrap:break-word}
.rvid:not(.on) .rvtx b{white-space:nowrap;font-size:22px}.rvic{width:46px!important;height:46px!important}.rvmain{gap:12px!important}
.rvsub{font-size:13px;color:#9FC0D2}
/* plants: a Watered button on each dry row */
.edplant.wb .edbar{grid-template-columns:minmax(0,1fr) 36% 40px 112px}
.edwbtn{all:unset;box-sizing:border-box;cursor:pointer;height:34px;border-radius:999px;background:#F1D5AC;color:#4E3622;font-weight:700;font-size:13px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 12px}
.edwbtn svg{width:14px;height:14px}.edwbtn:active{background:#E2C293}
.edplant.wb .edbars{gap:8px}
/* hikes: the two trail cards keep a clear bottom edge, and tighten when the column is short */
.hyed.c-hikes .hrows{border-radius:20px}
.hyf.tight .f-hikes .hh1{font-size:28px}
.hyf.tight .f-hikes .htile.big{gap:6px;padding-top:14px}
.hyf.tight .f-hikes .htile.big .hopen{padding-top:8px;padding-bottom:8px}
.hyf.tight .f-hikes .htile.big .hwhy{font-size:13px;line-height:1.3;margin-top:4px}
.hyf.tight .f-hikes .htile.big .hrow b{font-size:26px}
.rmeb{display:flex;align-items:center;gap:8px}.rmeb .eq{height:14px;gap:2px}.rmeb .eq i{width:3px;animation-name:eqs}
@keyframes eqs{0%,100%{height:4px}50%{height:14px}}
.tile.rvid{flex-direction:row}
.hyg .hyr>.r-music,.hyg.playing .hyr>.r-music,.hyr>.r-video{flex:0 0 auto!important;min-height:0!important}
.hyg .hyr>.r-out{flex:1 1 0;min-height:96px}
.hyr.tight .edout .edsun{display:none}
.rvid.on .rvic{display:none}.rvid.on{padding:12px 14px}.rvid.on .rvtx b{font-size:19px}.rvid.on .rmb{background:#F5EFF8;color:#0F2433}
.rmart{width:56px!important;height:56px!important}.rmtitle{font-size:22px}
.hyr.tight .rmus{padding-top:10px;padding-bottom:12px;gap:8px}.hyr.tight .rmart{width:44px!important;height:44px!important}.hyr.tight .rmb{width:34px;height:34px}.hyr.tight .rmb.big{width:42px;height:42px}
/* Pik at rest on the home screen: breathes, glances around, and now and then turns a full circle */
.halo .pik.p-rest .body{transform-origin:128px 194px;animation:pkBreathe 4.8s ease-in-out infinite}
.halo .pik.p-rest .f-rest{animation:pkLook 17s ease-in-out infinite}
.halo .pik.p-rest .pkme{transform-box:view-box;transform-origin:129px 196px;animation:pkTwirl 46s ease-in-out infinite}
.halo .pik.p-rest .pkshadow{transform-box:view-box;transform-origin:129px 196px;animation:pkShadow 46s ease-in-out infinite}
@keyframes pkShadow{0%,90%,98%,100%{transform:none}92%,96%{transform:scale(.8)}94%{transform:scale(.72)}}
@keyframes pkBreathe{0%,100%{transform:scale(1,1)}50%{transform:scale(1.018,1.034)}}
@keyframes pkLook{0%,22%,48%,74%,100%{transform:translate(0,0)}28%,40%{transform:translate(-5px,-1px)}54%,66%{transform:translate(5px,-2px)}80%,86%{transform:translate(0,2px)}}
@keyframes pkTwirl{0%,90%,100%{transform:none}92%{transform:translateY(-12px) scaleX(1)}94%{transform:translateY(-16px) scaleX(-1)}96%{transform:translateY(-12px) scaleX(1)}98%{transform:translateY(0) scaleX(1)}}
@media (prefers-reduced-motion: reduce){.halo .pik.p-rest .body,.halo .pik.p-rest .f-rest,.halo .pik.p-rest .pkme,.halo .pik.p-rest .pkshadow{animation:none!important}}
/* hikes without a map: the two trail cards share the tile's spare height, content centred in each */
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hrows{flex:1 0 auto!important;display:flex;flex-direction:column;min-height:0}
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hrow{flex:1 0 auto;align-items:stretch}
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hopen{display:flex!important;flex-direction:column;justify-content:center}
.hyed.c-hikes .htile.big:not(:has(.hmapw)) .hdid{align-self:center}
.hyed.c-hikes .htile.big>*:not(.ridge):not(.hsun){flex-shrink:0}
/* stories: a real Home button (tapping anywhere else still goes home too) */
.shome{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 22px 0 16px;border-radius:999px;background:#EDE3D4;color:#2A221B;font-size:16px;font-weight:700}
.shome span{font-size:24px;line-height:1;margin-top:-2px}
.shome.dk{background:#3A3340;color:#F5EFF8}
.shome:active{background:#DDD0BE}.shome.dk:active{background:#4A4252}
.sfoot{padding-top:8px!important;padding-bottom:16px!important}
/* a short feature column: the plants tile gives back height first */
.hyf.tight .f-plants .edh{font-size:clamp(26px,2.6vw,34px)!important;line-height:1.05}
.hyf.tight .f-plants .edplant.wb .edbars{gap:4px}
.hyf.tight .f-plants .edwbtn{height:28px;font-size:12px;padding:0 10px}
.hyf.tight .f-plants .edplant{gap:6px}
/* music on: Pik sways to it (instead of the twirl) */
.halo .pik.p-rest.p-groove .pkme{animation:pkGroove 1.2s ease-in-out infinite}
.halo .pik.p-rest.p-groove .pkshadow{animation:none}
@keyframes pkGroove{0%,100%{transform:rotate(-5deg) translateY(0)}25%{transform:rotate(0) translateY(-4px)}50%{transform:rotate(5deg) translateY(0)}75%{transform:rotate(0) translateY(-4px)}}
@media (prefers-reduced-motion: reduce){.halo .pik.p-rest.p-groove .pkme{animation:none!important}}
/* middle column: energy gets a compact chart so the week (or, after 4 pm, the cellar) has the room */
.hyg .hym>.m-energy{flex:0 0 auto!important;min-height:0!important}
.hyg .hym>.m-energy .edsvgw{max-height:84px!important;min-height:48px!important}
.hyg .hym>.m-energy .edsparkw{min-height:0!important;margin-top:8px}
.hyg .hym>.m-energy .edenergy{gap:6px}
.hyg .hym>.m-week,.hyg .hym>.m-cellar{flex:1 1 0!important;min-height:0!important}
.hyg .hym>.m-week .edweek{height:100%}
/* music playing on the screen: the music tile grows into the outside and Prime Video spots */
.hyg.playing .hyr.bigmus>.r-music{flex:1 1 0!important;min-height:0!important}
.hyr.bigmus>.r-music>.tile.rmus{height:100%;gap:14px;padding:16px 18px 18px}
.hyr.bigmus .rmtop{flex-direction:column;align-items:flex-start;gap:12px}
.hyr.bigmus .rmart{width:100%!important;height:auto!important;aspect-ratio:1/1;max-height:200px;max-width:200px;border-radius:16px}
.hyr.bigmus .rmby{font-size:16px}
.hyr.bigmus .rmtitle{font-size:28px;line-height:1.08}
.hyr.bigmus .rmb{width:46px;height:46px}.hyr.bigmus .rmb.big{width:60px;height:60px}
/* the calendar tile: each plan with its day and time; bigger type when it has the middle column's room */
.edwlist small{margin-left:auto;flex:none;font-size:12px;color:#8A7A6A;font-variant-numeric:tabular-nums;padding-left:10px}
.edwlist span.tdy i{color:#B5532F}
.edwlist i{width:44px!important}
.hyg .hym>.m-week .edwlist span{font-size:17px;padding:10px 0}
.hyg .hym>.m-week .edwlist small{font-size:14px}
.hyg .hym>.m-week .edwlist i{font-size:12px}
.hyg .hym>.m-week .edwlist span{white-space:normal;align-items:flex-start}
.hyg .hym>.m-week .edwlist em{white-space:normal;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;line-height:1.25}
.hyg .hym>.m-week .edwlist i,.hyg .hym>.m-week .edwlist small{padding-top:3px}
/* lights: the whole tile is the button */
.edlights.tap{cursor:pointer}.edlights.tap:active{filter:brightness(.94)}
/* the calendar tile stands apart from the cream page: a paper-white sheet */
.ed.edweek{background:#FFFFFF!important;box-shadow:none!important;color:#2E241B}
.ed.edweek .edeb,.ed.edweek .edlink{color:#9A5B33!important}
.ed.edweek .edwlist span{border-bottom-color:#EFE6D8!important}
.ed.edweek .edwlist i{color:#9A5B33!important}.ed.edweek .edwlist span.tdy i{color:#B5532F!important}
.ed.edweek .edwlist small{color:#8A7A6A}
.ed.edweek .edday.today{background:#2E241B!important;color:#FFFFFF}
.ed.edweek .edday.today i{color:#E9DCCB}
.ed.edweek .edday i{color:#8A7A6A}
.ed.edweek .edday u s{background:#9A5B33!important}
/* Pik, bigger when the left column has the room */
.home.hy .halo.xl{width:250px;height:250px}
.home.hy .halo.xl .pikbtn svg{width:224px;height:224px}
/* finish pass: one light-card style, no dash labels, calmer left column */
.home.hy .bubble,.home.hy .panel.now{background:#FFFFFF!important;border:0!important}
.home.hy .nrow{background:#F6EFE4;border-radius:10px;border-top-color:transparent;padding:8px 10px;margin-top:6px}
.home.hy .nrow.next .nmain{padding-left:0}
.home.hy .nrow.ticked{padding:6px 10px}
.edeb::before,.home.hy .bubble .who span::before,.home.hy .panel.now .phead .eb::before{display:none!important;content:none!important}
.home.hy.roomy .halo{margin:auto 0 18px!important}
.home.hy .leftfoot{margin-top:12px!important}
/* calendar: plans wrap to three lines; next week's dates in a softer tone */
.hyg .hym>.m-week .edwlist em{-webkit-line-clamp:3!important}
.ed.edweek .edwlist i{width:48px!important}
.ed.edweek .edwlist span.nxt i{color:#B39A84!important}
/* Inside: warm charcoal, so it doesn't merge with the navy energy tile below it */
.edinside{background:linear-gradient(150deg,#4B4642,#2E2B29)!important}
.edinside.heat{background:linear-gradient(150deg,#6B5249,#3A302C)!important}
.edinside.cool{background:linear-gradient(150deg,#4A5A62,#2E3336)!important}
/* energy in the feature column (a lone feature beside it): it takes the rest of the column */
.hyf>.f-energy{flex:1 1 auto!important;min-height:0!important}
.hyf>.f-energy>.ed{height:100%}
.hyf>.f-energy .edsvgw{max-height:none!important;min-height:90px!important;flex:1 1 auto}
.hyf>.f-energy .edsparkw{flex:1 1 auto!important}
/* flex slot under a light week's calendar: grocery list (sticky-note yellow) or the Spanish phrase (terracotta) */
.hyg .hym>.m-flex{flex:0 0 auto!important;min-height:0}
.hyg .hym>.m-week{flex:1 1 0!important}
.ed.edgro{background:#F4DC8E;color:#3B2E14;gap:10px;cursor:pointer}
.ed.edgro .edeb{color:#7A5A16!important}
.grol{display:grid;grid-template-columns:1fr 1fr;gap:4px 14px}
.groi{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;font-size:16px;line-height:1.25;padding:5px 0;min-width:0}
.groi i{flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #9C7A2C}
.groi span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.groi:active i{background:#9C7A2C}
.grom{font-size:13px;color:#7A5A16}
.grohint{font-size:12.5px;color:#7A5A16;opacity:.85}
.ed.edphrase{background:#B5603F;color:#FBEDE4;gap:6px}
.ed.edphrase .edeb{color:#F6CBB5!important}
.phes{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.08;color:#FFF6EF}
.phsay{font-size:13px;letter-spacing:.4px;color:#F1C2AC;font-style:italic}
.phen{font-size:17px;color:#FBEDE4;margin-top:4px}
.phwhen{font-size:12.5px;color:#F1C2AC}
/* with the flex slot in the middle column, energy and the slot run compact so the calendar keeps its list */
.hym:has(>.m-flex)>.m-energy .edsvgw{max-height:56px!important;min-height:40px!important}
.hym:has(>.m-flex)>.m-energy .edsparkw{margin-top:4px!important}
.hym:has(>.m-flex)>.m-energy .ed{padding-top:16px;padding-bottom:16px;gap:4px}
.hym>.m-flex .ed{padding:14px 18px;gap:4px}
.hym>.m-flex .phes{font-size:26px}
.hym>.m-flex .phen{margin-top:2px}
/* Pik talks in a bubble under his face (left column); the rest of the screen stays put */
.halo{position:relative}
.halo.live .sring{inset:-8px}
.halo.live.think .pik{animation:tkbob 1.1s ease-in-out infinite}
@keyframes tkbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.talkcard{position:relative;flex:1 1 auto;min-height:0;margin-top:14px;background:#2B1A12;color:#FBF3E8;border-radius:26px;padding:20px 22px;display:flex;flex-direction:column;gap:12px;cursor:pointer;animation:tkin .28s ease-out}
.talkcard::before{content:"";position:absolute;top:-12px;left:50%;margin-left:-13px;border:13px solid transparent;border-top:0;border-bottom-color:#2B1A12}
@keyframes tkin{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
.tkhead{display:flex;align-items:center;justify-content:space-between}
.tkhead .eb{font-size:12px;letter-spacing:1.6px;text-transform:uppercase;font-weight:700;color:#F6C46A}
.tkq{font-size:15px;line-height:1.35;color:#D9C8B4;font-style:italic}
.tkline{font-family:var(--serif);font-size:28px;line-height:1.2;color:#FFF8EE}
.tkline.s2{font-size:24px}.tkline.s3{font-size:21px}
.tkline.dim{color:#BFAF9C}
.talkcard .stprog{margin-top:auto}
.talkcard .wave i{background:#F6C46A}
.tkdots{display:flex;gap:5px}.tkdots i{width:7px;height:7px;border-radius:50%;background:#F6C46A;animation:tkdot 1.2s infinite ease-in-out}
.tkdots i:nth-child(2){animation-delay:.15s}.tkdots i:nth-child(3){animation-delay:.3s}
@keyframes tkdot{0%,80%,100%{opacity:.3;transform:scale(.8)}40%{opacity:1;transform:scale(1)}}
.home.hy.talking .leftfoot{margin-top:12px}
/* Tonal: near-black with a warm gold, the week as seven pills */
.ed.edtonal{background:#1B1A1E;color:#F2EEE8;gap:8px;cursor:pointer}
.ed.edtonal .edeb{color:#C9B48A!important;display:flex;align-items:center;gap:10px}
.tnstreak{margin-left:auto;font-size:11px;letter-spacing:.8px;background:#3A3226;color:#F1D28A;border-radius:999px;padding:3px 10px;font-weight:700}
.tnhead{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1.1;color:#FFFFFF}
.tndays{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:2px 0}
.tndays span{height:26px;border-radius:8px;background:#2C2A30;display:flex;align-items:center;justify-content:center}
.tndays span i{font-style:normal;font-size:11px;font-weight:700;color:#8E8794}
.tndays span.on{background:#E2B85C}.tndays span.on i{color:#2A2008}
.tndays span.now{box-shadow:inset 0 0 0 2px #C9B48A}
.tndays span.later{background:#232127}
.tnlast{font-size:14px;color:#D9D2C8}.tnlast b{font-weight:600;color:#FFFFFF}
.tnready{font-size:12.5px;color:#A79F95;display:flex;justify-content:space-between;gap:8px}
.tnready em{font-style:normal;color:#E2B85C;font-weight:700}
/* tighter still when the slot holds Tonal: energy drops its daily stats row, Tonal its readiness line */
.hym:has(>.m-flex .edtonal)>.m-energy .edstats{display:none!important}
.hym>.m-flex .edtonal{gap:6px}
.hym>.m-flex .edtonal .tnhead{font-size:22px}
.hym>.m-flex .edtonal .tndays span{height:22px}
.hym>.m-flex .edtonal .tnready{display:none}
/* Tonal plan: today's workout up top, planned days outlined in gold */
.tnsub{font-size:13.5px;color:#CFC6BA;margin-top:-2px}
.tndays span.plan{background:transparent;box-shadow:inset 0 0 0 2px #E2B85C}.tndays span.plan i{color:#E2B85C}
.tndays span.plan.now{background:#3A3226}
.ed.edtonal.done .tnhead{color:#F1D28A}
.hym>.m-flex .edtonal .tnsub{font-size:12.5px}

/* Tonal: the full workout sheet (tap the Tonal tile) */
.sheet.tnsheet{background:#1B1A1E;color:#F2EEE8;gap:14px}
.tnsheet .shtop{align-items:flex-start}
.tnsheet .shtop h2{color:#FFFFFF;font-size:42px;line-height:1.05}
.tnsheet .done{color:#F2EEE8}
.tneb{font-size:13px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:#C9B48A;margin-bottom:6px}
.tneb b{color:#E2B85C}
.tnfacts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
.tnfacts span{font-size:14px;padding:5px 12px;border-radius:999px;background:#2A282E;color:#E6DFD4}
.tnfacts span.gear{background:#3A3226;color:#E2B85C}
.tnabout{margin:0;font-size:16px;line-height:1.45;color:#CFC6BA;max-width:70ch}
.tnblocks{flex:1;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:14px;align-content:start;padding-bottom:20px}
.tnblock{background:#25232A;border-radius:18px;padding:14px 16px;display:flex;flex-direction:column;gap:10px}
.tnbh{display:flex;align-items:center;gap:10px;font-size:13px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:#C9B48A}
.tnbh b{width:26px;height:26px;border-radius:50%;background:#E2B85C;color:#1B1A1E;display:grid;place-items:center;font-size:14px;letter-spacing:0}
.tnmv{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 12px;align-items:baseline}
.tnmn{font-size:18px;font-weight:600;color:#FFFFFF;line-height:1.25}
.tnmn small{font-weight:400;color:#A8A096;font-size:14px}
.tnmr{font-size:16px;color:#E2B85C;font-variant-numeric:tabular-nums;white-space:nowrap}
.tnmr small{color:#A8A096;font-size:13px}
.tntags{grid-column:1/-1;display:flex;gap:6px;flex-wrap:wrap}
.tntags span{font-size:12px;padding:2px 9px;border-radius:999px;background:#3A3226;color:#F1D28A}
.tnwait{color:#CFC6BA!important}
.phone .tnsheet .shtop h2{font-size:30px}

/* Deliveries: no live map to show, so the tile is only as tall as its rows; the other feature takes the rest */
.home.hy .hyf>.f-del{flex:0 0 auto!important}
.home.hy .hyf:has(>.f-del)>.slot:not(.f-del){flex:1 1 0!important;min-height:0}
.home.hy .hyf>.f-del .ed{gap:6px}
.home.hy .hyf>.f-del .edh.sm{font-size:30px;line-height:1.08;margin:0}
.home.hy .hyf>.f-del .edart,.home.hy .hyf>.f-del .edbox{max-height:64px;width:auto}

/* One delivery on its way: the app's own colours, a countdown, and where the order is */
.ed.eddel.dhero{position:relative;overflow:hidden;color:#FFFFFF;box-shadow:none;gap:10px;padding:20px 24px;isolation:isolate}
.dhero.gh{background:linear-gradient(135deg,#FF8A00 0%,#F6532E 62%,#E8343E 100%)}
.dhero.dd{background:linear-gradient(135deg,#FF3008 0%,#D91400 100%)}
.dhero.ic{background:linear-gradient(135deg,#0AAD0A 0%,#087F23 100%)}
.dhero.gen{background:linear-gradient(135deg,#6E4A33 0%,#4A3224 100%)}
.dhero.in{filter:saturate(.85)}
.dhero .dbag{position:absolute;right:-6px;bottom:-14px;width:150px;height:150px;color:#FFFFFF;z-index:-1}
.dhero .dtop{display:flex;align-items:center;gap:10px;min-width:0}
.dhero .dapp{background:#FFFFFF;color:#E8432F;font-weight:800;font-size:13px;letter-spacing:.02em;padding:4px 11px;border-radius:999px;flex:none}
.dhero.dd .dapp{color:#D91400}.dhero.ic .dapp{color:#087F23}.dhero.gen .dapp{color:#6E4A33}
.dhero .dplace{font-size:15px;font-weight:600;opacity:.95;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dhero .dmain{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;line-height:1}
.dhero .dbig{font-family:var(--sans,inherit);font-size:52px;font-weight:800;letter-spacing:-.02em}
.dhero .dunit{font-size:22px;font-weight:700;margin-right:6px}
.dhero .dsub{font-size:17px;font-weight:700;color:#FFFFFF;opacity:1;text-shadow:0 1px 2px rgba(120,30,0,.25);flex-basis:100%;margin-top:4px}
.dhero .dsteps{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;font-size:12px;font-weight:600}
.dhero .dsteps span{display:flex;flex-direction:column;gap:6px;opacity:.6;border:0;box-shadow:none;padding:0;background:none}
.dhero .dsteps span i{height:6px;border-radius:999px;background:rgba(255,255,255,.35)}
.dhero .dsteps span.dk{opacity:.95}.dhero .dsteps span.dk i{background:#FFFFFF}
.dhero .dsteps span.dn{opacity:1}.dhero .dsteps span.dn i{background:linear-gradient(90deg,#FFFFFF 0 50%,rgba(255,255,255,.35) 50%);background-size:200% 100%;animation:dpulse 2.4s linear infinite}
@keyframes dpulse{from{background-position:100% 0}to{background-position:0 0}}
@media (prefers-reduced-motion: reduce){.dhero .dsteps span.dn i{animation:none;background:#FFFFFF}}
.dhero .dacts{display:flex;gap:10px;margin-top:2px}
.dhero .dbtn{font:inherit;font-size:15px;font-weight:700;border-radius:999px;padding:9px 18px;background:transparent;color:#FFFFFF;box-shadow:inset 0 0 0 2px rgba(255,255,255,.85);border:0;cursor:pointer}
.dhero .dbtn.solid{background:#FFFFFF;color:#E8432F;box-shadow:none}
.dhero.dd .dbtn.solid{color:#D91400}.dhero.ic .dbtn.solid{color:#087F23}.dhero.gen .dbtn.solid{color:#6E4A33}
.dhero .dbtn:disabled{opacity:.6}
.dhero .cmdn{color:#FFFFFF}

/* Lights: a little house at night, one window per room, lit where the lights are on */
.edlights .edhouse{display:block;width:100%;max-width:240px;height:auto;max-height:110px;margin-top:auto;align-self:center}
.edlights .edrooms,.edlights .edsub{display:none}

/* Plants in the middle column (evenings): one tidy line per group, names never wrap; watering is done from the garden page */
.hym>.m-plants .edbar{grid-template-columns:minmax(0,1fr) 34% 38px!important;gap:8px}
.hym>.m-plants .edbar>span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hym>.m-plants .edwbtn{display:none!important}
.hym>.m-plants .edh{font-size:24px!important;line-height:1.1}

/* The calendar never shrinks past the next plan: when the middle column is tight, the list keeps its first line */
.hym.tight .edweek .edwlist{display:flex!important;flex:0 0 auto}
.hym.tight .edweek .edwlist>span:nth-child(n+2),.hym.tight .edweek .edwlist .more{display:none!important}
.hym.tight .edweek .edwlist>span:first-child em{-webkit-line-clamp:1!important;white-space:nowrap!important;display:block!important;overflow:hidden;text-overflow:ellipsis}
.hym.tight .edweek .edwlist>span:first-child{border-bottom:none!important;padding-bottom:0!important;white-space:nowrap!important}
/* No "open this" prompts on tiles: every tile opens when tapped, and everyone knows it */
.edlink,.edchev,.hyx,.edwk,.wklink{display:none!important}

/* Opened pages: a clear way home, top right where everyone looks for an ×, big enough to hit from across the kitchen */
.shome{position:absolute!important;top:18px;right:22px;z-index:30;height:56px!important;padding:0 18px 0 24px!important;font-size:18px!important;gap:10px!important;box-shadow:0 2px 10px rgba(42,34,27,.18)}
.shome span{font-size:28px!important;margin-top:-3px}
.amb .story .kicker,.amb .plantstory .pright>.h1{padding-right:190px;box-sizing:border-box}

/* No empty space at the foot of a column: whatever tile is last stretches to the bottom */
/* (the right column already has its own filler, the weather tile; the small tiles there keep their size) */
.home.hy .hyf>.slot:last-child,.home.hy .hym>.slot:last-child{flex-grow:1!important;min-height:0}
.home.hy .hyf>.slot:last-child>.ed,.home.hy .hym>.slot:last-child>.ed{height:100%;box-sizing:border-box}

/* Inside tile: the kitchen's air (PM2.5 as US AQI) under the setpoint */

/* Pik's line never gets cut off: the bubble keeps its full height and Up next gives up rows instead */
.home.hy .bubble{flex:0 0 auto!important;overflow:visible}
.home.hy .bubble .line{display:block;-webkit-line-clamp:unset}
.home.hy .panel.now{min-height:0;overflow:hidden}

/* the air outside, on the weather tile right under the conditions (kept when the rail is tight, which
   hides the hours and the sunset line: 2026-12-09 the kitchen screen showed no air at all) */
.edout .edairrow{display:flex;font-size:12px;margin-top:5px}
.edout .edair{cursor:pointer;display:inline-flex;align-items:center;gap:6px;font-weight:600;color:inherit}
.edout .edair i{width:8px;height:8px;border-radius:50%;flex:none;background:#5FAF63}
.edout .edair b{font-weight:700;margin-left:1px}
.edout .edair.mod i{background:#E0B83A}.edout .edair.poor i{background:#F0913A}.edout .edair.bad i{background:#E5534B}
.edout .edair.vbad i{background:#A15DBF}.edout .edair.haz i{background:#8C2F39}
.edout .edair.poor,.edout .edair.bad,.edout .edair.vbad,.edout .edair.haz{color:#C2410C}
.edout.night .edair.poor,.edout.night .edair.bad,.edout.night .edair.vbad,.edout.night .edair.haz{color:#FFD9B0}

/* Frase del día, interactive (2026-12-13): the phrase plays when tapped; meaning hidden until asked for */
.ed.edphrase .phes{all:unset;cursor:pointer;font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.08;color:#FFF6EF;display:inline-flex;align-items:baseline;gap:8px}
.hym>.m-flex .ed.edphrase .phes{font-size:26px}
.ed.edphrase .phes .phspk{width:20px;height:20px;flex:none;opacity:.75;transform:translateY(2px)}
.ed.edphrase .phes.on .phspk{opacity:1;animation:phpulse 1s ease-in-out infinite}
@keyframes phpulse{50%{transform:translateY(2px) scale(1.18)}}
.phreveal{all:unset;cursor:pointer;margin-top:4px;font-size:14px;color:#FBEDE4;padding:6px 10px;border:1px dashed rgba(251,237,228,.5);border-radius:10px;align-self:flex-start}
.phreveal b{font-weight:600;color:#FFF6EF}
.phbtns{display:flex;gap:6px;margin-top:auto;padding-top:6px;flex-wrap:wrap}
.phb{all:unset;cursor:pointer;font-size:12.5px;font-weight:600;color:#7A3A22;background:#FBEDE4;border-radius:999px;padding:6px 12px}
.phb[aria-pressed]{background:#FFF6EF;box-shadow:0 0 0 2px #FFF6EF inset}
.ed.edphrase .sohead{display:flex;align-items:center;justify-content:space-between;gap:8px}
.sotab{all:unset;cursor:pointer;font-size:11px;letter-spacing:.6px;text-transform:uppercase;font-weight:600;color:#FBEDE4;border:1px solid rgba(251,237,228,.45);border-radius:999px;padding:2px 9px}
.ed.edsofia{gap:7px}
.somod{font-size:12px;color:#F1C2AC;margin-top:-3px}
.soprompt{font-size:19px;line-height:1.32;color:#FFF6EF}
.soes{font-family:var(--serif);font-style:italic}
.sochoices{display:flex;flex-direction:column;gap:8px;margin-top:4px}
.sochoice{all:unset;cursor:pointer;font-family:var(--serif);font-style:italic;font-size:22px;line-height:1.2;color:#FFF6EF;background:rgba(255,246,239,.1);border:1px solid rgba(251,237,228,.35);border-radius:14px;padding:10px 14px}
.sochoice.ok{background:#FBEDE4;color:#5E2C18;border-color:#FBEDE4}
.sochoice.no{border-style:dashed;color:#F6CBB5;background:transparent}
.sochoice.dim{opacity:.45}
.sofb{font-size:16px;line-height:1.35;color:#FBEDE4}
.sofb.ok{color:#FFF6EF}
.tnmore{flex:1 1 0;min-height:0;display:flex;flex-flow:column wrap;align-content:flex-start;overflow:hidden;gap:12px;margin-top:4px;container-type:size}
.tnmore>*{width:100%;flex:none}
.tnstats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding-top:9px;border-top:1px solid rgba(242,238,232,.12)}
.tnstats span{display:flex;flex-direction:column;gap:2px;min-width:0}
.tnstats b{font-family:var(--serif);font-weight:400;font-size:24px;line-height:1.05;color:#FFFFFF;font-variant-numeric:tabular-nums}
.tnstats i{font-style:normal;font-size:12px;color:#A79F95;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnsec{display:block;font-size:11.5px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#C9B48A;margin-bottom:8px}
.tnbars{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 18px}
.tnbar{display:grid;grid-template-columns:82px minmax(0,1fr) 26px;align-items:center;gap:8px;font-size:13px}
.tnbar i{font-style:normal;color:#D9D2C8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnbar em{display:block;height:6px;border-radius:3px;background:rgba(242,238,232,.1);overflow:hidden}
.tnbar u{display:block;height:100%;border-radius:3px;background:#8FBF7A}
.tnbar u.mid{background:#E2B85C}.tnbar u.lo{background:#D9785B}
.tnbar b{font-weight:600;color:#F2EEE8;text-align:right;font-variant-numeric:tabular-nums}
.tnup{display:flex;flex-direction:column;gap:5px}
.tnmove{display:flex;justify-content:space-between;gap:12px;font-size:14.5px;border-bottom:1px solid rgba(242,238,232,.07);padding-bottom:5px}
.tnmove i{font-style:normal;color:#F2EEE8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnmove b{font-weight:500;color:#E2B85C;white-space:nowrap;font-variant-numeric:tabular-nums}
.tnmoremv{font-size:12.5px;color:#A79F95}
.sofoot{margin-top:auto;display:flex;flex-direction:column;gap:10px}
.sofoot .phbtns{margin-top:0;padding-top:0}
.sotally{display:flex;align-items:center;gap:10px;font-size:12.5px;letter-spacing:.4px;color:#F1C2AC}
.sodots{display:flex;gap:4px}
.sodots i{width:9px;height:9px;border-radius:50%;border:1.5px solid rgba(251,237,228,.6)}
.sodots i.ok{background:#FBEDE4;border-color:#FBEDE4}
.tnul{white-space:nowrap;font-size:11px!important}
.hyf>.hypair{flex:1 1 0;min-height:0;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);grid-template-rows:minmax(0,1fr);gap:14px}
.hypair>.slot{min-height:0;min-width:0;display:flex}
.hypair>.slot>.ed{height:100%;width:100%}
.hypair>.f-energy .edsvgw{max-height:none!important;min-height:90px!important;flex:1 1 auto}
.hypair>.f-energy .edsparkw{flex:1 1 auto!important}
.f-pair .soprompt{font-size:17px;line-height:1.3}
.f-pair .sochoice{font-size:19px;padding:8px 12px}
.f-pair .sochoices{gap:6px}
.f-pair .sofb{font-size:14.5px}
.f-pair .edsofia{gap:6px}
.sonext{display:block;height:3px;border-radius:2px;background:rgba(251,237,228,.85);transform-origin:left;animation:sonext linear forwards}
@keyframes sonext{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.somod{display:flex;align-items:center;gap:8px}
.somod .sodots{margin-left:auto;gap:3px}
.somod .sodots i{width:7px;height:7px}
.soans{display:flex;flex-direction:column;gap:6px;margin-top:4px}
.soverdict{font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:700;color:#F6CBB5}
.sochoice.ok.on{box-shadow:0 0 0 3px rgba(251,237,228,.35)}
.solinks{display:flex;justify-content:flex-end;gap:18px}
.solink{all:unset;cursor:pointer;font-size:14px;font-weight:600;color:#FBEDE4;padding:4px 0}
.edsofia .sofoot{gap:12px}
.sohr{display:flex;align-items:center;gap:10px}
.socount{font-size:12px;letter-spacing:.4px;font-weight:700;color:#FFF6EF;font-variant-numeric:tabular-nums}
.socount.met{color:#1B1A1E;background:#FBEDE4;border-radius:999px;padding:2px 8px}
.sodoneh{font-family:var(--serif);font-weight:400;font-size:34px;line-height:1.05;color:#FFF6EF;margin-top:auto}
.sodones{font-size:15px;color:#F6CBB5}
.edsofia .sohead>span:first-child,.sohr,.socount,.sotab{white-space:nowrap}
.edsofia .sohead{flex-wrap:nowrap;min-width:0}
.mbtns{display:flex;align-items:center;gap:16px;margin-top:30px;flex-wrap:wrap}
.pill.mbig{font-size:19px;padding:14px 30px;min-height:56px}
.tnmore>.tnlead{display:block;height:0;width:100%;margin:0;flex:none}
.tnrdline{font-size:13.5px;color:#D9D2C8;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tnrdline b{font-weight:700;color:#C9B48A;letter-spacing:.04em}
.tnrdline span{color:#6F6960}
.tnmore>.tnrd{display:none}
@container (min-height: 330px){.tnmore>.tnrd{display:block}.tnmore>.tnrdline{display:none}}
`;
