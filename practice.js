/* Practica: la fisica la calcula el simulador de node-haxball (motor de HaxBall, sin conexion) */
window.__kkPractice = (box) => {
  const mk = (t, x) => { const e = document.createElement(t); if (x != null) e.textContent = x; return e; };
  const MODES = {
    punteria: ['Puntería', 'Mete 5 goles por la zona amarilla.', 5],
    regate: ['Regate', 'Lleva el balón por las 8 puertas en orden.', 8],
    portero: ['Contra el portero', 'Marca 5 goles con el portero en medio.', 5],
  };
  const bar = mk('div'); bar.className = 'bar';
  const info = mk('p'), cv = mk('canvas');
  cv.width = 840; cv.height = 400; cv.style.cssText = 'display:block;width:100%;max-height:420px;object-fit:contain;border-radius:12px';
  box.append(bar, info, cv, mk('p', 'Muévete con WASD o las flechas. Chuta con X o espacio. R reinicia.'));
  const g = cv.getContext('2d'), keys = new Set();
  let mode = 'punteria', done, start, time, zone, gates, sb, api, again = false, keeperKey = 0;
  api = window.__kkHax();
  const discs = () => sb.state.gameState?.physicsState.discs;
  const ballDisc = () => discs()[0];
  const mine = (id) => sb.state.getPlayer(id)?.disc;
  const place = () => { zone = -64 + Math.random() * 78; again = false; sb.stopGame(0); sb.startGame(0); };
  function input() {
    const x = any('KeyD', 'ArrowRight') - any('KeyA', 'ArrowLeft'), y = any('KeyS', 'ArrowDown') - any('KeyW', 'ArrowUp');
    sb.playerInput(api.Utils.keyState(x, y, any('KeyX', 'Space')), 1);
    if ((x || y) && !start) start = performance.now();
  }
  function onGoal(team) {
    if (done >= MODES[mode][2] || again) return;
    const y = ballDisc().pos.y;
    if (team === 1 && mode !== 'regate' && (mode === 'portero' || (y > zone && y < zone + 50))) done++;
    again = true; setTimeout(() => { if (cv.isConnected) { place(); input(); } }, 0);
  }
  function setup() {
    sb?.destroy();
    sb = api.Room.sandbox({ onTeamGoal: onGoal });
    sb.playerJoin(1, 'kakaroto', 'es', 'k', 'c', 'a'); sb.setPlayerTeam(1, 1, 0);
    if (mode === 'portero') { sb.playerJoin(2, 'portero', 'es', '1', 'c2', 'a2'); sb.setPlayerTeam(2, 2, 0); }
    keeperKey = 0; place();
  }
  function reset() {
    done = 0; start = 0; time = 0;
    gates = Array.from({ length: 8 }, (_, i) => ({ x: -270 + Math.random() * 540, y: i % 2 ? -100 + Math.random() * 60 : 40 + Math.random() * 60 }));
    setup();
  }
  const best = () => Number(localStorage.getItem('kk_best3_' + mode)) || 0;
  Object.entries(MODES).forEach(([k, [name]]) => {
    const b = mk('button', name); b.type = 'button'; b.dataset.m = k; if (k === mode) b.className = 'sel';
    b.onclick = () => { mode = k; bar.querySelectorAll('button').forEach((x) => { x.className = x === b ? 'sel' : ''; }); b.blur(); reset(); };
    bar.appendChild(b);
  });
  const CODES = ['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyX', 'Space', 'KeyR'];
  const down = (e) => { if (!CODES.includes(e.code)) return; e.preventDefault(); e.stopImmediatePropagation(); if (e.code === 'KeyR') reset(); else { keys.add(e.code); input(); } };
  const up = (e) => { if (keys.delete(e.code)) input(); }, blur = () => { keys.clear(); input(); };
  addEventListener('keydown', down, true); addEventListener('keyup', up, true); addEventListener('blur', blur);
  const any = (...c) => c.some((k) => keys.has(k));
  function tick(now) {
    if (!sb.state.gameState || done >= MODES[mode][2]) return;
    const b = ballDisc().pos, k = mode === 'portero' && mine(2);
    if (k) {
      const dy = Math.max(-55, Math.min(55, b.y)) - k.pos.y;
      const key = api.Utils.keyState(k.pos.x < 312 ? 1 : k.pos.x > 328 ? -1 : 0, Math.abs(dy) > 6 ? Math.sign(dy) : 0, false);
      if (key !== keeperKey) { keeperKey = key; sb.playerInput(key, 2); }
    }
    if (mode === 'regate') { const gt = gates[done]; if (Math.abs(b.x - gt.x) < 10 && Math.abs(b.y - gt.y) < 30) done++; }
    if (start) time = (now - start) / 1000;
    if (done >= MODES[mode][2] && (!best() || time < best())) localStorage.setItem('kk_best3_' + mode, time.toFixed(2));
  }
  const circle = (x, y, r, fill) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fill; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#000'; g.stroke(); };
  function draw() {
    g.setTransform(1, 0, 0, 1, 420, 200);
    g.fillStyle = '#718c5a'; g.fillRect(-420, -200, 840, 400);
    g.strokeStyle = '#c7e6bd'; g.lineWidth = 3; g.strokeRect(-370, -170, 740, 340);
    g.beginPath(); g.moveTo(0, -170); g.lineTo(0, 170); g.stroke(); g.beginPath(); g.arc(0, 0, 75, 0, 7); g.stroke();
    g.strokeStyle = '#000'; g.lineWidth = 2;
    [-1, 1].forEach((k) => { g.beginPath(); g.moveTo(370 * k, -64); g.quadraticCurveTo(400 * k, -60, 400 * k, -30); g.lineTo(400 * k, 30); g.quadraticCurveTo(400 * k, 60, 370 * k, 64); g.stroke(); });
    if (mode === 'punteria') { g.fillStyle = '#ffd23f'; g.fillRect(372, zone, 24, 50); }
    if (mode === 'regate') gates.forEach((p, i) => { if (i < done) return; const c = i === done ? '#ffd23f' : '#ffffff77'; circle(p.x, p.y - 30, 6, c); circle(p.x, p.y + 30, 6, c); g.fillStyle = '#fff'; g.font = '13px sans-serif'; g.textAlign = 'center'; g.fillText(i + 1, p.x, p.y + 4); });
    (discs() || []).slice(1, 5).forEach((p) => circle(p.pos.x, p.pos.y, p.radius, p.pos.x < 0 ? '#ffcccc' : '#ccccff'));
    const chapa = (o, fill, text, ring) => { circle(o.x, o.y, 15, fill); if (ring) { g.strokeStyle = '#fff'; g.stroke(); } g.fillStyle = '#fff'; g.font = '700 15px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, o.x, o.y + 1); g.textBaseline = 'alphabetic'; };
    const k = mode === 'portero' && mine(2), m = mine(1), b = discs() && ballDisc();
    if (k) chapa(k.pos, '#5689e5', '1');
    if (m) chapa(m.pos, '#e56e56', 'k', any('KeyX', 'Space'));
    if (b) circle(b.pos.x, b.pos.y, b.radius, '#fff');
    if (done >= MODES[mode][2]) { g.fillStyle = '#000a'; g.fillRect(-420, -200, 840, 400); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 40px sans-serif'; g.fillText('¡Hecho! ' + time.toFixed(2) + ' s', 0, 0); g.font = '18px sans-serif'; g.fillText('Pulsa R para repetir', 0, 35); }
    const t = `${MODES[mode][1]}  ·  ${done}/${MODES[mode][2]}  ·  ${time.toFixed(1)} s  ·  Mejor: ${best() ? best() + ' s' : '—'}`;
    if (info.textContent !== t) info.textContent = t;
  }
  reset();
  requestAnimationFrame(function loop(now) {
    if (!cv.isConnected) { removeEventListener('keydown', down, true); removeEventListener('keyup', up, true); removeEventListener('blur', blur); sb.destroy(); return; }
    tick(now); draw(); const m = mine(1); if (m) cv.dataset.pos = Math.round(m.pos.x) + ',' + Math.round(m.pos.y);
    requestAnimationFrame(loop);
  });
};
