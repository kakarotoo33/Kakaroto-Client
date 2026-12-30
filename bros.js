/* Kaka Quest: mascota propia, 4 mundos y 12 niveles */
(() => {
  if (window === top || window.__kkBros) return;
  window.__kkBros = true;
  const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const S = read('kk_bros', { pet: null, done: {}, ex: 150 });
  const save = () => write('kk_bros', S);
  /* extrapolacion de HaxBall: 150 la primera vez, luego la que elijas */
  const setEx = (v) => { S.ex = Math.max(-200, Math.min(500, Math.round(+v) || 0)); try { localStorage.setItem('extrapolation', String(S.ex)); } catch (e) {} save(); };
  if (!read('kk_bros', null)) setEx(150);

  const COLORS = ['#ff8a3d', '#8b5cf6', '#22c58b', '#ff5d8f', '#3da5ff', '#ffd23f'];
  const SHAPES = ['Gota', 'Gato', 'Dino', 'Conejo'], HATS = ['Nada', 'Gorra', 'Corona', 'Cinta', 'Cuernos'];
  const EYES = ['Alegres', 'Fieros', 'Gafas'];
  const WORLDS = [
    { n: 'Pradera', tip: 'Conduce el balón a la portería', bg: '#6fbf5a', alt: '#66b452', deco: '#2f7d3a', fr: .985 },
    { n: 'Puerto Coral', tip: 'Esquiva los cangrejos y tira', bg: '#e8c77e', alt: '#dfbc72', deco: '#e8604c', fr: .985 },
    { n: 'Pico Helado', tip: 'Pasa entre los pistones', bg: '#bfe4f5', alt: '#b1dbef', deco: '#5b8fc7', fr: .997 },
    { n: 'Volcán', tip: 'Cuidado con los pistones', bg: '#5a3b44', alt: '#52353e', deco: '#ff6a1f', fr: .985 }
  ];

  function pet(c, x, y, r, p, t, look = 0) {
    const bob = Math.sin(t / 220) * r * .08, blink = t % 3000 < 130;
    const dot = (px, py, rx, ry, f) => { c.beginPath(); c.ellipse(px, py, rx, ry, 0, 0, 7); c.fillStyle = f; c.fill(); };
    const poly = (pts, f) => { c.beginPath(); pts.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](x + a * r, y + b * r)); c.closePath(); c.fillStyle = f; c.fill(); c.stroke(); };
    c.save(); c.strokeStyle = '#1b1320'; c.lineWidth = Math.max(2, r * .1);
    dot(x, y + r, r * .9, r * .2, '#0003');
    y += bob;
    for (const s of [-1, 1]) { dot(x + s * r * .45, y + r * .85 - bob, r * .3, r * .18, '#1b1320'); }
    if (p.shape === 1) for (const s of [-1, 1]) poly([[s * .85, -.3], [s * .75, -1.25], [s * .15, -.85]], p.color);
    if (p.shape === 2) for (const a of [-.5, 0, .5]) poly([[a - .22, -.85], [a, -1.3], [a + .22, -.85]], '#fff');
    if (p.shape === 3) for (const k of [-1, 1]) { c.beginPath(); c.ellipse(x + k * r * .4, y - r * 1.15, r * .2, r * .6, k * .2, 0, 7); c.fillStyle = p.color; c.fill(); c.stroke(); }
    dot(x, y, r, r * .95, p.color); c.stroke();
    dot(x, y + r * .4, r * .55, r * .4, '#fff5');
    for (const s of [-1, 1]) {
      const ex = x + s * r * .35;
      dot(ex, y - r * .15, r * .25, blink ? r * .04 : r * .3, '#fff');
      if (!blink) { dot(ex + look * r * .08, y - r * .12, r * .13, r * .17, '#1b1320'); dot(ex + look * r * .08 + r * .04, y - r * .19, r * .05, r * .05, '#fff'); }
      dot(x + s * r * .65, y + r * .2, r * .15, r * .09, '#ff6f8f99');
    }
    c.beginPath(); c.arc(x, y + r * .18, r * .2, .2, 2.95); c.stroke();
    if (p.eyes === 1) for (const k of [-1, 1]) poly([[k * .65, -.62], [k * .1, -.4], [k * .1, -.3], [k * .65, -.5]], '#1b1320');
    if (p.eyes === 2) for (const k of [-1, 1]) { c.strokeRect(x + k * r * .35 - r * .28, y - r * .42, r * .56, r * .48); }
    if (p.hat === 4) for (const k of [-1, 1]) poly([[k * .45, -.8], [k * .95, -1.35], [k * .85, -.55]], '#fff');
    if (p.hat === 1) { poly([[-.7, -.65], [-.45, -1.15], [.45, -1.15], [.7, -.65]], '#e8404c'); poly([[.3, -.75], [1.2, -.65], [.7, -.55]], '#e8404c'); }
    if (p.hat === 2) poly([[-.55, -.75], [-.65, -1.4], [-.25, -1.05], [0, -1.5], [.25, -1.05], [.65, -1.4], [.55, -.75]], '#ffd23f');
    if (p.hat === 3) poly([[-.97, -.55], [.97, -.55], [1, -.33], [-1, -.33]], '#fff');
    c.restore();
  }

  const host = document.createElement('kaka-bros'), sh = host.attachShadow({ mode: 'open' });
  sh.innerHTML = `<style>
  :host{all:initial;font-family:Arial,sans-serif;color:#fff}
  #open{position:fixed;right:16px;bottom:16px;z-index:2147483590}
  #win{margin:0;border:0;padding:0;width:100vw;height:100vh;max-width:none;max-height:none;color:#fff;position:fixed;inset:0;z-index:2147483600;background:#120c24f5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;overflow:auto}
  [hidden]{display:none!important}
  button{font:700 14px Arial;color:#fff;background:#2b2150;border:2px solid #4b3b86;border-radius:12px;padding:9px 14px;cursor:pointer}
  button.on,#open{background:#8b5cf6;border-color:#c4b5fd}button:disabled{opacity:.35;cursor:default}
  .r{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;align-items:center}
  input{font:700 14px Arial;padding:9px;border-radius:10px;border:2px solid #4b3b86;background:#1b1436;color:#fff}
  canvas{max-width:94vw;max-height:74vh;border-radius:16px}
  .w{border-radius:16px;padding:12px;width:200px;color:#111;display:flex;flex-direction:column;gap:8px;text-align:center}
  .full{position:fixed;inset:0;width:100vw;height:100vh;max-width:none;max-height:none;border-radius:0}
  .top,.bottom{position:fixed;left:14px;right:14px;display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap}.top{top:14px}.bottom{bottom:14px}
  .card{display:flex;flex-direction:column;align-items:center;padding:4px;width:88px;font-size:12px}
  .over{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#0009}
  .panel{background:#fff7e6;color:#1d1526;border:5px solid #1d1526;border-radius:24px;box-shadow:0 10px 0 #1d1526;padding:20px 30px;width:min(840px,90vw);max-height:92vh;overflow:auto;display:flex;flex-direction:column;align-items:center;gap:8px}
  .panel h2{margin:0;font-size:27px}.panel button{background:#fff;color:#1d1526;border:3px solid #1d1526;box-shadow:0 3px 0 #1d1526}.panel button.on{background:#43b649;color:#fff}
  .gold{color:#b35c00;font-weight:900;font-size:19px}.gold.small{font-size:14px}.big{font-size:68px;font-weight:900;line-height:1.1}.dim{color:#6b6072;font-size:14px}
  .mtop{position:fixed;top:14px;left:10px;right:10px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap}
  .mcard{position:fixed;bottom:16px;left:50%;transform:translateX(-50%);width:min(780px,94vw);box-sizing:border-box;background:#fff7e6;color:#1d1526;border:4px solid #1d1526;border-radius:20px;box-shadow:0 8px 0 #1d1526;padding:12px 16px;display:flex;flex-direction:column;gap:10px}
  .mmain{display:flex;gap:14px;align-items:center}.mtext{flex:1;display:flex;flex-direction:column;gap:6px;align-items:flex-start}.mtext b{font-size:22px}.mtext .r{justify-content:flex-start}
  .mfoot{display:flex;gap:10px;justify-content:space-between;align-items:center;flex-wrap:wrap;border-top:2px dashed #1d152633;padding-top:10px}
  .chip{font:900 11px Arial;border-radius:6px;padding:4px 8px}
  .mtop button,.mcard button{background:#fff;color:#1d1526;border:3px solid #1d1526;box-shadow:0 3px 0 #1d1526}.mcard button.on{background:#43b649;color:#fff}.mcard input{background:#fff;color:#1d1526;border-color:#1d1526}
  .mcard .playbtn{font-size:20px;padding:14px 26px}
    #open{display:none!important}
#open{display:none!important}</style><button id="open">Kaka Quest</button><div id="win" popover="manual" hidden></div>`;
  const $ = (s) => sh.querySelector(s), win = $('#win');
  const h = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const btn = (t, fn, on, off) => h('button', { textContent: t, onclick: fn, className: on ? 'on' : '', disabled: !!off });
  const row = (...k) => h('div', { className: 'r' }, ...k);
  /* mientras el juego esta abierto se esconde la barra del cliente (vive en la pagina de arriba) */
  const HIDE = '#kk-nav,#kk-open,#kk-page,#px-top,#px-panel-host,button[aria-label="Mi perfil"],body>.header,.header{display:none!important}iframe.gameframe{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important;max-height:none!important;margin:0!important;z-index:2147483000!important}';
  const clean = (on) => {
    for (const w of [window.top, window.parent, window]) {
      try {
        const doc = w.document; let st = doc.getElementById('kk-bros-clean');
        if (on && !st) { st = doc.createElement('style'); st.id = 'kk-bros-clean'; st.textContent = HIDE; doc.documentElement.appendChild(st); }
        if (!on) st?.remove();
      } catch (e) {}
    }
  };
  let raf = 0, G = null;
  const keys = new Set();
  /* cada pantalla tiene su numero: el bucle de la anterior se para aunque sea el que abrio esta */
  let screen = 0;
  const loop = (fn) => { cancelAnimationFrame(raf); const mine = ++screen; const step = (t) => { if (mine !== screen) return; fn(t); if (mine === screen) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
  const show = (...k) => { cancelAnimationFrame(raf); screen++; G = null; keys.clear(); win.replaceChildren(...k); };
  const close = () => { clean(false); show(); win.hidden = true; if (win.matches(':popover-open')) win.hidePopover(); };

  function creator() {
    const p = { name: 'Kaki', color: COLORS[0], shape: 0, hat: 0, eyes: 0, ...S.pet };
    const c = h('canvas', { width: 260, height: 180 }), d = c.getContext('2d'), opts = h('div', { className: 'r' });
    const name = h('input', { value: p.name, maxLength: 14, oninput: () => { p.name = name.value; } });
    const card = (key, v, label) => {
      const m = h('canvas', { width: 76, height: 76 }); pet(m.getContext('2d'), 38, 46, 22, { ...p, [key]: v }, 1000);
      const b = h('button', { className: p[key] === v ? 'card on' : 'card', onclick: () => { p[key] = v; draw(); } }, m, h('span', { textContent: label })); return b;
    };
    const draw = () => opts.replaceChildren(
      row(...COLORS.map((col) => { const b = btn(' ', () => { p.color = col; draw(); }); b.style.cssText = `background:${col};width:40px;height:40px;border-radius:50%;border-color:${p.color === col ? '#fff' : col}`; return b; })),
      row(...SHAPES.map((n, i) => card('shape', i, n))),
      row(...HATS.map((n, i) => card('hat', i, n))),
      row(...EYES.map((n, i) => card('eyes', i, n))));
    opts.style.flexDirection = 'column';
    show(h('h2', { textContent: 'Crea tu mascota' }), c, name, opts, row(btn('Empezar aventura', () => { p.name = p.name.trim() || 'Kaki'; S.pet = p; save(); map(); }, true), btn('Cerrar', close)));
    draw();
    loop((t) => { d.clearRect(0, 0, 260, 180); pet(d, 130, 105, 55, p, t, Math.sin(t / 900)); });
  }

  /* tu chapa, como en HaxBall: rojo, borde negro (blanco al chutar) y tu avatar */
  const disc0 = (d, x, y, r, kicking) => {
    let a = '';
    try { a = (localStorage.getItem('avatar') || localStorage.getItem('player_name') || '').replace(/^"|"$/g, ''); } catch (e) {}
    d.save(); d.beginPath(); d.arc(x, y, r, 0, 7); d.fillStyle = '#e56e56'; d.fill(); d.lineWidth = Math.max(2, r * .13); d.strokeStyle = kicking ? '#fff' : '#000'; d.stroke();
    d.fillStyle = '#fff'; d.font = `900 ${r}px "Arial Black",Arial`; d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillText(Array.from(a).slice(0, 2).join(''), x, y + 1); d.restore();
  };
  const full = () => h('canvas', { className: 'full' });
  const fit = (c) => { if (c.width !== innerWidth || c.height !== innerHeight) { c.width = innerWidth; c.height = innerHeight; } return c.getContext('2d'); };
  const INK = '#1d1526';
  const circle = (d, x, y, r, f, line) => { d.beginPath(); d.arc(x, y, r, 0, 7); d.fillStyle = f; d.fill(); if (line) { d.lineWidth = line; d.strokeStyle = INK; d.stroke(); } };
  const box = (d, x, y, w, ht, r, f, line = 3) => { d.beginPath(); d.roundRect(x, y, w, ht, r); d.fillStyle = f; d.fill(); if (line) { d.lineWidth = line; d.strokeStyle = INK; d.stroke(); } };
  const tri = (d, pts, f) => { d.beginPath(); pts.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)); d.closePath(); d.fillStyle = f; d.fill(); d.lineWidth = 3; d.strokeStyle = INK; d.stroke(); };
  const tree = (d, x, y, f, k = 1) => { box(d, x - 5 * k, y, 10 * k, 30 * k, 2, '#7a4a25'); for (const [a, b] of [[-16, 0], [16, 0], [0, -18]]) circle(d, x + a * k, y + b * k, 20 * k, f, 3); circle(d, x - 6 * k, y - 26 * k, 5 * k, '#fff5'); };
  const shroom = (d, x, y, f) => { box(d, x - 8, y, 16, 18, 5, '#fff1d6'); d.beginPath(); d.arc(x, y + 2, 18, Math.PI, 0); d.closePath(); d.fillStyle = f; d.fill(); d.stroke(); circle(d, x - 7, y - 7, 3, '#fff'); circle(d, x + 6, y - 10, 3, '#fff'); };
  const L = 5, key = (wi, l) => `${wi}-${l}`;
  S.done2 ||= {};
  const open = (wi, l) => (wi === 0 && l === 0) || (l ? S.done2[key(wi, l - 1)] : S.done2[key(wi - 1, L - 1)]);
  const WORLD = [['Pradera', '#3f9a45'], ['Costa', '#d9822b'], ['Pico Helado', '#4a82a8'], ['Volcán', '#c9532c']];
  const medalOf = (sec, times) => sec == null ? -1 : sec <= times[2] ? 2 : sec <= times[1] ? 1 : sec <= times[0] ? 0 : -1;
  const NODES = [[.11, .6], [.3, .42], [.5, .59], [.7, .41], [.89, .55]];

  function map(wi) {
    if (wi === undefined) wi = [3, 2, 1, 0].find((i) => open(i, 0)) ?? 0;
    S.best ||= {};
    const c = full(), top = h('div', { className: 'mtop' }), card = h('div', { className: 'mcard' });
    let sel = [0, 1, 2, 3, 4].find((l) => !S.done2[key(wi, l)]) ?? 4, bg = null, size = '', pos = null, road = null;
    const go = (l) => { if (open(wi, l)) play(wi, l); };
    const ex = h('input', { type: 'number', value: S.ex, step: 10, oninput: () => { if (ex.value !== '' && ex.value !== '-') setEx(ex.value); }, onchange: () => { setEx(ex.value); ex.value = S.ex; } });
    ex.style.width = '80px';

    const info = () => {
      const done = [0, 1, 2, 3, 4].filter((l) => S.done2[key(wi, l)]).length;
      top.replaceChildren(...WORLD.map(([name, col], i) => {
        const b = btn(`${open(i, 0) ? i + 1 : '🔒'} · ${name}`, () => map(i));
        b.style.cssText = i === wi ? `background:${col};color:#fff;transform:translateY(3px);box-shadow:none` : '';
        return b;
      }));
      const ok = open(wi, sel), times = TIMES(LEVELS[wi][sel], wi), best = S.best[key(wi, sel)], m = medalOf(best, times);
      const art = h('canvas', { width: 76, height: 90 }), a = art.getContext('2d');
      medal(a, 38, 60, 26, m < 0 ? 0 : m); if (m < 0) { a.globalCompositeOperation = 'source-atop'; a.fillStyle = '#d8d2c4'; a.fillRect(0, 0, 76, 90); }
      const chips = LEVELS[wi][sel].map((k) => { const e = h('span', { className: 'chip', textContent: KINDS[k][0] }); e.style.background = KINDS[k][1]; return e; });
      const play1 = btn(ok ? '▶ Jugar' : '🔒 Bloqueado', () => go(sel), ok, !ok);
      play1.classList.add('playbtn');
      card.replaceChildren(
        h('div', { className: 'mmain' }, art,
          h('div', { className: 'mtext' },
            h('b', { textContent: `Nivel ${wi + 1}-${sel + 1}${sel === L - 1 ? ' · Jefe' : ''}  ${'★'.repeat(wi + 1)}${'☆'.repeat(3 - wi)}` }),
            row(...chips),
            h('span', { className: 'dim', textContent: best == null ? `Bronce en ${times[0]} s · Oro en ${times[2]} s` : `Mejor: ${best.toFixed(1)} s${m < 2 ? ` · ${METALS[m + 1][0]} en ${times[m + 1]} s` : ' · Oro conseguido'}` })),
          play1),
        h('div', { className: 'mfoot' }, btn('Mi mascota', creator), btn('Entrenamiento', () => training()), h('span', { className: 'dim', textContent: `${done}/5 superados` }), row(h('span', { textContent: 'Extrapolation' }), ex), btn('Cerrar', close)));
    };

    const hit = (e) => NODES.findIndex(([x, y]) => Math.hypot(e.clientX - x * innerWidth, e.clientY - y * innerHeight) < 48);
    const api = { disc0, show, h, btn, row, loop, full, keys, pet, creature, BEASTS, circle, box, tri, step, bounce, sfx, rnd, S, save, today, map, setG: (g) => { G = g; } };
    /* la casa del reto: se entra andando hasta la puerta */
    const HOME = () => ({ x: innerWidth * .5, y: Math.max(236, innerHeight * .32) });
    let entering = 0;
    const onHouse = (e) => { const q = HOME(); return Math.abs(e.clientX - q.x) < 100 && e.clientY > q.y - 175 && e.clientY < q.y + 38; };
        c.onclick = (e) => { if (entering) return; if (onHouse(e)) { entering = performance.now(); sfx('gate'); return; } const l = hit(e); if (l < 0) return; if (l === sel) return go(l); sel = l; info(); };
    c.onmousemove = (e) => { c.style.cursor = hit(e) < 0 && !onHouse(e) ? 'default' : 'pointer'; };
    show(c, top, card); info();

    loop((t) => {
      const d = fit(c), W = c.width, H = c.height;
      for (const [k, step] of [['arrowleft', -1], ['a', -1], ['arrowright', 1], ['d', 1]]) if (keys.has(k)) { keys.delete(k); sel = Math.max(0, Math.min(4, sel + step)); info(); }
      if (keys.has('enter') || keys.has(' ')) { keys.clear(); return go(sel); }
      if (size !== `${W}x${H}`) {
        size = `${W}x${H}`;
        const pts = [[-.08, .51], ...NODES, [1.08, .45]].map(([x, y]) => [x * W, y * H]);
        const line = curve(pts); road = { line, len: measure(line), half: 46 };
        bg = scenery(wi, road, wi + 3); pos = null;
      }
      d.drawImage(bg.img, bg.x, bg.y, bg.w, bg.h);
      /* camino de puntos */
      d.lineCap = 'round'; d.setLineDash([2, 26]); d.lineDashOffset = -t / 45; d.lineWidth = 9; d.strokeStyle = '#fff7e6';
      d.beginPath(); road.line.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)); d.stroke(); d.setLineDash([]);
      NODES.forEach(([nx, ny], l) => {
        const x = nx * W, y = ny * H, ok = open(wi, l), passed = S.done2[key(wi, l)], on = l === sel;
        if (on) { d.beginPath(); d.arc(x, y, 50 + Math.sin(t / 200) * 4, 0, 7); d.setLineDash([14, 9]); d.lineDashOffset = -t / 30; d.lineWidth = 6; d.strokeStyle = '#fff'; d.stroke(); d.setLineDash([]); }
        circle(d, x, y + 8, 38, '#1d1526');
        circle(d, x, y, 38, !ok ? '#a9a5ad' : passed ? '#ffd23f' : '#fff7e6', 5);
        d.textAlign = 'center'; d.textBaseline = 'middle'; d.fillStyle = INK; d.font = '900 28px "Arial Black",Arial';
        if (ok) d.fillText(l === L - 1 ? '★' : String(l + 1), x, y + 2);
        else { d.lineWidth = 5; d.strokeStyle = INK; d.beginPath(); d.arc(x, y - 7, 9, Math.PI, 0); d.lineTo(x + 9, y + 1); d.moveTo(x - 9, y - 7); d.lineTo(x - 9, y + 1); d.stroke(); box(d, x - 15, y - 1, 30, 22, 5, '#5c5665', 3); }
        d.textBaseline = 'alphabetic';
        const m = medalOf(S.best[key(wi, l)], TIMES(LEVELS[wi][l], wi)); if (m >= 0) medal(d, x + 30, y + 30, 14, m);
      });
      const home = HOME();
      window.__kkRetos.house(api, d, wi, home.x, home.y, t, !!entering, window.__kkRetos.record(api, wi).won);
      const goal = entering ? [home.x, home.y - 24] : [NODES[sel][0] * W, NODES[sel][1] * H - 66];
      pos ||= [...goal];
      const far = Math.hypot(goal[0] - pos[0], goal[1] - pos[1]);
      pos = pos.map((v, i) => v + (goal[i] - v) * .14);
      pet(d, pos[0], pos[1] - Math.abs(Math.sin(t / 110)) * Math.min(18, far / 4), entering && far < 60 ? 14 : 22, S.pet, t);
      if (entering && performance.now() - entering > 700) { entering = 0; window.__kkRetos.play(api, wi); }
    });
  }

  /* partida: fisica de HaxBall (60 ticks, orden y valores del estadio Classic) */
  const THEME = [
    { floor: '#7d8c70', tile: '#86957a', gap: '#66755c', moss: '#6c9a5a', rim: '#5f8f4e', out: '#1e4a30', blob: '#2a6340', leaf: '#3f8f4f', leaf2: '#4ba35b', plant: '#122b1f', caps: ['#d4544a', '#8a63c8', '#4fb0ae'], tree: 'round', boss: 'Rey Seta', col: '#8e4bc4' },
    { floor: '#b9a47c', tile: '#c4b088', gap: '#9a8661', moss: '#c9a85e', rim: '#d8c48c', out: '#1c5a70', blob: '#257088', leaf: '#2f9e63', leaf2: '#46b878', plant: '#0f3d4c', caps: ['#ec7b5b', '#f0b948', '#5fc4c0'], tree: 'palm', boss: 'Cangrejo Capitán', col: '#d9483b' },
    { floor: '#93a7b3', tile: '#9fb3bf', gap: '#778b98', moss: '#d7e8f0', rim: '#e4f1f7', out: '#334b66', blob: '#456180', leaf: '#3f7f7c', leaf2: '#57999a', plant: '#1d2f47', caps: ['#6fa8dc', '#a58fd6', '#e8f4fb'], tree: 'pine', boss: 'Yeti', col: '#eef6ff' },
    { floor: '#6e5f60', tile: '#79696a', gap: '#54464a', moss: '#9a5540', rim: '#8a4a38', out: '#3a1a1c', blob: '#5a2420', leaf: '#7a3f34', leaf2: '#96503c', plant: '#1c0c0e', caps: ['#ff7a2a', '#d9413a', '#e8b23a'], tree: 'round', boss: 'Dragón de brasa', col: '#b3261e' }
  ];
  const ROOM = 800, LINE = '#14211a';
  const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const tree2 = (d, x, y, T, k) => {
    d.fillStyle = '#0005'; d.beginPath(); d.ellipse(x + 8, y + 26 * k, 26 * k, 9 * k, 0, 0, 7); d.fill();
    box(d, x - 4 * k, y + 4 * k, 8 * k, 24 * k, 2, '#7a5a30', 2);
    if (T.tree === 'pine') { for (let i = 0; i < 3; i++) tri(d, [[x - (24 - i * 5) * k, y + (12 - i * 15) * k], [x, y - (18 + i * 15) * k], [x + (24 - i * 5) * k, y + (12 - i * 15) * k]], i % 2 ? T.leaf2 : T.leaf); return; }
    if (T.tree === 'palm') { for (const [a, b] of [[-30, -4], [30, -4], [-20, -24], [20, -24], [0, -30]]) { d.beginPath(); d.ellipse(x + a * k * .6, y + b * k * .7, 20 * k, 8 * k, Math.atan2(b, a), 0, 7); d.fillStyle = T.leaf; d.fill(); d.lineWidth = 2.5; d.strokeStyle = LINE; d.stroke(); } return; }
    for (const [a, b, r] of [[-13, 2, 15], [13, 2, 15], [0, -13, 19]]) circle(d, x + a * k, y + b * k, r * k, T.leaf, 2.5);
    circle(d, x - 6 * k, y - 18 * k, 6 * k, T.leaf2);
  };
  const shroom2 = (d, x, y, col) => {
    box(d, x - 7, y - 2, 14, 18, 5, '#ebe3c8', 2);
    d.beginPath(); d.ellipse(x, y, 19, 16, 0, Math.PI, 0); d.closePath(); d.fillStyle = col; d.fill(); d.lineWidth = 2.5; d.strokeStyle = LINE; d.stroke();
    for (const [a, b] of [[-9, -5], [2, -11], [10, -4]]) circle(d, x + a, y + b, 2.6, '#f4f0e0');
    for (const k of [-3, 3]) circle(d, x + k, y + 6, 1.8, '#20151a');
  };
  const plant = (d, x, y, col) => { d.strokeStyle = col; d.lineWidth = 4; d.lineCap = 'round'; for (let i = -4; i <= 4; i++) { d.beginPath(); d.moveTo(x, y + 10); d.quadraticCurveTo(x + i * 6, y - 12, x + i * 10, y - 4 + Math.abs(i) * 3); d.stroke(); } };
  const stone2 = (d, x, y) => { box(d, x - 14, y - 12, 28, 28, 5, '#6d7867', 2.5); box(d, x - 14, y - 12, 28, 19, 5, '#8e9a86', 2.5); };
  const chevron = (d, x, y, dir) => {
    d.save(); d.translate(x, y); d.rotate(dir); d.lineCap = 'round'; d.lineJoin = 'round';
    for (const [w, col] of [[12, '#0005'], [7, '#d9ddd2']]) { d.beginPath(); d.moveTo(-8, -18); d.lineTo(10, 0); d.lineTo(-8, 18); d.lineWidth = w; d.strokeStyle = col; d.stroke(); }
    d.restore();
  };

  /* un recorrido es una linea curva con ancho: las paredes son su borde */
  const curve = (pts) => {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      for (let j = 0; j < 14; j++) { const t = j / 14; out.push([0, 1].map((k) => .5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t ** 3))); }
    }
    out.push(pts[pts.length - 1]);
    return out;
  };
  const measure = (line) => { const len = [0]; for (let i = 1; i < line.length; i++) len.push(len[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])); return len; };
  /* punto a una distancia s del principio, con su direccion (ux, uy) */
  const at = (T, s) => {
    const { line, len } = T; s = Math.max(0, Math.min(len[len.length - 1], s));
    let i = 1; while (i < line.length - 1 && len[i] < s) i++;
    const [ax, ay] = line[i - 1], [bx, by] = line[i], q = len[i] - len[i - 1] || 1, k = (s - len[i - 1]) / q;
    return { x: ax + (bx - ax) * k, y: ay + (by - ay) * k, ux: (bx - ax) / q, uy: (by - ay) / q };
  };
  const nearest = (line, x, y) => {
    let best = { d: 1e9 };
    for (let i = 1; i < line.length; i++) {
      const [ax, ay] = line[i - 1], [bx, by] = line[i], ux = bx - ax, uy = by - ay;
      const k = Math.max(0, Math.min(1, ((x - ax) * ux + (y - ay) * uy) / (ux * ux + uy * uy || 1))), px = ax + ux * k, py = ay + uy * k, q = Math.hypot(x - px, y - py);
      if (q < best.d) best = { d: q, x: px, y: py };
    }
    return best;
  };
  /* rebote con pared: bCoef disco .5 x pared 1 */
  const bounce = (o, px, py) => {
    const dx = o.x - px, dy = o.y - py, q = Math.hypot(dx, dy);
    if (!q || q >= o.r) return;
    const nx = dx / q, ny = dy / q; o.x += nx * (o.r - q); o.y += ny * (o.r - q);
    const v = o.vx * nx + o.vy * ny;
    if (v < 0) { o.hit = Math.max(o.hit || 0, -v); o.vx -= nx * v * 1.5; o.vy -= ny * v * 1.5; }
  };
  /* pared curva: mismo rebote que HaxBall */
  const inside = (o, T) => {
    const q = nearest(T.line, o.x, o.y), max = T.half - o.r;
    if (q.d <= max) return;
    /* el punto de la pared queda a "half" del centro, en la direccion del disco */
    bounce(o, q.x + (o.x - q.x) / q.d * T.half, q.y + (o.y - q.y) / q.d * T.half);
  };
  /* un tick de HaxBall: patada, aceleracion, mover, frenar, disco-disco, paredes */
  function step(me, ball, inp, solid) {
    if (!inp.kick) me.used = false;
    let kicking = inp.kick && !me.used;
    if (kicking) {
      const x = ball.x - me.x, y = ball.y - me.y, q = Math.hypot(x, y);
      if (q && q - me.r - ball.r < 4) { ball.vx += x / q * 5; ball.vy += y / q * 5; me.used = true; kicking = false; }
    }
    const len = Math.hypot(inp.dx, inp.dy) || 1, a = kicking ? .07 : .1;
    me.vx += inp.dx / len * a; me.vy += inp.dy / len * a;
    for (const o of [me, ball]) { o.x += o.vx; o.y += o.vy; const damp = o === ball ? .99 : .96; o.vx *= damp; o.vy *= damp; }
    const x = me.x - ball.x, y = me.y - ball.y, q = Math.hypot(x, y);
    if (q && q <= me.r + ball.r) {
      const nx = x / q, ny = y / q, over = me.r + ball.r - q;
      me.x += nx * over / 3; me.y += ny * over / 3; ball.x -= nx * over * 2 / 3; ball.y -= ny * over * 2 / 3;
      let v = (me.vx - ball.vx) * nx + (me.vy - ball.vy) * ny;
      if (v < -.6) ball.touch = true;
      if (v < 0) { v *= 1.25; me.vx -= nx * v / 3; me.vy -= ny * v / 3; ball.vx += nx * v * 2 / 3; ball.vy += ny * v * 2 / 3; }
    }
    solid(me); solid(ball);
    me.kicking = kicking;
  }

  /* ---- decorado ---- */
  const palm = (d, x, y, k) => {
    d.fillStyle = '#0003'; d.beginPath(); d.ellipse(x + 14 * k, y + 4, 34 * k, 9 * k, .2, 0, 7); d.fill();
    d.lineCap = 'round';
    for (const [w, col] of [[15, LINE], [9, '#b37b3e']]) { d.beginPath(); d.moveTo(x, y); d.quadraticCurveTo(x - 10 * k, y - 36 * k, x + 7 * k, y - 76 * k); d.lineWidth = w * k; d.strokeStyle = col; d.stroke(); }
    for (const [a, b] of [[-48, 8], [50, 10], [-38, -24], [40, -22], [-8, -40], [18, -36]]) {
      d.beginPath(); d.moveTo(x + 7 * k, y - 76 * k); d.quadraticCurveTo(x + (7 + a * .6) * k, y + (-96 + b * .4) * k, x + (7 + a) * k, y + (-76 + b) * k); d.quadraticCurveTo(x + (7 + a * .45) * k, y + (-74 + b * .3) * k, x + 7 * k, y - 76 * k);
      d.fillStyle = '#3c9a44'; d.fill(); d.lineWidth = 2.5; d.strokeStyle = LINE; d.stroke();
    }
    for (const a of [0, 13]) circle(d, x + a * k, y - 71 * k, 7 * k, '#8a5528', 2);
  };
  const parasol = (d, x, y) => { box(d, x + 22, y - 6, 40, 62, 6, '#4783cf'); for (let i = 0; i < 10; i++) { d.beginPath(); d.moveTo(x, y); d.arc(x, y, 44, i * .628, (i + 1) * .628); d.fillStyle = i % 2 ? '#fff' : '#ff5c4d'; d.fill(); } circle(d, x, y, 44, '#0000', 4); circle(d, x, y, 6, '#fff', 3); };
  const castle = (d, x, y) => { box(d, x - 60, y - 30, 120, 60, 3, '#e2b56a'); box(d, x - 22, y - 70, 44, 100, 3, '#e2b56a'); for (const a of [-60, -38, -22, -6, 10, 30, 48]) box(d, x + a, y + (a >= -22 && a <= 10 ? -82 : -42), 12, 12, 1, '#e2b56a'); box(d, x - 12, y, 24, 30, 10, '#8c5a30'); box(d, x - 2, y - 112, 4, 30, 1, LINE, 0); tri(d, [[x + 2, y - 112], [x + 34, y - 103], [x + 2, y - 94]], '#ff4f5e'); };
  const hut = (d, x, y) => { for (const a of [-40, -8, 24]) box(d, x + a, y + 30, 10, 24, 1, '#8c5a30'); box(d, x - 52, y - 20, 104, 56, 4, '#d49552'); box(d, x - 22, y - 4, 42, 22, 3, '#4a2d22'); tri(d, [[x - 66, y - 20], [x - 38, y - 56], [x + 38, y - 56], [x + 66, y - 20]], '#f0d36a'); };
  const star = (d, x, y) => { d.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .628 - 1.57, r = i % 2 ? 5 : 13; d[i ? 'lineTo' : 'moveTo'](x + r * Math.cos(a), y + r * Math.sin(a)); } d.closePath(); d.fillStyle = '#ff8b4d'; d.fill(); d.lineWidth = 2.5; d.strokeStyle = LINE; d.stroke(); };
  const rock = (d, x, y, k) => { d.beginPath(); [[-22, 8], [-16, -12], [2, -18], [20, -8], [22, 10], [0, 15]].forEach(([a, b], i) => d[i ? 'lineTo' : 'moveTo'](x + a * k, y + b * k)); d.closePath(); d.fillStyle = '#c9ad8a'; d.fill(); d.lineWidth = 3; d.strokeStyle = LINE; d.stroke(); };

  const RES = 1.25;
  /* el escenario se pinta una vez por zona */
  function scenery(wi, T, seed) {
    const C = THEME[wi], sea = wi === 1, R = rnd(31 + seed * 7919), h2 = T.half;
    const xs = T.line.map((p) => p[0]), ys = T.line.map((p) => p[1]);
    const ox = Math.min(...xs) - 800, oy = Math.min(...ys) - 560, W = Math.max(...xs) + 800 - ox, H = Math.max(...ys) + 560 - oy;
    const make = () => { const c = h('canvas', { width: W * RES, height: H * RES }), d = c.getContext('2d'); d.scale(RES, RES); d.translate(-ox, -oy); d.lineCap = 'round'; d.lineJoin = 'round'; return [c, d]; };
    const [c, d] = make();
    const path = (ctx, width, color) => { ctx.beginPath(); T.line.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x, y)); ctx.lineWidth = width; ctx.strokeStyle = color; ctx.stroke(); };
    d.fillStyle = sea ? '#2ba8d0' : C.out; d.fillRect(ox, oy, W, H);
    if (sea) {
      d.strokeStyle = '#fff6'; d.lineWidth = 4;
      for (let i = 0; i < W * H / 20000; i++) { const x = ox + R() * W, y = oy + R() * H; d.beginPath(); d.moveTo(x, y); d.quadraticCurveTo(x + 12, y - 9, x + 26, y); d.stroke(); }
      path(d, h2 * 2 + 640, '#6fdbe2'); path(d, h2 * 2 + 590, '#fff'); path(d, h2 * 2 + 550, '#f7dfa4');
    } else for (let i = 0; i < W * H / 9000; i++) { d.globalAlpha = .45; circle(d, ox + R() * W, oy + R() * H, 20 + R() * 60, C.blob); d.globalAlpha = 1; }
    d.save(); d.translate(0, 13); path(d, h2 * 2 + 28, '#0006'); d.restore();
    path(d, h2 * 2 + 28, LINE); path(d, h2 * 2 + 20, sea ? '#c99a55' : C.rim);
    /* suelo con su textura, recortado al recorrido */
    const [fc, f] = make();
    path(f, h2 * 2, sea ? '#dcb375' : C.floor);
    f.globalCompositeOperation = 'source-atop';
    if (sea) {
      f.strokeStyle = '#a8793f55'; f.lineWidth = 3;
      for (let i = 0; i < W * H / 9000; i++) { const x = ox + R() * W, y = oy + R() * H; f.beginPath(); f.moveTo(x, y); f.bezierCurveTo(x + 14, y - 6, x + 28, y + 5, x + 44, y - 2); f.stroke(); if (R() < .15) for (let j = 0; j < 5; j++) { f.beginPath(); f.ellipse(x + j * 18, y + 30 + (j % 2) * 12, 5, 9, 0, 0, 7); f.fillStyle = '#a8793f44'; f.fill(); } }
    } else {
      for (let row = 0, y = oy; y < oy + H; row++, y += 38) for (let x = ox - (row % 2) * 34; x < ox + W; x += 68) { if (R() < .3) { f.fillStyle = C.tile; f.fillRect(x, y, 68, 38); } f.strokeStyle = C.gap; f.lineWidth = 2; f.strokeRect(x, y, 68, 38); }
      for (let i = 0; i < W * H / 16000; i++) { f.globalAlpha = .22; f.beginPath(); f.ellipse(ox + R() * W, oy + R() * H, 10 + R() * 34, 5 + R() * 14, R(), 0, 7); f.fillStyle = C.moss; f.fill(); }
      f.globalAlpha = 1;
    }
    d.drawImage(fc, ox, oy, W, H);
    const end = T.len[T.len.length - 1];
    for (let q = 170; q < end - 150; q += 190) { const p = at(T, q); chevron(d, p.x, p.y, Math.atan2(p.uy, p.ux)); }
    /* detalles del borde */
    for (let q = 0; q <= end; q += 46) {
      const p = at(T, q);
      for (const k of [-1, 1]) {
        const x = p.x - p.uy * k * (h2 + 6), y = p.y + p.ux * k * (h2 + 6);
        if (nearest(T.line, x, y).d < h2) continue;
        if (!sea && R() < .5) { d.beginPath(); d.ellipse(x, y, 11, 7, 0, 0, 7); d.fillStyle = C.moss; d.fill(); d.lineWidth = 2; d.strokeStyle = LINE; d.stroke(); }
      }
    }
    /* alrededor */
    const spots = [];
    for (let y = oy + 60; y < oy + H; y += sea ? 118 : 66) for (let x = ox + 30; x < ox + W; x += sea ? 128 : 70) {
      const px = x + R() * 50 - 25, py = y + R() * 36 - 18, q = nearest(T.line, px, py).d;
      if (q > h2 + 62 && (!sea || q < h2 + 250)) spots.push([px, py, R()]);
    }
    for (const [x, y, q] of spots) {
      /* que los arboles altos no tapen el recorrido */
      if (nearest(T.line, x, y - 60).d < h2 + 30) { if (sea) star(d, x, y); else shroom2(d, x, y, C.caps[Math.floor(R() * 3)]); continue; }
      if (sea) { if (q < .5) palm(d, x, y, .9 + R() * .5); else if (q < .57) parasol(d, x, y); else if (q < .62) castle(d, x, y); else if (q < .67) hut(d, x, y); else if (q < .76) rock(d, x, y, .8 + R() * .6); else if (q < .86) star(d, x, y); else plant(d, x, y, '#4a9d4a'); }
      else { if (q < .46) tree2(d, x, y, C, .85 + R() * .5); else if (q < .66) shroom2(d, x, y, C.caps[Math.floor(R() * 3)]); else if (q < .72) rock(d, x, y, 1); else if (q < .86) plant(d, x, y, C.plant); }
    }
    return { img: c, x: ox, y: oy, w: W, h: H };
  }

  const eyes = (d, x, y, r) => { for (const k of [-1, 1]) { circle(d, x + k * r * .35, y, r * .2, '#fff'); circle(d, x + k * r * .32, y + 1, r * .1, '#160d12'); shape(d, [[x + k * r * .65, y - r * .4], [x + k * r * .1, y - r * .18], [x + k * r * .6, y - r * .22]], '#160d12'); } };
  const ball2 = (d, x, y, r, col) => { const g = d.createRadialGradient(x - r * .4, y - r * .4, r * .1, x, y, r * 1.1); g.addColorStop(0, '#fff8'); g.addColorStop(.35, col); g.addColorStop(1, '#000a'); circle(d, x, y, r, col); circle(d, x, y, r, g); };
  const shade = (d, x, y, rx) => { d.beginPath(); d.ellipse(x + 4, y, rx, rx * .4, 0, 0, 7); d.fillStyle = '#0004'; d.fill(); };
  const shape = (d, pts, f) => { d.beginPath(); pts.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)); d.closePath(); d.fillStyle = f; d.fill(); };
  /* sonido sintetizado: sin archivos */
  let AC = null;
  const audio = () => { try { AC ||= new AudioContext(); if (AC.state === 'suspended') AC.resume(); } catch (e) {} return AC; };
  const tone = (f, dur, type = 'square', vol = .08, to = f, wait = 0) => {
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(), t0 = a.currentTime + wait;
    o.type = type; o.frequency.setValueAtTime(f, t0); o.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur);
    g.gain.setValueAtTime(vol, t0); g.gain.exponentialRampToValueAtTime(.001, t0 + dur);
    o.connect(g).connect(a.destination); o.start(t0); o.stop(t0 + dur);
  };
  const notes = (list, gap, type, vol) => list.forEach((f, i) => tone(f, gap * 1.6, type, vol, f, i * gap));
  const FX = {
    kick: () => { tone(190, .09, 'triangle', .3, 60); tone(900, .03, 'square', .04, 300); },
    touch: () => tone(260, .05, 'sine', .12, 180),
    wall: () => tone(140, .07, 'sine', .14, 80),
    hit: () => tone(520, .12, 'square', .09, 180),
    die: () => notes([440, 660, 990], .05, 'square', .07),
    hurt: () => tone(320, .3, 'sawtooth', .12, 70),
    heart: () => notes([660, 880], .08, 'sine', .12),
    ring: () => notes([523, 784, 1047], .08, 'triangle', .14),
    gate: () => tone(90, .3, 'sawtooth', .07, 200),
    boss: () => notes([147, 139, 131], .16, 'sawtooth', .1),
    win: () => notes([523, 659, 784, 1047, 784, 1047], .11, 'square', .08),
    lose: () => notes([392, 330, 262, 196], .17, 'triangle', .14)
  };
  const sfx = (n) => { if (S.fx !== false) FX[n](); };
  const TUNES = [[262, 330, 392, 330, 440, 392, 330, 294], [294, 370, 440, 494, 440, 370, 330, 370], [330, 392, 494, 392, 523, 494, 392, 370], [220, 262, 311, 262, 233, 277, 330, 277]];
  const music = (wi, T_) => {
    if (S.music === false || T_ % 18) return;
    const i = T_ / 18, f = TUNES[wi][i % 8];
    if (i % 2 === 0 || i % 16 > 8) tone(f, .22, 'triangle', .035);
    if (i % 4 === 0) tone(f / 2, .4, 'sine', .05);
  };

  /* jefes */
  const BOSSES = [
    { color: '#a45fd6', shape: 0, hat: 0, eyes: 1 }, { color: '#e8564a', shape: 0, hat: 1, eyes: 1 },
    { color: '#e6f3ff', shape: 1, hat: 4, eyes: 1 }, { color: '#d63a30', shape: 2, hat: 4, eyes: 1 }
  ];
  function boss(d, f, t) {
    const { x, y, r, wi } = f, swing = Math.sin(t / 130 + f.seed), hit = f.hurt > 18;
    const p = { ...BOSSES[wi], color: hit ? '#fff' : BOSSES[wi].color };
    const blob = (bx, by, rx, ry, col, ang = 0) => { d.beginPath(); d.ellipse(bx, by, rx, ry, ang, 0, 7); d.fillStyle = col; d.fill(); d.stroke(); };
    d.save(); d.lineWidth = Math.max(2, r * .09); d.strokeStyle = '#1b1320'; d.lineJoin = 'round';
    for (const k of [-1, 1]) {
      if (wi === 1) { const cx = x + k * r * 1.45, cy = y - r * .2 + swing * k * 8; blob((x + cx) / 2, (y + cy) / 2 + 6, r * .45, r * .14, p.color, k * -.25); blob(cx, cy, r * .42, r * .36, p.color); shape(d, [[cx, cy - 2], [cx + k * r * .5, cy - r * .3], [cx + k * r * .45, cy + r * .1]], '#1b1320'); }
      if (wi === 2) blob(x + k * r * 1.05, y + r * .25 + swing * k * 6, r * .34, r * .45, p.color, k * .5);
      if (wi === 3) { shape(d, [[x + k * r * .5, y - r * .2], [x + k * r * 2.1, y - r * (1 + swing * .35)], [x + k * r * 1.85, y - r * .1], [x + k * r * 1.45, y - r * .25], [x + k * r * 1.2, y + r * .3], [x + k * r * .6, y + r * .2]], '#8a1f19'); d.stroke(); }
    }
    pet(d, x, y, r, p, t + f.seed * 500, Math.sin(t / 700 + f.seed));
    const bob = Math.sin((t + f.seed * 500) / 220) * r * .08;
    if (wi === 0) {
      d.beginPath(); d.ellipse(x, y - r * .55 + bob, r * 1.25, r * .85, 0, Math.PI, 0); d.closePath(); d.fillStyle = hit ? '#fff' : '#8e3fc0'; d.fill(); d.stroke();
      for (const [a, b] of [[-.7, -.85], [.1, -1.15], [.75, -.8]]) blob(x + a * r, y + b * r + bob, r * .14, r * .12, '#fff');
    }
    { shape(d, [[-.45, -1.25], [-.55, -1.85], [-.2, -1.55], [0, -2], [.2, -1.55], [.55, -1.85], [.45, -1.25]].map(([a, b]) => [x + a * r, y + b * r + bob - (wi === 0 ? r * .15 : 0)]), '#ffd23f'); d.stroke(); }
    box(d, x - 50, y + r + 16, 100, 9, 4, '#000a', 0); if (f.hp > 0) box(d, x - 48, y + r + 18, 96 * f.hp / f.max, 5, 2, '#f0453a', 0);
    d.restore();
  }
  /* todas las criaturas salen de la mascota: cambia color, forma, ojos y adorno */
  const BEASTS = [
    { n: 'rana', color: '#63c455', shape: 0, frog: 1 }, { n: 'gato', color: '#ffb13d', shape: 1 }, { n: 'conejo', color: '#f7a8cf', shape: 3 },
    { n: 'dino', color: '#35c2b0', shape: 2 }, { n: 'oso', color: '#a8703f', shape: 0, bear: 1 }, { n: 'pajaro', color: '#4aa8ff', shape: 0, bird: 1 },
    { n: 'zorro', color: '#f2703a', shape: 1, tail: 1 }, { n: 'pulpo', color: '#9b6cf0', shape: 0, legs: 1 }
  ];
  function creature(d, x, y, r, b, t, look = 0) {
    d.save(); d.lineWidth = Math.max(2, r * .1); d.strokeStyle = '#1b1320';
    const blob = (a, c, rx, ry, col, ang = 0) => { d.beginPath(); d.ellipse(x + a * r, y + c * r, rx * r, ry * r, ang, 0, 7); d.fillStyle = col; d.fill(); d.stroke(); };
    if (b.bear) for (const k of [-1, 1]) blob(k * .7, -.75, .34, .34, b.color);
    if (b.tail) { blob(1.05, .35, .55, .28, b.color, -.6); blob(1.35, .1, .2, .16, '#fff', -.6); }
    if (b.legs) for (const k of [-.75, -.3, .3, .75]) blob(k, .82 + Math.sin(t / 150 + k * 5) * .08, .2, .3, b.color);
    if (b.bird) for (const k of [-1, 1]) blob(k * 1.02, .15 + Math.sin(t / 90) * .18 * k, .42, .22, b.color, k * -.5);
    pet(d, x, y, r, { color: b.color, shape: b.shape, hat: b.hat || 0, eyes: b.eyes || 0 }, t, look);
    const bob = Math.sin(t / 220) * .08;
    if (b.frog) for (const k of [-1, 1]) { blob(k * .45, -.85 + bob, .3, .3, b.color); blob(k * .45, -.88 + bob, .15, .17, '#fff'); blob(k * .45, -.86 + bob, .07, .09, '#1b1320'); }
    if (b.bird) { d.beginPath(); d.moveTo(x - r * .2, y + r * (.08 + bob)); d.lineTo(x, y + r * (.42 + bob)); d.lineTo(x + r * .2, y + r * (.08 + bob)); d.closePath(); d.fillStyle = '#ffc53d'; d.fill(); d.stroke(); for (const k of [-.25, .05]) blob(k, -1.05 + bob, .1, .28, b.color, k); }
    d.restore();
  }

  /* ---- ejercicios ---- */
  /* dificultad de cada mundo: Pradera, Costa, Pico Helado, Volcan */
  const HARD = [
    { road: 122, ring: 44, lose: 250, rivals: 2, sway: 36, hold: 28, jit: .1, throwV: 2.2, keep: 16, keepT: 60, keepA: 38, move: 0, prey: 3, chase: .45, hp: 5, boss: .5, every: 290, dash: 2.8, time: 1 },
    { road: 104, ring: 38, lose: 210, rivals: 3, sway: 29, hold: 36, jit: .16, throwV: 2.8, keep: 20, keepT: 44, keepA: 50, move: 22, prey: 3, chase: .65, hp: 8, boss: .7, every: 250, dash: 3.4, time: 1.1 },
    { road: 90, ring: 32, lose: 180, rivals: 4, sway: 23, hold: 46, jit: .22, throwV: 3.5, keep: 24, keepT: 33, keepA: 60, move: 40, prey: 4, chase: .85, hp: 11, boss: .9, every: 215, dash: 4, time: 1.25 },
    { road: 78, ring: 27, lose: 150, rivals: 5, sway: 18, hold: 56, jit: .28, throwV: 4.2, keep: 28, keepT: 25, keepA: 68, move: 58, prey: 5, chase: 1.05, hp: 14, boss: 1.1, every: 185, dash: 4.6, time: 1.4 }
  ];
  const KINDS = {
    cond: ['CONDUCCIÓN', '#ffd23f', 'Lleva el balón por todos los aros hasta la meta sin separarte de él', 9],
    reg: ['REGATE', '#ff8a5c', 'Llega a la meta con el balón sin que los animales te lo toquen', 10],
    ctrl: ['CONTROL', '#4ad8ff', 'Espera en el cuadro azul: para el balón que te lanzan y tenlo pegado un momento', 4],
    tiro: ['TIRO', '#5bfca0', 'Controla el balón y chuta a portería desde dentro del cuadro verde', 6],
    pase: ['PASE', '#c79bff', 'Dale el balón a tus tres amigos, uno detrás de otro', 10],
    caza: ['PUNTERÍA', '#ff7fa8', 'Derriba a todos los animales a balonazos sin que te toquen', 14],
    rondo: ['RONDO', '#ffa14a', 'Que no te quiten el balón hasta que se llene el círculo', 12],
    diana: ['DIANAS', '#7ae0d0', 'Rompe las dianas en orden chutando desde fuera del círculo', 12],
    paradas: ['PARADAS', '#8fb4ff', 'Defiende tu portería: toca los tiros antes de que entren', 14],
    hoyo: ['GOLF', '#a5e05a', 'Mete el balón en el hoyo chutando desde fuera del círculo', 8],
    monedas: ['MONEDAS', '#ffc53d', 'Recoge todas las monedas con el balón', 12],
    crono: ['CONTRARRELOJ', '#ff6fd0', 'Lleva el balón a la meta antes de que se acabe el tiempo', 8],
    bolos: ['BOLOS', '#ffb3c1', 'Tira todos los bolos a balonazos', 10],
    semaforo: ['SEMÁFORO', '#8ee86b', 'Avanza en verde y quédate quieto en rojo', 12],
    molino: ['MOLINOS', '#9fd0ff', 'Cuela el balón entre las aspas y llévalo a la meta', 11],
    jefe: ['JEFE', '#ff5c5c', 'Golpéalo con el balón a toda potencia y que no te alcance', 22]
  };
  const LEVELS = [
    [['cond', 'ctrl', 'monedas'], ['reg', 'bolos', 'hoyo', 'diana'], ['rondo', 'semaforo', 'tiro', 'cond'], ['molino', 'pase', 'crono', 'tiro'], ['hoyo', 'bolos', 'paradas', 'tiro', 'jefe']],
    [['pase', 'bolos', 'diana'], ['semaforo', 'paradas', 'pase', 'crono'], ['monedas', 'molino', 'cond', 'tiro'], ['hoyo', 'rondo', 'bolos', 'diana', 'tiro'], ['semaforo', 'paradas', 'diana', 'molino', 'jefe']],
    [['reg', 'molino', 'ctrl'], ['semaforo', 'caza', 'pase', 'bolos'], ['paradas', 'reg', 'molino', 'cond'], ['caza', 'bolos', 'rondo', 'semaforo', 'tiro'], ['hoyo', 'molino', 'paradas', 'rondo', 'jefe']],
    [['caza', 'molino', 'paradas'], ['diana', 'semaforo', 'caza', 'bolos'], ['rondo', 'molino', 'crono', 'tiro'], ['paradas', 'bolos', 'semaforo', 'hoyo', 'tiro'], ['molino', 'semaforo', 'monedas', 'diana', 'jefe']]
  ];
  const TWIST = ['', ' · Hay viento', ' · Hielo: resbalas', ' · Cae fuego'];
  const DAILY = ['ctrl', 'tiro', 'ctrl', 'tiro', 'ctrl', 'tiro'];
  const SHAPE = {
    cond: [[[0, 0], [380, 0], [640, -260], [960, -260], [1220, 40], [1560, 40]], [[0, 0], [520, 0], [820, 140], [820, 440], [520, 580], [60, 580]], [[0, 0], [0, -340], [260, -600], [0, -880], [0, -1180]]],
    reg: [[[0, 0], [360, 220], [720, -60], [1080, 220], [1460, 220]], [[0, 0], [460, 0], [690, 130], [730, 370], [730, 760]], [[0, 0], [300, -240], [640, -240], [820, 80], [1160, 120], [1420, -100]]],
    ctrl: [[[0, 0], [0, -320], [0, -560], [240, -720], [520, -720]], [[0, 0], [360, 0], [620, -140], [920, -140]], [[0, 0], [340, 80], [640, 0], [900, -200]]],
    tiro: [[[0, 0], [360, 0], [660, -90], [960, -90]], [[0, 0], [0, -340], [120, -600], [380, -700]], [[0, 0], [330, 120], [660, 120], [900, 0]]],
    pase: [[[0, 0], [420, 0], [700, 220], [700, 520], [960, 700]], [[0, 0], [360, -200], [760, -200], [1100, 0]]],
    caza: [[[0, 0], [320, 0], [640, -60], [900, 0]], [[0, 0], [280, -200], [620, -200], [880, 0]]],
    rondo: [[[0, 0], [260, 0], [520, 0]]],
    diana: [[[0, 0], [360, -80], [720, 80], [1040, 0]], [[0, 0], [300, -260], [700, -260], [960, 0]]],
    paradas: [[[0, 0], [280, 0], [560, 0]]],
    hoyo: [[[0, 0], [360, 0], [640, -240], [640, -520]], [[0, 0], [300, 200], [700, 200], [920, 0]]],
    monedas: [[[0, 0], [360, -120], [720, 120], [1080, 0]], [[0, 0], [0, -360], [300, -620], [700, -620]]],
    crono: [[[0, 0], [400, 0], [700, 240], [1100, 240], [1400, -40]], [[0, 0], [360, -260], [760, -260], [1100, 20], [1500, 20]]],
    jefe: [[[0, 0], [300, 0], [560, 0], [760, 0]]],
    bolos: [[[0, 0], [300, 0], [620, -80], [900, -80]], [[0, 0], [0, -300], [200, -560], [200, -820]]],
    semaforo: [[[0, 0], [420, 0], [760, 200], [1180, 200]], [[0, 0], [360, -200], [760, -200], [1100, 40]]],
    molino: [[[0, 0], [380, 0], [760, -120], [1160, -120]], [[0, 0], [420, 140], [860, 0], [1260, 80]]]
  };

  function build(kind, wi, lv, seed) {
    const R = rnd(seed * 101 + 17), list = SHAPE[kind], flip = R() < .5 ? -1 : 1;
    const size = kind === 'cond' || kind === 'reg' ? .75 : 1;
    const pts = list[Math.floor(R() * list.length)].map(([x, y]) => [x * size, y * flip * size]);
    const line = curve(pts), len = measure(line), end = len[len.length - 1];
    const D = HARD[wi], half = { cond: D.road, reg: 135, ctrl: 135, tiro: 140, pase: 130, caza: 210, rondo: 230, diana: 190, paradas: 170, bolos: 150, semaforo: 130, molino: 140, hoyo: 125, monedas: 170, crono: 120, jefe: 240 }[kind];
    const T = { kind, line, len, end, half, seed };
    const beast = (s, side, r, extra) => { const p = at(T, s); return { x: p.x - p.uy * side, y: p.y + p.ux * side, r, s, side, b: BEASTS[Math.floor(R() * BEASTS.length)], seed: R() * 7, hurt: 0, ...extra }; };
    T.foes = []; T.rings = []; T.friends = [];
    if (kind === 'cond') { for (let s = 260; s < end - 150; s += 230) T.rings.push(at(T, s)); T.goal = at(T, end - 30); }
    if (kind === 'reg') { const n = Math.min(5, D.rivals + (lv > 2 ? 1 : 0)); for (let i = 0; i < n; i++) T.foes.push(beast(300 + i * (end - 450) / n, 0, 17, { move: 1 })); T.goal = at(T, end - 30); }
    if (kind === 'ctrl' || kind === 'tiro') {
      const s = kind === 'ctrl' ? 230 + R() * 60 : end - 330; T.sq = at(T, s);
      let far = s + 120; for (let q = far; q <= Math.min(end - 60, s + 430); q += 20) { const p = at(T, q); let ok = true; for (let k = .1; k < 1; k += .1) if (nearest(line, T.sq.x + (p.x - T.sq.x) * k, T.sq.y + (p.y - T.sq.y) * k).d > half - 30) ok = false; if (!ok) break; far = q; }
      T.from = at(T, far);
      T.thrower = beast(far, (R() < .5 ? -1 : 1) * (half - 34), 18, {});
      if (kind === 'tiro') { T.gate = at(T, end); T.keeper = beast(end - 75, 0, D.keep, {}); }
    }
    if (kind === 'pase') [.3, .58, .86].forEach((k, i) => T.friends.push(beast(end * k, (i % 2 ? -1 : 1) * (half - 40), 19, {})));
    if (kind === 'caza') for (let i = 0; i < D.prey; i++) T.foes.push(beast(end * (.5 + i * .45 / D.prey), (i % 3 - 1) * 110, 18, { home: 1 }));
    if (kind === 'rondo') for (let i = 0; i < 2 + (wi > 1); i++) T.foes.push(beast(end - 40 - i * 60, (i - 1) * 130, 17, {}));
    if (kind === 'diana') [.3, .52, .76, .97].forEach((k, i) => T.friends.push(beast(end * k, (i % 2 ? -1 : 1) * (half - 60), 24, { dia: 1 })));
    if (kind === 'paradas') { T.own = at(T, 50); T.thrower = beast(end - 60, 0, 22, {}); }
    if (kind === 'hoyo') T.hole = at(T, end - 40);
    if (kind === 'monedas') T.coins = Array.from({ length: 5 + wi }, (_, i) => { const p = at(T, 180 + i * (end - 220) / (5 + wi)), o = (R() - .5) * half * 1.3; return { x: p.x - p.uy * o, y: p.y + p.ux * o }; });
    if (kind === 'crono') { T.goal = at(T, end - 30); T.limit = Math.round((end / 1.5) * (1.3 - wi * .1) + 180); }
    if (kind === 'bolos') { const p = at(T, end - 110); T.pins = [[0, 0], [30, -18], [30, 18], [60, -36], [60, 0], [60, 36]].map(([a, o]) => ({ x: p.x + p.ux * a - p.uy * o, y: p.y + p.uy * a + p.ux * o, r: 10 })); }
    if (kind === 'semaforo') T.goal = at(T, end - 30);
    if (kind === 'molino') { T.goal = at(T, end - 30); T.mills = [.3, .52, .74].map((k, i) => { const p = at(T, end * k); return { x: p.x, y: p.y, a: R() * 3, v: (i % 2 ? -1 : 1) * (.012 + wi * .003), len: half - 48 }; }); }
    if (kind === 'jefe') { const max = D.hp; T.foes.push(beast(end - 120, 0, 44, { boss: true, wi, hp: max, max })); }
    return T;
  }

  const TIMES = (kinds, wi) => { const b = kinds.reduce((a, k) => a + KINDS[k][3], 0) * HARD[wi].time; return [Math.round(b * 2.1), Math.round(b * 1.5), Math.round(b)]; };
  const METALS = [['Bronce', '#d98a4e', '#8c4a20'], ['Plata', '#dfe5ee', '#8b95a6'], ['Oro', '#ffd23f', '#b87f08']];
  const medal = (d, x, y, r, m) => {
    for (const [k, col] of [[-1, '#e8484c'], [1, '#3d7ff0']]) tri(d, [[x + k * r * 1.05, y - r * 2], [x + k * r * .4, y - r * 2], [x - k * r * .15, y - r * .5], [x + k * r * .5, y - r * .4]], col);
    circle(d, x, y, r, METALS[m][1], Math.max(2, r * .15)); circle(d, x, y, r * .66, METALS[m][1], Math.max(1, r * .08));
    d.beginPath(); for (let i = 0; i < 10; i++) { const a = i * .628 - 1.57, q = r * (i % 2 ? .2 : .46); d[i ? 'lineTo' : 'moveTo'](x + q * Math.cos(a), y + q * Math.sin(a)); } d.closePath(); d.fillStyle = METALS[m][2]; d.fill();
  };
  const today = (off = 0) => { const t = new Date(Date.now() - off * 864e5); return `${t.getFullYear()}-${t.getMonth() + 1}-${t.getDate()}`; };

  /* ---- entrenamiento libre: sin medallas ni fallos ---- */
  function training(kind = 'ctrl', wi = 0) {
    const pick = (text, on, fn, col) => { const b = btn(text, fn); if (on) b.style.cssText = `background:${col};color:#1d1526`; return b; };
    const wrap = (...k) => { const e = row(...k); e.style.cssText = 'flex-wrap:wrap;justify-content:center;max-width:720px'; return e; };
    show(h('h2', { textContent: 'Entrenamiento libre' }),
      wrap(...Object.entries(KINDS).map(([k, [name, col]]) => pick(name, k === kind, () => training(k, wi), col))),
      h('div', { className: 'dim', textContent: KINDS[kind][2] }),
      h('div', { textContent: 'Dificultad' }),
      wrap(...WORLD.map(([name, col], i) => pick(name, i === wi, () => training(kind, i), '#fff'))),
      row(btn('▶ Entrenar', () => play(wi, 0, kind), true), btn('Volver', () => map(wi))));
  }

  function play(wi, l, train) {
    const kinds = train ? [train] : LEVELS[wi][l], id = train ? 'libre' : key(wi, l), title = train ? 'Libre' : `Nivel ${wi + 1}-${l + 1}`;
    const times = TIMES(kinds, wi);
    S.best ||= {};
    const D = HARD[wi], c = full(), d = c.getContext('2d'), over = h('div', { className: 'over', hidden: true });
    show(c, over);

    let zi = 0, T, bg, me, ball, st, T_ = 0, fails = 0, fast = 0, last = 0, acc = 0, zoom = 2, cam = null, frame = 16, msg = '', msgT = 0, wait = 0, done = false, paused = false;
    const say = (text, ticks = 70) => { msg = text; msgT = ticks; };
    const start = () => {
      let seed = wi * 100 + l * 10 + zi + 1;
      if (train) seed += Math.floor(Math.random() * 500);
      T = build(kinds[zi], wi, l, seed); bg = train ? scenery(wi, T, seed) : bg || scenery(wi, T, seed);
      const p = at(T, 40);
      me = { x: p.x, y: p.y, vx: 0, vy: 0, r: 15, used: false, kicking: false };
      ball = { x: p.x + p.ux * 45, y: p.y + p.uy * 45, vx: 0, vy: 0, r: 10 };
      if (T.from) { ball.x = T.thrower.x - T.from.uy * 0 + (T.from.x - T.thrower.x) * .25; ball.y = T.thrower.y + (T.from.y - T.thrower.y) * .25; }
      st = { i: 0, hold: 0, phase: 0, t: 0, drops: [] };
      cam = null;
    };
    const zone = (i) => { zi = i; bg = null; start(); say(KINDS[kinds[zi]][0], 60); };
    const restart = () => { const keep = bg; T = null; bg = keep; start(); };
    const fail = (why) => { if (wait || done) return; fails++; wait = 30; say(`¡Fallo! ${why}`, 40); sfx('hurt'); };
    const next = () => { sfx('ring'); if (zi === kinds.length - 1) return finish(); zi++; bg = null; start(); say('¡Bien!', 55); };

    const panel = (...kids) => { over.replaceChildren(h('div', { className: 'panel' }, ...kids)); over.hidden = false; };
    const sounds = () => ['fx', 'music'].map((k) => { const label = () => `${k === 'fx' ? 'Sonido' : 'Música'}: ${S[k] === false ? 'no' : 'sí'}`; const b = btn(label(), () => { S[k] = S[k] === false; save(); b.textContent = label(); b.blur(); }); return b; });
    const pause = () => {
      if (done) return (train ? training(train, wi) : map(wi));
      paused = !paused; keys.clear();
      if (!paused) { over.hidden = true; return; }
      panel(h('h2', { textContent: 'Pausa' }), row(btn('Seguir', pause, true), btn('Reiniciar', () => play(wi, l, train)), btn('Ejercicios', () => (train ? training(train, wi) : map(wi)))), row(...sounds()));
    };
    function finish() {
      done = true; sfx('win');
      const sec = T_ / 60, m = sec <= times[2] ? 2 : sec <= times[1] ? 1 : sec <= times[0] ? 0 : -1;
      if (train) return panel(h('h2', { textContent: '¡Hecho!' }), h('div', { className: 'big', textContent: `${sec.toFixed(1)} s` }), row(btn('Otra vez', () => play(wi, l, train), true), btn('Cambiar ejercicio', () => training(train, wi))));
      const old = S.best[id], oldM = old == null ? -1 : old <= times[2] ? 2 : old <= times[1] ? 1 : old <= times[0] ? 0 : -1;
      S.best[id] = old == null ? sec : Math.min(old, sec);
      let extra = `Mejor: ${S.best[id].toFixed(1)} s`;
      S.done2[id] = true;
      save();
      const art = h('canvas', { width: 130, height: 140 }); const a = art.getContext('2d');
      if (m >= 0) medal(a, 65, 95, 40, m); else creature(a, 65, 80, 44, BEASTS[0], 1000);
      const up = m < 2 ? m + 1 : -1;
      const line = `${kinds.length}/${kinds.length} · ${fails} ${fails === 1 ? 'fallo' : 'fallos'} · tiro más rápido ${Math.round(fast * 30)} km/h`;
      const copy = btn('📋 Copiar para Discord', () => { navigator.clipboard?.writeText(`${title} · ${sec.toFixed(1)} s · ${m >= 0 ? METALS[m][0] : 'sin medalla'} · ${line}`).then(() => { copy.textContent = 'Copiado'; }, () => { copy.textContent = 'No se pudo copiar'; }); });
      const after = (l < L - 1 ? [wi, l + 1] : wi < 3 ? [wi + 1, 0] : null);
      panel(h('h2', { textContent: `${title} · Hecho` }), art,
        h('div', { className: 'gold', textContent: m < 0 ? 'Completado' : `${METALS[m][0]}${m > oldM ? ' · ¡Medalla nueva!' : ''}` }),
        h('div', { className: 'big', textContent: `${sec.toFixed(1)} s` }),
        h('div', { className: 'dim', textContent: up >= 0 ? `Siguiente: ${METALS[up][0]} ${times[up].toFixed(1)} s (−${Math.max(0, sec - times[up]).toFixed(1)} s)` : 'Tienes la mejor medalla' }),
        h('div', { className: 'gold small', textContent: extra }), h('div', { className: 'dim', textContent: line }),
        row(btn('Otra vez', () => play(wi, l, train), true), ...(after ? [btn('Siguiente nivel', () => play(...after))] : []), btn('Ejercicios', () => (train ? training(train, wi) : map(wi))), copy),
        row(...sounds()));
    }

    const input = () => {
      const k = (...a) => (a.some((x) => keys.has(x)) ? 1 : 0);
      return { dx: k('d', 'arrowright') - k('a', 'arrowleft'), dy: k('s', 'arrowdown') - k('w', 'arrowup'), kick: !!k('x', ' ', 'control', 'shift', '0', 'insert') };
    };
    const posts = () => T.gate ? [-1, 1].map((k) => ({ x: T.gate.x - T.gate.ux * 55 - T.gate.uy * k * 72, y: T.gate.y - T.gate.uy * 55 + T.gate.ux * k * 72 })) : [];
    const blades = (m) => { const a = m.a + T_ * m.v, x = Math.cos(a) * m.len, y = Math.sin(a) * m.len; return [m.x - x, m.y - y, m.x + x, m.y + y]; };
    /* la red de Tiro: dos lados y el fondo; solo se entra por delante */
    const net = () => { const g = T.gate; if (!g) return []; const at_ = (a, b) => [g.x + g.ux * a - g.uy * b, g.y + g.uy * a + g.ux * b]; return [[at_(-55, -72), at_(25, -72)], [at_(25, -72), at_(25, 72)], [at_(25, 72), at_(-55, 72)]]; };
    const solidFor = (ps) => (o) => { inside(o, T); for (const w of [...net(), ...(T.mills || []).map((m) => { const [ax, ay, bx, by] = blades(m); return [[ax, ay], [bx, by]]; })]) { const p = nearest(w, o.x, o.y), q = p.d || 1; bounce(o, p.x + (o.x - p.x) / q * 6, p.y + (o.y - p.y) / q * 6); } for (const p of ps) { const q = Math.hypot(o.x - p.x, o.y - p.y) || 1; bounce(o, p.x + (o.x - p.x) / q * 8, p.y + (o.y - p.y) / q * 8); } };
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const reflect = (f, min) => {
      const ex = ball.x - f.x, ey = ball.y - f.y, e = Math.hypot(ex, ey) || 1, b = Math.max(min, Math.hypot(ball.vx, ball.vy) * .6);
      ball.vx = ex / e * b; ball.vy = ey / e * b; ball.x = f.x + ex / e * (f.r + ball.r + 1); ball.y = f.y + ey / e * (f.r + ball.r + 1);
    };

    const tick = () => {
      if (done || paused) return;
      T_++; msgT = Math.max(0, msgT - 1);
      if (wait) { if (!--wait) restart(); return; }
      music(wi, T_); st.t++;
      for (const z of ['1', '2', '3', '4']) if (keys.has(z) && zoom !== +z % 4) { zoom = +z % 4; cam = null; }
      const used = me.used; ball.hit = 0; ball.touch = false;
      const waiting = T.from && st.phase === 0;
      const hold = { x: ball.x, y: ball.y };
      const inp = input(); if (waiting || (T.kind === 'paradas' && st.phase === 0)) inp.kick = false;
      step(me, ball, inp, solidFor(posts()));
      if (waiting) { ball.x = hold.x; ball.y = hold.y; ball.vx = ball.vy = 0; }
      if (me.used && !used) sfx('kick'); else if (ball.touch) sfx('touch');
      if (ball.hit > .8) sfx('wall');
      if (!waiting) {
        if (wi === 1) ball.vy += Math.sin(T_ / 110) * .012;
        if (wi === 2) { me.vx *= 1.025; me.vy *= 1.025; ball.vx *= 1.005; ball.vy *= 1.005; }
      }
      if (wi === 3) {
        if (st.t % 110 === 60) st.drops.push({ x: me.x + me.vx * 50, y: me.y + me.vy * 50, t: 70 });
        for (const o of st.drops) if (!--o.t && dist(o, me) < 46) return fail('¡Te ha caído fuego!');
        st.drops = st.drops.filter((o) => o.t > 0);
      }
      const speed = Math.hypot(ball.vx, ball.vy); if (me.used && !used) fast = Math.max(fast, speed);
      const k = T.kind;
      if (k === 'cond' || k === 'reg') {
        if (st.t > 60 && dist(me, ball) > D.lose) return fail('Se te escapó el balón');
        const r = T.rings[st.i]; if (r && dist(ball, r) < D.ring) { st.i++; sfx('heart'); }
        if (dist(ball, T.goal) < 55 && dist(me, T.goal) < 90) { if (st.i < T.rings.length) { if (!msgT) say('Te faltan aros', 50); } else return next(); }
        for (const f of T.foes) {
          const p = at(T, f.s), o = Math.sin(st.t / D.sway + f.seed) * (T.half - 34);
          f.x = p.x - p.uy * o; f.y = p.y + p.ux * o;
          if (dist(f, ball) < f.r + ball.r) return fail('Te la han robado');
          bounce(me, f.x + (me.x - f.x) / (dist(me, f) || 1) * f.r, f.y + (me.y - f.y) / (dist(me, f) || 1) * f.r);
        }
      }
      if (k === 'ctrl' || k === 'tiro') {
        const inSq = Math.abs(me.x - T.sq.x) < 62 && Math.abs(me.y - T.sq.y) < 62;
        if (st.phase === 0) { st.hold = inSq ? st.hold + 1 : 0; if (st.hold === 8) say('¡Ahí va!', 30); if (st.hold > 26) {
          const q = dist(ball, T.sq) || 1, v = q / 100 + D.throwV, aim = (rnd(T.seed + fails * 7 + 3)() - .5) * D.jit, a = Math.atan2(T.sq.y - ball.y, T.sq.x - ball.x) + aim;
          ball.vx = Math.cos(a) * v; ball.vy = Math.sin(a) * v; st.phase = 1; st.t = 0; st.hold = 0; sfx('kick');
        } }
        else if (k === 'ctrl') {
          const near = dist(me, ball) < 40 && speed < 1.3 && dist(ball, T.sq) < 110;
          st.hold = near ? st.hold + 1 : 0; if (st.hold > D.hold) return next();
          if (st.t > 90 && dist(ball, T.sq) > 190) return fail('Se te fue el balón');
          if (st.t > 420) return fail('Se acabó el tiempo');
        } else {
          const g = T.gate, kp = T.keeper, p = at(T, kp.s), o = Math.sin(T_ / D.keepT + kp.seed) * D.keepA;
          kp.x = p.x - p.uy * o; kp.y = p.y + p.ux * o;
          if (dist(kp, ball) < kp.r + ball.r) { reflect(kp, 2); kp.hurt = 20; sfx('hit'); }
          if ((me.used && !used) || dist(me, ball) <= me.r + ball.r + 3) st.ok = inSq;
          const along = (ball.x - g.x) * g.ux + (ball.y - g.y) * g.uy, lat = -(ball.x - g.x) * g.uy + (ball.y - g.y) * g.ux;
          if (along > -48 && Math.abs(lat) < 66) { if (!st.ok) return fail('Chuta desde dentro del cuadro'); say('¡GOOOL!', 50); return next(); }
          if (st.t > 90 && speed < .2) return fail('El balón se quedó corto');
          if (st.t > 540) return fail('Se acabó el tiempo');
        }
      }
      if (T.kind === 'rondo') {
        for (const f of T.foes) {
          if (st.t > 60) { const a = Math.atan2(ball.y - f.y, ball.x - f.x), v = D.chase * .9; f.x += Math.cos(a) * v; f.y += Math.sin(a) * v; inside(f, T); }
          for (const o of T.foes) { const q = dist(f, o); if (o !== f && q && q < 44) { f.x += (f.x - o.x) / q; f.y += (f.y - o.y) / q; } }
          if (dist(f, ball) < f.r + ball.r) return fail('Te la han robado');
        }
        if (++st.hold > 420 + wi * 90) return next();
        if (dist(me, ball) > 300) return fail('Se te escapó el balón');
      }
      const FAR = 200 + wi * 15, aimAt = T.kind === 'diana' ? T.friends[st.i] : T.hole;
      if (aimAt && ((me.used && !used) || dist(me, ball) <= me.r + ball.r + 3)) st.from = dist(me, aimAt);
      if (T.kind === 'diana') {
        const f = T.friends[st.i];
        if (D.move) for (const o of T.friends) { const p = at(T, o.s), off = o.side + Math.sin(st.t / 50 + o.seed) * D.move * .7; o.x = p.x - p.uy * off; o.y = p.y + p.ux * off; }
        if (dist(f, ball) < f.r + ball.r) { const far = st.from >= FAR; reflect(f, 2); if (far) { st.from = 0; sfx('die'); if (++st.i === T.friends.length) return next(); } else say('¡Desde más lejos!', 40); }
        if (dist(me, ball) > 520) return fail('Has perdido el balón');
      }
      if (T.kind === 'paradas') {
        const g = T.own, shooter = T.thrower;
        if (st.t === 1 && !st.i) { const p = at(T, 150); me.x = p.x; me.y = p.y; me.vx = me.vy = 0; }
        if (st.phase === 0) {
          ball.x = shooter.x - g.ux * 35; ball.y = shooter.y - g.uy * 35; ball.vx = ball.vy = 0;
          if (++st.hold > 70) { const o = (rnd(T.seed + st.i * 13 + fails * 7 + 5)() - .5) * 120, x = g.x - g.uy * o - ball.x, y = g.y + g.ux * o - ball.y, q = Math.hypot(x, y), v = q / 100 + D.throwV * .8; ball.vx = x / q * v; ball.vy = y / q * v; st.phase = 1; st.hold = 0; st.saved = false; sfx('kick'); }
        } else {
          st.hold++;
          if (ball.touch || dist(me, ball) < me.r + ball.r + 3) st.saved = true;
          const along = (ball.x - g.x) * g.ux + (ball.y - g.y) * g.uy, lat = -(ball.x - g.x) * g.uy + (ball.y - g.y) * g.ux;
          if (along < 5 && Math.abs(lat) < 72) return fail('¡Te han metido gol!');
          if (st.hold > 40 && (st.saved ? along > 200 || speed < .5 || st.hold > 240 : speed < .3 || st.hold > 300)) {
            if (st.saved) { say('¡Parada!', 35); sfx('heart'); if (++st.i >= 3 + wi) return next(); }
            st.phase = 0; st.hold = 0;
          }
        }
      }
      if (T.kind === 'hoyo') {
        if (dist(ball, T.hole) < D.ring && speed < 2.4) { if (st.from >= FAR) return next(); if (!msgT) say('¡Desde más lejos!', 40); }
        if (dist(me, ball) > 520) return fail('Has perdido el balón');
      }
      if (T.kind === 'monedas') {
        const n = T.coins.length;
        T.coins = T.coins.filter((o) => dist(o, ball) > 26);
        if (T.coins.length < n) sfx('heart');
        if (!T.coins.length) return next();
        if (dist(me, ball) > 520) return fail('Has perdido el balón');
      }
      if (T.kind === 'bolos') {
        for (const o of T.pins) if (dist(o, ball) < o.r + ball.r) { o.down = true; sfx('die'); ball.vx *= .85; ball.vy *= .85; }
        T.pins = T.pins.filter((o) => !o.down);
        if (!T.pins.length) return next();
        if (dist(me, ball) > 520) return fail('Has perdido el balón');
      }
      if (k === 'semaforo') {
        const c = st.t % (240 - wi * 10);
        if (c > 175 - wi * 15 && Math.hypot(me.vx, me.vy) > .45) return fail('¡Te has movido en rojo!');
        if (dist(ball, T.goal) < 60) return next();
        if (dist(me, ball) > 520) return fail('Has perdido el balón');
      }
      if (k === 'molino') {
        if (dist(ball, T.goal) < 60) return next();
        if (dist(me, ball) > 520) return fail('Has perdido el balón');
      }
      if (T.kind === 'crono') {
        if (st.t > T.limit) return fail('Se acabó el tiempo');
        if (dist(ball, T.goal) < 60) return next();
      }
      if (k === 'pase') {
        /* a partir de la costa los amigos no se quedan quietos */
        if (D.move) for (const o of T.friends) { const p = at(T, o.s), m = T.half - o.r - 2, off = Math.max(-m, Math.min(m, o.side + Math.sin(st.t / 45 + o.seed) * D.move)); o.x = p.x - p.uy * off; o.y = p.y + p.ux * off; }
        const f = T.friends[st.i];
        if (dist(f, ball) < f.r + ball.r) { st.i++; sfx('heart'); reflect(f, 2.2); if (st.i === T.friends.length) return next(); }
        for (const o of T.friends) bounce(me, o.x + (me.x - o.x) / (dist(me, o) || 1) * o.r, o.y + (me.y - o.y) / (dist(me, o) || 1) * o.r);
        if (dist(me, ball) > 520) return fail('Has perdido el balón');
      }
      for (const f of k === 'caza' || k === 'jefe' ? T.foes : []) {
        f.hurt = Math.max(0, f.hurt - 1);
        if (st.t > 60) {
          const a = Math.atan2(me.y - f.y, me.x - f.x), v = f.boss ? D.boss : D.chase;
          let vx = Math.cos(a) * v, vy = Math.sin(a) * v;
          /* el jefe embiste en curva cada pocos segundos */
          if (f.boss && st.t % D.every > D.every - 45) { const b = a + Math.sin(st.t / 12) * .8; vx = Math.cos(b) * D.dash; vy = Math.sin(b) * D.dash; }
          f.x += vx; f.y += vy;
          const q = nearest(T.line, f.x, f.y), max = T.half - f.r; if (q.d > max) { f.x = q.x + (f.x - q.x) / q.d * max; f.y = q.y + (f.y - q.y) / q.d * max; }
        }
        if (dist(f, ball) < f.r + ball.r) { if (speed > 2.6 && !f.hurt) { f.hp = f.boss ? f.hp - 1 : 0; f.hurt = 30; sfx(f.boss && f.hp ? 'hit' : 'die'); } reflect(f, 2); }
        if (dist(f, me) < f.r + me.r - 2) return fail('¡Te han pillado!');
      }
      T.foes = k === 'caza' || k === 'jefe' ? T.foes.filter((f) => f.hp !== 0) : T.foes;
      if ((k === 'caza' || k === 'jefe') && !T.foes.length) return next();
    };

    /* ---- marcador de arriba ---- */
    const card = (x, y, w, label, draw) => { box(d, x, y + 4, w, 58, 10, '#1d1526', 0); box(d, x, y, w, 58, 10, '#fff7e6', 3); d.textAlign = 'center'; d.fillStyle = '#6b6072'; d.font = '11px Arial'; d.fillText(label, x + w / 2, y + 16); d.fillStyle = INK; d.font = '900 19px Arial'; draw(x + w / 2, y + 42); };
    const hud = (mid, width) => {
      const k = Math.min(1, width / 640);
      d.save(); d.translate(mid, 10); d.scale(k, k);
      card(-308, 0, 132, 'EJERCICIO', (x, y) => d.fillText(title, x, y));
      card(-166, 0, 128, 'PRUEBA', (x, y) => kinds.forEach((_, i) => { const px = x + (i - (kinds.length - 1) / 2) * 17; circle(d, px, y - 6, 6, i < zi ? INK : '#fff7e6', 2); if (i === zi) circle(d, px, y - 6, 3, INK); }));
      card(-28, 0, 92, 'TIEMPO', (x, y) => d.fillText(`${(T_ / 60).toFixed(1)} s`, x, y));
      const best = S.best[id], m = best == null || best > times[0] ? 0 : best > times[1] ? 1 : 2;
      card(74, 0, 132, 'META', (x, y) => { if (train) return d.fillText('Libre', x, y); medal(d, x - 38, y - 2, 9, m); d.fillStyle = INK; d.font = '900 19px Arial'; d.textAlign = 'center'; d.fillText(`${times[m].toFixed(1)} s`, x + 14, y); });
      card(216, 0, 92, 'FALLOS', (x, y) => d.fillText(train ? '—' : String(fails), x, y));
      const [name, col, help] = KINDS[T.kind];
      d.font = '900 13px Arial'; const tw = d.measureText(name).width + 24;
      d.font = '700 14px Arial'; const w = tw + d.measureText(help + (TWIST[wi])).width + 36;
      box(d, -w / 2, 76, w, 38, 10, '#fff', 3); box(d, -w / 2 + 10, 85, tw, 20, 6, col, 0);
      d.fillStyle = INK; d.textAlign = 'center'; d.font = '900 13px Arial'; d.fillText(name, -w / 2 + 10 + tw / 2, 100);
      d.textAlign = 'left'; d.font = '700 14px Arial'; d.fillText(help + (TWIST[wi]), -w / 2 + tw + 22, 100);
      d.restore();
    };

    const draw = (t) => {
      frame = Math.min(100, last ? t - last : 16); acc += frame; last = t;
      while (acc >= 1000 / 60) { acc -= 1000 / 60; tick(); }
      const dpr = window.devicePixelRatio || 1, W = Math.round(innerWidth * dpr), H = Math.round(innerHeight * dpr);
      if (c.width !== W || c.height !== H) { c.width = W; c.height = H; }
            /* extrapolacion como HaxBall: simula sobre una copia */
      const ex = done || paused || wait ? 0 : (S.ex + acc) / (1000 / 60);
      const p = { ...me }, q = { ...ball };
      if (ex > 0) {
        const frozen = T.from && st.phase === 0;
        const inp = input(), solid = solidFor(posts());
        for (let i = 1; i <= Math.floor(ex); i++) step(p, q, inp, solid);
        const p2 = { ...p }, q2 = { ...q }, f = ex % 1; step(p2, q2, inp, solid);
        for (const [o, o2] of [[p, p2], [q, q2]]) { o.x += (o2.x - o.x) * f; o.y += (o2.y - o.y) * f; }
        if (frozen) { q.x = ball.x; q.y = ball.y; }
      } else if (ex) for (const o of [p, q]) { o.x += o.vx * ex; o.y += o.vy * ex; }
      /* camara: persigue la chapa con suavidad; con la tecla 4 se ve el recorrido entero */
      let k = H / [0, 420, 520, 660][zoom || 2];
      if (zoom === 0) {
        const xs = T.line.map((a) => a[0]), ys = T.line.map((a) => a[1]);
        k = Math.min(W / (Math.max(...xs) - Math.min(...xs) + T.half * 2 + 40), (H - 135 * dpr) / (Math.max(...ys) - Math.min(...ys) + T.half * 2 + 30));
      }
      const vw = W / k, vh = H / k;
      const goal = zoom === 0
        ? { x: (Math.min(...T.line.map((a) => a[0])) + Math.max(...T.line.map((a) => a[0]))) / 2 - vw / 2, y: (Math.min(...T.line.map((a) => a[1])) + Math.max(...T.line.map((a) => a[1]))) / 2 - (135 * dpr + (H - 135 * dpr) / 2) / k }
        : { x: p.x - vw / 2, y: p.y - vh * .54 };
      cam ||= goal;
      const soft = 1 - Math.exp(-frame / 70);
      cam.x += (goal.x - cam.x) * soft; cam.y += (goal.y - cam.y) * soft;
      const camX = cam.x, camY = cam.y;
      d.setTransform(k, 0, 0, k, -camX * k, -camY * k);
      d.fillStyle = wi === 1 ? '#2ba8d0' : THEME[wi].out; d.fillRect(camX, camY, vw, vh);
      d.drawImage(bg.img, bg.x, bg.y, bg.w, bg.h);
      const square = (p, col) => { d.fillStyle = col + '44'; d.fillRect(p.x - 66, p.y - 66, 132, 132); d.lineWidth = 6; d.strokeStyle = col; d.strokeRect(p.x - 66, p.y - 66, 132, 132); };
      if (T.sq) square(T.sq, KINDS[T.kind][1]);
      if (T.goal) { square(T.goal, '#ffd23f'); }
      T.rings.forEach((r, i) => { d.setLineDash(i === st.i ? [12, 8] : []); d.lineDashOffset = -t / 40; d.beginPath(); d.arc(r.x, r.y, D.ring - 4, 0, 7); d.lineWidth = i === st.i ? 7 : 4; d.strokeStyle = i < st.i ? '#5bfca0' : i === st.i ? '#ffd23f' : '#fff'; d.stroke(); d.setLineDash([]); });
      for (const o of T.pins || []) { circle(d, o.x, o.y, o.r, '#fff', 3); circle(d, o.x, o.y, 4, '#e8484c'); }
      for (const m of T.mills || []) { const [ax, ay, bx, by] = blades(m); d.lineCap = 'round'; for (const [w, col] of [[16, INK], [10, '#ff8a5c']]) { d.beginPath(); d.moveTo(ax, ay); d.lineTo(bx, by); d.lineWidth = w; d.strokeStyle = col; d.stroke(); } circle(d, m.x, m.y, 11, '#fff7e6', 3); }
      if (T.kind === 'semaforo') { const c = st.t % (240 - wi * 10), red = c > 175 - wi * 15, soon = !red && c > 135 - wi * 15; box(d, p.x - 30, p.y - 68, 60, 24, 12, INK, 0); ['#ff4f5e', '#ffd23f', '#43d17a'].forEach((col, i) => circle(d, p.x - 17 + i * 17, p.y - 56, 7, i === (red ? 0 : soon ? 1 : 2) ? col : '#4a4663')); }
      if (T.hole) { circle(d, T.hole.x, T.hole.y, D.ring, '#0003', 4); circle(d, T.hole.x, T.hole.y, 16, INK); box(d, T.hole.x - 2, T.hole.y - 70, 4, 70, 1, INK, 0); tri(d, [[T.hole.x + 2, T.hole.y - 70], [T.hole.x + 44, T.hole.y - 56], [T.hole.x + 2, T.hole.y - 42]], '#ff5c5c'); }
      const aim = T.hole || (T.kind === 'diana' && T.friends[st.i]);
      if (aim) { d.setLineDash([16, 12]); d.beginPath(); d.arc(aim.x, aim.y, 200 + wi * 15, 0, 7); d.lineWidth = 4; d.strokeStyle = '#ffffffaa'; d.stroke(); d.setLineDash([]); }
      if (T.coins) for (const o of T.coins) { circle(d, o.x, o.y, 15 + Math.sin(t / 180 + o.x) * 2, '#ffd23f', 3); circle(d, o.x, o.y, 7, '#f2a81d'); }
      if (T.own) { const g = T.own; d.save(); d.translate(g.x, g.y); d.rotate(Math.atan2(g.uy, g.ux)); d.strokeStyle = '#fffc'; d.lineWidth = 3; for (let b = -72; b <= 72; b += 18) { d.beginPath(); d.moveTo(-40, b); d.lineTo(0, b); d.stroke(); } for (const b of [-72, 72]) circle(d, 0, b, 9, '#fff', 3); d.restore(); }
      if (T.limit) { box(d, p.x - 40, p.y - 52, 80, 10, 5, '#1d1526', 0); box(d, p.x - 38, p.y - 50, 76 * Math.max(0, 1 - st.t / T.limit), 6, 3, '#ff6fd0', 0); }
      if (T.gate) {
        const g = T.gate; d.save(); d.translate(g.x, g.y); d.rotate(Math.atan2(g.uy, g.ux));
        d.fillStyle = '#0002'; d.fillRect(-55, -72, 80, 144); d.strokeStyle = '#fffa'; d.lineWidth = 2;
        for (let a = -55; a <= 25; a += 13) { d.beginPath(); d.moveTo(a, -72); d.lineTo(a, 72); d.stroke(); } for (let b = -72; b <= 72; b += 13) { d.beginPath(); d.moveTo(-55, b); d.lineTo(25, b); d.stroke(); }
        for (let b = -72; b <= 72; b += 18) circle(d, -55, b, 8, (b / 18) % 2 ? '#ff6255' : '#fff', 3);
        d.restore();
      }
      const look = (f) => Math.max(-1, Math.min(1, (ball.x - f.x) / 80));
      if (T.thrower) creature(d, T.thrower.x, T.thrower.y, T.thrower.r, T.thrower.b, t, look(T.thrower));
      if (T.keeper) creature(d, T.keeper.x, T.keeper.y, T.keeper.r, T.keeper.b, t, look(T.keeper));
      for (const o of st.drops) { d.beginPath(); d.arc(o.x, o.y, 40, 0, 7); d.fillStyle = '#ff5c2a44'; d.fill(); circle(d, o.x, o.y - o.t * 5, 16, '#ff7a2a', 3); }
      if (T.kind === 'rondo') { d.beginPath(); d.arc(p.x, p.y, 34, -1.57, -1.57 + st.hold / (420 + wi * 90) * 6.283); d.lineWidth = 6; d.strokeStyle = '#ffa14a'; d.stroke(); }
      if (T.kind === 'diana') T.friends.forEach((f, i) => { if (i < st.i) return; for (const [r, col] of [[f.r, i === st.i ? '#ff5c5c' : '#aaa'], [f.r * .62, '#fff'], [f.r * .28, i === st.i ? '#ff5c5c' : '#aaa']]) circle(d, f.x, f.y, r, col, 3); d.fillStyle = INK; d.font = '900 16px Arial'; d.textAlign = 'center'; d.fillText(String(i + 1), f.x, f.y - f.r - 8); });
      else T.friends.forEach((f, i) => { if (i === st.i) { d.beginPath(); d.arc(f.x, f.y, f.r + 16 + Math.sin(t / 150) * 4, 0, 7); d.lineWidth = 5; d.strokeStyle = '#c79bff'; d.stroke(); } creature(d, f.x, f.y, f.r, f.b, t + f.seed * 900, look(f)); });
      for (const f of T.foes) f.boss ? boss(d, f, t) : creature(d, f.x, f.y, f.r, { ...f.b, eyes: 1 }, t + f.seed * 900, look(f));
      d.beginPath(); d.arc(p.x, p.y, 25, 0, 7); d.lineWidth = 3; d.strokeStyle = me.kicking ? '#fff' : '#ffffff66'; d.stroke();
      disc0(d, p.x, p.y, me.r, me.kicking);
      circle(d, q.x, q.y, ball.r, '#fff'); d.lineWidth = 2; d.strokeStyle = '#000'; d.stroke();
      if (k && T.kind === 'ctrl' && st.phase === 1 && st.hold) { d.beginPath(); d.arc(p.x, p.y, 32, -1.57, -1.57 + st.hold / D.hold * 6.283); d.lineWidth = 6; d.strokeStyle = '#4ad8ff'; d.stroke(); }
      d.setTransform(dpr, 0, 0, dpr, 0, 0);
      hud(innerWidth / 2, innerWidth);
      if (msgT && !done) { d.textAlign = 'center'; d.font = '900 34px "Arial Black",Arial'; d.lineWidth = 7; d.strokeStyle = '#1d1526'; d.strokeText(msg, innerWidth / 2, innerHeight * .34); d.fillStyle = '#fff'; d.fillText(msg, innerWidth / 2, innerHeight * .34); }
    };
    zone(0); G = { pause }; loop(draw);
  }

  $('#open').onclick = () => { clean(true); audio(); win.hidden = false; win.showPopover?.(); S.pet ? map() : creator(); };
  window.__kkQuest = () => $('#open').onclick();
  for (const type of ['keydown', 'keyup', 'keypress']) window.addEventListener(type, (e) => {
    if (win.hidden) return;
    e.stopImmediatePropagation();
    if (e.composedPath()[0]?.tagName === 'INPUT') return;
    e.preventDefault();
    const id = /^Key[WASDX]$/.test(e.code) ? e.code[3].toLowerCase() : e.key.toLowerCase();
    /* en partida, una tecla que sigue pulsada vuelve a contar aunque se haya limpiado */
    if (type === 'keydown') { if (e.key === 'Escape') { if (G?.pause) G.pause(); else close(); } else if (!e.repeat || G) keys.add(id); }
    if (type === 'keyup') keys.delete(id);
  }, true);
  /* si la ventana pierde el foco no llega la tecla soltada: una D pegada anulaba la A */
  window.addEventListener('blur', () => keys.clear());
  document.addEventListener('visibilitychange', () => keys.clear());
  let sent = null;
  const sendEx = () => {
    try { if (localStorage.getItem('kk_autoex') === '1') { sent = null; return; } } catch (e) {}
    if (!document.querySelector('.game-view')) { if (!document.querySelector('.room-view')) sent = null; return; }
    const i = document.querySelector('input[data-hook="input"]'), b = document.querySelector('[data-hook="send"]');
    if (sent === S.ex || !i || !b || i.value || document.activeElement === i) return;
    i.value = '/extrapolation ' + S.ex; b.click(); sent = S.ex;
  };
  window.kkCada(() => {
    if (!document.body) return;
    sendEx();
    if (!host.isConnected) document.documentElement.appendChild(host);
    $('#open').hidden = !!document.querySelector('.game-view') || !win.hidden;
  }, 500);
})();
