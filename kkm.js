/* Kakaroto Client - "sale de ellos / tuya" y memoria del gol (mundo de la pagina) */
(() => {
  const DS = document.documentElement, buf = [];
  let p = null, last = '', n = 0;
  const team = (c) => { const [r, , b] = (c.match(/\d+/g) || []).map(Number); return r > b + 25 ? 'red' : b > r + 25 ? 'blue' : ''; };
  function show() {
    const mine = DS.dataset.zkrTeam, v = last && mine ? (last !== mine ? 'them' : 'me') : '';
    if (DS.dataset.kkSide !== v) DS.dataset.kkSide = v;
  }
  window.__kkFrame = (players, ball, t) => {
    if (!ball || ball.wx === undefined) return;
    if (p && Math.hypot(ball.wx - p.x, ball.wy - p.y) > 120) { p = null; last = ''; }
    const k = p && t > p.t ? 16.7 / (t - p.t) : 0;
    const vx = k ? (ball.wx - p.x) * k : 0, vy = k ? (ball.wy - p.y) * k : 0;
    const hit = p && Math.hypot(vx - p.vx, vy - p.vy) > 0.7;
    /* solo cuenta contacto real: un amago cerca del balon no cambia nada */
    let best = null, gap = hit ? 7 : 0.5;
    for (const q of players) {
      if (!q.col) continue;
      const g = Math.hypot(ball.wx - q.wx, ball.wy - q.wy) - ball.r - q.r;
      if (g <= gap) { gap = g; best = q; }
    }
    /* mismo detector que el punto de la pelota; si aun no hay toque, no se muestra nada */
    last = team(DS.dataset.kkLast || '');
    p = { x: ball.wx, y: ball.wy, vx, vy, t };
    if (++n % 2) return;
    const i = Math.round;
    buf.push({ t, v: Math.hypot(vx, vy), b: [i(ball.wx), i(ball.wy), i(ball.r)], p: players.filter((q) => q.col).map((q) => [i(q.wx), i(q.wy), i(q.r), q.col]) });
    while (buf.length && t - buf[0].t > 6000) buf.shift();
    show();
  };
  addEventListener('kk-goal', () => {
    if (buf.length < 30) return;
    const day = new Date().toLocaleDateString('sv'), speed = Math.max(...buf.map((f) => f.v));
    try {
      const old = JSON.parse(localStorage.getItem('kk_best') || 'null');
      if (old && old.day === day && old.speed >= speed) return;
      if (old && old.day !== day) localStorage.setItem('kk_prev', JSON.stringify(old));
      localStorage.setItem('kk_best', JSON.stringify({ day, speed, frames: buf }));
    } catch (e) {}
  });
  setInterval(show, 500);
})();
