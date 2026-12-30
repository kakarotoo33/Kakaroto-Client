/* Kakaroto Client - interfaz propia: bienvenida, salas, barra superior, panel de accesorios (fondos, colores, tiempo, imagen). Mundo aislado. */
(() => {
  'use strict';
  if (window.__pxUI) return;
  window.__pxUI = true;
  const Bus = window.ZkrBus;
  if (!Bus) return;
  const isTop = window.top === window;
  /* la portada de haxball.com (video y "Play now!") se salta: se va directo al juego */
  if (isTop && /(^|\.)haxball\.com$/i.test(location.hostname) && /^\/(index\.html?)?$/i.test(location.pathname)) { location.replace('/play'); return; }
  const T = (a) => (Array.isArray(a) ? (Bus.cfg().lang === 'en' ? a[1] : a[0]) : a);
  const P = () => Bus.cfg().px;
  const mk = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const root = () => document.documentElement;
  const GAMER = '"Orbitron","Russo One","Audiowide","Bahnschrift","Impact","Arial Black",sans-serif';

  /* ---------------- paletas ---------------- */
  const PALETTES = [
    ['mono', ['Blanco y negro', 'Black & white'], '#ffffff', '#8a8a8a'],
    ['red', ['Rojo', 'Red'], '#ff5c5c', '#a30000'], ['blue', ['Azul', 'Blue'], '#5aaaff', '#0b3d91'], ['green', ['Verde', 'Green'], '#4ade80', '#166534'],
    ['purple', ['Morado', 'Purple'], '#c084fc', '#5b21b6'], ['orange', ['Naranja', 'Orange'], '#fb923c', '#9a3412'], ['pink', ['Rosa', 'Pink'], '#f472b6', '#9d174d'],
    ['sunset', ['Atardecer', 'Sunset'], '#ffb347', '#ff3d81'], ['ocean', ['Oc\u00e9ano', 'Ocean'], '#22d3ee', '#2563eb'], ['neon', ['Ne\u00f3n', 'Neon'], '#ff2bd6', '#00e5ff'],
    ['forest', ['Bosque', 'Forest'], '#a3e635', '#0d9488'], ['fire', ['Fuego', 'Fire'], '#ffe14d', '#ff2d2d'], ['galaxy', ['Galaxia', 'Galaxy'], '#a78bfa', '#2563eb']
  ];
  const lum = (hex) => { const n = [1, 3, 5].map((i) => parseInt(hex.substr(i, 2), 16) / 255); return 0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2]; };
  function paletteVars() {
    const p = P();
    let a = p.c1, b = p.c2;
    if (p.palette !== 'custom') { const f = PALETTES.find((x) => x[0] === p.palette) || PALETTES[0]; a = f[2]; b = f[3]; }
    const on = (lum(a) + lum(b)) / 2 > 0.45 ? '#000000' : '#ffffff';
    return { a, b, on };
  }

  /* ---------------- estilo general (negro, cristal, letras blancas) ---------------- */
  const SKIN = `
:root{--px-a:#ffffff;--px-b:#8a8a8a;--px-on:#000000;--px-grad:linear-gradient(135deg,#ffffff,#8a8a8a);--px-font:${GAMER}}
html,body{background:#000!important;color:#fff}
body,body>div:not([id^="px-"]){background-color:transparent!important;background-image:none!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *){background:rgba(14,14,17,.76)!important;border:1px solid rgba(255,255,255,.11)!important;border-radius:22px!important;color:#fff!important;box-shadow:0 24px 80px rgba(0,0,0,.6)!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) h1,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) h2,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) label,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) td,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) th,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) span,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) div,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) p,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) a{color:#fff!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) h1{border-bottom:1px solid rgba(255,255,255,.12)!important;letter-spacing:.05em;text-transform:uppercase;font-size:15px!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) button,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) .button,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) .btn{background:#0b0b0d!important;color:#fff!important;border:1px solid rgba(255,255,255,.16)!important;border-radius:14px!important;box-shadow:none!important;text-transform:uppercase;font-weight:800!important;letter-spacing:.03em;font-size:12px!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) button:hover,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) .btn:hover{background:#1a1a1e!important;border-color:rgba(255,255,255,.35)!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) button[data-hook="ok"],.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) button[data-hook="create"]{background:var(--px-grad)!important;color:var(--px-on)!important;border-color:transparent!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) button[data-hook="ok"]:hover,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) button[data-hook="create"]:hover{filter:brightness(1.08)}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) button:disabled{opacity:.45}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) input,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) select,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) textarea{background:rgba(255,255,255,.06)!important;color:#fff!important;border:1px solid rgba(255,255,255,.14)!important;border-radius:14px!important;outline:none}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) input:focus{border-color:var(--px-a)!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) input::placeholder{color:#8d8d94!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) .label-input,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) .inputrow>:first-child{background:transparent!important;color:#fff!important;border-color:transparent!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) table{border-collapse:separate!important;border-spacing:0 6px!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) th{font-size:10px!important;letter-spacing:.12em;text-transform:uppercase;color:#8b8b92!important;font-weight:700!important;border:0!important;background:transparent!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) tbody tr,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) .list>div{background:rgba(255,255,255,.045)!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) tbody tr td:first-child{border-radius:14px 0 0 14px}.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) tbody tr td:last-child{border-radius:0 14px 14px 0}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) tbody tr:hover,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) tr.selected,.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) .selected{background:rgba(255,255,255,.11)!important}
.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) ::-webkit-scrollbar{width:8px}.dialog:not(.zk):not(.px-rooms):not(.roomlist-view *):not(.create-room-view):not(.create-room-view *):not(.connecting-view):not(.connecting-view *) ::-webkit-scrollbar-thumb{background:#34343a;border-radius:4px}
.px-nick{min-width:300px}
.px-title{font:900 italic clamp(30px,4vw,50px)/1 var(--px-font);letter-spacing:-.01em;text-transform:uppercase;background:linear-gradient(180deg,var(--px-a) 12%,var(--px-b));-webkit-background-clip:text;background-clip:text;color:transparent;transform:skewX(-7deg)}
.dialog.px-nick{position:absolute!important;opacity:0!important;pointer-events:none!important}
#px-top button[data-t="opt"]{display:none!important}
#px-start{position:fixed;inset:0;z-index:2147481000;display:flex;overflow:auto;padding:48px 20px;box-sizing:border-box;color:#f3edff;text-align:center;font:400 14px/1.6 'Instrument Sans','Segoe UI',sans-serif;background:transparent}
html.px-starting{background:#000!important}
html.px-starting body{background:transparent!important}
html.px-starting body::before,html.px-starting body::after{display:none!important}
html.px-starting body>*:not(#px-start):not(#px-bg):not([id^="px-"]){visibility:hidden!important}
img[src*="haxball" i],img[alt*="haxball" i]{display:none!important}
#px-start>div{margin:auto;width:min(368px,100%);display:none;flex-direction:column;align-items:center}
#px-start[data-m="home"]>.home{display:flex;width:min(720px,100%)}
#px-start[data-m="nick"]>.nick{display:flex}
#px-start h2{margin:0 0 22px;font:400 clamp(44px,7vw,68px)/1.15 'Instrument Serif',Georgia,serif;overflow-wrap:anywhere;max-width:100%}
#px-start .who{color:var(--px-a)}
#px-start h2 i{padding-right:4px;color:#fff}
#px-start p{margin:8px 0 26px;color:#a596bd;max-width:320px}
#px-start .brand{margin-bottom:22px;display:flex;align-items:center;gap:8px;color:#a596bd;font-weight:600;white-space:nowrap}
#px-start .brand .mark{width:20px;height:20px}
#px-start .home>.mark{width:88px;height:88px;object-fit:contain;margin-bottom:14px}
#px-start .disc{width:76px;height:76px;border-radius:50%;display:grid;place-items:center;border:3px solid #fff;background:var(--px-grad);color:var(--px-on);font:400 30px 'Instrument Serif',Georgia,serif;box-shadow:0 0 0 4px color-mix(in srgb,var(--px-a) 30%,transparent),0 10px 34px color-mix(in srgb,var(--px-a) 45%,transparent);margin-bottom:10px}
#px-start label{display:flex;align-items:center;gap:8px;width:100%;box-sizing:border-box;padding:0 14px;height:48px;border-radius:12px;background:color-mix(in srgb,var(--px-a) 10%,#0e0e12);border:1px solid color-mix(in srgb,var(--px-a) 30%,transparent);color:#7f6f9c}
#px-start label:focus-within{border-color:var(--px-a)}
#px-start input{flex:1;min-width:0;background:none;border:0;outline:0;color:#fff;font:600 16px 'Instrument Sans','Segoe UI',sans-serif}
#px-start .go{width:100%;margin-top:12px;height:46px;border:0;border-radius:10px;cursor:pointer;color:var(--px-on);background:var(--px-grad);font:400 21px 'Instrument Serif',Georgia,serif}
#px-start .home .go{width:220px}
#px-start .go:hover{filter:brightness(1.1)}
#px-start button:focus-visible{outline:2px solid #fff;outline-offset:2px}
#px-start .link{background:none;border:0;margin-top:14px;color:#a596bd;cursor:pointer;font:600 13px 'Instrument Sans','Segoe UI',sans-serif}
#px-start .hint{font-size:11.5px;margin:12px 0 0}
#px-welcome{text-align:center;margin:0 auto 20px;user-select:none;max-width:92vw;pointer-events:none}
#px-welcome .w{font:900 clamp(38px,6.4vw,84px)/1.02 var(--px-font);text-transform:uppercase;letter-spacing:.02em;background:linear-gradient(180deg,var(--px-a) 8%,var(--px-b));-webkit-background-clip:text;background-clip:text;color:transparent;transform:skewX(-8deg);filter:drop-shadow(0 4px 16px rgba(0,0,0,.85)) drop-shadow(0 8px 28px rgba(255,255,255,.12))}
#px-welcome .u{font:800 clamp(24px,4vw,52px)/1.1 var(--px-font);letter-spacing:.03em;margin-top:4px;background:linear-gradient(180deg,var(--px-b),var(--px-a) 140%);-webkit-background-clip:text;background-clip:text;color:transparent;transform:skewX(-8deg);word-break:break-all}
#px-roomtitle{position:fixed;left:5vw;top:12px;z-index:5;pointer-events:none}
#px-top{position:fixed;top:0;left:0;right:0;height:34px;background:#000;z-index:2147482000;display:flex;align-items:center;padding:0 10px;box-sizing:border-box}
#px-top .pill{display:flex;gap:2px;padding:3px;border-radius:999px;background:#0e0e10;border:1px solid #26262b}
#px-top button{all:unset;display:flex;align-items:center;gap:6px;padding:4px 13px;border-radius:999px;font:800 10.5px/1 "Segoe UI",Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#c9c9cf;cursor:pointer}
#px-top button:hover{color:#fff}
#px-top button.on{background:#fff;color:#000}
#px-top svg{width:13px;height:13px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#px-bg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:#000}
#px-bg .l{position:absolute;inset:-30px;background-position:center;background-repeat:no-repeat}
#px-bg video{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px)}
#px-bg .dim{position:absolute;inset:0;background:#000}
#px-wx{position:fixed;inset:0;width:100vw;height:100vh;z-index:2147480000;pointer-events:none}
html body #px-roomtitle.px-title{font:400 52px/1 'Instrument Serif',Georgia,serif!important;text-transform:none;transform:none;color:#fff!important;-webkit-text-fill-color:#fff!important;background:none}
#px-top button.on img{filter:invert(1)}
#px-mark{position:fixed;left:calc((100vw - min(900px,92vw)) / 2);top:12px;width:52px;height:52px;object-fit:contain;z-index:5;pointer-events:none}
html body #px-roomtitle{left:calc((100vw - min(900px,92vw)) / 2 + 66px)}
#px-find{position:fixed;left:calc((100vw - min(900px,92vw)) / 2 + 210px);top:18px;width:calc(min(900px,92vw) - 210px);display:flex;gap:8px;z-index:6}
#px-find input,#px-find select,#px-find button{height:40px;box-sizing:border-box;border-radius:12px;border:1px solid color-mix(in srgb,var(--px-a) 35%,transparent);background:#0e0e11;color:#fff;font:600 13px 'Instrument Sans','Segoe UI',sans-serif;padding:0 12px;outline:none}
#px-find input{flex:1;min-width:0}
#px-find select{width:170px;cursor:pointer}
#px-find button{cursor:pointer}#px-find button:hover{background:#1c1c21}
#px-find input:focus,#px-find select:focus{border-color:var(--px-a)}
`;
  let skinEl = null;
  function injectSkin() {
    if (!skinEl) { skinEl = mk('style'); skinEl.id = 'px-skin'; }
    if (!skinEl.isConnected) root().appendChild(skinEl);
    if (skinEl.textContent !== SKIN) skinEl.textContent = SKIN;
    if (!document.getElementById('px-font')) {
      const l = mk('link'); l.id = 'px-font'; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Orbitron:wght@700;900&family=Russo+One&family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;600&display=swap';
      root().appendChild(l);
    }
  }
  function applyPalette() {
    const v = paletteVars(), r = root().style;
    r.setProperty('--px-a', v.a); r.setProperty('--px-b', v.b); r.setProperty('--px-on', v.on);
    r.setProperty('--px-grad', `linear-gradient(135deg,${v.a},${v.b})`);
  }

  /* ---------------- fondo ---------------- */
  let BG = null, bgUrl = null, layer = null;
  const hasBigFrame = () => [...document.querySelectorAll('iframe')].some((f) => { const r = f.getBoundingClientRect(); return r.width > innerWidth * 0.7 && r.height > innerHeight * 0.6; });
  const gameIn = (d) => !!d.querySelector('.game-view') || [...d.querySelectorAll('canvas')].some((c) => c.id !== 'px-wx' && c.width >= 300 && c.height >= 200);
  const inGame = () => gameIn(document) || [...document.querySelectorAll('iframe')].some((f) => { try { return !!f.contentDocument && gameIn(f.contentDocument); } catch (e) { return false; } });
  const PRESETS = [
    ['black', ['Negro', 'Black'], '#000'],
    ['violet', ['Morado', 'Purple'], 'radial-gradient(60% 55% at 50% 0%,rgba(122,62,190,.42),transparent 70%),#11091e'],
    ['red', ['Rojo', 'Red'], 'radial-gradient(60% 55% at 50% 0%,rgba(190,40,55,.45),transparent 70%),#19070b'],
    ['blue', ['Azul', 'Blue'], 'radial-gradient(60% 55% at 50% 0%,rgba(45,95,210,.45),transparent 70%),#070c1c'],
    ['green', ['Verde', 'Green'], 'radial-gradient(60% 55% at 50% 0%,rgba(30,145,85,.45),transparent 70%),#06130e'],
    ['orange', ['Naranja', 'Orange'], 'radial-gradient(60% 55% at 50% 0%,rgba(215,105,25,.45),transparent 70%),#170c05'],
    ['pink', ['Rosa', 'Pink'], 'radial-gradient(60% 55% at 50% 0%,rgba(205,55,135,.45),transparent 70%),#180713'],
    ['cyan', ['Celeste', 'Cyan'], 'radial-gradient(60% 55% at 50% 0%,rgba(25,145,180,.45),transparent 70%),#051319'],
    ['waves', ['Ondas', 'Waves'], 'radial-gradient(900px 560px at 85% 15%,rgba(255,255,255,.13),transparent 62%),radial-gradient(800px 600px at 8% 95%,rgba(255,255,255,.09),transparent 60%),linear-gradient(160deg,#050505,#17171c 50%,#050505)'],
    ['aurora', ['Aurora', 'Aurora'], 'radial-gradient(700px 500px at 20% 20%,color-mix(in srgb,var(--px-a) 38%,transparent),transparent 65%),radial-gradient(760px 560px at 85% 80%,color-mix(in srgb,var(--px-b) 42%,transparent),transparent 65%),#030304'],
    ['carbon', ['Carbono', 'Carbon'], 'repeating-linear-gradient(45deg,#0a0a0c 0 7px,#131316 7px 14px)'],
    ['grid', ['Cuadr\u00edcula', 'Grid'], 'linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px) 0 0/44px 44px,linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px) 0 0/44px 44px,#050506']
  ];
  function applyBg() {
    const need = !hasBigFrame() && !inGame();
    if (!need) { if (layer) layer.style.display = 'none'; return; }
    if (!document.body) return;
    if (!layer || !layer.isConnected) { layer = mk('div'); layer.id = 'px-bg'; document.body.insertBefore(layer, document.body.firstChild); layer.dataset.k = ''; }
    layer.style.display = '';
    const p = P(), key = [p.bgHas && BG ? BG.name + (BG.data || '').length : p.bgPreset, p.bgFit, p.bgDim, p.bgBlur, p.palette, p.c1, p.c2].join('|');
    if (layer.dataset.k === key) return;
    layer.dataset.k = key; layer.textContent = '';
    const blur = p.bgBlur ? `blur(${p.bgBlur}px)` : '';
    if (p.bgHas && BG && BG.data) {
      if (bgUrl) { URL.revokeObjectURL(bgUrl); bgUrl = null; }
      fetch(BG.data).then((r) => r.blob()).then((b) => {
        bgUrl = URL.createObjectURL(b);
        if (BG.kind === 'video') {
          const v = mk('video'); v.src = bgUrl; v.autoplay = true; v.muted = true; v.loop = true; v.playsInline = true; v.style.objectFit = p.bgFit === 'contain' ? 'contain' : p.bgFit === 'stretch' ? 'fill' : 'cover'; v.style.filter = blur; layer.prepend(v); v.play().catch(() => {});
        } else {
          const d = mk('div', 'l'); d.style.backgroundImage = `url(${bgUrl})`; d.style.backgroundSize = p.bgFit === 'contain' ? 'contain' : p.bgFit === 'stretch' ? '100% 100%' : 'cover'; d.style.filter = blur; layer.prepend(d);
        }
      }).catch(() => {});
    } else {
      const pr = PRESETS.find((x) => x[0] === p.bgPreset) || PRESETS[0];
      const d = mk('div', 'l'); d.style.background = pr[2]; d.style.filter = blur; layer.appendChild(d);
    }
    const dim = mk('div', 'dim'); dim.style.opacity = String((p.bgHas && BG ? p.bgDim : Math.min(p.bgDim, 0)) / 100); layer.appendChild(dim);
  }
  function loadBg(cb) {
    try { chrome.storage.local.get('pxBg', (r) => { BG = r && r.pxBg || null; cb && cb(); }); } catch (e) { cb && cb(); }
  }

  /* ---------------- tiempo ---------------- */
  const WEATHER = [['none', ['Ninguno', 'None'], '\u2205'], ['sunny', ['Soleado', 'Sunny'], '\u2600'], ['snow', ['Nevado', 'Snowy'], '\u2744'], ['rain', ['Lluvia', 'Rain'], '\u2602'],
    ['storm', ['Tormenta', 'Storm'], '\u26a1'], ['fog', ['Niebla', 'Fog'], '\u2601'], ['stars', ['Estrellas', 'Stars'], '\u2726']];
  let wx = null, wctx = null, wst = null, wraf = 0, wkey = '';
  function wxStop() { if (wraf) cancelAnimationFrame(wraf); wraf = 0; if (wx) { wx.remove(); wx = null; } wst = null; wkey = ''; }
  function applyWeather() {
    const p = P(), style = p.weather;
    const show = style !== 'none' && !hasBigFrame() && (!inGame() || p.wInGame);
    if (!show) { wxStop(); return; }
    const key = style + '|' + p.wIntensity;
    if (wx && wx.isConnected && wkey === key) return;
    wxStop(); wkey = key;
    wx = mk('canvas'); wx.id = 'px-wx'; wx.width = innerWidth; wx.height = innerHeight; root().appendChild(wx); wctx = wx.getContext('2d');
    const W = () => wx.width, H = () => wx.height, I = p.wIntensity / 100, R = Math.random;
    const mkP = (n, f) => Array.from({ length: n }, f);
    if (style === 'snow') wst = mkP(Math.round(50 + I * 230), () => ({ x: R() * W(), y: R() * H(), r: 1 + R() * 3.2, vy: 0.5 + R() * 1.6, ph: R() * 6.28 }));
    else if (style === 'rain' || style === 'storm') wst = mkP(Math.round((60 + I * 300) * (style === 'storm' ? 1.5 : 1)), () => ({ x: R() * (W() + 200), y: R() * H(), l: 10 + R() * 18, vy: 12 + R() * 12 }));
    else if (style === 'fog') wst = mkP(7, (_, i) => ({ x: R() * W(), y: R() * H(), r: Math.max(W(), H()) * (0.25 + R() * 0.25), vx: (R() < 0.5 ? -1 : 1) * (0.08 + R() * 0.25) }));
    else if (style === 'stars') wst = { s: mkP(Math.round(50 + I * 160), () => ({ x: R() * W(), y: R() * H(), r: 0.5 + R() * 1.6, ph: R() * 6.28, sp: 0.01 + R() * 0.04 })), shoot: null };
    else wst = { t: 0 };
    let flash = 0, t0 = 0;
    const loop = () => {
      wraf = requestAnimationFrame(loop);
      if (document.hidden || !wx) return;
      if (wx.width !== innerWidth || wx.height !== innerHeight) { wx.width = innerWidth; wx.height = innerHeight; }
      const c = wctx, w = W(), h = H(); t0++;
      c.clearRect(0, 0, w, h);
      if (style === 'snow') {
        c.fillStyle = 'rgba(255,255,255,.88)';
        wst.forEach((s) => { s.y += s.vy; s.x += Math.sin(s.ph + t0 * 0.02) * 0.6; if (s.y > h + 5) { s.y = -5; s.x = Math.random() * w; } c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill(); });
      } else if (style === 'rain' || style === 'storm') {
        if (style === 'storm') { c.fillStyle = 'rgba(0,0,25,.22)'; c.fillRect(0, 0, w, h); if (Math.random() < 0.004) flash = 1; if (flash > 0.02) { c.fillStyle = `rgba(255,255,255,${flash * 0.3})`; c.fillRect(0, 0, w, h); flash *= 0.86; } }
        c.strokeStyle = 'rgba(190,210,255,.5)'; c.lineWidth = 1.3; c.beginPath();
        wst.forEach((d) => { d.y += d.vy; d.x -= d.vy * 0.18; if (d.y > h) { d.y = -20; d.x = Math.random() * (w + 200); } c.moveTo(d.x, d.y); c.lineTo(d.x + d.l * 0.18, d.y - d.l); });
        c.stroke();
      } else if (style === 'fog') {
        wst.forEach((b) => { b.x += b.vx; if (b.x < -b.r) b.x = w + b.r; if (b.x > w + b.r) b.x = -b.r; const g = c.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r); g.addColorStop(0, `rgba(205,210,222,${0.07 + I * 0.1})`); g.addColorStop(1, 'rgba(205,210,222,0)'); c.fillStyle = g; c.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2); });
      } else if (style === 'stars') {
        c.fillStyle = 'rgba(0,0,12,.18)'; c.fillRect(0, 0, w, h);
        wst.s.forEach((s) => { s.ph += s.sp; c.fillStyle = `rgba(255,255,255,${0.35 + 0.6 * Math.abs(Math.sin(s.ph))})`; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill(); });
        if (!wst.shoot && Math.random() < 0.006) wst.shoot = { x: Math.random() * w * 0.8, y: Math.random() * h * 0.4, l: 0 };
        if (wst.shoot) { const s = wst.shoot; s.l += 14; s.x += 11; s.y += 6; const g = c.createLinearGradient(s.x, s.y, s.x - 90, s.y - 50); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = g; c.lineWidth = 2; c.beginPath(); c.moveTo(s.x, s.y); c.lineTo(s.x - 90, s.y - 50); c.stroke(); if (s.l > 520) wst.shoot = null; }
      } else if (style === 'sunny') {
        const sx = w * 0.86, sy = h * 0.1, rr = Math.max(w, h) * 0.75, pulse = 0.9 + 0.1 * Math.sin(t0 * 0.02);
        let g = c.createRadialGradient(sx, sy, 0, sx, sy, rr); g.addColorStop(0, `rgba(255,224,140,${(0.22 + I * 0.22) * pulse})`); g.addColorStop(0.35, `rgba(255,190,90,${0.08 + I * 0.08})`); g.addColorStop(1, 'rgba(255,170,60,0)');
        c.fillStyle = g; c.fillRect(0, 0, w, h);
        c.save(); c.translate(sx, sy); c.rotate(t0 * 0.0012); c.fillStyle = `rgba(255,236,170,${0.035 + I * 0.05})`;
        for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(rr, -rr * 0.05); c.lineTo(rr, rr * 0.05); c.closePath(); c.fill(); }
        c.restore();
        g = c.createRadialGradient(sx, sy, 0, sx, sy, 46); g.addColorStop(0, 'rgba(255,250,220,.95)'); g.addColorStop(1, 'rgba(255,230,140,0)'); c.fillStyle = g; c.beginPath(); c.arc(sx, sy, 46, 0, 7); c.fill();
      }
    };
    loop();
  }

  /* ---------------- vistas de Haxball ---------------- */
  const nickName = () => { try { let v = localStorage.getItem('player_name'); if (!v) return ''; try { const j = JSON.parse(v); if (typeof j === 'string') v = j; } catch (e) {} return v; } catch (e) { return ''; } };
  const h1Of = (re) => [...document.querySelectorAll('.dialog h1')].find((h) => re.test(h.textContent.trim()));
  let welcome = null, nickInput = null;
  function hideLogos(view) {
    document.querySelectorAll('img[src*="logo" i],[class*="logo" i],[id*="logo" i]').forEach((e) => {
      if (e.closest('#px-start,#px-orb,#px-top,#px-panel-host')) return;
      e.style.setProperty('display', 'none', 'important');
    });
    /* fondos del contenedor (por si el logo es una imagen de fondo) */
    let n = view;
    while (n && n !== document.body && n.nodeType === 1) { n.style.setProperty('background-image', 'none', 'important'); n.style.setProperty('background-color', 'transparent', 'important'); n = n.parentElement; }
  }
  /* pantalla de inicio y apodo propias; el dialogo original queda oculto y recibe el valor */
  let entered = false, mode = '', nickDlg = null;
  const HTML = `<div class="home">
<img class="mark" alt=""><h2>Hola <span class="who"></span></h2>
<button type="button" class="go rooms">Jugar online</button><button type="button" class="quest" style="margin-top:10px;padding:8px 22px;border-radius:999px;background:transparent;border:1px solid #ffffff55;color:#fff;font:inherit;cursor:pointer">Kaka Quest</button><small style="margin-top:6px;opacity:.6">Minijuego sin conexión</small><button type="button" class="link">Cambiar apodo</button></div>
<div class="nick"><div class="brand"><img class="mark" alt="">Kakaroto Client</div><div class="disc"></div><h2><i>Apodo</i></h2>
<label><span>@</span><input maxlength="25" spellcheck="false" autocomplete="off" aria-label="Apodo"><small></small></label>
<button type="button" class="go">Entrar a las salas</button></div>`;
  function setMode(m) {
    mode = m; welcome.dataset.m = m;
    if (m === 'nick') setTimeout(() => nickInput && welcome && welcome.querySelector('input').focus(), 0);
  }
  function skinNick() {
    const h = h1Of(/choose nickname/i);
    if (!h) { root().classList.remove('px-starting'); if (welcome) { welcome.remove(); welcome = null; entered = true; } return; }
    const dlg = h.closest('.dialog'); if (!dlg) return;
    nickDlg = dlg; dlg.classList.add('px-nick');
    hideLogos(dlg.parentElement || dlg);
    nickInput = dlg.querySelector('input');
    if (!nickInput) return;
    root().classList.add('px-starting');
    if (welcome && welcome.isConnected) { setWelcome(); return; }
    if (document.getElementById('px-start')) return;
    if (document.getElementById('px-start')) return; /* otra copia activa */
    welcome = mk('div'); welcome.id = 'px-start'; welcome.innerHTML = HTML;
    welcome.querySelectorAll('.mark').forEach((i) => { i.src = chrome.runtime.getURL('img/panther.png'); });
    const inp = welcome.querySelector('input');
    inp.value = (nickInput.value || nickName()).slice(0, 25);
    const send = () => {
      nickInput.value = inp.value;
      nickInput.dispatchEvent(new Event('input', { bubbles: true }));
      setWelcome();
    };
    const go = () => {
      if (!inp.value.trim()) { setMode('nick'); return; }
      send();
      const ok = nickDlg.querySelector('button[data-hook="ok"]');
      if (ok) ok.click();
    };
    inp.addEventListener('input', send);
    welcome.querySelectorAll('.go:not(.quest)').forEach((x) => x.addEventListener('click', go));
    welcome.querySelector('.quest').addEventListener('click', () => window.__kkQuest?.());
    welcome.querySelector('.link').addEventListener('click', () => setMode('nick'));
    ['keydown', 'keyup', 'keypress'].forEach((t) => welcome.addEventListener(t, (e) => {
      e.stopPropagation();
      if (t === 'keydown' && e.key === 'Enter' && e.target === inp) { e.preventDefault(); go(); }
    }));
    document.body.appendChild(welcome);
    setMode(!entered && inp.value.trim() ? 'home' : 'nick');
    setWelcome();
  }
  function setWelcome() {
    if (!welcome) return;
    const v = welcome.querySelector('input').value.trim();
    const put = (q, t) => { const e = welcome.querySelector(q); if (e.textContent !== t) e.textContent = t; };
    put('.who', '@' + (v || 'player'));
    put('.disc', Array.from(v || '?').slice(0, 2).join('').toUpperCase());
    put('small', welcome.querySelector('input').value.length + '/25');
  }
  let roomTitle = null, mark = null, find = null;
  let query = '', country = '';
  /* enlace de sala pegado: devuelve la direccion limpia o '' */
  const roomLink = (v) => {
    const m = v.match(/haxball\.com\/play\?c=([\w-]+)(?:&p=([\w-]+))?/i);
    return m ? 'https://www.haxball.com/play?c=' + m[1] + (m[2] ? '&p=' + m[2] : '') : '';
  };
  const countryName = (code) => { try { return new Intl.DisplayNames(['es'], { type: 'region' }).of(code.toUpperCase()); } catch (e) { return code.toUpperCase(); } };
  function filterRooms(dlg) {
    const codes = new Set(), q = roomLink(query) ? '' : query.trim().toLowerCase();
    dlg.querySelectorAll('tbody tr').forEach((tr) => {
      const flag = tr.querySelector('.flagico'), code = ((flag && flag.className.match(/\bf-([a-z]{2})\b/i)) || [])[1] || '';
      if (code) codes.add(code.toLowerCase());
      const name = (tr.querySelector('[data-hook="name"]') || tr.cells[0] || tr).textContent.toLowerCase();
      const show = (!q || name.includes(q)) && (!country || code.toLowerCase() === country);
      tr.style.display = show ? '' : 'none';
    });
    if (country) codes.add(country);
    const sel = find.querySelector('select'), list = [...codes].sort((a, b) => countryName(a).localeCompare(countryName(b))), key = list.join();
    if (sel.dataset.k !== key) {
      sel.dataset.k = key;
      sel.replaceChildren(new Option('Seleccionar país', ''), ...list.map((c) => new Option(countryName(c), c)));
      sel.value = country;
    }
  }
  function ensureFind(dlg) {
    if (!find || !find.isConnected) {
      find = mk('div'); find.id = 'px-find';
      const inp = mk('input'), sel = mk('select');
      inp.type = 'text'; inp.placeholder = 'Busca una sala o pega su enlace'; inp.value = query; inp.spellcheck = false;
      const join = () => { const url = roomLink(inp.value); if (url) window.top.location.href = url; };
      inp.oninput = () => { query = inp.value; skinRooms(); };
      inp.onpaste = () => setTimeout(join, 0);
      inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Enter') join(); };
      sel.onchange = () => { country = sel.value; skinRooms(); };
      const acc = mk('button'); acc.type = 'button'; acc.textContent = 'Accesorios'; acc.onclick = () => requestOpen('acc');
      find.append(inp, sel); document.body.appendChild(find);
    }
    filterRooms(dlg);
  }
  function skinRooms() {
    const h = h1Of(/room list/i);
    if (!h || inGame()) { [roomTitle, mark, find].forEach((e) => e && e.remove()); roomTitle = mark = find = null; if (h) h.closest('.dialog') && h.closest('.dialog').classList.remove('px-rooms'); return; }
    const dlg = h.closest('.dialog'); if (!dlg) return;
    dlg.classList.add('px-rooms'); hideLogos(dlg.parentElement || dlg);
  }

  /* ---------------- barra superior (solo ventana principal) ---------------- */
  let top = null, topPills = null;
  const ICON_HOME = '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/></svg>';
  const ICON_HANGER = '<svg viewBox="0 0 24 24"><path d="M12 8a2.5 2.5 0 1 0-2.5-2.5"/><path d="M12 8v2.5L3 17a1.5 1.5 0 0 0 1 2.6h16a1.5 1.5 0 0 0 1-2.6l-9-6.5"/></svg>';
  function ensureTop() {
    if (!isTop || !document.body) return;
    /* ocultar la barra original (News, Play, About, Community) sin mover el resto de la pagina */
    const words = /^(news|play|about|community)$/i;
    const el = [...document.querySelectorAll('a,span,div,li,button')].find((e) => e.children.length === 0 && words.test(e.textContent.trim()) && e.getBoundingClientRect().top < 80 && !e.closest('#px-top,#px-panel-host,.dialog'));
    if (el) {
      let bar = el, n = el.parentElement;
      while (n && n !== document.body && n.getBoundingClientRect().height < 90) { bar = n; if (n.getBoundingClientRect().width >= innerWidth * 0.95) break; n = n.parentElement; }
      if (bar && bar !== document.body) bar.style.setProperty('visibility', 'hidden', 'important');
    }
    if (top && top.isConnected) return;
    top = mk('div'); top.id = 'px-top'; top.style.display = 'none';
    top.innerHTML = `<div class="pill"><button data-t="rooms" class="on">${ICON_HOME}<span>${T(['SALAS', 'ROOMS'])}</span></button><button data-t="acc">${ICON_HANGER}<span>${T(['ACCESORIOS', 'ACCESSORIES'])}</span></button><button data-t="opt"><img alt="" src="${chrome.runtime.getURL('img/panther.png')}" style="width:16px;height:16px;object-fit:contain"><span>KAKAROTO</span></button></div>`;
    topPills = [...top.querySelectorAll('button')];
    topPills[0].onclick = () => { window.__pxQuickToggle && window.__pxQuickToggle(false); closePanel(); };
    topPills[1].onclick = () => { window.__pxQuickToggle && window.__pxQuickToggle(false); openPanel('acc'); };
    topPills[2].onclick = () => { closePanel(); window.__pxQuickToggle && window.__pxQuickToggle(true); topPills.forEach((b, i) => b.classList.toggle('on', i === 2)); };
    document.body.appendChild(top);
  }
  let wasInGame = false;
  function syncTop() {
    if (!top) return;
    const g = inGame();
    /* en la lista de salas no se muestra la barra, salvo con accesorios u opciones abiertos */
    const inRooms = [document, ...[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentDocument; } catch (e) { return null; } })]
      .some((d) => d && [...d.querySelectorAll('.dialog h1')].some((h) => /room list/i.test(h.textContent)));
    const busy = (panelHost && panelHost.isConnected) || topPills[2].classList.contains('on');
    const home = [document, ...[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentDocument; } catch (e) { return null; } })].some((d) => d && d.getElementById('px-start'));
    top.style.display = home && !g ? '' : 'none';
    
    if (g && !wasInGame) { window.__pxQuickToggle && window.__pxQuickToggle(false); closePanel(); }
    wasInGame = g;
  }
  function setTopActive(acc) { if (!topPills) return; topPills[0].classList.toggle('on', !acc); topPills[1].classList.toggle('on', !!acc); topPills[2].classList.remove('on'); }
  function requestOpen(tab) { if (isTop) openPanel(tab); else { try { window.top.postMessage({ pxOpen: tab }, '*'); } catch (e) {} } }
  window.addEventListener('message', (e) => { if (isTop && e.data && e.data.pxOpen) openPanel(e.data.pxOpen); });

  /* ---------------- panel de accesorios ---------------- */
  const SIDE = [
    ['kkplus', ['Chat', 'Chat'], ['', ''], '<svg viewBox="0 0 24 24"><path d="M4 4h16v12H9l-5 4z"/></svg>'],
    ['bg', ['Fondos', 'Backgrounds'], ['Pon tu propio fondo', 'Use your own background'], '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>'],
    ['colors', ['Colores', 'Colors'], ['Paleta y degradados', 'Palette and gradients'], '<svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s-.5-2 1-2H17a4 4 0 0 0 4-4c0-5-4-10-9-10z"/><circle cx="8" cy="11" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16" cy="11" r="1"/></svg>'],
    ['grass', ['C\u00e9sped', 'Grass'], ['Elige el estilo del campo', 'Pick the pitch style'], '<svg viewBox="0 0 24 24"><path d="M3 21h18M6 21c0-5-1-8-3-10M10 21c0-7 0-12 2-17 2 5 2 10 2 17M18 21c0-5 1-8 3-10"/></svg>'],
    ['goals', ['Porter\u00edas', 'Goals'], ['Elige el estilo de las porter\u00edas', 'Pick the goal style'], '<svg viewBox="0 0 24 24"><path d="M3 20V6h18v14M3 10h18M9 6v12M15 6v12"/></svg>'],
    ['stadium', ['Estadio', 'Stadium'], ['', ''], '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="7"/><rect x="8" y="10" width="8" height="4"/></svg>'],
    ['board', ['Marcador', 'Scoreboard'], ['', ''], '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M12 6v12"/></svg>'],
    ['font', ['Tipograf\u00eda', 'Font'], ['', ''], '<svg viewBox="0 0 24 24"><path d="M5 7V5h14v2M12 5v14M9 19h6"/></svg>'],
    ['weather', ['Tiempo', 'Weather'], ['Sol, nieve, lluvia...', 'Sun, snow, rain...'], '<svg viewBox="0 0 24 24"><path d="M7 18a4 4 0 1 1 .8-7.9A5.5 5.5 0 0 1 18 11a3.5 3.5 0 0 1-.5 7z"/></svg>'],
    ['image', ['Imagen', 'Image'], ['Color y grosor de l\u00edneas', 'Colour and line thickness'], '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/></svg>'],
    ['kits', ['Kits', 'Kits'], ['Equipaciones de f\u00fatbol y baloncesto', 'Football and basketball kits'], '<svg viewBox="0 0 24 24"><path d="M8 3L3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c-1 3-7 3-8 0z"/></svg>'],
    ['auras', ['Auras', 'Auras'], ['Rodea la pelota o tu jugador', 'Around the ball or your player'], '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="4"/><path d="M12 3c2 3 7 5 7 10a7 7 0 0 1-14 0c0-3 2-4 3-6 1 1 1 2 2 2 1-2 0-4 2-6z"/></svg>'],
    ['lang', ['Idioma', 'Language'], ['', ''], '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c4 4 4 14 0 18-4-4-4-14 0-18"/></svg>'],
    ['video', ['Video', 'Video'], ['De .hbr2 a .mp4', '.hbr2 to .mp4'], '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/></svg>'],
    ['gear', ['Accesorios', 'Accessories'], ['Personaliza tu disco', 'Customise your disc'], '<svg viewBox="0 0 24 24"><path d="M6 15c0-12 12-12 12 0M3 16h18"/><circle cx="12" cy="5" r="1"/></svg>'],
    ['disc3d', ['Disco 3D', '3D disc'], ['Volumen y sombra', 'Volume and shadow'], '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 9a5 5 0 0 1 4-2"/></svg>'],
    ['cele', ['Celebraciones', 'Celebrations'], ['Tu chapa celebra los goles', 'Your disc celebrates goals'], '<svg viewBox="0 0 24 24"><path d="M12 3l2.5 6 6.5.5-5 4 1.5 6.5-5.5-3.5L6.5 20 8 13.5l-5-4 6.5-.5z"/></svg>'],
    ['profiles', ['Perfiles', 'Profiles'], ['Guarda tus combinaciones', 'Save your setups'], '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'],
    ['auth', ['Auth', 'Auth'], ['Cambiar de identidad', 'Switch identity'], '<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="4"/><path d="M12 12h9v4M17 12v3"/></svg>'],
    ['restore', ['Restaurar', 'Restore'], ['Volver a los ajustes de fábrica', 'Back to factory settings'], '<svg viewBox="0 0 24 24"><path d="M4 4v6h6M4.5 10a8 8 0 1 1 1 7"/></svg>'],
    ['teclas', ['Teclas', 'Keys'], ['Tus teclas en pantalla', 'Your keys on screen'], '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3"/><path d="M7 10h.01M12 10h.01M17 10h.01M8 14h8"/></svg>'],
    ['atajos', ['Atajos', 'Shortcuts'], ['Todas las teclas del cliente', 'Every client hotkey'], '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>'],
  ];
  const UI_CSS = `
.grid{margin-bottom:18px}
.card:not(:has(.sw,.wi)){padding:15px 10px}
.ov{background:rgba(6,7,9,.72)}
.win{width:min(960px,95vw);height:min(680px,94vh);background:#101216;border-color:#262a32;border-radius:24px}
.hd{border:0;padding:18px 24px 6px}.hd b{font-size:19px}.hd small{display:none}
.x{border:0;background:#1a1d23;border-radius:50%}
.bd{flex-direction:column}
.sb{width:auto;display:grid;grid-template-columns:repeat(6,1fr);gap:8px;border:0;padding:12px 24px;overflow:visible}
.lbl{display:block;grid-column:1/-1;margin:2px 0;padding:0;font-size:12px;font-weight:800;letter-spacing:.1em;color:#9096a1}
.si{flex-direction:column;gap:8px;justify-content:center;padding:14px 4px;margin:0;border-radius:16px;background:#181b21;font-size:13px}
.si svg{width:24px;height:24px}
.si:hover{background:#21252d}
.si.on{background:var(--px-a,#fff);border-color:var(--px-a,#fff);color:#0b0c0f}
.si:focus-visible,.card:focus-visible,.bt:focus-visible{outline:2px solid var(--px-a,#fff);outline-offset:2px}
.ct{padding:10px 24px 24px}
.ph{border:0;padding:0;margin:4px 0 16px}.ph .ic{display:none}.ph h2{font-size:24px}.ph p{font-size:14px;color:#9096a1}
.sec{font-size:15px;letter-spacing:0;text-transform:none;margin:24px 0 12px}.sec::first-letter{text-transform:uppercase}
.sec{text-transform:lowercase}.sec::first-letter{text-transform:uppercase}
.grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:14px}
.card{border:2px solid transparent;background:#181b21;border-radius:18px;padding:8px 8px 10px}
.card:hover{background:#21252d;border-color:transparent}.card.on{border-color:var(--px-a,#fff);box-shadow:none}
.card .sw,.card .wi{height:84px;border:0;border-radius:12px}.card .wi{font-size:38px;background:#0b0d10}
.row,.cur,.prev{background:#181b21;border:0;border-radius:16px}.row{padding:15px 18px}
.drop{min-height:170px;border-color:#363b45;background:#14171c;border-radius:18px}
.drop .big{font:700 19px/1.3 'Segoe UI',sans-serif;text-transform:none;background:none;color:#fff}
.bt{border:0;background:#262a33;border-radius:999px}.bt:hover{background:#323743}
.bd{flex-direction:row}
.sb{display:block;width:200px;flex:none;padding:8px 12px 16px;overflow-y:auto;border-right:1px solid #262a32}
.lbl{display:block}
.si{flex-direction:row;justify-content:flex-start;gap:11px;padding:9px 12px;margin-bottom:4px;border-radius:12px;background:transparent}
.si svg{width:18px;height:18px}
.pv{display:block;width:100%;border-radius:16px;margin-bottom:12px}
.row input.tx{background:#111115;color:#fff;border:1px solid #2c2c33;border-radius:10px;padding:6px 10px}
.prev{margin:0 0 12px}
.boards{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
${window.__pxWheelCSS || ''}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px}
.off{border:0;border-radius:14px;background:#fff;color:#111;font-weight:700;padding:14px;cursor:pointer}
.q{border:1px solid #2c2c33;border-radius:14px;background:#181b21;color:#fff;padding:0 14px}
.teams{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px}
.team{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:14px;background:#181b21;border:2px solid transparent;cursor:pointer;min-width:0}
.team:hover{background:#21252d}.team.on{border-color:#fff}
.team canvas{width:48px;height:36px;flex:none}
.team b{display:block;font-size:12.5px}.team small{display:block;font-size:11px;color:#8b8f99}
`;
  const PANEL_CSS = `
:host{all:initial}
*{box-sizing:border-box;font-family:'Segoe UI',Inter,Arial,sans-serif}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.74);display:flex;align-items:center;justify-content:center;color:#fff}
.win{width:min(1020px,95vw);height:min(660px,92vh);background:#09090b;border:1px solid #232328;border-radius:20px;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 100px rgba(0,0,0,.7)}
.hd{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #1b1b1f}
.hd img{width:36px;height:36px;object-fit:contain;padding:5px;border-radius:10px;background:#000;border:1px solid #26262b}
.hd b{font-size:15px;letter-spacing:.02em}.hd small{color:#7d7d85;margin-left:6px}.hd .sp{flex:1}
.x{width:34px;height:34px;border-radius:10px;border:1px solid #2a2a30;background:#0f0f12;color:#ddd;font-size:20px;cursor:pointer;line-height:1}.x:hover{background:#1c1c20;color:#fff}
.bd{flex:1;display:flex;min-height:0}
.sb{width:224px;border-right:1px solid #1b1b1f;padding:14px 12px;overflow:auto;flex:none}
.lbl{font-size:10px;letter-spacing:.16em;color:#6f6f77;font-weight:800;margin:6px 8px 8px}
.si{display:flex;align-items:center;gap:11px;padding:11px 12px;border-radius:12px;border:1px solid transparent;color:#c9c9cf;cursor:pointer;font-size:13.5px;font-weight:600;margin-bottom:4px}
.si svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}
.si:hover{background:#121216;color:#fff}
.si.on{background:#101014;border-color:var(--px-a,#fff);color:#fff}
.ct{flex:1;overflow:auto;padding:22px 28px 28px;min-width:0}
.ct::-webkit-scrollbar{width:8px}.ct::-webkit-scrollbar-thumb{background:#2a2a30;border-radius:4px}
.ph{display:flex;align-items:center;gap:14px;margin-bottom:20px;padding-bottom:16px;border-bottom:1px solid #1b1b1f}
.ph .ic{width:44px;height:44px;border-radius:12px;border:1px solid #2a2a30;background:#0f0f12;display:grid;place-items:center}
.ph .ic svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ph h2{margin:0;font-size:20px}.ph p{margin:2px 0 0;color:#8b8b93;font-size:13px}
.sec{font-size:11px;letter-spacing:.14em;font-weight:800;color:#d9d9de;margin:22px 0 12px}
.drop{border:2px dashed #34343b;border-radius:22px;min-height:230px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;cursor:pointer;text-align:center;padding:24px;transition:.15s;background:#0b0b0d}
.drop:hover,.drop.over{border-color:var(--px-a,#fff);background:#101014}
.drop .big{font:900 italic 30px/1.1 ${GAMER};letter-spacing:.02em;text-transform:uppercase;background:linear-gradient(180deg,var(--px-a,#fff),var(--px-b,#888));-webkit-background-clip:text;background-clip:text;color:transparent}
.drop .sm{color:#8b8b93;font-size:13px}.drop svg{width:46px;height:46px;fill:none;stroke:#777;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.cur{display:flex;align-items:center;gap:14px;padding:12px;border:1px solid #1f1f24;border-radius:16px;background:#0c0c0f;margin-top:14px}
.cur .th{width:120px;height:68px;border-radius:10px;background:#000 center/cover;border:1px solid #26262b;overflow:hidden}.cur .th video{width:100%;height:100%;object-fit:cover}
.cur .nm{flex:1;min-width:0}.cur .nm b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cur .nm small{color:#8b8b93}
.bt{padding:9px 16px;border-radius:12px;border:1px solid #2c2c33;background:#111115;color:#fff;font-weight:700;font-size:12.5px;cursor:pointer}.bt:hover{background:#1c1c21;border-color:#4a4a52}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:12px}
.card{border:1px solid #1f1f24;border-radius:16px;background:#0d0d10;padding:10px;text-align:center;cursor:pointer;font-size:12.5px;font-weight:600;color:#cfcfd4}
.card:hover{border-color:#4a4a52}.card.on{border-color:var(--px-a,#fff);box-shadow:0 0 0 1px var(--px-a,#fff);color:#fff}
.card .sw{height:58px;border-radius:11px;margin-bottom:8px;border:1px solid rgba(255,255,255,.08)}
.card .wi{height:58px;border-radius:11px;margin-bottom:8px;background:#000;border:1px solid #26262b;display:grid;place-items:center;font-size:26px}
.row{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:13px 16px;border:1px solid #1d1d22;border-radius:14px;background:#0c0c0f;margin-bottom:8px;font-size:13.5px}
.row input[type=range]{width:230px;accent-color:var(--px-a,#fff)}.row span.v{color:#8b8b93;width:36px;text-align:right}
.row select,.row input[type=color]{background:#111115;color:#fff;border:1px solid #2c2c33;border-radius:10px;padding:6px 10px}
.row input[type=color]{padding:0;width:46px;height:32px}
.tg{width:44px;height:24px;border-radius:12px;background:#33333a;position:relative;cursor:pointer;flex:none}.tg::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.15s}.tg.on{background:#8a5cf5}.tg.on::after{left:23px;background:#fff}
.prev{margin-top:16px;padding:22px;border-radius:18px;border:1px solid #1d1d22;background:#0b0b0e;text-align:center}
.prev .t{font:900 italic 38px/1.1 ${GAMER};text-transform:uppercase;background:linear-gradient(135deg,var(--px-a,#fff),var(--px-b,#888));-webkit-background-clip:text;background-clip:text;color:transparent}
.soon{height:100%;min-height:360px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center}
.soon .big{font:900 italic 54px/1 ${GAMER};letter-spacing:.03em;background:linear-gradient(180deg,var(--px-a,#fff),var(--px-b,#888));-webkit-background-clip:text;background-clip:text;color:transparent}
.soon p{color:#8b8b93;margin:0}
.err{color:#ff8b8b;font-size:12.5px;margin-top:8px}
`;
  let panelHost = null, panelSec = 'bg';
  function closePanel() {
    if (panelHost) {
      panelHost.remove(); panelHost = null;
      /* en partida, el teclado vuelve al juego */
      if (inGame()) document.querySelector('iframe')?.contentWindow?.focus();
    }
    setTopActive(false);
  }
  function openPanel(tab) {
    if (!isTop) return;
    ensureTop(); setTopActive(true);
    if (SIDE.some((s) => s[0] === tab)) panelSec = tab;
    if (panelHost && panelHost.isConnected) { panelDraw(); return; }
    panelHost = mk('div'); panelHost.id = 'px-panel-host'; panelHost.style.cssText = 'position:fixed;inset:0;z-index:2147483000';
    const sh = panelHost.attachShadow({ mode: 'open' });
    const st = mk('style'); st.textContent = PANEL_CSS + ((window.__pxMenu && window.__pxMenu.css) || '') + UI_CSS; sh.appendChild(st);
    const ov = mk('div', 'ov'), win = mk('div', 'win'); ov.appendChild(win); sh.appendChild(ov);
    ['keydown', 'keyup', 'keypress'].forEach((ev) => ov.addEventListener(ev, (e) => { e.stopPropagation(); if (ev === 'keydown' && e.key === 'Escape') closePanel(); }));
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) closePanel(); });
    const hd = mk('div', 'hd'); const lg = mk('img'); lg.src = chrome.runtime.getURL('img/panther.png');
    let ver = ''; try { ver = chrome.runtime.getManifest().version; } catch (e) {}
    const nm = mk('div'); nm.innerHTML = '<b>Kakaroto Client</b><small>v' + ver + '</small>';
    const x = mk('button', 'x', '\u00d7'); x.onclick = closePanel;
    hd.append(lg, nm, mk('div', 'sp'), x);
    const bd = mk('div', 'bd'), sb = mk('div', 'sb'), ct = mk('div', 'ct'); bd.append(sb, ct); win.append(hd, bd);
    document.body.appendChild(panelHost);
    const draw = () => {
      sb.textContent = ''; sb.appendChild(mk('div', 'lbl', 'VISUAL'));
      SIDE.forEach(([id, name, , icon]) => { if (id === 'video') sb.appendChild(mk('div', 'lbl', T(['JUEGO', 'GAME']))); const it = mk('div', 'si' + (id === panelSec ? ' on' : '')); it.dataset.id = id; it.innerHTML = icon; it.appendChild(mk('span', '', T(name))); it.onclick = () => { panelSec = id; draw(); }; sb.appendChild(it); });
      searchBox(sb, ct, draw);
      renderSection(ct);
    };
    draw();
    panelDraw = draw;
    panelRedraw = () => renderSection(ct);
  }
  let panelRedraw = () => {}, panelDraw = () => {};

  /* ---------- buscador de ajustes y vestuario ---------- */
  let findText = '';
  const KEYS = {
    bg: 'fondo foto imagen oscurecer desenfoque', colors: 'color paleta degradado tema', grass: 'cesped campo cancha lineas franjas',
    goals: 'porteria red poste palo larguero gol', stadium: 'estadio gradas publico aficion focos luces', board: 'marcador resultado tiempo equipo rojo azul television neon',
    font: 'letra fuente tipografia nombres', weather: 'tiempo clima lluvia nieve sol', image: 'imagen brillo saturacion contraste grosor lineas pelota chapa',
    kits: 'camiseta equipacion futbol baloncesto dorsal chapa', auras: 'aura estela pelota balon punto toque chapa disco', efectos: 'efecto explosion gol entrada confeti',
    lang: 'idioma espanol ingles', video: 'video repeticion mp4 hbr2 convertir', gear: 'accesorios gorro gorra gafas capa chapa disco', disc3d: 'disco 3d volumen sombra chapa',
    cele: 'celebracion festejo gol', profiles: 'perfil guardar combinacion', restore: 'restaurar restablecer reiniciar fabrica deshacer', teclas: 'teclas teclado controles wasd flechas',
    auth: 'auth identidad clave cuenta cambiar player id',
    music: 'musica cancion sonido volumen', perf: 'fps limite rendimiento lag latencia ping video',
    atajos: 'atajos teclas rapidas shortcuts alt ctrl musica nombres clip repeticion'
  };
  const plain = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function searchBox(sb, ct, redraw) {
    const input = mk('input'); input.type = 'search'; input.placeholder = T(['Buscar ajuste...', 'Search settings...']); input.value = findText;
    input.style.cssText = 'display:block;box-sizing:border-box;width:100%;flex:none;grid-column:1/-1;margin:0 0 8px;padding:10px 12px;border-radius:12px;border:1px solid #2d323b;background:#0c0e12;color:#fff;font:600 13px Segoe UI,sans-serif;outline:none';
    const none = mk('div', 'lbl', T(['SIN RESULTADOS', 'NO RESULTS']));
    const filter = () => {
      const words = plain(findText).split(/\s+/).filter(Boolean);
      let found = 0;
      sb.querySelectorAll('.si').forEach((it) => {
        const [id, name, desc] = SIDE.find((x) => x[0] === it.dataset.id);
        const text = plain([name.join(' '), desc.join(' '), KEYS[id] || ''].join(' '));
        const ok = words.every((w) => text.includes(w));
        it.style.display = ok ? '' : 'none'; if (ok) found++;
      });
      sb.querySelectorAll('.lbl').forEach((l) => { if (l !== none) l.style.display = words.length ? 'none' : ''; });
      none.style.display = found ? 'none' : '';
    };
    /* al abrir un resultado se baja hasta la opcion buscada y se resalta */
    const show = () => {
      const word = plain(findText).split(/\s+/)[0]; if (!word) return;
      setTimeout(() => {
        const hit = [...ct.querySelectorAll('span,div,b,button,h3,label')].find((n) => !n.children.length && plain(n.textContent).includes(word));
        if (!hit) return;
        hit.scrollIntoView({ block: 'center' }); hit.style.outline = '2px solid #ffd45c';
        setTimeout(() => { hit.style.outline = ''; }, 2500);
      }, 150);
    };
    const open = (it) => { panelSec = it.dataset.id; redraw(); show(); };
    input.oninput = () => { findText = input.value; filter(); };
    input.onkeydown = (e) => { if (e.key !== 'Enter') return; const first = [...sb.querySelectorAll('.si')].find((n) => n.style.display !== 'none'); if (first) open(first); };
    sb.prepend(input); sb.appendChild(none); filter();
    sb.querySelectorAll('.si').forEach((it) => { it.onclick = () => open(it); });
  }
  window.__pxOpenMusic = () => requestOpen('music');
  window.__pxOpenTab = requestOpen;
  window.__pxClosePanel = () => closePanel();
  const again = () => { applyPalette(); applyBg(); applyWeather(); panelRedraw(); };
  const toggle = (on, fn) => { const t = mk('div', 'tg' + (on ? ' on' : '')); t.onclick = () => fn(!on); return t; };
  const slider = (label, key, min, max, unit) => {
    const row = mk('div', 'row'); row.appendChild(mk('span', '', label));
    const wrap = mk('div'); wrap.style.cssText = 'display:flex;align-items:center;gap:10px';
    const r = mk('input'); r.type = 'range'; r.min = min; r.max = max; r.value = P()[key];
    const v = mk('span', 'v', P()[key] + (unit || ''));
    r.oninput = () => { v.textContent = r.value + (unit || ''); Bus.set('px.' + key, +r.value); applyBg(); applyWeather(); };
    wrap.append(r, v); row.appendChild(wrap); return row;
  };
  function renderSection(ct) {
    const cur = SIDE.find((s) => s[0] === panelSec) || SIDE[0];
    ct.textContent = '';
    const ph = mk('div', 'ph'), ic = mk('div', 'ic'); ic.innerHTML = cur[3]; const tx = mk('div'); tx.innerHTML = '<h2></h2><p></p>';
    tx.firstChild.textContent = T(cur[1]); tx.lastChild.textContent = T(cur[2]); ph.append(ic, tx); ct.appendChild(ph);
    const p = P();
    if (window.__pxAcc && window.__pxAcc.has(panelSec)) {
      ph.lastChild.lastChild.remove();
      window.__pxAcc.render(panelSec, ct, () => { const y = ct.scrollTop; panelDraw(); ct.scrollTop = y; });
    } else if (window.__pxGame && window.__pxGame.pages[panelSec]) {
      window.__pxGame.pages[panelSec](ct, () => panelDraw());
    } else if (panelSec === 'music') {
      const slot = mk('div'); slot.style.cssText = 'height:max(300px,calc(min(680px,94vh) - 270px))'; ct.appendChild(slot);
      if (window.__pxMusic) window.__pxMusic.mount(slot);
    } else if (panelSec === 'bg') {
      const drop = mk('div', 'drop');
      drop.innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/></svg>';
      drop.appendChild(mk('div', 'big', T(['Arrastra tu archivo', 'Drag your file here'])));
      drop.appendChild(mk('div', 'sm', T(['o haz clic para buscarlo en tu equipo (imagen, GIF o v\u00eddeo corto)', 'or click to browse your computer (image, GIF or short video)'])));
      const fi = mk('input'); fi.type = 'file'; fi.accept = 'image/*,video/*'; fi.style.display = 'none'; drop.appendChild(fi);
      const err = mk('div', 'err');
      drop.onclick = () => fi.click();
      drop.ondragover = (e) => { e.preventDefault(); drop.classList.add('over'); };
      drop.ondragleave = () => drop.classList.remove('over');
      drop.ondrop = (e) => { e.preventDefault(); drop.classList.remove('over'); const f = e.dataTransfer.files && e.dataTransfer.files[0]; if (f) takeFile(f, err); };
      fi.onchange = () => { if (fi.files[0]) takeFile(fi.files[0], err); };
      ct.append(drop, err);
      if (p.bgHas && BG) {
        const cu = mk('div', 'cur'), th = mk('div', 'th');
        if (BG.kind === 'video') { const v = mk('video'); v.src = BG.data; v.muted = true; v.autoplay = true; v.loop = true; th.appendChild(v); } else th.style.backgroundImage = `url(${BG.data})`;
        const n = mk('div', 'nm'); n.innerHTML = '<b></b><small></small>'; n.firstChild.textContent = BG.name || 'fondo'; n.lastChild.textContent = BG.kind === 'video' ? 'V\u00eddeo' : 'Imagen';
        const rm = mk('button', 'bt', T(['Quitar fondo', 'Remove background'])); rm.onclick = () => { try { chrome.storage.local.remove('pxBg'); } catch (e) {} BG = null; Bus.set('px.bgHas', false); again(); };
        cu.append(th, n, rm); ct.appendChild(cu);
      }
      ct.appendChild(mk('div', 'sec', T(['FONDOS PREDETERMINADOS', 'PRESET BACKGROUNDS'])));
      const g = mk('div', 'grid');
      PRESETS.forEach(([id, name, css]) => {
        const c = mk('div', 'card' + (!p.bgHas && p.bgPreset === id ? ' on' : '')), sw = mk('div', 'sw'); sw.style.background = css; c.append(sw, mk('div', '', T(name)));
        c.onclick = () => { Bus.set('px.bgPreset', id); Bus.set('px.bgHas', false); again(); }; g.appendChild(c);
        window.__pxGame.guard('bg:' + id, c, again);
      });
      ct.appendChild(g);
      ct.appendChild(mk('div', 'sec', T(['AJUSTES', 'ADJUSTMENTS'])));
      const fr = mk('div', 'row'); fr.appendChild(mk('span', '', T(['Ajuste de la imagen', 'Image fit'])));
      const sel = mk('select'); [['cover', ['Cubrir', 'Cover']], ['contain', ['Contener', 'Contain']], ['stretch', ['Estirar', 'Stretch']]].forEach(([v, l]) => { const o = mk('option', '', T(l)); o.value = v; sel.appendChild(o); });
      sel.value = p.bgFit; sel.onchange = () => { Bus.set('px.bgFit', sel.value); applyBg(); }; fr.appendChild(sel); ct.appendChild(fr);
      ct.appendChild(slider(T(['Oscurecer', 'Darken']), 'bgDim', 0, 90, '%'));
      ct.appendChild(slider(T(['Desenfoque', 'Blur']), 'bgBlur', 0, 24, 'px'));
    } else if (panelSec === 'colors') {
      ct.appendChild(mk('div', 'sec', T(['PALETAS', 'PALETTES'])));
      const g = mk('div', 'grid');
      PALETTES.forEach(([id, name, a, b]) => {
        const c = mk('div', 'card' + (p.palette === id ? ' on' : '')), sw = mk('div', 'sw'); sw.style.background = id === 'mono' ? 'linear-gradient(135deg,#fff,#8a8a8a)' : `linear-gradient(135deg,${a},${b})`;
        c.append(sw, mk('div', '', T(name))); c.onclick = () => { Bus.set('px.palette', id); again(); }; g.appendChild(c);
        window.__pxGame.guard('pal:' + id, c, again);
      });
      ct.appendChild(g);
      ct.appendChild(mk('div', 'sec', T(['PERSONALIZADA', 'CUSTOM'])));
      const mkc = (label, key) => { const r = mk('div', 'row'); r.appendChild(mk('span', '', label)); const i = mk('input'); i.type = 'color'; i.value = p[key]; i.oninput = () => { Bus.set('px.' + key, i.value); Bus.set('px.palette', 'custom'); applyPalette(); }; i.onchange = again; r.appendChild(i); return r; };
      ct.append(mkc(T(['Color 1', 'Color 1']), 'c1'), mkc(T(['Color 2 (difuminado)', 'Color 2 (fade)']), 'c2'));
      const pv = mk('div', 'prev'); pv.appendChild(mk('div', 't', 'Kakaroto Client')); ct.appendChild(pv);
    } else if (panelSec === 'weather') {
      const g = mk('div', 'grid');
      WEATHER.forEach(([id, name, ico]) => {
        const c = mk('div', 'card' + (p.weather === id ? ' on' : '')), w = mk('div', 'wi', ico); c.append(w, mk('div', '', T(name)));
        c.onclick = () => { Bus.set('px.weather', id); again(); }; g.appendChild(c);
      });
      ct.appendChild(g); ct.appendChild(mk('div', 'sec', T(['AJUSTES', 'ADJUSTMENTS'])));
      ct.appendChild(slider(T(['Intensidad', 'Intensity']), 'wIntensity', 10, 100, '%'));
      const r = mk('div', 'row'); r.appendChild(mk('span', '', T(['Tambi\u00e9n dentro de la partida', 'Also during the match'])));
      r.appendChild(toggle(p.wInGame, (v) => { Bus.set('px.wInGame', v); again(); })); ct.appendChild(r);
    } else if (panelSec === 'community') {
      const s = mk('div', 'soon'); s.appendChild(mk('div', 'big', T(['PR\u00d3XIMAMENTE', 'COMING SOON']))); s.appendChild(mk('p', '', T(['Estamos preparando esta secci\u00f3n.', 'We are working on this section.']))); ct.appendChild(s);
    } else if (panelSec === 'image' || panelSec === 'perf' || panelSec === 'atajos') {
      const host = mk('div', 'zk-sec selected'); ct.appendChild(host);
      if (window.__pxMenu) window.__pxMenu.mount(host, panelSec);
    }
  }
  /* guardar el archivo del fondo: imagenes reducidas, GIF y videos tal cual (con limite) */
  function takeFile(f, errEl) {
    errEl.textContent = '';
    const isVid = /^video\//.test(f.type), isImg = /^image\//.test(f.type);
    if (!isVid && !isImg) { errEl.textContent = T(['Ese archivo no es una imagen ni un v\u00eddeo.', 'That file is not an image or a video.']); return; }
    const save = (data) => {
      const obj = { kind: isVid ? 'video' : 'image', data, name: f.name };
      try {
        chrome.storage.local.set({ pxBg: obj }, () => {
          if (chrome.runtime.lastError) { errEl.textContent = T(['No se pudo guardar el fondo (archivo demasiado grande).', 'Could not save the background (file too large).']); return; }
          BG = obj; Bus.set('px.bgHas', true); again();
        });
      } catch (e) { errEl.textContent = String(e); }
    };
    const rd = new FileReader();
    if (isVid || f.type === 'image/gif') {
      if (f.size > 20 * 1024 * 1024) { errEl.textContent = T(['El archivo pesa m\u00e1s de 20 MB. Usa uno m\u00e1s corto.', 'The file is over 20 MB. Use a shorter one.']); return; }
      rd.onload = () => save(rd.result); rd.readAsDataURL(f); return;
    }
    rd.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, 1920 / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); save(c.toDataURL('image/jpeg', 0.88));
      };
      im.onerror = () => { errEl.textContent = T(['No se pudo leer la imagen.', 'Could not read the image.']); };
      im.src = rd.result;
    };
    rd.readAsDataURL(f);
  }

  /* ---------------- arranque ---------------- */
  let tm = 0;
  const run = () => {
    tm = 0;
    try { injectSkin(); applyPalette(); skinNick(); skinRooms(); ensureTop(); syncTop(); applyBg(); applyWeather(); } catch (e) { /* no romper la pagina */ }
  };
  /* en las pantallas de inicio (con titulo de dialogo) se actua al momento; en partida se agrupa */
  const sched = () => { if (!tm) tm = setTimeout(run, document.querySelector('.dialog h1') || document.getElementById('px-start') ? 50 : inGame() ? 600 : 120); };
  function start() {
    loadBg(run);
    new MutationObserver(sched).observe(root(), { childList: true, subtree: true });
    addEventListener('resize', sched);
    window.kkCada(setWelcome, 500, true); window.kkCada(() => { skinRooms(); syncTop(); tagBar(); }, 500);
  /* boton con el logo, al lado de Menu y Settings, que abre el vestuario */
  function addWardrobe(bar, menu) {
    if (bar.querySelector('.px-ves')) return;
    const settings = bar.querySelector('button[data-hook="settings"]') || [...bar.querySelectorAll('button')].find((e) => /settings|ajustes/i.test(e.textContent));
    const b = mk('button', 'px-ves'); b.type = 'button'; b.title = 'Vestuario';
    b.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;padding:2px 8px;cursor:pointer';
    const i = mk('img'); i.src = chrome.runtime.getURL('img/panther.png'); i.alt = 'Vestuario'; i.style.cssText = 'width:18px;height:18px;object-fit:contain;display:block;background:#000;border-radius:4px';
    b.appendChild(i);
    b.onclick = () => { b.blur(); requestOpen('acc'); };
    (settings || menu).after(b);
  }
  /* la barra de arriba de la partida se reconoce por su boton Menu */
  function tagBar() {
    document.querySelectorAll('button').forEach((b) => {
      if (b.getAttribute('data-hook') !== 'menu' && !/^menu$/i.test(b.textContent.replace(/Toggle.*$/i, '').trim())) return;
      const bar = b.parentElement;
      if (bar && bar !== document.body) { bar.classList.add('px-bar'); addWardrobe(bar, b); }
    });
  }
    Bus.onCfg(() => { applyPalette(); applyBg(); applyWeather(); });
    try { chrome.storage.onChanged.addListener((ch) => { if (ch.pxBg) { BG = ch.pxBg.newValue || null; if (layer) layer.dataset.k = ''; run(); if (isTop && panelHost) panelRedraw(); } }); } catch (e) {}
  }
  injectSkin();
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
