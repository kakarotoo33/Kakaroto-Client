/* Kaka Quest: retos del día (uno por mundo), con la física de los niveles normales */
(() => {
  if (window === top || window.__kkRetos) return;
  const W = 910, H = 512, INK = '#1d1526', F = '"Roboto Condensed","Arial Narrow",Arial';
  const NAMES = ['Tiki-taka', 'Estampida', 'Escalada', 'Tres toques'];
  const HELP = [
    'Pasa al compañero del aro amarillo sin que te la roben. Pasas a manejarlo tú.',
    'Corre hasta la meta esquivando toros y carros.',
    'Pasa el balón a la mascota de arriba para subir hasta la cima.',
    'Pasa a una mascota, se la dan entre ellas, te la devuelven y chutas a la verde.'
  ];

  /* mascota de lava: roca oscura con grietas encendidas y una llama */
  function lava(A, d, x, y, r, t, look = 0) {
    const g = d.createRadialGradient(x, y, r * .5, x, y, r * 2); g.addColorStop(0, '#ff7a2a55'); g.addColorStop(1, '#ff7a2a00'); d.fillStyle = g; d.fillRect(x - r * 2, y - r * 2, r * 4, r * 4);
    const f = Math.sin(t / 110) * r * .12;
    A.tri(d, [[x - r * .6, y - r * .7], [x - r * .35, y - r * 1.45 - f], [x - r * .1, y - r * 1.05], [x + r * .15, y - r * 1.75 + f], [x + r * .35, y - r * 1.1], [x + r * .55, y - r * 1.4 - f], [x + r * .65, y - r * .7]], '#ff8a1f');
    for (const k of [-.62, 0, .62]) A.circle(d, x + k * r, y + r * .85 + (k ? 0 : 2), r * .3, '#3a1f26', 3);
    A.circle(d, x, y, r, '#4a2730', 3.5);
    d.lineCap = 'round'; d.lineJoin = 'round'; d.lineWidth = 2; d.strokeStyle = '#ff7a1f';
    for (const pts of [[[-.9, -.1], [-.55, .15], [-.65, .55]], [[.85, -.35], [.55, -.05], [.75, .35]], [[-.15, .95], [0, .65], [.25, .8]], [[-.2, -.95], [-.05, -.7]]]) { d.beginPath(); pts.forEach(([a, b], i) => (i ? d.lineTo(x + a * r, y + b * r) : d.moveTo(x + a * r, y + b * r))); d.stroke(); }
    for (const k of [-1, 1]) { const ex = x + k * r * .36 + look * r * .12; A.circle(d, ex, y - r * .12, r * .24, '#ffe066', 2); A.circle(d, ex + look * r * .08, y - r * .1, r * .11, '#1d1526', 0); }
    d.beginPath(); d.arc(x + look * r * .12, y + r * .28, r * .24, .15, 3); d.lineWidth = 2; d.strokeStyle = '#ffb13d'; d.stroke();
  }

  /* icono del mapa, con el mismo dibujo del juego */
  function icon(A, d, wi, x, y, t) {
    const { circle, box, tri, creature, BEASTS } = A, pink = { ...BEASTS[7], color: '#f26ab0' };
    if (wi === 0) { d.setLineDash([6, 6]); d.lineDashOffset = -t / 30; d.strokeStyle = INK; d.lineWidth = 3; d.beginPath(); d.moveTo(x - 30, y); d.lineTo(x + 30, y); d.stroke(); d.setLineDash([]); creature(d, x - 42, y, 17, pink, t, 1); creature(d, x + 42, y, 17, pink, t + 400, -1); circle(d, x + Math.sin(t / 300) * 20, y + 4, 8, '#fff', 3); }
    if (wi === 1) bull(A, d, x, y, 1.25, '#2a2436', t);
    if (wi === 2) { tri(d, [[x - 56, y + 24], [x - 6, y - 30], [x + 44, y + 24]], '#7f9fc4'); tri(d, [[x - 22, y - 13], [x - 6, y - 30], [x + 9, y - 13], [x - 2, y - 17], [x - 10, y - 10]], '#fff'); creature(d, x + 30, y + 6, 13, pink, t); circle(d, x + 8, y - 26 + Math.sin(t / 200) * 4, 7, '#fff', 3); }
    if (wi === 3) { for (let i = 0; i < 3; i++) box(d, x + 22, y - 33 + i * 23, 22, 19, 4, i === Math.floor(t / 600) % 3 ? '#43d17a' : '#cfc8da', 3); lava(A, d, x - 34, y + 3, 15, t, 1); circle(d, x - 6, y + 4, 8, '#fff', 3); }
  }
  function bull(A, d, x, y, k, col, t) {
    const e = (a, b, rx, ry, f) => { d.beginPath(); d.ellipse(x + a * k, y + b * k, rx * k, ry * k, 0, 0, 7); d.fillStyle = f; d.fill(); d.lineWidth = 2.5; d.strokeStyle = INK; d.stroke(); };
    d.fillStyle = '#0004'; d.beginPath(); d.ellipse(x + 4 * k, y + 14 * k, 36 * k, 9 * k, 0, 0, 7); d.fill();
    d.lineWidth = 3; d.strokeStyle = INK; d.lineCap = 'round'; d.beginPath(); d.moveTo(x + 30 * k, y); d.quadraticCurveTo(x + 40 * k, y - 2 * k, x + 42 * k, y + Math.sin(t / 90) * 6 * k); d.stroke();
    e(8, 0, 25, 16, col); e(-9, 0, 17, 14, col); e(-25, 0, 11, 11, col); e(-32, 2, 5, 7, '#d9a3a0');
    for (const s of [-1, 1]) { d.beginPath(); d.moveTo(x - 24 * k, y + s * 8 * k); d.quadraticCurveTo(x - 26 * k, y + s * 22 * k, x - 40 * k, y + s * 16 * k); d.lineWidth = 6 * k; d.strokeStyle = INK; d.stroke(); d.lineWidth = 3 * k; d.strokeStyle = '#f4ead0'; d.stroke(); }
  }

  /* cada reto es una casa con la forma de su mundo: (x, y) es el suelo delante de la puerta */
  function house(A, d, wi, x, y, t, open, done) {
    const { box, tri, circle } = A, INKS = '#1d1526';
    const oval = (a, b, rx, ry, f, from = 0, to = 7, line = 4) => { d.beginPath(); d.ellipse(x + a, y + b, rx, ry, 0, from, to); d.closePath(); d.fillStyle = f; d.fill(); if (line) { d.lineWidth = line; d.strokeStyle = INKS; d.stroke(); } };
    const at = (pts, f) => tri(d, pts.map(([a, b]) => [x + a, y + b]), f);
    /* claro alrededor de la casa */
    oval(0, 4, 128, 24, ['#86957a', '#f7dfa4', '#e4f1f7', '#6e4a48'][wi]);
    if (wi === 0) { /* casa seta */
      box(d, x - 66, y - 108, 132, 108, 26, '#fff1d6', 4);
      oval(0, -100, 108, 72, '#d4544a', Math.PI, Math.PI * 2);
      for (const [a, b, r] of [[-66, -126, 13], [-22, -152, 16], [36, -146, 11], [72, -118, 10], [8, -118, 8]]) circle(d, x + a, y + b, r, '#fff7e6', 3);
      for (const k of [-1, 1]) { for (let i = 0; i < 3; i++) box(d, x + k * (80 + i * 16) - 4, y - 18, 8, 26, 3, '#c99a55', 3); box(d, x + k * 96 - 24, y - 10, 48, 6, 2, '#c99a55', 2); circle(d, x + k * 74, y + 10, 6, '#ffd23f', 3); }
    } else if (wi === 1) { /* cabaña de playa sobre postes, con palmera y tabla */
      d.lineCap = 'round';
      for (const [w, f] of [[16, INKS], [9, '#b37b3e']]) { d.beginPath(); d.moveTo(x - 98, y + 4); d.quadraticCurveTo(x - 112, y - 60, x - 92, y - 128); d.lineWidth = w; d.strokeStyle = f; d.stroke(); }
      for (const [a, b] of [[-32, 8], [34, 6], [-24, -22], [24, -24], [0, -34]]) oval(-92 + a * .7, -128 + b * .7, 24, 9, '#3c9a44', 0, 7, 3);
      box(d, x - 70, y - 112, 140, 112, 4, '#d49552', 4);
      d.fillStyle = INKS; for (let a = -46; a < 60; a += 23) d.fillRect(x + a, y - 110, 3, 108);
      at([[-96, -102], [-44, -168], [44, -168], [96, -102]], '#f0d36a');
      for (let a = -88; a < 90; a += 22) at([[a, -103], [a + 11, -90], [a + 22, -103]], '#f0d36a');
      oval(92, -44, 13, 48, '#4783cf'); box(d, x + 89, y - 86, 6, 84, 3, '#fff', 0);
    } else if (wi === 2) { /* iglú con bandera y carámbanos */
      box(d, x - 2, y - 188, 5, 60, 2, INKS, 0); at([[3, -188], [44, -175], [3, -162]], '#ff5c5c');
      oval(0, 0, 104, 136, '#e4f2fb', Math.PI, Math.PI * 2);
      d.strokeStyle = '#8fb4d4'; d.lineWidth = 3;
      for (let row = 1; row < 5; row++) { const h = row * 27, half = 104 * Math.sqrt(1 - (h / 136) ** 2); d.beginPath(); d.moveTo(x - half + 3, y - h); d.lineTo(x + half - 3, y - h); d.stroke(); for (let a = -half + (row % 2 ? 24 : 44); a < half - 8; a += 40) { d.beginPath(); d.moveTo(x + a, y - h); d.lineTo(x + a, y - h + 27); d.stroke(); } }
      box(d, x - 36, y - 62, 72, 62, 30, '#bfe4f5', 4);
      for (const a of [-84, -72, 72, 86]) at([[a - 5, -74], [a, -52], [a + 5, -74]], '#f4faff');
    } else { /* casa volcán */
      at([[-118, 0], [-42, -158], [42, -158], [118, 0]], '#6a3f46');
      oval(0, -158, 42, 11, '#ff7a2a');
      at([[-40, -156], [40, -156], [34, -132], [22, -142], [14, -112], [0, -138], [-16, -122], [-24, -144], [-34, -130]], '#ff6a1f');
      for (let i = 0; i < 4; i++) { const k = (t / 1400 + i / 4) % 1; circle(d, x + Math.sin(i * 2.3 + t / 500) * 22, y - 166 - k * 46, 7 - k * 4, i % 2 ? '#ffd23f' : '#ff7a2a', 2); }
      for (const [a, b] of [[-78, -24], [74, -34], [-56, -72]]) circle(d, x + a, y + b, 9, '#ff6a1f', 3);
    }
    /* letrero con el dibujo del reto, puerta y nombre */
    box(d, x - 62, y - 108, 124, 48, 10, '#fff7e6', 3);
    d.save(); d.translate(x, y - 82); d.scale(.62, .62); icon(A, d, wi, 0, 0, t); d.restore();
    box(d, x - 24, y - 54, 48, 54, wi === 2 || wi === 3 ? 24 : 14, open ? '#2a1a14' : '#8c5a30', 4);
    if (!open) circle(d, x + 12, y - 24, 4, '#ffd23f', 2);
    box(d, x - 62, y + 9, 124, 28, 9, done ? '#43b649' : '#ffd23f', 3);
    d.textAlign = 'center'; d.fillStyle = INKS; d.font = '900 14px Arial'; d.fillText(done ? '✓ Reto del día' : 'Reto del día', x, y + 28);
  }
  /* la dificultad cambia sola cada dia y no se enseña */
  const daily = (day, wi) => { const v = Math.sin([...`${day}/${wi}`].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7) * 12.9898) * 43758.5453; return Math.floor((v - Math.floor(v)) * 10); };
  const record = (A, wi) => { const r = A.S.reto?.[wi] || {}; return r.day === A.today() ? { ...r } : { day: A.today(), won: false, streak: r.streak || 0, last: r.won || r.done ? r.day : r.last }; };

  function play(A, wi) {
    const { show, h, btn, row, loop, keys, circle, box, creature, BEASTS, step, bounce, sfx, rnd, S, save } = A;
    const day = A.today(), lv = daily(day, wi), seed = [...day].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7) + wi * 101 + 1;
    const R = rnd(seed);
    const c = h('canvas', { className: 'full' }), d = c.getContext('2d'), over = h('div', { className: 'over', hidden: true });
    show(c, over);
    const pink = (col = '#f26ab0') => ({ ...BEASTS[7], color: col });
    let T = 0, acc = 0, last = 0, hearts = 3, done = false, paused = false, points = 0, fx = [], msg = '', msgT = 0;
    let me, ball, st, camX = 0, camY = 0;
    const hero = (o) => { d.beginPath(); d.arc(o.x, o.y, 23, 0, 7); d.lineWidth = 3; d.strokeStyle = me.kicking ? '#fff' : '#ffffff77'; d.stroke(); A.disc0(d, o.x, o.y, 15, me.kicking); };
    const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
    const disc = (x, y, r = 15) => ({ x, y, vx: 0, vy: 0, r, used: false, kicking: false });
    const say = (m, n = 60) => { msg = m; msgT = n; };
    const burst = (x, y, txt) => { for (let i = 0; i < 14; i++) fx.push({ x, y, vx: Math.cos(i) * (1 + i % 3), vy: Math.sin(i) * (1 + i % 3), t: 40, col: ['#ffd23f', '#5bfca0', '#fff', '#ff7fa8'][i % 4] }); if (txt) fx.push({ x, y: y - 20, vx: 0, vy: -.5, t: 60, txt }); };
    const bounds = (o, x0, y0, x1, y1) => {
      if (o.x < x0 + o.r) { o.x = x0 + o.r; if (o.vx < 0) o.vx *= -.5; } if (o.x > x1 - o.r) { o.x = x1 - o.r; if (o.vx > 0) o.vx *= -.5; }
      if (o.y < y0 + o.r) { o.y = y0 + o.r; if (o.vy < 0) o.vy *= -.5; } if (o.y > y1 - o.r) { o.y = y1 - o.r; if (o.vy > 0) o.vy *= -.5; }
    };
    const segment = (o, a, b, w) => {
      const ux = b.x - a.x, uy = b.y - a.y, k = Math.max(0, Math.min(1, ((o.x - a.x) * ux + (o.y - a.y) * uy) / (ux * ux + uy * uy || 1)));
      const px = a.x + ux * k, py = a.y + uy * k, q = Math.hypot(o.x - px, o.y - py) || 1;
      bounce(o, px + (o.x - px) / q * w, py + (o.y - py) / q * w);
    };

    const panel = (title, ...kids) => { over.replaceChildren(h('div', { className: 'panel' }, h('h2', { textContent: title }), ...kids)); over.hidden = false; };
    const back = () => A.map(wi);
    const pause = () => {
      if (done) return back();
      paused = !paused; keys.clear();
      if (!paused) { over.hidden = true; return; }
      panel('Pausa', row(btn('Seguir', pause, true), btn('Reiniciar', () => play(A, wi)), btn('Salir de la casa', back)));
    };
    const end = (won) => {
      if (done) return; done = true; sfx(won ? 'win' : 'lose');
      const rec = record(A, wi), sec = T / 60;
      if (won) {
        if (!rec.won) rec.streak = rec.last === A.today(1) ? rec.streak + 1 : 1;
        rec.won = true; rec.best = Math.min(rec.best ?? sec, sec);
        S.reto ||= {}; S.reto[wi] = rec; save();
      }
      panel(won ? '¡Reto superado!' : 'Sin corazones',
        h('div', { className: 'big', textContent: won ? `${sec.toFixed(1)} s` : NAMES[wi] }),
        h('div', { className: 'dim', textContent: won ? `Mejor de hoy: ${rec.best.toFixed(1)} s · Racha: ${rec.streak} ${rec.streak === 1 ? 'día' : 'días'}. Mañana hay uno distinto.` : 'Puedes repetirlo las veces que quieras' }),
        row(btn('Otra vez', () => play(A, wi), true), btn('Salir de la casa', back)));
    };
    const hurt = (why) => { hearts--; say(why, 50); sfx('hurt'); if (hearts <= 0) end(false); };

    /* ================= 1. Tiki-taka ================= */
    const FIELD = [26, 56, 884, 478];
    const tiki = {
      init() {
        const spots = [], n = 4 + (lv > 3) + (lv > 7);
        for (let tries = 0; spots.length < n && tries < 600; tries++) { const p = [100 + R() * 710, 110 + R() * 310]; if (spots.every(([x, y]) => Math.hypot(x - p[0], y - p[1]) > 170)) spots.push(p); }
        const time = Math.round((19 - lv * .8) * 60);
        st = { passes: 0, need: 4 + Math.floor(lv * .7), time, left: time, a: 0 };
        st.mates = spots.map(([x, y]) => ({ x, y, hx: x, hy: y, r: 15, seed: R() * 7 }));
        st.foes = Array.from({ length: 1 + Math.floor(lv / 3) }, (_, i) => ({ x: 420 + i * 70, y: i % 2 ? 420 : 110, r: 15, col: i % 2 ? '#c8442c' : '#4a55d6', seed: R() * 7 }));
        this.pick(); this.give();
      },
      pick() { const o = st.mates.map((_, i) => i).filter((i) => i !== st.a); st.b = o[Math.floor(R() * o.length)]; },
      give() { const m = st.mates[st.a]; me = disc(m.x, m.y); ball = disc(m.x + (m.x > W / 2 ? -28 : 28), m.y, 10); st.grace = 70 - lv * 3; },
      solid(o) { bounds(o, ...FIELD); },
      tick() {
        st.grace = Math.max(0, st.grace - 1);
        st.mates.forEach((m, i) => {
          if (i === st.a) { m.x = me.x; m.y = me.y; return; }
          const amp = 12 + lv * 5; m.x += (m.hx + Math.sin(T / (75 - lv * 3) + m.seed) * amp - m.x) * .03; m.y += (m.hy + Math.cos(T / (95 - lv * 3) + m.seed) * amp - m.y) * .03;
        });
        for (const f of st.foes) {
          if (!st.grace) {
            /* cada rival corta en un punto distinto de la linea de pase */
            const m = st.mates[st.b], k = [.15, .55, .35, .75][st.foes.indexOf(f) % 4];
            const gx = ball.x + (m.x - ball.x) * k, gy = ball.y + (m.y - ball.y) * k, q = Math.hypot(gx - f.x, gy - f.y) || 1, v = .5 + lv * .08;
            f.x += (gx - f.x) / q * v; f.y += (gy - f.y) / q * v;
          }
          for (const o of st.foes) { const q = dist(f, o); if (o !== f && q && q < 40) { f.x += (f.x - o.x) / q; f.y += (f.y - o.y) / q; } }
          if (!st.grace && dist(f, ball) < f.r + ball.r) { f.x = 455; f.y = f.col === '#4a55d6' ? 110 : 420; hurt('¡Te la han robado!'); return this.give(); }
        }
        const m = st.mates[st.b];
        if (dist(m, ball) < m.r + ball.r + 3) {
          const p = Math.round(dist(m, me) / 40); points += p; burst(m.x, m.y, '+' + p); sfx('heart');
          st.a = st.b; me = disc(m.x, m.y); ball.vx *= .2; ball.vy *= .2; st.grace = 30; st.passes++; this.pick();
          if (st.passes >= st.need) return end(true);
        }
        if (--st.left <= 0) { hurt('Se acabó el tiempo'); st.left = st.time; this.give(); }
        if (ball.vx * ball.vx + ball.vy * ball.vy < .01 && dist(me, ball) > 260) this.give();
      },
      hud: () => ({ left: 'Pases', mid: Math.ceil(st.left / 60), bar: st.left / st.time, dots: [st.passes, st.need] }),
      bg() {
        const g = d.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#17818f'); g.addColorStop(1, '#2a3f8f'); d.fillStyle = g; d.fillRect(-W, -H, W * 3, H * 3);
        d.save(); d.beginPath(); d.rect(16, 47, 878, 440); d.clip();
        for (const [x, y, r, col] of [[135, 145, 145, '#e8744f'], [570, 76, 99, '#f25585'], [285, 490, 115, '#5443b8'], [760, 450, 175, '#d99a2e']]) circle(d, x, y, r, col);
        d.restore();
        lines(); d.beginPath(); d.moveTo(455, 56); d.lineTo(455, 478); d.stroke(); d.beginPath(); d.arc(455, 267, 71, 0, 7); d.stroke();
        crowd();
      },
      draw(t, p) {
        const m = st.mates[st.b], glow = d.createRadialGradient(m.x, m.y, 8, m.x, m.y, 46);
        glow.addColorStop(0, '#ffe66dcc'); glow.addColorStop(1, '#ffe66d00'); d.fillStyle = glow; d.beginPath(); d.arc(m.x, m.y, 46, 0, 7); d.fill();
        d.beginPath(); d.arc(m.x, m.y, 29, 0, 7); d.lineWidth = 5; d.strokeStyle = '#ffd23f'; d.stroke();
        dashed(m, st.q, '#c8e6a0', t);
        st.mates.forEach((o, i) => {
          const at = i === st.a ? p : o;
          if (i !== st.b) { d.beginPath(); d.arc(at.x, at.y, 23, 0, 7); d.lineWidth = i === st.a ? 3 : 2; d.strokeStyle = i === st.a ? '#fff' : '#ffffff40'; d.stroke(); }
          if (i === st.a) hero(at, t); else mascot(at, pink(), t + o.seed * 700, st.q);
        });
        for (const f of st.foes) mascot(f, { ...pink(f.col), eyes: 1 }, t + f.seed * 700, st.q);
      }
    };

    /* ================= 2. Estampida ================= */
    const TOP = 145, BOT = 390, GOAL = 1600 + lv * 220, METERS = GOAL / 10;
    const stampede = {
      init() { st = { bulls: [], carts: [], coins: [], next: 560, safe: 0, far: 0, wave: 100, coinsGot: 0 }; me = disc(100, 270); ball = disc(-9999, 0, 10); },
      solid(o, isBall) {
        if (isBall) return;
        bounds(o, camX + 4, TOP, camX + W + 200, BOT);
        for (const k of st.carts) { const x = Math.max(k.x, Math.min(k.x + 52, o.x)), y = Math.max(k.y, Math.min(k.y + 112, o.y)); bounce(o, x, y); }
      },
      tick() {
        st.safe = Math.max(0, st.safe - 1); st.far = Math.max(st.far, me.x - 100);
        camX = Math.max(camX, me.x - 260);
        while (st.next < camX + W + 400 && st.next < GOAL) {
          const x = st.next, up = R() < .5;
          if (R() < .4 + lv * .04) st.carts.push({ x, y: up ? TOP : BOT - 112 });
          else for (let i = 0; i < 5; i++) st.coins.push({ x: x + i * 30, y: (up ? 190 : 330) + Math.sin(i) * 14 });
          st.next += 270 - lv * 9 + R() * 80;
        }
        if (--st.wave <= 0 && me.x < GOAL - 200) {
          const n = R() < .12 + lv * .045 ? 5 : 1 + Math.floor(R() * (2 + (lv > 5))), lanes = 7, first = Math.floor(R() * (lanes - n + 1)), v = 1.35 + lv * .16 + R() * .7 + st.far / GOAL * .6;
          for (let i = 0; i < n; i++) st.bulls.push({ x: camX + W + 60, y: TOP + 18 + (first + i) * 35, v, col: ['#2a2436', '#6b4a32', '#4d3426'][Math.floor(R() * 3)], seed: R() * 9, zig: n < 3 && lv > 4 && R() < .5 ? .7 : 0 });
          st.wave = 125 - lv * 8 + Math.floor(R() * 45);
        }
        for (const b of st.bulls) {
          b.x -= b.v;
          if (b.zig) b.y = Math.max(TOP + 16, Math.min(BOT - 16, b.y + Math.sin(T / 24 + b.seed) * b.zig));
          st.carts = st.carts.filter((k) => { const hit = b.x - 36 < k.x + 52 && b.x > k.x && b.y > k.y - 8 && b.y < k.y + 120; if (hit) { burst(k.x + 26, k.y + 56); sfx('wall'); } return !hit; });
          if (!st.safe && Math.abs(me.x - b.x) < me.r + 28 && Math.abs(me.y - b.y) < me.r + 11) { st.safe = 90; me.vx = -4; hurt('¡Pillado!'); }
        }
        st.bulls = st.bulls.filter((b) => b.x > camX - 80);
        st.carts = st.carts.filter((k) => k.x > camX - 80);
        st.coins = st.coins.filter((o) => { if (dist(o, me) < me.r + 9) { st.coinsGot++; sfx('heart'); return false; } return o.x > camX - 40; });
        if (me.x >= GOAL + 100) end(true);
      },
      hud: () => ({ left: 'Carrera', mid: `${Math.min(METERS, Math.floor(st.far / 10))}/${METERS} m`, bar: st.far / GOAL, coins: st.coinsGot }),
      bg() {
        d.fillStyle = '#6b2a2c'; d.fillRect(camX - W, -H, W * 3, H * 3);
        /* casas con balcones */
        const walls = ['#a9876b', '#9a5f50', '#b0904f', '#8d7a72'];
        for (let i = Math.floor((camX - 100) / 125); i * 125 < camX + W + 100; i++) {
          const x = i * 125, n = ((i % 4) + 4) % 4; d.fillStyle = walls[n]; d.fillRect(x, 16, 122, 100);
          for (const a of [12, 70]) {
            box(d, x + a, 30, 24, 46, 3, (i + a) % 3 ? '#f0cf7a' : '#4a2a45', 3);
            if ((i + a) % 2) { circle(d, x + a + 12, 53, 6, '#8a5a3c'); box(d, x + a + 5, 59, 14, 15, 4, ['#c0392b', '#3f7fc0', '#3f9a55'][n % 3], 0); }
            d.strokeStyle = INK; d.lineWidth = 2; d.strokeRect(x + a - 6, 66, 36, 12); for (let b = 0; b < 36; b += 6) { d.beginPath(); d.moveTo(x + a - 6 + b, 66); d.lineTo(x + a - 6 + b, 78); d.stroke(); }
          }
        }
        /* adoquines */
        d.fillStyle = '#8a7058'; d.fillRect(camX - W, 126, W * 3, 270);
        for (let r = 0, y = 130; y < 392; r++, y += 17) for (let x = Math.floor(camX / 30) * 30 - 30 + (r % 2) * 15; x < camX + W + 30; x += 30) { d.beginPath(); d.roundRect(x, y, 27, 14, 6); d.fillStyle = (x * 7 + y) % 5 ? '#a58a6c' : '#b39a7c'; d.fill(); }
        for (let i = Math.floor(camX / 19); i * 19 < camX + W; i++) { d.fillStyle = ['#e8484c', '#4aa8ff', '#ffd23f', '#fff'][i & 3]; d.fillRect(i * 19 + (i * 37 % 13), 140 + (i * 97 % 245), 4, 3); }
        /* vallas */
        for (const y of [128, 392]) { d.fillStyle = '#5a3420'; d.fillRect(camX - 20, y - 6, W + 40, 14); d.fillStyle = INK; d.fillRect(camX - 20, y - 1, W + 40, 2); for (let x = Math.floor(camX / 47) * 47; x < camX + W + 47; x += 47) box(d, x, y - 9, 9, 18, 2, '#43281a', 2); }
        /* guirnaldas */
        for (let i = Math.floor((camX - 100) / 235); i * 235 < camX + W + 100; i++) {
          const x = i * 235 + 270; d.beginPath(); d.moveTo(x, 132); d.quadraticCurveTo(x + 66, 262, x, 396); d.lineWidth = 1.5; d.strokeStyle = INK; d.stroke();
          for (let j = 1; j < 9; j++) { const k = j / 9, px = x + 132 * k * (1 - k), py = 132 + 264 * k, col = ['#ff7f9a', '#8fd8ff', '#ffd97a'][j % 3]; circle(d, px, py, 9, col + '33'); circle(d, px, py, 3.5, col, 1.5); }
        }
        d.fillStyle = INK; for (let x = Math.floor(camX / 145) * 145; x < camX + W + 145; x += 145) box(d, x, 424, 24, 34, 3, '#57262a', 3);
      },
      draw(t, p) {
        if (GOAL + 100 < camX + W) for (let y = TOP; y < BOT; y += 14) for (let i = 0; i < 2; i++) { d.fillStyle = ((y - TOP) / 14 + i) % 2 ? '#fff' : INK; d.fillRect(GOAL + 100 + i * 14, y, 14, 14); }
        for (const o of st.coins) { d.beginPath(); d.ellipse(o.x, o.y, 2 + Math.abs(Math.sin(t / 200 + o.x)) * 6, 8, 0, 0, 7); d.fillStyle = '#f2b52a'; d.fill(); d.lineWidth = 2; d.strokeStyle = INK; d.stroke(); }
        for (const k of st.carts) {
          d.fillStyle = '#0004'; d.fillRect(k.x + 10, k.y + 10, 54, 112);
          for (const x of [k.x + 6, k.x + 34]) { box(d, x, k.y - 6, 12, 10, 3, '#3a2418', 2); box(d, x, k.y + 108, 12, 10, 3, '#3a2418', 2); }
          box(d, k.x, k.y, 52, 112, 5, '#8a5a2c', 3);
          for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) circle(d, k.x + 11 + i * 15, k.y + 11 + j * 15, 7, ['#d8383a', '#86b83a', '#e8862a'][(i + j * 2) % 3], 1.5);
        }
        for (const b of st.bulls) bull(A, d, b.x, b.y + Math.sin(t / 60 + b.seed) * 1.5, 1, b.col, t + b.seed * 90);
        if (st.safe % 12 < 6) hero(p, t);
      }
    };

    /* ================= 3. Escalada ================= */
    const STEPS = 5 + lv, LW = 82 - lv * 2;
    const climb = {
      init() {
        const L = [{ x: 455, y: 400 }];
        for (let i = 1; i <= STEPS; i++) L.push({ x: Math.max(230, Math.min(680, L[i - 1].x + (R() < .5 ? -1 : 1) * (60 + lv * 8 + R() * 130))), y: 400 - i * 165 });
        for (const l of L) { l.bx = l.x; l.seed = R() * 7; }
        st = { L, i: 0, jump: 0, idle: 0 }; this.reset();
      },
      reset() { const l = st.L[st.i]; me = disc(l.x, l.y + 20); ball = disc(l.x, l.y - 18, 10); st.idle = 0; st.air = false; },
      solid(o, isBall) {
        if (isBall) { bounds(o, 130, -STEPS * 165 - 40, 780, st.L[st.i].y + 90); return; }
        const l = st.L[st.i]; bounds(o, l.x - LW, l.y - 46, l.x + LW, l.y + 46);
      },
      goat(i) { const a = st.L[i - 1], b = st.L[i]; return lv > 0 && (i % 2 || lv > 6) && i > 1 ? { x: (a.x + b.x) / 2 + Math.sin(T / (75 - lv * 4) + i) * 160, y: (a.y + b.y) / 2, r: 17 } : null; },
      tick() {
        if (st.jump) { if (!--st.jump) this.reset(); else { const k = 1 - st.jump / 30, a = st.L[st.i - 1], b = st.L[st.i]; me.x = a.x + (b.x - a.x) * k; me.y = a.y + (b.y - a.y) * k - Math.sin(k * 3.14) * 60; me.vx = me.vy = 0; } return; }
        if (lv > 4) st.L.forEach((o, i) => { if (i > st.i) o.x = o.bx + Math.sin(T / 80 + o.seed) * (lv - 4) * 12; });
        const goal = st.L[st.i + 1], l = st.L[st.i], g = this.goat(st.i + 1);
        if (g && dist(g, ball) < g.r + ball.r) { burst(g.x, g.y); hurt('¡La ha parado la cabra!'); return this.reset(); }
        if (lv > 2 && st.i > 0) {
          if (T % (170 - lv * 12) === 0) (st.snow ||= []).push({ x: 180 + R() * 550, y: l.y - 460, r: 12 });
          for (const s of st.snow || []) { s.y += 1.6 + lv * .15; if (dist(s, me) < s.r + me.r) { s.y = 9999; hurt('¡Bola de nieve!'); } else if (dist(s, ball) < s.r + ball.r) { ball.vy += 2; s.y = 9999; } }
          st.snow = (st.snow || []).filter((s) => s.y < l.y + 120);
        }
        if (dist(goal, ball) < 15 + ball.r + 4) {
          st.i++; st.jump = 30; points += 10; burst(goal.x, goal.y, '+10'); sfx('heart'); ball = disc(goal.x, goal.y - 30, 10); st.snow = [];
          if (st.i === STEPS) return end(true);
          return;
        }
        const out = Math.abs(ball.x - l.x) > LW + 13 || Math.abs(ball.y - l.y) > 62, v = Math.hypot(ball.vx, ball.vy);
        st.idle = out && v < .5 ? st.idle + 1 : 0;
        if (st.idle > 25 || ball.y > l.y + 78) { hurt('El balón se ha caído'); this.reset(); }
      },
      hud: () => ({ left: 'Cima', mid: STEPS - st.i, bar: st.i / STEPS }),
      bg() {
        const g = d.createLinearGradient(0, camY, 0, camY + H); g.addColorStop(0, '#2a3f74'); g.addColorStop(1, '#8fc4e4'); d.fillStyle = g; d.fillRect(-W, camY - H, W * 3, H * 3);
        for (let i = 0; i < 40; i++) circle(d, (i * 197) % W, camY + ((i * 131 + T * .4 - camY * .3) % H + H) % H, 2, '#fff9');
        const top = -STEPS * 165 + 320;
        d.beginPath(); d.moveTo(455, top - 440); d.lineTo(800, top); d.lineTo(830, 700); d.lineTo(80, 700); d.lineTo(110, top); d.closePath(); d.fillStyle = '#5d7ea6'; d.fill(); d.lineWidth = 6; d.strokeStyle = INK; d.stroke();
        for (let y = top; y < 600; y += 95) for (let x = 170 + (Math.abs(y) % 3) * 40; x < 740; x += 210) { d.beginPath(); d.moveTo(x, y); d.lineTo(x + 34, y + 16); d.lineTo(x + 70, y + 8); d.lineWidth = 3; d.strokeStyle = '#3f5c80'; d.stroke(); }
        d.beginPath(); d.moveTo(455, top - 440); d.lineTo(590, top - 270); d.lineTo(530, top - 295); d.lineTo(480, top - 250); d.lineTo(420, top - 300); d.lineTo(325, top - 278); d.closePath(); d.fillStyle = '#f4faff'; d.fill(); d.lineWidth = 4; d.strokeStyle = INK; d.stroke();
      },
      draw(t, p) {
        st.L.forEach((l, i) => {
          box(d, l.x - LW - 8, l.y - 34, LW * 2 + 16, 92, 26, '#7d97b8', 4); box(d, l.x - LW - 8, l.y - 46, LW * 2 + 16, 92, 26, '#e4f2fb', 4);
          if (i === STEPS) { box(d, l.x + 40, l.y - 90, 5, 80, 1, INK, 0); A.tri(d, [[l.x + 45, l.y - 90], [l.x + 92, l.y - 74], [l.x + 45, l.y - 58]], '#ff5c5c'); }
          if (i > st.i) mascot(l, pink(['#f26ab0', '#ffb13d', '#63c455'][i % 3]), t + i * 400, st.q);
          if (i === st.i + 1) { d.beginPath(); d.arc(l.x, l.y, 28 + Math.sin(t / 150) * 3, 0, 7); d.lineWidth = 5; d.strokeStyle = '#ffd23f'; d.stroke(); }
          if (i < st.i && i % 2 === 0) mascot({ x: l.x - 55, y: l.y, r: 11 }, pink('#9b6cf0'), t + i * 300, st.q);
        });
        const g = st.i < STEPS && this.goat(st.i + 1);
        if (g) { creature(d, g.x, g.y, g.r, { n: 'cabra', color: '#efe6da', shape: 1, hat: 4, eyes: 1 }, t, 0); }
        for (const s of st.snow || []) circle(d, s.x, s.y, s.r, '#fff', 3);
        if (!st.jump) dashed(st.L[st.i + 1] || p, st.q, '#ffffffaa', t);
        hero(p, t);
      }
    };

    /* ================= 4. Tres toques ================= */
    const GOALS = [191, 267, 343];
    const three = {
      init() {
        const time = (58 - lv * 2) * 60;
        st = { goals: 0, need: 4, time, left: time, trail: [] };
        this.reset();
      },
      reset() {
        /* 0 tu pase, 1 la primera prepara, 2 pase entre ellas, 3 la segunda prepara, 4 devolución y tiro */
        st.mates = [[279, 113], [563, 438]].map(([x, y]) => ({ x: x + R() * 50 - 25, y: y + R() * 30 - 15, r: 15, seed: R() * 7 }));
        st.phase = 0; st.t = 0; st.own = false; st.trail = [];
        let lit; do lit = Math.floor(R() * 3); while (lit === st.lit); st.lit = lit;
        st.gx = 455 + R() * 90; st.gy = 340 + R() * 50;
        me = disc(350, 300); ball = disc(360, 270, 10);
      },
      bar(at = T) {
        const a = 2 + at / (130 - lv * 8), r = 27 + lv * 2;
        return [-1, 1].map((k) => ({ x: st.gx + Math.cos(a) * r * k, y: st.gy + Math.sin(a) * r * k }));
      },
      solid(o, isBall) {
        const gap = isBall && GOALS.some((y) => Math.abs(o.y - y) < 36 - o.r);
        bounds(o, 42, 64, gap ? 940 : 869, 470);
        /* los pases de las mascotas no chocan; tu pase y tu tiro sí */
        if (!isBall || st.phase === 0 || st.own) { const [a, b] = this.bar(); segment(o, a, b, 5); }
      },
      /* a cuántos ticks y dónde corta la barrera un balón que sale con esa velocidad */
      cross(b, max = 120) {
        let { x, y, vx, vy } = b;
        for (let k = 1; k <= max; k++) {
          x += vx; y += vy; vx *= .99; vy *= .99;
          const [p, q] = this.bar(T + k), ux = q.x - p.x, uy = q.y - p.y, j = Math.max(0, Math.min(1, ((x - p.x) * ux + (y - p.y) * uy) / (ux * ux + uy * uy)));
          if (Math.hypot(x - p.x - ux * j, y - p.y - uy * j) < 14) return { x, y };
        }
        return null;
      },
      /* pase raso de la mascota: espera un hueco en la barrera */
      pass(from, to, arrive) {
        const d0 = Math.hypot(to.x - from.x, to.y - from.y) || 1, ux = (to.x - from.x) / d0, uy = (to.y - from.y) / d0;
        const s = { x: from.x + ux * 26, y: from.y + uy * 26 }, v = (d0 - 26) / 100 + arrive;
        const shot = { ...s, vx: ux * v, vy: uy * v };
        if (st.t < 150 && this.cross(shot, Math.round(d0 / v))) return false;
        Object.assign(ball, shot); sfx('kick'); return true;
      },
      tick() {
        const A = st.mates[st.first], B = st.mates[1 - st.first];
        const at = (m) => dist(m, ball) < m.r + ball.r + 3;
        const hold = (m, to) => { const q = dist(m, to) || 1; ball.x = m.x + (to.x - m.x) / q * 26; ball.y = m.y + (to.y - m.y) / q * 26; ball.vx = ball.vy = 0; };
        if (st.phase === 0) {
          const i = st.mates.findIndex(at);
          if (i >= 0) { st.first = i; st.phase = 1; st.t = 0; sfx('heart'); burst(st.mates[i].x, st.mates[i].y, 'Toque 1'); }
        } else if (st.phase === 1) {
          hold(A, B);
          if (++st.t > 25 && this.pass(A, B, 2)) { st.phase = 2; st.t = 0; }
        } else if (st.phase === 2) {
          if (at(B)) { st.phase = 3; st.t = 0; sfx('heart'); burst(B.x, B.y, 'Toque 2'); }
          else if (++st.t > 240) { st.phase = 1; st.t = 0; }
        } else if (st.phase === 3) {
          hold(B, me);
          if (++st.t > 20 && this.pass(B, me, 1.8)) { st.phase = 4; say('¡De primeras!', 45); }
        } else if (!st.own && dist(me, ball) < me.r + ball.r + 4) st.own = true;
        if (Math.hypot(ball.vx, ball.vy) > 1.2) st.trail.push({ x: ball.x, y: ball.y });
        if (st.trail.length > 12 || (st.trail.length && Math.hypot(ball.vx, ball.vy) <= 1.2)) st.trail.shift();
        if (ball.x > 877) {
          const g = GOALS.findIndex((y) => Math.abs(ball.y - y) < 36);
          if (st.own && g === st.lit) { st.goals++; burst(860, GOALS[g], '+34'); sfx('ring'); say('¡GOOOL!'); if (st.goals >= st.need) return end(true); }
          else hurt(!st.own ? 'Faltaban toques' : 'Esa portería no era');
          return this.reset();
        }
        if (--st.left <= 0) { hurt('Se acabó el tiempo'); st.left = st.time; this.reset(); }
      },
      hud: () => ({ left: 'Ronda 1', mid: Math.ceil(st.left / 60), bar: st.left / st.time, green: st.left / st.time, dots: [st.goals, st.need] }),
      bg() {
        d.fillStyle = '#14152e'; d.fillRect(-W, -H, W * 3, H * 3);
        d.strokeStyle = '#ffffff14'; d.lineWidth = 1;
        for (let x = -H; x < W + H; x += 14) { d.beginPath(); d.moveTo(x, 0); d.lineTo(x + H, H); d.moveTo(x + H, 0); d.lineTo(x, H); d.stroke(); }
        for (const [x, y, rx, col] of [[146, 22, 73, '#a83f68'], [273, 19, 55, '#3a9a92'], [588, 21, 71, '#a8902f'], [756, 24, 61, '#5b47a8'], [213, 501, 63, '#b0602a'], [521, 503, 56, '#3579b0'], [735, 501, 68, '#369a63']]) {
          d.beginPath(); d.ellipse(x, y, rx, 15, 0, 0, 7); d.fillStyle = col; d.fill(); d.lineWidth = 3; d.strokeStyle = INK; d.stroke();
          d.beginPath(); d.ellipse(x - rx * .2, y - 4, rx * .3, 4, 0, 0, 7); d.fillStyle = '#fff4'; d.fill();
        }
        box(d, 17, 39, 877, 455, 12, '#24264a', 4);
        const g = d.createRadialGradient(600, 260, 40, 455, 270, 600); g.addColorStop(0, '#3c5990'); g.addColorStop(.6, '#2c527f'); g.addColorStop(1, '#22365e'); d.fillStyle = g; d.fillRect(33, 55, 845, 424);
        d.fillStyle = '#0c1a3040'; for (let i = 0; i < 420; i++) d.fillRect(36 + (i * 197 % 838), 58 + (i * 113 % 416), 1 + i % 3, 1 + i % 3);
        d.strokeStyle = '#0f1d38aa'; d.lineWidth = 1.5;
        for (const pts of [[[176, 75], [200, 77], [221, 89], [233, 85], [250, 87]], [[374, 361], [395, 355], [415, 364], [440, 355], [462, 343], [483, 335]], [[680, 68], [707, 70], [731, 85], [772, 78]], [[769, 312], [805, 310], [829, 319], [868, 309]], [[753, 422], [801, 415], [846, 433]], [[72, 459], [103, 455], [130, 466], [161, 465]]]) { d.beginPath(); pts.forEach(([x, y], i) => (i ? d.lineTo(x, y) : d.moveTo(x, y))); d.stroke(); }
        d.strokeStyle = '#ffffff66'; d.lineWidth = 3.5; d.strokeRect(42, 64, 827, 406);
        d.beginPath(); d.moveTo(411, 55); d.lineTo(411, 479); d.stroke(); d.beginPath(); d.arc(697, 267, 184, 0, 7); d.fillStyle = '#ffffff08'; d.fill(); d.stroke();
        box(d, 872, 139, 46, 256, 10, '#14162e', 3);
      },
      draw(t, p) {
        GOALS.forEach((y, i) => {
          const on = i === st.lit;
          if (on) { const g = d.createRadialGradient(875, y, 5, 875, y, 60); g.addColorStop(0, '#6dffc055'); g.addColorStop(1, '#6dffc000'); d.fillStyle = g; d.fillRect(815, y - 60, 120, 120); }
          box(d, 876, y - 34, 28, 68, 6, on ? '#14533a' : '#1c1f3a', 0);
          d.lineWidth = on ? 4 : 2; d.strokeStyle = on ? '#3fae70' : '#34385a'; d.beginPath(); d.roundRect(876, y - 34, 28, 68, 6); d.stroke();
          if (on) { d.lineWidth = 1; d.strokeStyle = '#8fd8ae88'; d.beginPath(); for (let a = -25; a < 34; a += 9) { d.moveTo(877, y + a); d.lineTo(903, y + a); } for (let a = 883; a < 904; a += 7) { d.moveTo(a, y - 33); d.lineTo(a, y + 33); } d.stroke(); }
        });
        st.trail.forEach((o, i) => circle(d, o.x, o.y, 2 + i * .5, `rgba(255,255,255,${.04 + i * .025})`, 0));
        /* la barrera se enciende cuando el balón va hacia ella */
        const hit = (st.phase === 0 || st.own) ? this.cross(ball, 60) : null;
        const aim = hit || (st.phase === 0 && Math.hypot(ball.vx, ball.vy) < .6 && dist(ball, { x: st.gx, y: st.gy }) < 190 ? { x: st.gx, y: st.gy } : null);
        const [a, b] = this.bar();
        if (aim) { d.setLineDash([6, 12]); d.lineWidth = 3; d.strokeStyle = '#d8d8a088'; d.beginPath(); d.moveTo(ball.x, ball.y); d.lineTo(aim.x, aim.y); d.stroke(); }
        d.setLineDash([11, 9]); d.lineCap = 'round'; d.lineWidth = 9; d.strokeStyle = INK; d.beginPath(); d.moveTo(a.x, a.y); d.lineTo(b.x, b.y); d.stroke();
        d.lineWidth = 5; d.strokeStyle = aim ? '#ffd83a' : '#7c8462'; d.stroke(); d.setLineDash([]); d.lineCap = 'butt';
        for (const o of [a, b]) {
          if (aim) { const g = d.createRadialGradient(o.x, o.y, 3, o.x, o.y, 28); g.addColorStop(0, '#fff6a0aa'); g.addColorStop(1, '#fff6a000'); d.fillStyle = g; d.fillRect(o.x - 28, o.y - 28, 56, 56); }
          circle(d, o.x, o.y, 8, INK); circle(d, o.x, o.y, 5, '#e8e8f4', 0); circle(d, o.x, o.y, 3, aim ? '#ffd83a' : '#6a7090', 0);
        }
        st.mates.forEach((m) => {
          if (st.phase === 0) { d.beginPath(); d.arc(m.x, m.y, 25 + Math.sin(t / 160) * 3, 0, 7); d.lineWidth = 2; d.strokeStyle = '#ffd23f88'; d.stroke(); }
          lava(A, d, m.x, m.y, 16, t + m.seed * 700, Math.max(-1, Math.min(1, (st.q.x - m.x) / 80)));
        });
        hero(p, t);
      }
    };

    /* ---- dibujo comun ---- */
    function lines() { d.strokeStyle = '#ffffffb0'; d.lineWidth = 3; d.strokeRect(26, 56, 858, 422); }
    function crowd() { d.fillStyle = '#1a1638'; d.fillRect(-W, -H, W * 3, H + 30); d.fillStyle = '#2b2b52'; d.fillRect(0, 30, W, 16); for (let i = 0; i < 190; i++) { d.fillStyle = ['#d98ac0', '#e8c46a', '#7ac8d8', '#8a7ac8'][(i * 7) % 4]; d.fillRect((i * 83) % W, 4 + (i * 29) % 22, 4, 6); } }
    function mascot(o, b, t, look) { creature(d, o.x, o.y, o.r || 15, b, t, Math.max(-1, Math.min(1, ((look?.x ?? o.x) - o.x) / 80))); }
    function dashed(to, from, col, t) { d.setLineDash([8, 9]); d.lineDashOffset = -t / 40; d.lineWidth = 3; d.strokeStyle = col; d.beginPath(); d.moveTo(from.x, from.y); d.lineTo(to.x, to.y); d.stroke(); d.setLineDash([]); }

    const M = [tiki, stampede, climb, three][wi];
    const input = () => {
      const k = (...a) => (a.some((x) => keys.has(x)) ? 1 : 0);
      return { dx: k('d', 'arrowright') - k('a', 'arrowleft'), dy: k('s', 'arrowdown') - k('w', 'arrowup'), kick: !!k('x', ' ', 'control', 'shift', '0', 'insert') };
    };
    /* cada pared sabe si el disco es el balon, tambien en las copias de la extrapolacion */
    const solidFor = (b) => (o) => M.solid(o, o === b);
    const tick = () => {
      if (done || paused) return;
      T++; msgT = Math.max(0, msgT - 1);
      fx = fx.filter((f) => --f.t > 0); for (const f of fx) { f.x += f.vx; f.y += f.vy; }
      const used = me.used; ball.hit = 0; ball.touch = false;
      step(me, ball, input(), solidFor(ball));
      if (me.used && !used) sfx('kick'); else if (ball.touch) sfx('touch');
      M.tick();
    };
    function hud() {
      const u = M.hud();
      box(d, 291, 2, 328, 34, 10, '#181430ee', 2);
      d.textBaseline = 'middle'; d.fillStyle = '#fff'; d.font = `700 14px ${F}`; d.textAlign = 'left'; d.fillText(u.left, 301, 12);
      d.textAlign = 'center'; d.fillStyle = '#ffd23f'; d.font = `900 22px ${F}`; d.fillText(String(u.mid), 455, 13);
      box(d, 420, 27, 70, 4, 2, '#ffffff33', 0); box(d, 420, 27, 70 * Math.max(0, Math.min(1, u.bar)), 4, 2, '#ffa14a', 0);
      for (let i = 0; i < 3; i++) { d.fillStyle = i < hearts ? '#ff5470' : '#55506a'; d.font = '16px Arial'; d.fillText('♥', 568 + i * 15, 12); }
      if (u.green !== undefined) { box(d, 327, 36, 250, 7, 3, '#0007', 0); box(d, 327, 36, 250 * u.green, 7, 3, '#43d17a', 0); }
      if (u.dots) for (let i = 0; i < u.dots[1]; i++) circle(d, (u.green !== undefined ? 604 : 455 - (u.dots[1] - 1) * 7.5) + i * 15, 40, 4.5, i < u.dots[0] ? '#43d17a' : '#4a4663', 2);
      if (u.coins !== undefined) { circle(d, 640, 19, 8, '#f2b52a', 2); d.fillStyle = '#fff'; d.font = `900 18px ${F}`; d.textAlign = 'left'; d.fillText(String(u.coins), 654, 20); }
      d.textBaseline = 'alphabetic'; d.textAlign = 'center';
      if (T < 360) { d.font = `700 16px ${F}`; const hw = d.measureText(HELP[wi]).width + 30; box(d, 455 - hw / 2, 62, hw, 30, 8, '#fff7e6', 3); d.fillStyle = INK; d.fillText(HELP[wi], 455, 82); }
    }
    const draw = (t) => {
      const frame = Math.min(100, last ? t - last : 16); acc += frame; last = t;
      while (acc >= 1000 / 60) { acc -= 1000 / 60; tick(); }
      const dpr = window.devicePixelRatio || 1, cw = Math.round(innerWidth * dpr), ch = Math.round(innerHeight * dpr);
      if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
      /* extrapolacion: igual que en los niveles, sobre una copia */
      const ex = done || paused || st.jump ? 0 : (S.ex + acc) / (1000 / 60);
      const p = { ...me }, q = { ...ball };
      if (ex > 0) {
        const inp = input();
        for (let i = 1; i <= Math.floor(ex); i++) step(p, q, inp, solidFor(q));
        for (const o of [p, q]) { o.x += o.vx * (ex % 1); o.y += o.vy * (ex % 1); }
      } else if (ex) for (const o of [p, q]) { o.x += o.vx * ex; o.y += o.vy * ex; }
      st.q = q;
      if (wi === 2) camY += (me.y - 390 - camY) * .08;
      const k = Math.min(cw / W, ch / H), ox = (cw - W * k) / 2, oy = (ch - H * k) / 2;
      d.setTransform(1, 0, 0, 1, 0, 0); d.fillStyle = '#120c24'; d.fillRect(0, 0, cw, ch);
      d.setTransform(k, 0, 0, k, ox, oy); d.save(); d.beginPath(); d.rect(0, 0, W, H); d.clip();
      d.save(); d.translate(wi === 1 ? -camX : 0, wi === 2 ? -camY : 0);
      M.bg(); M.draw(t, p);
      if (wi !== 1) { circle(d, q.x, q.y, 10, '#fff'); d.lineWidth = 2; d.strokeStyle = '#000'; d.stroke(); }
      for (const f of fx) if (f.txt) { d.font = `900 15px ${F}`; d.textAlign = 'center'; d.lineWidth = 4; d.strokeStyle = INK; d.strokeText(f.txt, f.x, f.y); d.fillStyle = '#ffd23f'; d.fillText(f.txt, f.x, f.y); } else circle(d, f.x, f.y, 1 + f.t / 10, f.col);
      d.restore(); hud();
      if (msgT && !done) { d.textAlign = 'center'; d.font = `900 36px ${F}`; d.lineWidth = 7; d.strokeStyle = INK; d.strokeText(msg, 455, 175); d.fillStyle = '#fff'; d.fillText(msg, 455, 175); }
      d.restore();
    };
    camX = 0; M.init(); camY = wi === 2 ? me.y - 390 : 0;
    A.setG({ pause }); loop(draw);
  }

  window.__kkRetos = { NAMES, house, play, record };
})();
