/* apunta el texto (dorsal/avatar) de cada patron de disco */
(() => {
  const P = CanvasRenderingContext2D.prototype, text = P.fillText, pat = P.createPattern;
  P.fillText = function (t) { const c = this.canvas; if (c && !c.isConnected && c.width <= 128 && [...String(t)].length <= 2) c.__kkTxt = String(t); return text.apply(this, arguments); };
  P.createPattern = function (img) { const r = pat.apply(this, arguments); if (r && img && img.__kkTxt) r.__kkTxt = img.__kkTxt; return r; };
})();
/* ZkrApp v2 - mundo principal: intercepta el canvas de Haxball.
   Por defecto NO toca nada: los hooks solo se instalan si activas alguna funcion. */
(() => {
  'use strict';
  if (window.__zkrLoaded) return;
  window.__zkrLoaded = true;

  const DS = document.documentElement;
  let C = null;
  const IMG = {}, IMGSRC = {}, GIFN = {}, TEX = {};
  const S = { ball: 0, player: 0, post: 0, pitch: 0, names: 0, mine: 0, err: 0, fps: 0, goalPairs: 0, goalDepth: 0, team: '' };
  const proto = CanvasRenderingContext2D.prototype;
  const PAT = window.CanvasPattern;
  const HEAVY = ['beginPath', 'moveTo', 'lineTo', 'arcTo', 'rect', 'arc', 'fill', 'stroke', 'fillRect', 'drawImage'];
  const O = {};
  for (const k of HEAVY.concat(['fillText', 'clip'])) O[k] = proto[k];
  const fail = (e) => { S.err++; S.lastErr = String((e && e.stack) || e).split('\n').slice(0, 2).join(' | ').slice(0, 160); };
  const fillP = (c, p) => O.fill.call(c, p), strokeP = (c, p) => O.stroke.call(c, p);
  zkrSetAPI({ fill: fillP, stroke: strokeP, text: (c, s, x, y) => O.fillText.call(c, s, x, y) });

  /* baja latencia (hay que recargar): canvas desincronizado */
  try {
    if (localStorage.getItem('zkr_lowlat') === '1') {
      const gc = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (t, o) {
        if (t === '2d') o = Object.assign({}, o, { desynchronized: true });
        return gc.call(this, t, o);
      };
    }
  } catch (e) {}

  /* ---------- configuracion (evento propio, sin postMessage) ---------- */
  function loadImg(k, src) {
    if (IMGSRC[k] === src) return;
    IMGSRC[k] = src;
    if (GIFN[k]) { GIFN[k].remove(); GIFN[k] = null; }
    if (!src) { IMG[k] = null; return; }
    const i = new Image();
    i.onload = () => { IMG[k] = i; };
    i.src = src;
    if (/^data:image\/gif/i.test(src)) {              /* un GIF solo anima si esta en el DOM */
      i.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;opacity:0;pointer-events:none';
      DS.appendChild(i); GIFN[k] = i;
    }
  }
  function ensureTex() {
    try {
      if (C.ball.mode === 'gallery' && !TEX['b:' + C.ball.gallery]) TEX['b:' + C.ball.gallery] = zkrBallTex(C.ball.gallery);
      if (C.field.grass === 'imagen') C.field.grass = 'none';
      if (C.field.grass === 'real' && !TEX.grass) TEX.grass = zkrGrassTex();
      if (C.field.bgMode === 'texture') { const k = 'g:' + C.field.bgTexture + C.field.bgTexColor; if (!TEX[k]) TEX[k] = zkrBgTex(C.field.bgTexture, C.field.bgTexColor); }
    } catch (e) {}
  }
  window.addEventListener('zkr-cfg', (e) => {
    let c;
    try { c = JSON.parse(e.detail); } catch (_) { return; }
    /* modo concentracion: se quitan los adornos sin tocar lo que tienes guardado */
    if (c.fx && c.fx.focus) {
      c.aura = { ...c.aura, ball: 'none', player: 'none' };
      c.ball = { ...c.ball, trail: false, glow: 0 };
      c.player = { ...c.player, fx: 'none' };
      c.field = { ...c.field, lights: false, ...(c.field.grassStyle === 'night' && c.field.grass === 'pack' ? { grass: 'none' } : {}) };
      c.gear = Object.fromEntries(Object.keys(c.gear || {}).map((k) => [k, /^kit/.test(k) ? c.gear[k] : 'none']));
    }
    /* modo patata: se apaga todo lo que cuesta rendimiento, sin borrar tus ajustes */
    const potato = !!(c.fx && c.fx.potato);
    if (potato) {
      c.aura = { ...c.aura, ball: 'none', player: 'none' };
      c.ball = { ...c.ball, trail: false, glow: 0, relief: false };
      c.player = { ...c.player, fx: 'none', d3: { ...c.player.d3, on: false } };
      c.goals = { ...c.goals, style: 'normal' };
      c.field = { ...c.field, lights: false, grass: 'none', bgMode: 'none' };
      c.gear = Object.fromEntries(Object.keys(c.gear || {}).map((k) => [k, /^kit/.test(k) ? c.gear[k] : 'none']));
      c.replay = { ...c.replay, enabled: false };
      c.fx = { ...c.fx, standsOn: false };
    }
    try { localStorage.setItem('kk_potato', potato ? '1' : '0'); } catch (_) {}
    C = c;
    loadImg('ball', C.ball.image); loadImg('player', C.player.image); loadImg('grass', C.field.grassImage); loadImg('bg', C.field.bgImage);
    try { localStorage.setItem('zkr_lowlat', C.enabled && C.video.lowLatency ? '1' : '0'); } catch (_) {}
    ensureTex();
    sync();
  });

  /* ---------- utilidades ---------- */
  const isGame = (ctx) => { const c = ctx.canvas; return !!c && c.id !== 'px-wx' && c.isConnected && c.width >= 300 && c.height >= 200; };
  const Wm = (m, x, y) => ({ x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f, s: Math.hypot(m.a, m.b) });
  const tmp = document.createElement('canvas').getContext('2d');
  function toRGB(c) {
    tmp.fillStyle = '#000'; tmp.fillStyle = c;
    const v = tmp.fillStyle;
    if (v[0] === '#') return [parseInt(v.slice(1, 3), 16), parseInt(v.slice(3, 5), 16), parseInt(v.slice(5, 7), 16)];
    const m = v.match(/[\d.]+/g);
    return m ? m.slice(0, 3).map(Number) : [255, 255, 255];
  }
  const mix = (rgb, t) => { const f = t < 0 ? 0 : 255, p = Math.abs(t); return 'rgb(' + rgb.map((v) => Math.round(v + (f - v) * p)).join(',') + ')'; };
  const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a})`;
  const fontFamily = () => { const f = C && C.font; if (!f) return ''; const n = (f.custom || f.family || '').trim(); return n ? '"' + n.replace(/"/g, '') + '", sans-serif' : ''; };
  const withLocal = (ctx, a, fn) => { ctx.save(); try { ctx.setTransform(a.m); fn(); } finally { ctx.restore(); } };

  /* ---------- nombres: Haxball los pinta en canvas de 160x34 ---------- */
  const NAMES = new WeakMap(), GOALTXT = new WeakSet();
  proto.fillText = function (text) {
    try {
      const c = this.canvas;
      if (c && !c.isConnected && c.width === 160 && c.height === 34 && typeof text === 'string') NAMES.set(c, text);
      /* el aviso original de gol: se marca para no pintarlo (lo sustituye el cartel) */
      if (c && !c.isConnected && typeof text === 'string' && !(c.width === 160 && c.height === 34) && /^\s*(red|blue)\s*$|scores!/i.test(text)) GOALTXT.add(c);   /* "Red" y "Scores!" pueden ir por separado */
    } catch (e) {}
    return O.fillText.apply(this, arguments);
  };

  /* ---------- estado ---------- */
  let FRAME = 0, frameT = 0;
  const F = { seen: 0, used: new Set(), t: 0, cur: [], np: 0, ball: null, halo: null, haloT: 0, pend: null, last: null,
              pairs: [], pairsF: -1, pairsN: -1, afterBg: false, lineSS: null, bgFrame: -1 };
  const POSTS = new Map(), SEG = new Map(), NETC = new Map();
  const TR = [];
  let lastArc = null, rot = 0, bp = null;
  const P = { n: 0, m: null, x0: 0, y0: 0, x1: 0, y1: 0, fx: 0, fy: 0, lx: 0, ly: 0 };

  function tick() {
    const n = performance.now();
    const gapMode = n - frameT > 500;      /* si el rAF no nos avisa, usamos el hueco entre dibujos */
    if (F.seen !== FRAME || (gapMode && n - F.t > 6)) { judgeTouch(F.cur, F.ball, F.t); window.__kkFrame?.(F.cur, F.ball, F.t); F.seen = FRAME; F.cur = []; F.np = 0; F.ball = null; F.used.clear(); F.afterBg = false; }
    F.t = n;
  }
  function mineCheck(d) {
    return C.me.target === 'all' || isOwn(d);
  }
  function isOwn(d) {
    if (d.own) return true;
    return !!F.halo && performance.now() - F.haloT < 60 && Math.hypot(d.x - F.halo.x, d.y - F.halo.y) < 4 * d.s;
  }

  /* ---------- hooks de trazado ---------- */
  function addPt(ctx, x, y) {
    if (!P.m) { P.m = ctx.getTransform(); P.x0 = P.y0 = 1e9; P.x1 = P.y1 = -1e9; }
    if (P.n === 0) { P.fx = x; P.fy = y; }
    P.lx = x; P.ly = y;
    if (x < P.x0) P.x0 = x; if (x > P.x1) P.x1 = x;
    if (y < P.y0) P.y0 = y; if (y > P.y1) P.y1 = y;
    P.n++;
  }
  function noteLine(ctx, x, y) {
    if (!C || !C.enabled || !P.n || Math.hypot(x - P.lx, y - P.ly) < 150 || !isGame(ctx)) return;
    const b = F.next || (F.next = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
    b.x0 = Math.min(b.x0, x, P.lx); b.x1 = Math.max(b.x1, x, P.lx); b.y0 = Math.min(b.y0, y, P.ly); b.y1 = Math.max(b.y1, y, P.ly);
  }
  function hBegin() { lastArc = null; P.n = 0; P.m = null; F.pend = null; return O.beginPath.call(this); }
  function hMove(x, y) { try { addPt(this, x, y); } catch (e) {} return O.moveTo.apply(this, arguments); }
  function hLine(x, y) { try { noteLine(this, x, y); addPt(this, x, y); } catch (e) {} return O.lineTo.apply(this, arguments); }
  function hArcTo(x1, y1, x2, y2) { try { addPt(this, x1, y1); addPt(this, x2, y2); } catch (e) {} return O.arcTo.apply(this, arguments); }
  function hRect(x, y, w, h) { try { addPt(this, x, y); addPt(this, x + w, y + h); } catch (e) {} return O.rect.apply(this, arguments); }
  function hArc(x, y, r, s, e) {
    if (Math.abs(x) < 2 && Math.abs(y) < 2 && r >= 30 && r <= 300 && isGame(this)) F.circle = r;   /* circulo central del mapa */
    try { lastArc = { x, y, r, a0: s, a1: e, ccw: arguments[5], full: Math.abs((e || 0) - (s || 0)) > 6.2, m: this.getTransform() }; } catch (_) {}
    return O.arc.apply(this, arguments);
  }


  /* ---------- fill: reparto ---------- */
  function hFill() {
    const ctx = this, args = arguments;
    if (F.raw) return O.fill.apply(ctx, args);
    if (!C || !C.enabled || !isGame(ctx)) return O.fill.apply(ctx, args);
    try {
      const a = lastArc, pat = !!PAT && ctx.fillStyle instanceof PAT;
      if (a && a.full && a.m) {
        tick();
        if (pat) {                                        /* las chapas se rellenan con un patron */
          return fillPlayer(ctx, a, args);
        }
        const idx = F.np++;
        F.afterBg = false;
        if (idx === 0) return fillBall(ctx, a, args);      /* el primer disco no-jugador es la pelota */
        if (a.r <= 14) return fillPost(ctx, a, args);
      } else if (pat && P.m && P.n >= 6) {
        tick();
        const bw = P.x1 - P.x0;
        if (bw > 0 && bw <= 5000) { F.afterBg = true; F.lineSS = null; }
        if (C.fx.standsOn && bw > 0 && bw <= 5000) {
          ctx.save();
          try {
            let fx = C.fx;
            if (fx.stadiumLive) {
              /* peligro: 0 balón en el centro, 1 pegado a una portería */
              const mid = P.m.a * (P.x0 + bw / 2) + P.m.c * ((P.y0 + P.y1) / 2) + P.m.e;
              const danger = Math.min(1, Math.abs((F.sx ?? mid) - mid) / (Math.abs(P.m.a) * bw / 2 || 1));
              DS.dataset.pxDanger = danger.toFixed(2); DS.dataset.pxLiveAt = Date.now();
              fx = { ...fx, stadiumJump: true, excite: 0.2 + 2 * danger ** 3 };
            }
            ctx.setTransform(P.m); pxStands(ctx, P.x0, P.y0, bw, P.y1 - P.y0, fx);
          } finally { ctx.restore(); }
        }
        if (decor(C.field) && fillPitch(ctx) !== false) return;   /* cesped de dentro del campo */
      }
    } catch (e) { fail(e); }
    return O.fill.apply(ctx, args);
  }

  /* ================= PELOTA ================= */
  function ballTex(b) {
    if (b.mode === 'image') return IMG.ball;
    if (b.mode === 'gallery') return TEX['b:' + b.gallery];
    return null;
  }
  function dropShadow(ctx, a, k, color) {
    const off = a.r * (0.14 + 0.4 * k), al = 0.3 + 0.4 * k;
    const c = toRGB(color), cx = a.x + off * 0.45, cy = a.y + off, R = a.r * 1.2;
    withLocal(ctx, a, () => {
      const g = ctx.createRadialGradient(cx, cy, a.r * 0.55, cx, cy, R);
      g.addColorStop(0, rgba(c, al)); g.addColorStop(0.6, rgba(c, al * 0.75)); g.addColorStop(1, rgba(c, 0));
      const p = new Path2D(); p.arc(cx, cy, R, 0, 2 * Math.PI);
      ctx.fillStyle = g; fillP(ctx, p);
    });
  }
  function relief(ctx, a) {
    const g = ctx.createRadialGradient(a.x - a.r * 0.35, a.y - a.r * 0.4, a.r * 0.1, a.x, a.y, a.r);
    g.addColorStop(0, 'rgba(255,255,255,.38)'); g.addColorStop(0.55, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(0,0,0,.32)');
    const p = new Path2D(); p.arc(a.x, a.y, a.r, 0, 2 * Math.PI);
    ctx.fillStyle = g; fillP(ctx, p);
  }
  function drawTrail(ctx, a, b) {
    const last = TR[TR.length - 1];
    if (last && Math.hypot(last.x - a.x, last.y - a.y) > 90) TR.length = 0;      /* saque o teletransporte */
    TR.push({ x: a.x, y: a.y });
    while (TR.length > b.trailLen) TR.shift();
    const base = toRGB(b.mode === 'color' ? b.color : b.trailColor);
    withLocal(ctx, a, () => {
      for (let i = 0; i < TR.length - 1; i++) {
        const t = i / TR.length, p = TR[i], q = new Path2D();
        q.arc(p.x, p.y, a.r * (0.25 + 0.75 * t), 0, 2 * Math.PI);
        let col;
        if (b.trailStyle === 'fire') col = `hsla(${20 + 40 * t},100%,${45 + 15 * t}%,${0.1 + 0.4 * t})`;
        else if (b.trailStyle === 'rainbow') col = `hsla(${(t * 360 + performance.now() / 8) % 360},90%,60%,${0.1 + 0.4 * t})`;
        else if (b.trailStyle === 'ice') col = `hsla(${195 + 20 * t},90%,${70 + 15 * t}%,${0.1 + 0.4 * t})`;
        else col = rgba(base, 0.06 + 0.38 * t);
        ctx.fillStyle = col; fillP(ctx, q);
      }
    });
  }
  /* aura detras del disco; no toca el trazado actual del juego */
  function drawAura(ctx, a, id, k) {
    const au = C.aura, img = id && id !== 'none' && zkrAuraSprite(id);
    if (!img) return;
    const side = a.r * 5 * (au.size / 100) * (k || 1);
    ctx.save();
    try { ctx.setTransform(a.m); ctx.globalAlpha = au.alpha / 100; O.drawImage.call(ctx, img, a.x - side / 2, a.y - side / 2, side, side); }
    finally { ctx.restore(); }
  }
  /* ---------- punto del ultimo equipo que toco la pelota ---------- */
  let lastTouch = '';
  /* con extrapolation la pantalla va por delante: el toque se apunta cuando ocurre de verdad */
  const PEND = [];
  const lagMs = () => { try { return Math.max(0, Math.min(400, Number(localStorage.getItem('extrapolation')) || 0)); } catch (e) { return 0; } };
  function chapaColor(style) {
    if (!style || typeof style !== 'object') return '';
    if (style.__kkCol !== undefined) return style.__kkCol;
    try {
      const g = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
      g.canvas.width = g.canvas.height = 64; g.fillStyle = style; g.fillRect(0, 0, 64, 64);
      const seen = {};
      for (const [x, y] of [[10, 32], [54, 32], [32, 8], [32, 56], [16, 16], [48, 48]]) {
        const p = g.getImageData(x, y, 1, 1).data;
        if (p[3] > 200) { const c = 'rgb(' + p[0] + ',' + p[1] + ',' + p[2] + ')'; seen[c] = (seen[c] || 0) + 1; }
      }
      style.__kkCol = Object.keys(seen).sort((x, y) => seen[y] - seen[x])[0] || '';
    } catch (e) { style.__kkCol = ''; }
    return style.__kkCol;
  }
  /* se juzga cada fotograma ya completo (jugadores y balon del mismo instante) y en coordenadas del campo */
  let tPrev = null;
  function judgeTouch(players, ball, t) {
    if (!ball || ball.wx === undefined) return;
    let prev = tPrev;
    /* saque de centro: la pelota salta de golpe y se quita el punto */
    if (prev && Math.hypot(ball.wx - prev.bx, ball.wy - prev.by) > 120) { lastTouch = ''; prev = null; PEND.length = 0; DS.dataset.pxLastOwn = '0'; DS.dataset.kkLast = ''; }
    const dt = prev ? t - prev.t : 0, now = { t, bx: ball.wx, by: ball.wy, list: [] };
    let best = null, bestGap = 1e9, bestOwn = false, jolt = false;
    if (prev && dt > 0 && dt < 100) {
      now.bvx = (now.bx - prev.bx) * 16.7 / dt; now.bvy = (now.by - prev.by) * 16.7 / dt;
      if (prev.bvx !== undefined) jolt = Math.hypot(now.bvx - prev.bvx, now.bvy - prev.bvy) > 0.5 + Math.hypot(prev.bvx, prev.bvy) * 0.15;
    }
    for (const p of players) {
      if (!p.col) continue;
      const R = ball.r + p.r, x = ball.wx - p.wx, y = ball.wy - p.wy, gap = Math.hypot(x, y) - R;
      const q = { col: p.col, wx: p.wx, wy: p.wy, x, y, gap, vx: null, vy: null };
      /* estar cerca no basta: o se tocan de verdad, o la pelota cambia de golpe con el jugador a tiro */
      let score = gap <= 0.6 ? gap : null;
      let o = null, od = 40;
      if (prev && dt > 0 && dt < 100) for (const c of prev.list) { const d = Math.hypot(c.wx - p.wx, c.wy - p.wy); if (c.col === p.col && d < od) { o = c; od = d; } }
      if (o) {
        const dx = x - o.x, dy = y - o.y, len = dx * dx + dy * dy;
        /* roce entre dos fotogramas: punto mas cercano del recorrido */
        const u = len ? Math.max(0, Math.min(1, -(o.x * dx + o.y * dy) / len)) : 0;
        const near = Math.hypot(o.x + u * dx, o.y + u * dy) - R;
        const close = Math.min(gap, o.gap, near);
        if ((close <= 0.6 || (jolt && close <= 4.5)) && (score === null || close < score)) score = close;
        q.vx = dx * 16.7 / dt; q.vy = dy * 16.7 / dt;
        /* rebote: la pelota cambia de golpe alejandose de este jugador, aunque ya no se vea pegada */
        if (o.vx !== null) {
          const ax = q.vx - o.vx, ay = q.vy - o.vy, a = Math.hypot(ax, ay), dist = Math.hypot(o.x, o.y) || 1;
          const reach = Math.max(Math.hypot(o.vx, o.vy), Math.hypot(q.vx, q.vy)) * Math.max(1, dt / 16.7) + 4;
          if (a > 0.8 && (ax * o.x + ay * o.y) / (a * dist) > 0.8 && o.gap <= reach && score === null) score = 2;
        }
      }
      if (score !== null && score < bestGap) { best = p.col; bestGap = score; bestOwn = !!p.own; }
      now.list.push(q);
    }
    if (best) PEND.push({ at: t + lagMs(), col: best, own: bestOwn });
    while (PEND.length && PEND[0].at <= t) {
      const h = PEND.shift();
      lastTouch = DS.dataset.kkLast = h.col;
      DS.dataset.pxLastOwn = h.own ? '1' : '0'; DS.dataset.pxLastOwnAt = Date.now(); /* para celebrar solo tus goles */
    }
    tPrev = now;
  }
  function touchDot(ctx, a) {
    ctx.save();
    try {
      ctx.setTransform(a.m); ctx.shadowColor = 'transparent';
      const p = new Path2D(); p.arc(a.x, a.y, a.r * 0.42, 0, 2 * Math.PI);
      ctx.fillStyle = lastTouch; O.fill.call(ctx, p);
      ctx.lineWidth = a.r * 0.12; ctx.strokeStyle = '#fff'; strokeP(ctx, p);
    } finally { ctx.restore(); }
  }
  function fillBall(ctx, a, args) {
    paintBall(ctx, a, args);
    if (!C.ball.touchDot) return;
    if (lastTouch) touchDot(ctx, a);
  }
  function paintBall(ctx, a, args) {
    const w = Wm(a.m, a.x, a.y);
    if (bp) rot += ((w.x - bp.x) + (w.y - bp.y) * 0.5) / (a.r * w.s);
    bp = { x: w.x, y: w.y };
    F.ball = { x: w.x, y: w.y, s: w.s, r: a.r, wx: a.x, wy: a.y }; F.lb = F.ball; F.lbT = performance.now(); F.sx = a.m.a * a.x + a.m.c * a.y + a.m.e;
    S.ball++; F.pend = 'ball';
    if (C.replay.enabled) DS.dataset.zkrBall = Math.round(w.x) + ',' + Math.round(w.y);
    const b = C.ball;
    if (b.trail) drawTrail(ctx, a, b); else TR.length = 0;
    drawAura(ctx, a, C.aura.ball);
    if (b.relief) dropShadow(ctx, a, 0.45, '#000000');
    const tex = ballTex(b);
    if (b.mode === 'none' && !b.relief && b.glow <= 0) return O.fill.apply(ctx, args);
    ctx.save();
    try {
      if (b.glow > 0) { ctx.shadowColor = b.glowColor; ctx.shadowBlur = b.glow * w.s; }
      if (b.mode === 'color') { ctx.fillStyle = b.color; O.fill.apply(ctx, args); }
      else if (tex) {
        O.fill.apply(ctx, args);
        ctx.shadowColor = 'transparent';
        O.clip.call(ctx);
        ctx.setTransform(a.m); ctx.translate(a.x, a.y);
        if (b.roll) ctx.rotate(rot);
        O.drawImage.call(ctx, tex, -a.r, -a.r, 2 * a.r, 2 * a.r);
        ctx.rotate(-(b.roll ? rot : 0)); ctx.translate(-a.x, -a.y);
      } else O.fill.apply(ctx, args);
      if (b.relief) { ctx.shadowColor = 'transparent'; ctx.setTransform(a.m); relief(ctx, a); }
    } finally { ctx.restore(); }
  }

  /* ================= JUGADOR ================= */
  let SMP = null, sampT = 0;
  /* equipo de TU chapa, leido de su propio patron */
  function ownTeam(style) {
    if (style && style.__kkTeam) return (F.team = style.__kkTeam);
    try {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = style; g.fillRect(0, 0, 64, 64);
      let r = 0, b = 0;
      for (const [x, y] of [[10, 32], [54, 32], [32, 10], [32, 54]]) { const p = g.getImageData(x, y, 1, 1).data; r += p[0]; b += p[2]; }
      const t = r > b + 100 ? 'red' : b > r + 100 ? 'blue' : '';
      if (t) { F.team = t; if (typeof style === 'object') style.__kkTeam = t; }
    } catch (e) {}
    return F.team || 'red';
  }
  function sampleTeam(ctx) {
    const n = performance.now();
    if (n - sampT < 1500) return;
    sampT = n;
    try {
      if (!SMP) { SMP = document.createElement('canvas'); SMP.width = SMP.height = 64; }
      const g = SMP.getContext('2d', { willReadFrequently: true });
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 64, 64);
      g.fillStyle = ctx.fillStyle; g.fillRect(0, 0, 64, 64);
      let r = 0, b = 0, k = 0;
      for (const [px, py] of [[10, 32], [54, 32], [32, 10], [32, 54]]) { const d = g.getImageData(px, py, 1, 1).data; if (d[3] > 200) { r += d[0]; b += d[2]; k++; } }
      if (k) { r /= k; b /= k; S.team = r > b + 25 ? 'red' : b > r + 25 ? 'blue' : ''; DS.dataset.zkrTeam = S.team; }
    } catch (e) {}
  }

  function fxUnder(c, a, p, t) {
    const r = a.r, x = a.x, y = a.y, col = toRGB(p.fxColor);
    if (p.fx === 'slime') {
      const b = new Path2D(), n = 28;
      for (let i = 0; i <= n; i++) {
        const ang = i / n * 2 * Math.PI, rad = r * (1.16 + 0.09 * Math.sin(t * 3 + i * 1.3) + 0.05 * Math.sin(t * 5.2 + i * 0.7));
        const px = x + Math.cos(ang) * rad, py = y + Math.sin(ang) * rad;
        i ? b.lineTo(px, py) : b.moveTo(px, py);
      }
      b.closePath();
      c.fillStyle = rgba(col, 0.85); fillP(c, b); c.strokeStyle = mix(col, -0.45); c.lineWidth = 1.2; strokeP(c, b);
      for (let i = 0; i < 3; i++) {
        const ang = 1.2 + i * 0.45, ph = (t * 0.5 + i * 0.33) % 1, dy = r * (1.15 + ph * 0.5), dx = Math.cos(ang) * r * 1.0;
        const d = new Path2D(); d.arc(x + dx, y + dy, r * (0.17 - ph * 0.05), 0, 2 * Math.PI);
        c.fillStyle = rgba(col, 0.9 * (1 - ph * 0.6)); fillP(c, d);
      }
    } else if (p.fx === 'fire') {
      for (let i = 0; i < 9; i++) {
        const ang = i / 9 * 2 * Math.PI + Math.sin(t * 2 + i) * 0.15, tip = r * (1.55 + 0.4 * Math.sin(t * 9 + i * 2.1));
        const f = new Path2D();
        f.moveTo(x + Math.cos(ang - 0.28) * r * 0.9, y + Math.sin(ang - 0.28) * r * 0.9);
        f.quadraticCurveTo(x + Math.cos(ang - 0.1 + Math.sin(t * 7 + i) * 0.1) * r * 1.25, y + Math.sin(ang - 0.1) * r * 1.25, x + Math.cos(ang) * tip, y + Math.sin(ang) * tip);
        f.quadraticCurveTo(x + Math.cos(ang + 0.1) * r * 1.25, y + Math.sin(ang + 0.1) * r * 1.25, x + Math.cos(ang + 0.28) * r * 0.9, y + Math.sin(ang + 0.28) * r * 0.9);
        f.closePath();
        c.fillStyle = 'rgba(255,110,10,.75)'; fillP(c, f);
        c.save(); c.translate(x, y); c.scale(0.62, 0.62); c.translate(-x, -y); c.fillStyle = 'rgba(255,230,90,.8)'; fillP(c, f); c.restore();
      }
    } else if (p.fx === 'ice') {
      for (let i = 0; i < 8; i++) {
        const ang = i / 8 * 2 * Math.PI + 0.2, s = new Path2D();
        s.moveTo(x + Math.cos(ang - 0.17) * r * 0.9, y + Math.sin(ang - 0.17) * r * 0.9);
        s.lineTo(x + Math.cos(ang) * r * (1.45 + 0.1 * Math.sin(t * 3 + i)), y + Math.sin(ang) * r * (1.45 + 0.1 * Math.sin(t * 3 + i)));
        s.lineTo(x + Math.cos(ang + 0.17) * r * 0.9, y + Math.sin(ang + 0.17) * r * 0.9); s.closePath();
        c.fillStyle = 'rgba(190,235,255,.85)'; fillP(c, s); c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 0.8; strokeP(c, s);
      }
    } else if (p.fx === 'aura') {
      const k = 1 + 0.15 * Math.sin(t * 4), g = c.createRadialGradient(x, y, r * 0.7, x, y, r * 1.9 * k);
      g.addColorStop(0, rgba(col, 0.65)); g.addColorStop(1, rgba(col, 0));
      const q = new Path2D(); q.arc(x, y, r * 1.9 * k, 0, 2 * Math.PI); c.fillStyle = g; fillP(c, q);
    }
  }
  function fxOver(c, a, p, t) {
    const r = a.r, x = a.x, y = a.y, col = toRGB(p.fxColor);
    if (p.fx === 'slime') {
      const g = c.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.05, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(0.4, rgba(col, 0.18)); g.addColorStop(1, rgba(col, 0.3));
      const q = new Path2D(); q.arc(x, y, r, 0, 2 * Math.PI); c.fillStyle = g; fillP(c, q);
    } else if (p.fx === 'bubble') {
      const R = r * 1.28, g = c.createRadialGradient(x, y, r * 0.8, x, y, R);
      g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.7, 'rgba(255,130,220,.18)'); g.addColorStop(0.9, 'rgba(120,230,255,.32)'); g.addColorStop(1, 'rgba(255,255,255,.5)');
      const q = new Path2D(); q.arc(x, y, R, 0, 2 * Math.PI); c.fillStyle = g; fillP(c, q);
      c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = r * 0.07; strokeP(c, q);
      const h = new Path2D(); h.ellipse(x - R * 0.42, y - R * 0.5, R * 0.2, R * 0.11, -0.7, 0, 2 * Math.PI); c.fillStyle = 'rgba(255,255,255,.85)'; fillP(c, h);
      const h2 = new Path2D(); h2.arc(x + R * 0.45, y + R * 0.42, R * 0.07, 0, 2 * Math.PI); c.fillStyle = 'rgba(255,255,255,.6)'; fillP(c, h2);
    } else if (p.fx === 'ice') {
      const q = new Path2D(); q.arc(x, y, r, 0, 2 * Math.PI); c.fillStyle = 'rgba(170,220,255,.38)'; fillP(c, q);
      c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) fillP(c, zkStar(x + Math.cos(t * 1.3 + i * 2.1) * r * 0.6, y + Math.sin(t * 1.1 + i * 2.1) * r * 0.6, r * 0.2, r * 0.05, 4));
    } else if (p.fx === 'rainbow') {
      const g = c.createConicGradient(t * 2, x, y);
      ['#ff3b3b', '#ffb13b', '#f2ff3b', '#3bff6a', '#3bd0ff', '#6a3bff', '#ff3bd0', '#ff3b3b'].forEach((col2, i, arr) => g.addColorStop(i / (arr.length - 1), col2));
      const q = new Path2D(); q.arc(x, y, r * 1.08, 0, 2 * Math.PI); c.strokeStyle = g; c.lineWidth = r * 0.3; strokeP(c, q);
    } else if (p.fx === 'electric') {
      const seed = Math.floor(t * 14);
      for (let k = 0; k < 6; k++) {
        const ang = ((k * 1.047 + seed * 0.7) % 6.283), pth = new Path2D();
        pth.moveTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r);
        for (let s = 1; s <= 4; s++) {
          const rad = r * (1 + s * 0.2), off = Math.sin(seed * 12.9 + k * 7.1 + s * 3.7) * 0.28;
          pth.lineTo(x + Math.cos(ang + off) * rad, y + Math.sin(ang + off) * rad);
        }
        c.strokeStyle = 'rgba(0,200,255,.45)'; c.lineWidth = 3; c.lineJoin = 'round'; strokeP(c, pth);
        c.strokeStyle = '#e8ffff'; c.lineWidth = 1.1; strokeP(c, pth);
      }
    }
  }

  function darker(col, k) { return mix(toRGB(col), -k); }
  function drawHat(c, a, id, col) {
    const r = a.r, x = a.x, y = a.y, OL = 'rgba(0,0,0,.6)';
    const D = (p, f, s, lw) => { if (f) { c.fillStyle = f; fillP(c, p); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1.1; c.lineJoin = 'round'; strokeP(c, p); } };
    const rr = (px, py, w, h, rad) => { const p = new Path2D(); p.roundRect(px, py, w, h, rad); return p; };
    const dome = (cy, rad) => { const p = new Path2D(); p.moveTo(x - rad, cy); p.arc(x, cy, rad, Math.PI, 2 * Math.PI); p.closePath(); return p; };
    switch (id) {
      case 'beanie': D(dome(y - r * 0.5, r * 1.0), col, OL); D(rr(x - r * 1.06, y - r * 0.68, r * 2.12, r * 0.38, r * 0.14), mix(toRGB(col), 0.25), OL); D(zkCirc(x, y - r * 1.55, r * 0.27), '#ffffff', OL); break;
      case 'cap': { D(dome(y - r * 0.45, r * 0.95), col, OL); const v = new Path2D(); v.ellipse(x, y - r * 0.45, r * 1.2, r * 0.32, 0, 0, Math.PI); D(v, darker(col, 0.3), OL); D(zkCirc(x, y - r * 1.4, r * 0.1), darker(col, 0.3), OL); break; }
      case 'tophat': { const br = new Path2D(); br.ellipse(x, y - r * 0.7, r * 1.35, r * 0.32, 0, 0, 2 * Math.PI); D(br, '#1d1d1d', OL); D(rr(x - r * 0.72, y - r * 1.95, r * 1.44, r * 1.3, r * 0.08), '#1d1d1d', OL); D(rr(x - r * 0.72, y - r * 1.0, r * 1.44, r * 0.26, 0), col, OL); break; }
      case 'crown': { const p = new Path2D(); p.moveTo(x - r * 0.9, y - r * 0.6); p.lineTo(x - r * 0.9, y - r * 1.5); p.lineTo(x - r * 0.45, y - r * 1.05); p.lineTo(x, y - r * 1.7); p.lineTo(x + r * 0.45, y - r * 1.05); p.lineTo(x + r * 0.9, y - r * 1.5); p.lineTo(x + r * 0.9, y - r * 0.6); p.closePath(); D(p, '#ffd23f', '#8a5a00', 1.3); [-0.9, 0, 0.9].forEach((k) => D(zkCirc(x + k * r, y - r * (k === 0 ? 1.7 : 1.5), r * 0.11), '#e53935', null)); D(zkCirc(x, y - r * 0.85, r * 0.12), '#42a5f5', null); break; }
      case 'santa': { const p = new Path2D(); p.moveTo(x - r * 1.0, y - r * 0.5); p.quadraticCurveTo(x - r * 0.6, y - r * 1.9, x + r * 0.75, y - r * 1.55); p.lineTo(x + r * 1.0, y - r * 0.5); p.closePath(); D(p, '#d32f2f', OL); D(rr(x - r * 1.08, y - r * 0.72, r * 2.16, r * 0.4, r * 0.2), '#ffffff', OL); D(zkCirc(x + r * 0.78, y - r * 1.55, r * 0.26), '#ffffff', OL); break; }
      case 'elf': { const p = new Path2D(); p.moveTo(x - r * 1.0, y - r * 0.5); p.lineTo(x - r * 0.2, y - r * 2.05); p.lineTo(x + r * 1.0, y - r * 0.5); p.closePath(); D(p, '#2e9e4a', OL); D(rr(x - r * 1.04, y - r * 0.72, r * 2.08, r * 0.3, r * 0.1), '#ffd23f', OL); D(zkCirc(x - r * 0.2, y - r * 2.05, r * 0.2), '#ffd23f', OL); break; }
      case 'antlers': for (const s of [-1, 1]) { const p = new Path2D(); p.moveTo(x + s * r * 0.55, y - r * 0.85); p.lineTo(x + s * r * 1.0, y - r * 1.6); p.moveTo(x + s * r * 0.8, y - r * 1.25); p.lineTo(x + s * r * 1.45, y - r * 1.35); p.moveTo(x + s * r * 0.95, y - r * 1.5); p.lineTo(x + s * r * 0.8, y - r * 2.0); c.lineCap = 'round'; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = r * 0.36; strokeP(c, p); c.strokeStyle = '#8d5a2b'; c.lineWidth = r * 0.24; strokeP(c, p); } break;
      case 'catears': for (const s of [-1, 1]) { const p = new Path2D(); p.moveTo(x + s * r * 0.15, y - r * 0.9); p.lineTo(x + s * r * 0.55, y - r * 1.75); p.lineTo(x + s * r * 1.0, y - r * 0.75); p.closePath(); D(p, col, OL); const q = new Path2D(); q.moveTo(x + s * r * 0.35, y - r * 0.9); q.lineTo(x + s * r * 0.58, y - r * 1.4); q.lineTo(x + s * r * 0.82, y - r * 0.85); q.closePath(); D(q, '#ffb3c7', null); } break;
      case 'bunny': for (const s of [-1, 1]) { const p = new Path2D(); p.ellipse(x + s * r * 0.45, y - r * 1.6, r * 0.28, r * 0.9, s * 0.18, 0, 2 * Math.PI); D(p, col, OL); const q = new Path2D(); q.ellipse(x + s * r * 0.45, y - r * 1.6, r * 0.14, r * 0.65, s * 0.18, 0, 2 * Math.PI); D(q, '#ffb3c7', null); } break;
      case 'ahoge': { const p = new Path2D(); p.moveTo(x, y - r * 0.95); p.bezierCurveTo(x - r * 0.2, y - r * 1.6, x + r * 0.7, y - r * 1.9, x + r * 0.45, y - r * 1.45); p.bezierCurveTo(x + r * 0.3, y - r * 1.2, x + r * 0.05, y - r * 1.4, x + r * 0.25, y - r * 1.55); c.lineCap = 'round'; c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = r * 0.3; strokeP(c, p); c.strokeStyle = col; c.lineWidth = r * 0.18; strokeP(c, p); break; }
    }
  }
  function drawGlasses(c, a, id, col) {
    const r = a.r, x = a.x, y = a.y, gy = y - r * 0.05, gx = r * 0.42, gr = r * 0.32;
    const D = (p, f, s, lw) => { if (f) { c.fillStyle = f; fillP(c, p); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1.4; c.lineJoin = 'round'; strokeP(c, p); } };
    const bridge = () => { const b = new Path2D(); b.moveTo(x - gx + gr * 0.9, gy); b.lineTo(x + gx - gr * 0.9, gy); c.lineCap = 'round'; c.strokeStyle = col; c.lineWidth = 1.5; strokeP(c, b); };
    const two = (mk) => { for (const s of [-1, 1]) mk(x + s * gx, s); };
    switch (id) {
      case 'round': two((cx) => D(zkCirc(cx, gy, gr), 'rgba(255,255,255,.25)', col, 1.6)); bridge(); break;
      case 'square': two((cx) => { const p = new Path2D(); p.roundRect(cx - gr, gy - gr * 0.8, gr * 2, gr * 1.6, gr * 0.3); D(p, 'rgba(255,255,255,.25)', col, 1.6); }); bridge(); break;
      case 'sun': two((cx) => { const p = new Path2D(); p.roundRect(cx - gr, gy - gr * 0.8, gr * 2, gr * 1.6, gr * 0.3); D(p, col, col, 1.2); D(zkLineP(cx - gr * 0.5, gy - gr * 0.4, cx - gr * 0.1, gy - gr * 0.5), null, 'rgba(255,255,255,.5)', 1.2); }); bridge(); break;
      case 'aviator': two((cx, s) => { const p = new Path2D(); p.moveTo(cx - gr, gy - gr * 0.7); p.lineTo(cx + gr, gy - gr * 0.7); p.quadraticCurveTo(cx + gr, gy + gr * 1.1, cx, gy + gr * 1.1); p.quadraticCurveTo(cx - gr, gy + gr * 1.1, cx - gr, gy - gr * 0.7); const g = c.createLinearGradient(0, gy - gr, 0, gy + gr); g.addColorStop(0, 'rgba(30,30,30,.85)'); g.addColorStop(1, 'rgba(120,120,120,.45)'); D(p, g, '#d8b24a', 1.5); }); bridge(); break;
      case 'xmas-star': two((cx) => D(zkStar(cx, gy, gr * 1.3, gr * 0.6, 5), 'rgba(210,30,40,.6)', '#ffd23f', 1.5)); bridge(); break;
      case 'xmas-snow': two((cx, s) => { D(zkCirc(cx, gy, gr), s < 0 ? 'rgba(210,30,40,.6)' : 'rgba(40,160,70,.6)', '#ffffff', 1.8); c.fillStyle = '#fff'; fillP(c, zkCirc(cx - gr * 0.3, gy - gr * 0.3, gr * 0.12)); fillP(c, zkCirc(cx + gr * 0.25, gy + gr * 0.2, gr * 0.09)); }); bridge(); break;
      case 'anime-heart': two((cx) => { D(zkHeart(cx, gy + gr * 0.1, gr * 1.15), 'rgba(255,120,170,.5)', col, 1.6); c.fillStyle = 'rgba(255,255,255,.9)'; fillP(c, zkCirc(cx - gr * 0.35, gy - gr * 0.3, gr * 0.15)); }); bridge(); break;
      case 'anime-kawaii': two((cx) => { D(zkCirc(cx, gy, gr * 1.2), 'rgba(255,255,255,.2)', col, 2); c.fillStyle = '#fff'; fillP(c, zkCirc(cx - gr * 0.4, gy - gr * 0.4, gr * 0.28)); fillP(c, zkCirc(cx + gr * 0.35, gy + gr * 0.35, gr * 0.14)); }); bridge(); break;
    }
  }
  function zkLineP(x0, y0, x1, y1) { const p = new Path2D(); p.moveTo(x0, y0); p.lineTo(x1, y1); return p; }

  function drawText(ctx, a, p) {
    if (!p.text) return;
    const chars = [...p.text], n = chars.length, t = performance.now() / 1000, fam = fontFamily();
    const size = a.r * 1.1 * (p.textSize / 100) * (n > 2 ? 2 / n : n === 2 ? 0.85 : 1);
    ctx.font = 'bold ' + size + 'px ' + (fam || 'Arial, sans-serif');
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const ws = chars.map((c) => ctx.measureText(c).width), tot = ws.reduce((q, c) => q + c, 0);
    let cx = a.x - tot / 2;
    if (p.textAnim === 'pulse') { const k = 1 + 0.18 * Math.sin(t * 5); ctx.translate(a.x, a.y); ctx.scale(k, k); ctx.translate(-a.x, -a.y); }
    if (p.textAnim === 'spin') { ctx.translate(a.x, a.y); ctx.rotate(t * 3); ctx.translate(-a.x, -a.y); }
    ctx.lineWidth = size * 0.1; ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineJoin = 'round';
    chars.forEach((ch, i) => {
      let dy = 0; ctx.globalAlpha = 1; ctx.fillStyle = p.textColor;
      if (p.textAnim === 'wave') dy = Math.sin(t * 6 + i * 1.1) * a.r * 0.18;
      if (p.textAnim === 'rainbow') ctx.fillStyle = 'hsl(' + ((t * 140 + i * 55) % 360) + ',90%,60%)';
      if (p.textAnim === 'blink') ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 6);
      ctx.strokeText(ch, cx, a.y + dy + size * 0.05);
      O.fillText.call(ctx, ch, cx, a.y + dy + size * 0.05);
      cx += ws[i];
    });
  }

  /* rellena el disco agrandado/reducido conservando el patron (color, avatar) del juego */
  function fillScaled(ctx, a, k) {
    const m = ctx.getTransform(), inv = m.inverse();
    const big = a.m.translate(a.x, a.y).scale(k).translate(-a.x, -a.y).multiply(a.m.inverse()).multiply(m);
    const c = new Path2D(); c.arc(a.x, a.y, a.r, 0, 2 * Math.PI);
    const p = new Path2D(); p.addPath(c, inv.multiply(a.m));
    ctx.save();
    try { ctx.setTransform(big); fillP(ctx, p); } finally { ctx.restore(); }
  }
  /* borde del disco escalado: el trazo actual del canvas no se puede reescalar */
  function strokeScaled(ctx, e) {
    const a = e.a, c = new Path2D(); c.arc(a.x, a.y, a.r, 0, 2 * Math.PI);
    ctx.save();
    try { ctx.setTransform(a.m.translate(a.x, a.y).scale(e.k).translate(-a.x, -a.y)); strokeP(ctx, c); } finally { ctx.restore(); }
  }
  /* misiones: cuenta tus toques y los tiros que cortas hacia tu campo */
  let prevBall = null, vx = 0, touching = false, lastSave = 0;
  function track(ctx, d) {
    sampleTeam(ctx);
    const now = performance.now(), b = F.ball || (now - F.lbT < 150 ? F.lb : null); /* vale el balón del fotograma anterior */
    DS.dataset.pxMineAt = Date.now(); if (!b) return;
    DS.dataset.pxBallAt = Date.now();
    /* posición en pantalla para los efectos de entrada y gol (efectos.js) */
    if (ctx.canvas.getBoundingClientRect) {
      const box = ctx.canvas.getBoundingClientRect(), kx = box.width / ctx.canvas.width, ky = box.height / ctx.canvas.height;
      const at = (o) => JSON.stringify({ x: Math.round(box.left + o.x * kx), y: Math.round(box.top + o.y * ky), t: Date.now() });
      DS.dataset.kkMe = at(d); DS.dataset.kkBall = at(b);
    }
    if (prevBall && now - prevBall.t > 30) { vx = (b.x - prevBall.x) / b.s / ((now - prevBall.t) / 1000); prevBall = null; }
    if (!prevBall) prevBall = { x: b.x, t: now };
    const near = Math.hypot(b.x - d.x, b.y - d.y) < d.rr + b.r * b.s + 4 * d.s;
    if (near && !touching) {
      DS.dataset.pxTouches = (+DS.dataset.pxTouches || 0) + 1;
      const incoming = S.team === 'red' ? vx < -200 : S.team === 'blue' ? vx > 200 : false;
      if (incoming && now - lastSave > 3000) { lastSave = now; DS.dataset.pxSaves = (+DS.dataset.pxSaves || 0) + 1; }
    }
    if (near) DS.dataset.pxLast = Date.now();
    touching = near;
  }
  /* ---- celebraciones de la chapa: [id, nombre, grito, color] ---- */
  const CELS = [['siu', 'El SIUUU', 'SIUUUU!', '#ffd23f'], ['messi', 'La de Messi', 'AL CIELO', '#38bdf8'], ['mbappe', 'La de Mbappé', 'BRAZOS CRUZADOS', '#6366f1'],
    ['bellingham', 'La de Bellingham', 'AQUÍ ESTOY', '#ffffff'], ['haaland', 'El zen de Haaland', 'OMMM', '#a3e635'], ['dybala', 'La máscara de Dybala', 'JOYA', '#f472b6'],
    ['sesenta', 'El 67', 'SIX SEVEN!', '#facc15'], ['energia', 'Onda de energía', 'HAAAA!', '#22d3ee'], ['aura', 'Aura dorada', 'MODO DIOS', '#fde047'], ['clones', 'Clones ninja', 'POOF!', '#fb923c'],
    ['goma', 'Puños de goma', 'ORA ORA!', '#ef4444'], ['dominio', 'Expansión de dominio', 'DOMINIO', '#a855f7'], ['rayo', 'El rayo', 'ZAAAS!', '#93c5fd'], ['griddy', 'El griddy', 'GRIDDY', '#4ade80'],
    ['robot', 'El robot', 'BIP BOP', '#94a3b8'], ['rey', 'El rey', 'SOY EL REY', '#f59e0b'], ['corazon', 'Corazón', 'TE QUIERO', '#f43f5e'], ['siesta', 'La siesta', 'ZZZ...', '#a78bfa'], ['peonza', 'La peonza', 'WOOO!', '#2dd4bf'], ['gusano', 'El gusano', 'OLÉ!', '#fb923c'], ['camiseta', 'Fuera camiseta', 'GOLAZO!', '#f87171']];
  function celMove(id, p) { /* p va de 0 a 1; y en radios, giro en grados */
    const w = Math.sin(p * Math.PI * 6), up = Math.sin(Math.min(1, p / 0.6) * Math.PI), m = { y: 0, rot: 0, sx: 1, sy: 1 };
    if (id === 'siu') { m.y = -3 * up; m.rot = 360 * Math.min(1, p / 0.6); if (p > 0.6) { m.sx = 1.5; m.sy = 1.2; } }
    else if (id === 'messi') { m.y = -1.2 * up; m.sx = m.sy = 1 + 0.3 * up; }
    else if (id === 'mbappe') { m.rot = p < 0.3 ? -40 + 133 * p : 0; m.sx = m.sy = 1.3; }
    else if (id === 'bellingham') { m.sx = 1 + 0.9 * Math.min(1, p * 4); m.sy = 1.2; }
    else if (id === 'haaland') { m.y = -1.5 - 0.3 * w; }
    else if (id === 'dybala') { m.rot = 12 * w; m.sx = m.sy = 1.3; }
    else if (id === 'corazon') { m.sx = m.sy = 1.2 + 0.35 * Math.abs(w); }
    else if (id === 'siesta') { m.rot = 90 * Math.min(1, p * 3); m.sy = 1 + 0.08 * w; }
    else if (id === 'peonza') { m.rot = 1800 * p; m.sx = m.sy = 1.1 + 0.3 * up; }
    else if (id === 'sesenta') { m.rot = 8 * w; m.y = -0.3 * Math.abs(w); m.sx = m.sy = 1.2; }
    else if (id === 'energia') { m.sx = m.sy = p < 0.55 ? 1 + 0.06 * Math.sin(p * 90) : 1.35; }
    else if (id === 'aura') { m.y = -0.8 * up; m.sx = m.sy = 1.3 + 0.08 * Math.sin(p * 70); }
    else if (id === 'clones') { m.sx = m.sy = p < 0.15 ? 0.6 : 1.15; }
    else if (id === 'goma') { m.rot = 10 * w; m.sx = m.sy = 1.2; }
    else if (id === 'dominio') { m.sx = m.sy = 1.25; }
    else if (id === 'rayo') { m.rot = 14 * Math.sin(p * 80); m.sx = m.sy = 1.2; }
    else if (id === 'griddy') { m.y = -0.7 * Math.abs(w); m.rot = 18 * w; }
    else if (id === 'robot') { m.rot = 20 * Math.round(w); }
    else if (id === 'rey') { m.sx = m.sy = 1.35; }
    else { m.sx = 1 + 0.6 * w; m.sy = 1 - 0.4 * w; m.y = -0.6 * Math.abs(w); }
    return m;
  }
  function celArms(ctx, x, y, r, id, p) { /* manos de cada celebración, en radios desde el centro: [izqX, izqY, derX, derY] */
    const w = Math.sin(p * Math.PI * 6), k = Math.min(1, p * 4);
    const h = id === 'sesenta' ? [-1.9, -0.4 + w, 1.9, -0.4 - w] : id === 'energia' ? (p < 0.55 ? [0.9, 0.5, 1.5, 0.9] : [1.9, -0.3, 2.3, 0.3]) : id === 'aura' ? [-1.8, 1, 1.8, 1]
      : id === 'clones' || id === 'dominio' ? [-0.15, 0.9, 0.15, 0.5] : id === 'goma' ? [-1.5 - 3.5 * Math.max(0, w), -0.2, 1.5 + 3.5 * Math.max(0, -w), -0.2] : id === 'rayo' ? [-1.9, 0.8, 1.2, -2.9]
      : id === 'griddy' ? [-1.2, -1 - w, 1.2, -1 + w] : id === 'robot' ? [-2, Math.round(w) * 1.2, 2, -Math.round(w) * 1.2] : id === 'rey' ? [-2, 0.6, 2, 0.6]
      : id === 'siu' ? (p < 0.6 ? [-1.2, -2.3, 1.2, -2.3] : [-2.3, 1.4, 2.3, 1.4]) : id === 'messi' ? [-0.8, -2.8, 0.8, -2.8]
      : id === 'mbappe' ? [1.1, 1.5, -1.1, 1.5] : id === 'bellingham' ? [-1 - 2 * k, -0.3, 1 + 2 * k, -0.3] : id === 'haaland' ? [-1.9, 1.2, 1.9, 1.2]
      : id === 'dybala' ? [-0.3, -1.3, 2.1, 0.8] : id === 'corazon' ? [-0.15, -2.1, 0.15, -2.1] : id === 'siesta' ? [-1.8, -0.9, -1.5, -1.4]
      : id === 'peonza' ? [-2.6, 0, 2.6, 0] : id === 'camiseta' ? [-2.1, -0.6 + w * 0.5, 0.9, -2.7] : [-2.2, w, 2.2, -w];
    ctx.lineCap = 'round';
    [-1, 1].forEach((side, i) => {
      const hx = x + h[i * 2] * r, hy = y + h[i * 2 + 1] * r, sx = x + side * 0.7 * r, ex = (sx + hx) / 2 + side * r * 0.9, ey = (y + hy) / 2;
      [['#000', 0.55], ['#e8b48c', 0.36]].forEach(([color, width]) => {
        ctx.strokeStyle = color; ctx.lineWidth = r * width; ctx.beginPath(); ctx.moveTo(sx, y); ctx.quadraticCurveTo(ex, ey, hx, hy); ctx.stroke();
        ctx.fillStyle = color; ctx.beginPath(); ctx.arc(hx, hy, r * width * 0.65, 0, 6.3); ctx.fill();
      });
    });
  }
  function celExtras(ctx, x, y, r, id, p, shirt) { /* ondas, confeti, brazos y grito */
    const c = CELS.find((v) => v[0] === id), put = O.fillText, m = celMove(id, p), cy = y + m.y * r;
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
    ctx.strokeStyle = c[3]; ctx.lineWidth = r * 0.18;
    for (let i = 0; i < 3; i++) { const q = (p * 3 + i / 3) % 1; ctx.globalAlpha = 1 - q; ctx.beginPath(); ctx.arc(x, y, r * (1.2 + q * 1.3), 0, 6.3); ctx.stroke(); }
    ctx.globalAlpha = Math.min(1, (1 - p) * 4); ctx.fillStyle = c[3];
    for (let i = 0; i < 14; i++) { const a = i * 0.45 + p * 3, d = r * (1.3 + p * 1.2 + (i % 3) * 0.3); ctx.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, r * 0.16, r * 0.16); }
    const orb = (ox, oy, rad, col) => { const gr = ctx.createRadialGradient(ox, oy, 0, ox, oy, rad); gr.addColorStop(0, '#fff'); gr.addColorStop(0.4, col); gr.addColorStop(1, col + '00'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(ox, oy, rad, 0, 6.3); ctx.fill(); };
    ctx.save(); ctx.globalAlpha = Math.min(1, (1 - p) * 4);
    if (id === 'sesenta') { ctx.font = `900 ${r * 1.7}px 'Arial Black',Arial`; ctx.fillStyle = '#fff'; ctx.strokeStyle = '#000'; ctx.lineWidth = r * 0.25; const b = Math.sin(p * Math.PI * 6) * r;
      [['6', -2.5, b], ['7', 2.5, -b]].forEach(([t, dx, dy]) => { ctx.strokeText(t, x + dx * r, cy - r * 1.7 + dy); put.call(ctx, t, x + dx * r, cy - r * 1.7 + dy); }); }
    else if (id === 'energia') { if (p < 0.55) orb(x + 1.7 * r, cy + 0.6 * r, r * (0.4 + 2 * p), '#22d3ee'); else { const len = r * 9 * Math.min(1, (p - 0.55) * 6); ctx.lineCap = 'round'; [[1.5, '#22d3ee88'], [0.9, '#67e8f9'], [0.4, '#ffffff']].forEach(([wd, col]) => { ctx.strokeStyle = col; ctx.lineWidth = r * wd; ctx.beginPath(); ctx.moveTo(x + 2.2 * r, cy); ctx.lineTo(x + 2.2 * r + len, cy); ctx.stroke(); }); orb(x + 2.2 * r, cy, r * 1.4, '#22d3ee'); } }
    else if (id === 'aura' || id === 'rey') { ctx.fillStyle = id === 'aura' ? '#fde047aa' : '#f59e0b55';
      for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, q = 1.25 + 0.9 * Math.abs(Math.sin(p * 40 + i * 2)); ctx.beginPath(); ctx.moveTo(x + Math.cos(a - 0.17) * r * 1.15, cy + Math.sin(a - 0.17) * r * 1.15); ctx.lineTo(x + Math.cos(a) * r * (q + 0.5), cy + Math.sin(a) * r * (q + 0.5) - r * 0.6); ctx.lineTo(x + Math.cos(a + 0.17) * r * 1.15, cy + Math.sin(a + 0.17) * r * 1.15); ctx.fill(); }
      if (id === 'rey') { const top = cy - r * (1.1 + 4 * Math.max(0, 0.3 - p)); ctx.fillStyle = '#ffcc2f'; ctx.strokeStyle = '#000'; ctx.lineWidth = r * 0.12; ctx.beginPath(); [[-0.8, 0], [-1, -1.1], [-0.4, -0.6], [0, -1.4], [0.4, -0.6], [1, -1.1], [0.8, 0]].forEach(([u, v]) => ctx.lineTo(x + u * r, top + v * r)); ctx.closePath(); ctx.fill(); ctx.stroke(); } }
    else if (id === 'clones') { const k = Math.min(1, p * 4); [-3.2, -1.8, 1.8, 3.2].forEach((dx) => { ctx.fillStyle = shirt || '#e56e56'; ctx.strokeStyle = '#000'; ctx.lineWidth = r * 0.14; ctx.beginPath(); ctx.arc(x + dx * r * k, cy + (Math.abs(dx) > 2 ? 0.8 : -0.2) * r, r * 0.8, 0, 6.3); ctx.fill(); ctx.stroke(); });
      if (p < 0.3) for (let i = 0; i < 9; i++) orb(x + Math.cos(i * 2.1) * r * 2.6 * k, cy + Math.sin(i * 1.7) * r, r * 1.2, '#cbd5e1'); }
    else if (id === 'dominio') { const R = r * 4.6 * Math.min(1, p * 3); ctx.fillStyle = '#3b076455'; ctx.strokeStyle = '#a855f7'; ctx.lineWidth = r * 0.2; ctx.beginPath(); ctx.arc(x, cy, R, 0, 6.3); ctx.fill(); ctx.stroke();
      ctx.lineWidth = r * 0.07; for (let i = 0; i < 18; i++) { const a = i * 0.35 + p * 2; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * R * 0.55, cy + Math.sin(a) * R * 0.55); ctx.lineTo(x + Math.cos(a) * R, cy + Math.sin(a) * R); ctx.stroke(); } }
    else if (id === 'rayo') { if (Math.sin(p * 60) > -0.3) { ctx.lineJoin = 'miter'; [['#93c5fd', 0.45], ['#ffffff', 0.18]].forEach(([col, wd]) => { ctx.strokeStyle = col; ctx.lineWidth = r * wd; ctx.beginPath(); ctx.moveTo(x + 0.4 * r, cy - 6 * r); [[1.6, -4.6], [0.5, -4], [1.5, -3], [1.2, -2.9]].forEach(([u, v]) => ctx.lineTo(x + u * r, cy + v * r)); ctx.stroke(); }); orb(x + 1.2 * r, cy - 2.9 * r, r, '#93c5fd'); } }
    ctx.restore();
    celArms(ctx, x, cy, r, id, p);
    if (id === 'camiseta') { /* la camiseta girando sobre la cabeza */
      ctx.save(); ctx.translate(x + 0.9 * r, cy - 2.7 * r); ctx.rotate(p * 30);
      ctx.fillStyle = shirt || '#e56e56'; ctx.strokeStyle = '#000'; ctx.lineWidth = r * 0.12; ctx.beginPath();
      [[-0.4, 0], [0.4, 0], [1.2, 0.5], [0.9, 1], [0.6, 0.8], [0.6, 2], [-0.6, 2], [-0.6, 0.8], [-0.9, 1], [-1.2, 0.5]].forEach(([u, v]) => ctx.lineTo(u * r, v * r));
      ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  function fillPlayer(ctx, a, args) {
    const w = Wm(a.m, a.x, a.y);
    const d = { x: w.x, y: w.y, s: w.s, rr: a.r * w.s, mine: false };
    F.cur.push(d); S.player++; F.afterBg = false;
    Object.assign(d, { wx: a.x, wy: a.y, r: a.r, col: chapaColor(ctx.fillStyle) });
    if (isOwn(d)) { d.own = true; F.ownPat = ctx.fillStyle; } else if (F.ownPat && ctx.fillStyle === F.ownPat) d.own = true;
    d.mine = mineCheck(d);
    if (C.extra.missions !== false && isOwn(d)) track(ctx, d);
    F.last = d; F.pend = d.mine ? 'mine' : 'player';
    if (C.aura.all || isOwn(d)) drawAura(ctx, a, C.aura.player, C.player.d3 && C.player.d3.on ? C.player.d3.size / 100 : 1);
    if (!d.mine) return O.fill.apply(ctx, args);
    S.mine++;
    sampleTeam(ctx);
    const cel = DS.dataset.pxCel, cp = (Date.now() - (+DS.dataset.pxCelAt || 0)) / 3000;
    if (cel && !C.fx?.focus && cp >= 0 && cp < 1 && isOwn(d) && CELS.some((v) => v[0] === cel)) {
      const m = celMove(cel, cp), base = a, big = 1, pend = F.pend;
      const fillMap = base.m.inverse().multiply(ctx.getTransform()); /* cómo coloca el juego el dibujo dentro del disco */
      ctx.save(); ctx.setTransform(base.m); F.raw = true; /* brazos y ondas sin pasar por los ganchos */
      try { celExtras(ctx, base.x, base.y, base.r * big, cel, cp, S.team === 'blue' ? '#5689e5' : '#e56e56'); } finally { F.raw = false; ctx.restore(); }
      a = { x: base.x, y: base.y, r: base.r, m: base.m.translate(base.x, base.y + m.y * base.r * big).rotate(m.rot).scale(1 + (m.sx - 1) * 0.35, 1 + (m.sy - 1) * 0.35).translate(-base.x, -base.y) };
      ctx.setTransform(a.m); ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 2 * Math.PI);
      ctx.setTransform(a.m.multiply(fillMap)); F.pend = pend;
      if (cel === 'camiseta') { ctx.fillStyle = '#e8b48c'; return O.fill.apply(ctx, args); } /* sin camiseta */
    }
    const p = C.player;
    const d3 = p.d3 && p.d3.on ? p.d3 : null;
    const gear = isOwn(d) ? C.gear : { head: 'none', face: 'none', back: 'none', extra: 'none' }, worn = ['back', 'head', 'face', 'extra', 'kit', 'kitBlue'].some((k) => gear[k] && gear[k] !== 'none');
    if (!p.enabled && !d3 && !worn) return O.fill.apply(ctx, args);
    /* accesorios: la imagen mide 5,12 radios y va centrada en el disco */
    const put = (slot) => { if (gear[slot] !== 'none') O.drawImage.call(ctx, zkrGearTex(slot, gear[slot]), a.x - a.r * 2.56, a.y - a.r * 2.56, a.r * 5.12, a.r * 5.12); };
    const team = isOwn(d) ? ownTeam(ctx.fillStyle) : '', kitId = team === 'blue' ? gear.kitBlue : gear.kit, num = (ctx.fillStyle && ctx.fillStyle.__kkTxt) || zkrDorsal();
    const putKit = () => { const tex = kitId && kitId !== 'none' && zkrKitTex(kitId, num, team, gear.kitName); if (tex) { const k = a.r * tex.kkScale; O.drawImage.call(ctx, tex, a.x - k, a.y - k, k * 2, k * 2); } };
    const t = performance.now() / 1000;
    /* Disco 3D: el tamano es solo visual; todo lo demas se dibuja ya escalado */
    const k = d3 ? d3.size / 100 : 1, base = a;
    if (k !== 1) a = { x: a.x, y: a.y, r: a.r, m: a.m.translate(a.x, a.y).scale(k).translate(-a.x, -a.y) };
    if (d3) withLocal(ctx, a, () => zkr3dShadow(ctx, a.x, a.y, a.r, d3.shadow, fillP));
    if (p.enabled) {
      if (!d3 && p.shadow > 0) dropShadow(ctx, a, p.shadow / 30, p.shadowColor);
      if (p.fx !== 'none') withLocal(ctx, a, () => fxUnder(ctx, a, p, t));
    }
    withLocal(ctx, a, () => put('back'));
    if (k !== 1) { fillScaled(ctx, base, k); F.edge = { a: base, k }; }
    else O.fill.apply(ctx, args);
    withLocal(ctx, a, () => {
      if (p.enabled) {
        if (p.mode === 'image' && IMG.player) {
          ctx.save();
          const cl = new Path2D(); cl.arc(a.x, a.y, a.r, 0, 2 * Math.PI); ctx.clip(cl);
          O.drawImage.call(ctx, IMG.player, a.x - a.r, a.y - a.r, 2 * a.r, 2 * a.r);
          ctx.restore();
        }
        putKit();
        if (p.relief && !d3) relief(ctx, a);
        if (d3) zkr3dVolume(ctx, a.x, a.y, a.r, d3.volume, fillP);
        if (p.fx !== 'none') fxOver(ctx, a, p, t);
        if (p.mode === 'text') { ctx.save(); try { drawText(ctx, a, p); } finally { ctx.restore(); } }
        if (p.glasses !== 'none' && gear.face === 'none') drawGlasses(ctx, a, p.glasses, p.glassesColor);
        if (p.hat !== 'none' && gear.head === 'none') drawHat(ctx, a, p.hat, p.hatColor);
      } else { putKit(); if (d3) zkr3dVolume(ctx, a.x, a.y, a.r, d3.volume, fillP); }
      put('face'); put('extra'); put('head');
    });
  }

  /* ================= PORTERIAS ================= */
  const ZONES = new Map();   /* donde hay una porteria nueva: ahi no se dibuja la del mapa */
  function isOldNet() {
    const g = C.goals, a = lastArc;
    if (g.style !== 'custom' || !g.net || !ZONES.size || (a && a.full)) return false;
    const pts = [];
    if (P.n) pts.push([P.x0, P.y0], [P.x1, P.y1]);
    if (a) {
      let d = a.a1 - a.a0;
      if (a.ccw) { while (d > 0) d -= 2 * Math.PI; } else { while (d < 0) d += 2 * Math.PI; }
      for (let i = 0; i <= 4; i++) pts.push([a.x + a.r * Math.cos(a.a0 + d * i / 4), a.y + a.r * Math.sin(a.a0 + d * i / 4)]);
    }
    if (!pts.length) return false;
    const now = performance.now();
    for (const z of ZONES.values()) {
      if (now - z.t > 1000) continue;
      const len = z.hi - z.lo, side = len * 0.3;
      let behind = false;
      const inside = pts.every(([x, y]) => {
        const out = ((z.vert ? x : y) - z.base) * z.s, along = z.vert ? y : x;
        if (out > 3) behind = true;          /* la linea de gol esta justo en la base: no se quita */
        return out >= -3 && out <= len && along >= z.lo - side && along <= z.hi + side;
      });
      if (inside && behind) return true;
    }
    return false;
  }
  function recordSeg() {
    const now = performance.now();
    SEG.set(P.fx.toFixed(0) + ',' + P.fy.toFixed(0) + ',' + P.lx.toFixed(0) + ',' + P.ly.toFixed(0), { x0: P.fx, y0: P.fy, x1: P.lx, y1: P.ly, t: now });
    if (SEG.size > 600) for (const [k, g] of SEG) if (now - g.t > 2000) SEG.delete(k);
  }
  function goalDepth(vert, base, lo, hi, s, now) {
    let best = 0;
    for (const g of SEG.values()) {
      if (now - g.t > 2000) continue;
      for (const e of [[g.x0, g.y0, g.x1, g.y1], [g.x1, g.y1, g.x0, g.y0]]) {
        const u0 = vert ? e[0] : e[1], v0 = vert ? e[1] : e[0], u1 = vert ? e[2] : e[3], v1 = vert ? e[3] : e[2];
        if (Math.abs(u0 - base) > 2.5 || (Math.abs(v0 - lo) > 2.5 && Math.abs(v0 - hi) > 2.5)) continue;
        if (Math.abs(v1 - v0) > 1.5 || (u1 - u0) * s <= 0) continue;
        const L = Math.abs(u1 - u0);
        if (L >= 6 && L <= 200 && L > best) best = L;
      }
    }
    return best;
  }
  const DEPTH = new Map();                        /* fondo ya medido: evita que la red cambie de tamano */
  function stableDepth(vert, base, lo, hi, s, now) {
    const k = [vert, base.toFixed(0), lo.toFixed(0), hi.toFixed(0)].join('|');
    const v = Math.max(DEPTH.get(k) || 0, goalDepth(vert, base, lo, hi, s, now));
    if (DEPTH.size > 40) DEPTH.clear();
    DEPTH.set(k, v); return v;
  }
  function pairUp(list, vert) {
    const groups = new Map(), out = [];
    for (const p of list) { const k = (vert ? p.x : p.y).toFixed(0); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(p); }
    for (const arr of groups.values()) {
      let best = null, bs = 1e9;
      for (let i = 0; i < arr.length; i++) for (let j = i + 1; j < arr.length; j++) {
        const va = vert ? arr[i].y : arr[i].x, vb = vert ? arr[j].y : arr[j].x, w = Math.abs(va - vb);
        if (w < 40 || w > 400) continue;
        const score = Math.abs(va + vb) * 4 + w;
        if (score < bs) { bs = score; best = { a: arr[i], b: arr[j], vert }; }
      }
      if (best) out.push(best);
    }
    return out;
  }
  function computePairs(now) {
    const list = [...POSTS.values()].filter((p) => now - p.t < 2000 && p.t - p.t0 > 400)   /* solo discos quietos */;
    const V = pairUp(list, true), H = pairUp(list, false);
    const wd = (arr) => arr.length ? Math.min(...arr.map((q) => Math.abs(q.vert ? q.a.y - q.b.y : q.a.x - q.b.x))) : 1e9;
    const cand = wd(V) <= wd(H) ? V : H;          /* todas las porterias comparten eje */
    const bySide = new Map();                     /* y solo una por lado: ignora discos del fondo y banderas */
    for (const q of cand) {
      const base = q.vert ? q.a.x : q.a.y, side = base < 0 ? -1 : 1;
      const lo = q.vert ? Math.min(q.a.y, q.b.y) : Math.min(q.a.x, q.b.x), hi = q.vert ? Math.max(q.a.y, q.b.y) : Math.max(q.a.x, q.b.x);
      const real = goalDepth(q.vert, base, lo, hi, side, now);
      const score = (real > 0 ? 0 : 1000) + Math.abs(q.vert ? q.a.y + q.b.y : q.a.x + q.b.x) * 4 + (hi - lo);
      const cur = bySide.get(side);
      if (!cur || score < cur.score) bySide.set(side, { q, score });
    }
    const out = [...bySide.values()].map((v) => v.q);
    S.goalPairs = out.length;
    return out;
  }

  const goalSide = (pr) => (pr.vert ? 'v' : 'h') + Math.sign(pr.vert ? pr.a.x : pr.a.y);
  function fillPost(ctx, a, args) {
    S.post++; F.pend = 'post';
    let g = C.goals;
    if (g.style === '3d') g = Object.assign({}, g, { style: 'custom', look: '3d', postColor: g.useColor ? g.color : '#f6f6f6', barColor: g.useColor ? g.color : '#f7f7f7', bar2: '', netColor: '#ffffff', netAlpha: 70, netShape: 'square', netGap: 100, barW: 100, glow: 0 });
    if (g.style === 'normal' && !g.useColor) return O.fill.apply(ctx, args);
    const w = Wm(a.m, a.x, a.y), x = a.x, y = a.y, r = a.r, now = performance.now();
    const key = x.toFixed(1) + '|' + y.toFixed(1);
    const seen = POSTS.get(key);
    POSTS.set(key, { x, y, t: now, t0: seen && now - seen.t < 2000 ? seen.t0 : now, k: key });
    if (POSTS.size > 80) for (const [k, p] of POSTS) if (now - p.t > 2000) POSTS.delete(k);
    if (g.style === 'custom') {
      ctx.save();
      try {
        ctx.setTransform(a.m);
        const fp = (p) => fillP(ctx, p), sp = (p) => strokeP(ctx, p);
        if (g.net) {
          if (F.pairsF !== FRAME || F.pairsN !== POSTS.size) { F.pairs = computePairs(now); F.pairsF = FRAME; F.pairsN = POSTS.size; }
          const pr = F.pairs.find((q) => q.a.k === key || q.b.k === key);
          if (pr && !F.used.has(goalSide(pr))) {
            F.used.add(goalSide(pr));
            const vert = pr.vert, va = vert ? pr.a.y : pr.a.x, vb = vert ? pr.b.y : pr.b.x, lo = Math.min(va, vb), hi = Math.max(va, vb);
            const base = vert ? pr.a.x : pr.a.y, s = base < 0 ? -1 : 1, real = stableDepth(vert, base, lo, hi, s, now);
            const d = (real > 0 ? real : Math.max(12, Math.min(90, (hi - lo) * 0.25))) * (g.size / 100);
            ZONES.set(goalSide(pr), { vert, base, lo, hi, s, t: now });
            zkrGoalNet(ctx, g, { vert, lo, hi, base, s, d, r }, w.s, fp, sp);
          }
        }
        zkrGoalPost(ctx, g, x, y, r, w.s, fp, sp);
      } finally { ctx.restore(); }
      return;
    }
    let rgb = toRGB(g.useColor ? g.color : (typeof ctx.fillStyle === 'string' ? ctx.fillStyle : '#ffffff'));
    ctx.save();
    try {
      ctx.setTransform(a.m);
      if (g.net && g.style !== 'normal') {
        if (F.pairsF !== FRAME || F.pairsN !== POSTS.size) { F.pairs = computePairs(now); F.pairsF = FRAME; F.pairsN = POSTS.size; }
        const pr = F.pairs.find((q) => q.a.k === key || q.b.k === key);
        if (pr && !F.used.has(goalSide(pr))) { F.used.add(goalSide(pr)); drawNet(ctx, a, g, rgb, pr); }   /* una red por porteria y frame */
      }
      if (g.style === '3d' || g.style === 'gold' || g.style === 'metal') {
        if (g.style === '3d' && !g.useColor) rgb = [246, 246, 246];
        if (g.style === 'gold') rgb = [255, 196, 52];
        if (g.style === 'metal') rgb = [170, 178, 190];
        const gr = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.05);
        gr.addColorStop(0, mix(rgb, 0.75)); gr.addColorStop(0.5, mix(rgb, 0)); gr.addColorStop(1, mix(rgb, -0.45));
        ctx.fillStyle = gr; ctx.shadowColor = 'rgba(0,0,0,.5)'; ctx.shadowBlur = 6 * w.s; ctx.shadowOffsetY = 3 * w.s;
        O.fill.apply(ctx, args);
        ctx.shadowColor = 'transparent';
        const sp = new Path2D(); sp.arc(x - r * 0.35, y - r * 0.4, r * 0.28, 0, 2 * Math.PI);
        ctx.fillStyle = 'rgba(255,255,255,.65)'; fillP(ctx, sp);
      } else if (g.style === 'neon') {
        ctx.fillStyle = mix(rgb, -0.7); O.fill.apply(ctx, args);
        const ring = new Path2D(); ring.arc(x, y, r * 0.95, 0, 2 * Math.PI);
        ctx.strokeStyle = mix(rgb, 0.2); ctx.shadowColor = mix(rgb, 0.2); ctx.shadowBlur = 14 * w.s; ctx.lineWidth = 2.5;
        strokeP(ctx, ring); strokeP(ctx, ring);
      } else {
        ctx.fillStyle = g.useColor ? g.color : ctx.fillStyle; O.fill.apply(ctx, args);
      }
    } finally { ctx.restore(); }
  }

  function drawNet(ctx, a, g, rgb, pr) {
    const vert = pr.vert;
    const lo = vert ? Math.min(pr.a.y, pr.b.y) : Math.min(pr.a.x, pr.b.x), hi = vert ? Math.max(pr.a.y, pr.b.y) : Math.max(pr.a.x, pr.b.x);
    const base = vert ? pr.a.x : pr.a.y, s = base < 0 ? -1 : 1, neon = g.style === 'neon';
    const real = stableDepth(vert, base, lo, hi, s, performance.now());          /* profundidad medida del propio mapa */
    const d = real > 0 ? real * (g.size / 100) : Math.max(12, Math.min(90, (hi - lo) * 0.25 * (g.size / 100)));
    S.goalDepth = Math.round(d);
    const k3 = (neon ? 0.04 : real > 0 ? 0.1 : 0.25) * d, sc = Math.hypot(a.m.a, a.m.b);
    const key = [vert, lo.toFixed(1), hi.toFixed(1), base.toFixed(1), d.toFixed(1), k3.toFixed(1)].join('|');
    let G = NETC.get(key);
    if (!G) {
      if (NETC.size > 12) NETC.clear();
      const pt = (u, v) => {
        const l0 = lo + k3 * v, l1 = hi - k3 * v, along = l0 + (l1 - l0) * u;
        return vert ? [base + s * d * v, along] : [along, base + s * d * v];
      };
      const quad = (u0, u1, v0, v1) => { const q = new Path2D(); q.moveTo(...pt(u0, v0)); q.lineTo(...pt(u1, v0)); q.lineTo(...pt(u1, v1)); q.lineTo(...pt(u0, v1)); q.closePath(); return q; };
      const cols = Math.max(8, Math.min(28, Math.round((hi - lo) / 5))), rows = Math.max(4, Math.round(d / 4));
      const mesh = new Path2D(), sides = new Path2D(), sup = new Path2D(), back = new Path2D(), bar = new Path2D();
      for (let i = 0; i <= cols; i++) { mesh.moveTo(...pt(i / cols, 0)); mesh.lineTo(...pt(i / cols, 1)); }
      for (let j = 1; j <= rows; j++) { mesh.moveTo(...pt(0, j / rows)); mesh.lineTo(...pt(1, j / rows)); }
      sides.moveTo(...pt(0, 0)); sides.lineTo(...pt(0, 1)); sides.moveTo(...pt(1, 0)); sides.lineTo(...pt(1, 1));
      back.moveTo(...pt(0, 1)); back.lineTo(...pt(1, 1));
      for (const u of [0, 1]) {                        /* patas diagonales hacia fuera, como en la referencia */
        const q = pt(u, 1), dir = u === 0 ? -1 : 1;
        sup.moveTo(q[0], q[1]);
        sup.lineTo(...(vert ? [q[0] + s * d * 0.5, q[1] + dir * d * 0.55] : [q[0] + dir * d * 0.55, q[1] + s * d * 0.5]));
      }
      bar.moveTo(...(vert ? [base, lo] : [lo, base])); bar.lineTo(...(vert ? [base, hi] : [hi, base]));
      G = { tr: quad(0, 1, 0, 1), mesh, sides, sup, back, bar };
      NETC.set(key, G);
    }
    const barCol = g.style === 'gold' ? '#ffd24a' : g.style === 'metal' ? '#dfe4ec' : neon ? mix(rgb, 0.3) : '#f7f7f7';
    const edgeCol = g.style === 'gold' ? '#e0a800' : g.style === 'metal' ? '#9aa3ad' : neon ? barCol : mix(rgb, 0.1);
    const meshCol = g.style === 'gold' ? 'rgba(255,210,74,.55)' : neon ? mix(rgb, 0.2) : 'rgba(225,225,225,.6)';
    const bw = Math.max(5, a.r * 1.15);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.save(); ctx.translate(s * 1.5, 3.5); ctx.fillStyle = 'rgba(0,0,0,.26)'; fillP(ctx, G.tr); ctx.restore();   /* sombra en el suelo */
    const gr = vert ? ctx.createLinearGradient(base, 0, base + s * d, 0) : ctx.createLinearGradient(0, base, 0, base + s * d);
    gr.addColorStop(0, 'rgba(90,90,90,.10)'); gr.addColorStop(1, 'rgba(40,40,40,.42)');
    ctx.fillStyle = gr; fillP(ctx, G.tr);
    ctx.strokeStyle = meshCol; ctx.lineWidth = 0.65; strokeP(ctx, G.mesh);
    if (neon) { ctx.shadowColor = barCol; ctx.shadowBlur = 6 * sc; }
    ctx.strokeStyle = edgeCol; ctx.lineWidth = 1.8; strokeP(ctx, G.sides);                                  /* aristas laterales con el color del equipo */
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 3.4; strokeP(ctx, G.sup); ctx.lineWidth = 3; strokeP(ctx, G.back);   /* patas y barra trasera */
    ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 0.9; strokeP(ctx, G.back);
    ctx.save(); ctx.translate(s * 1.2, 2); ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = bw + 2; strokeP(ctx, G.bar); ctx.restore();  /* barra frontal */
    ctx.strokeStyle = 'rgba(0,0,0,.55)'; ctx.lineWidth = bw + 2; strokeP(ctx, G.bar);
    if (neon) { ctx.shadowColor = barCol; ctx.shadowBlur = 8 * sc; }
    ctx.strokeStyle = barCol; ctx.lineWidth = bw; strokeP(ctx, G.bar);
    ctx.shadowColor = 'transparent';
    ctx.save(); ctx.translate(vert ? -s * bw * 0.18 : 0, vert ? 0 : -s * bw * 0.18); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = bw * 0.28; strokeP(ctx, G.bar); ctx.restore();
  }

  /* ================= CAMPO ================= */
  const decor = (f) => f.grass !== 'none' || f.lights;
  function fillPitch(ctx) {
    const bw = P.x1 - P.x0, bh = P.y1 - P.y0;
    if (bw <= 0 || bh <= 0 || bw > 5000) return false;     /* el exterior es enorme: se deja igual */
    F.needGrass = false; S.pitch++;
    paintPitch(ctx, P.m, P.x0, P.y0, bw, bh, true);
  }
  /* onMap: el mapa trae su propio relleno de campo; si no, se pinta debajo de las lineas */
  function paintPitch(ctx, m, x, y, bw, bh, onMap) {
    /* "Noche con focos" y el interruptor de focos solo ponen la luz: el campo se queda como estaba */
    let f = C.field;
    if (f.grass === 'pack' && f.grassStyle === 'night') f = { ...f, grass: 'none', lights: true };
    ctx.save();
    try {
      if (f.grass === 'pack' && f.grassStyle === 'foto') { ctx.save(); ctx.setTransform(m); drawAround(ctx, x, y, bw, bh); ctx.restore(); }
      if (f.grass === 'none' && onMap) O.fill.call(ctx);
      ctx.save();
      if (onMap) O.clip.call(ctx); else { ctx.setTransform(m); const q = new Path2D(); q.rect(x, y, bw, bh); O.clip.call(ctx, q); }
      ctx.setTransform(m);
      if (f.grass === 'pack') {
        const u = Math.min(2, 2048 / bw, 2048 / bh), k = f.grassStyle + '|' + Math.round(bw) + 'x' + Math.round(bh);
        if (TEX.pitchKey !== k) { TEX.pitchKey = k; TEX.pitch = zkrPitchTex(f.grassStyle, bw * u, bh * u, u); }
        O.drawImage.call(ctx, TEX.pitch, x, y, bw, bh);
      } else if (f.grass === 'image' && IMG.grass) {
        const i = IMG.grass, s = Math.max(bw / i.width, bh / i.height), iw = i.width * s, ih = i.height * s;
        O.drawImage.call(ctx, i, x + (bw - iw) / 2, y + (bh - ih) / 2, iw, ih);
      } else if (f.grass === 'real' && TEX.grass) {
        const pat = ctx.createPattern(TEX.grass, 'repeat');
        pat.setTransform(new DOMMatrix().scale(0.7));
        ctx.fillStyle = pat; O.fillRect.call(ctx, x, y, bw, bh);
        const n = 14, mm = Math.max(6, Math.round(n * bh / bw));
        ctx.fillStyle = 'rgba(0,0,0,.16)';
        for (let i = 1; i < n; i += 2) O.fillRect.call(ctx, x + i * bw / n, y, bw / n + 0.5, bh);
        ctx.fillStyle = 'rgba(255,255,255,.04)';
        for (let i = 0; i < n; i += 2) O.fillRect.call(ctx, x + i * bw / n, y, bw / n + 0.5, bh);
        const vg = ctx.createRadialGradient(x + bw / 2, y + bh / 2, Math.min(bw, bh) * 0.25, x + bw / 2, y + bh / 2, Math.max(bw, bh) * 0.62);
        vg.addColorStop(0, 'rgba(255,255,255,.06)'); vg.addColorStop(1, 'rgba(0,20,0,.32)');
        ctx.fillStyle = vg; O.fillRect.call(ctx, x, y, bw, bh);
        void mm;
      } else if (f.grass !== 'none') {
        ctx.fillStyle = f.colorA; O.fillRect.call(ctx, x, y, bw, bh);
        ctx.fillStyle = f.colorB;
        const n = 14, mm = Math.max(6, Math.round(n * bh / bw));
        if (f.stripes === 'vertical') for (let i = 1; i < n; i += 2) O.fillRect.call(ctx, x + i * bw / n, y, bw / n + 0.5, bh);
        else if (f.stripes === 'horizontal') for (let i = 1; i < mm; i += 2) O.fillRect.call(ctx, x, y + i * bh / mm, bw, bh / mm + 0.5);
        else for (let i = 0; i < n; i++) for (let j = 0; j < mm; j++) if ((i + j) % 2) O.fillRect.call(ctx, x + i * bw / n, y + j * bh / mm, bw / n + 0.5, bh / mm + 0.5);
        const lg = ctx.createLinearGradient(0, y, 0, y + bh);
        lg.addColorStop(0, 'rgba(255,255,255,.06)'); lg.addColorStop(1, 'rgba(0,0,0,.14)');
        ctx.fillStyle = lg; O.fillRect.call(ctx, x, y, bw, bh);
      }
      ctx.restore();
      ctx.setTransform(m);
      if (f.lights) drawLights(ctx, x, y, bw, bh);
    } finally { ctx.restore(); }
  }
  /* alrededor del campo y pancartas, a las distancias medidas en la foto (en alturas de campo) */
  function drawAround(ctx, x, y, w, h) {
    const q = new Path2D(); q.rect(x - h, y - h, w + h * 2, h * 3); q.rect(x, y, w, h);
    ctx.fillStyle = '#325836'; O.fill.call(ctx, q, 'evenodd');
    const wide = h * 0.034;
    const board = (cx, cy, len, ang) => {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.fillStyle = '#171c28'; O.fillRect.call(ctx, -len / 2, -wide / 2, len, wide);
      ctx.fillStyle = '#c9a23f'; O.fillRect.call(ctx, -len / 2, -wide / 2, wide * 0.6, wide);
      ctx.fillStyle = '#e8eaee'; ctx.font = `900 ${wide * 0.68}px Arial`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('KAKAROTO CLIENT', wide * 0.25, 0.5);
      ctx.restore();
    };
    for (const cx of [x - h * 0.126, x + w + h * 0.126]) for (const k of [0.05, 0.95]) board(cx, y + h * k, h * 0.3, -Math.PI / 2);
    for (const cy of [y - h * 0.133, y + h * 1.133]) for (const k of [0.018, 0.156, 0.843, 0.981]) board(x + w * k, cy, w * 0.134, 0);
  }
  function drawLights(ctx, x, y, w, h) {
    /* haz estrecho en el borde que se abre hacia dentro y se apaga, como en la foto */
    const beam = (sx, sy, tx, ty, near, far) => {
      const dx = tx - sx, dy = ty - sy, l = Math.hypot(dx, dy) || 1, px = -dy / l, py = dx / l;
      const g = ctx.createLinearGradient(sx, sy, tx, ty);
      g.addColorStop(0, 'rgba(225,215,95,.36)'); g.addColorStop(0.5, 'rgba(225,215,95,.15)'); g.addColorStop(1, 'rgba(225,215,95,0)');
      const q = new Path2D();
      q.moveTo(sx + px * near, sy + py * near); q.lineTo(tx + px * far, ty + py * far);
      q.lineTo(tx - px * far, ty - py * far); q.lineTo(sx - px * near, sy - py * near); q.closePath();
      ctx.fillStyle = g; O.fill.call(ctx, q);
    };
    for (const u of [0.18, 0.5, 0.82]) {
      beam(x + w * u, y + h * 1.14, x + w * u, y + h * 0.4, h * 0.05, h * 0.2);
      beam(x + w * u, y - h * 0.14, x + w * u, y + h * 0.6, h * 0.05, h * 0.2);
    }
    beam(x - h * 0.13, y + h / 2, x + h * 0.55, y + h / 2, h * 0.03, h * 0.24);
    beam(x + w + h * 0.13, y + h / 2, x + w - h * 0.55, y + h / 2, h * 0.03, h * 0.24);
  }
  function hFillRect(x, y, w, h) {
    const ctx = this;
    try {
      if (C && C.enabled && isGame(ctx)) {
        const t = ctx.getTransform();
        if (Math.abs(w * t.a) >= ctx.canvas.width * 0.98 && Math.abs(h * t.d) >= ctx.canvas.height * 0.98) {
          F.needGrass = true; F.box = F.next; F.next = null; F.needMark = true; F.circleR = F.circle; F.circle = 0;
        }
      }
      if (C && C.enabled && C.field.bgMode !== 'none' && isGame(ctx) && F.bgFrame !== FRAME) {
        const m = ctx.getTransform(), cw = ctx.canvas.width, ch = ctx.canvas.height;
        if (Math.abs(w * m.a) >= cw * 0.98 && Math.abs(h * m.d) >= ch * 0.98) {   /* el exterior: se rellena el lienzo entero */
          F.bgFrame = FRAME;
          ctx.save();
          try {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            const f = C.field;
            if (f.bgMode === 'image' && IMG.bg) {
              const i = IMG.bg, s = Math.max(cw / i.width, ch / i.height);
              O.drawImage.call(ctx, i, (cw - i.width * s) / 2, (ch - i.height * s) / 2, i.width * s, i.height * s);
            } else if (f.bgMode === 'texture' && TEX['g:' + f.bgTexture + f.bgTexColor]) {
              const pat = ctx.createPattern(TEX['g:' + f.bgTexture + f.bgTexColor], 'repeat');
              ctx.fillStyle = pat; O.fillRect.call(ctx, 0, 0, cw, ch);
            } else { ctx.fillStyle = f.bgColor; O.fillRect.call(ctx, 0, 0, cw, ch); }
          } finally { ctx.restore(); }
          return;
        }
      }
    } catch (e) { fail(e); }
    return O.fillRect.apply(ctx, arguments);
  }

  /* ---------- stroke: grosores, borde, neon, lineas, aro del jugador ---------- */
  function hStroke() {
    const ctx = this, args = arguments;
    if (F.raw) return O.stroke.apply(ctx, args);
    if (!C || !C.enabled || !isGame(ctx)) { F.pend = null; return O.stroke.apply(ctx, args); }
    const pend = F.pend; F.pend = null;
    /* mapas sin fondo de campo: se pinta antes de la primera linea */
    if (!pend && F.needGrass && decor(C.field)) {
      F.needGrass = false;
      const b = F.box;
      try { if (b && b.x1 - b.x0 > 200 && b.y1 - b.y0 > 100) paintPitch(ctx, ctx.getTransform(), b.x0, b.y0, b.x1 - b.x0, b.y1 - b.y0, false); } catch (e) { fail(e); }
    }
    /* la K en el centro del mapa: encima del campo y debajo de las lineas y los discos */
    const mark = window.__kkMark;
    if (!pend && F.needMark && mark && mark.complete) {
      F.needMark = false;
      ctx.save(); ctx.globalAlpha = 0.22; const mw = (F.circleR || 75) * 1.1, mh = mw * mark.height / mark.width; O.drawImage.call(ctx, mark, -mw / 2, -mh / 2, mw, mh); ctx.restore();
    }
    const edge = pend === 'mine' ? F.edge : null; F.edge = null;
    const draw = () => (edge ? strokeScaled(ctx, edge) : O.stroke.apply(ctx, args));
    try {
      if (!pend && !lastArc && P.n === 2 && P.m) recordSeg();
      if (!pend && isOldNet()) return;
      const a = lastArc, I = C.image, lw = ctx.lineWidth;
      if (!pend && a && a.full && a.m && Math.abs(a.r - 25) < 0.6 && Math.abs(ctx.globalAlpha - 0.3) < 0.06) {
        const w = Wm(a.m, a.x, a.y); F.halo = { x: w.x, y: w.y }; F.haloT = performance.now();   /* aro de tu jugador */
      }
      if (pend === 'ball' && C.ball.borderOn) {
        ctx.save(); ctx.strokeStyle = C.ball.borderColor; ctx.lineWidth = lw * I.ballLine * C.ball.borderWidth;
        O.stroke.apply(ctx, args); ctx.restore(); return;
      }
      if (!pend && C.field.lineOn && F.afterBg && typeof ctx.strokeStyle === 'string') {      /* lineas del campo (circulo y linea central) */
        if (F.lineSS === null) F.lineSS = ctx.strokeStyle;
        if (ctx.strokeStyle === F.lineSS) return strokeLines(ctx, args, lw * I.mapLine);
      }
      let m = 1;
      if (pend === 'ball') m = I.ballLine;
      else if (pend === 'mine' || pend === 'player') m = I.chapaLine;
      else if (!pend) m = I.mapLine;
      const neon = pend === 'mine' && C.player.enabled && C.player.neon && F.last;
      if (m === 1 && !neon) return draw();
      if (neon) {
        const t = performance.now() / 1000, c = C.player;
        ctx.save();
        ctx.strokeStyle = c.neonColor; ctx.shadowColor = c.neonColor;
        ctx.shadowBlur = c.neonBlur * (c.pulse ? 1 + 0.5 * Math.sin(t * 4) : 1) * F.last.s;
        ctx.lineWidth = Math.max(lw * m, 3);
        draw(); draw();
        ctx.restore();
        return;
      }
      ctx.lineWidth = lw * m;
      try { return draw(); } finally { ctx.lineWidth = lw; }
    } catch (e) { fail(e); }
    return O.stroke.apply(ctx, args);
  }
  function strokeLines(ctx, args, lw0) {
    const f = C.field;
    ctx.save();
    try {
      ctx.strokeStyle = f.lineColor; ctx.lineWidth = lw0 * f.lineWidth;
      if (f.lineStyle === 'dashed') ctx.setLineDash([lw0 * 5, lw0 * 3.5]);
      else if (f.lineStyle === 'dotted') { ctx.setLineDash([lw0 * 0.1, lw0 * 2.6]); ctx.lineCap = 'round'; }
      if (f.lineStyle === 'chalk') {
        ctx.globalAlpha = 0.85; O.stroke.apply(ctx, args);
        ctx.globalAlpha = 0.35; ctx.lineWidth = lw0 * f.lineWidth * 1.9; ctx.setLineDash([lw0 * 1.2, lw0 * 0.7]); O.stroke.apply(ctx, args);
      } else O.stroke.apply(ctx, args);
    } finally { ctx.restore(); }
  }

  /* ---------- drawImage: nombres con la fuente elegida ---------- */
  function drawName(ctx, text, dx, dy, dw, dh, fam) {
    ctx.save();
    try {
      ctx.font = (dh * 0.75) + 'px ' + fam;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 2;
      O.fillText.call(ctx, text, dx + dw / 2, dy + dh / 2, dw * 1.1);
    } finally { ctx.restore(); }
  }
  /* tu nombre seguido de tu etiqueta: kakaroto (Novato) */
  function isMyName(text) {
    let n = localStorage.getItem('player_name') || '';
    try { n = JSON.parse(n) || n; } catch (e) {}
    return !C?.fx?.focus && !!DS.dataset.pxTag && text === String(n);
  }
  function drawTagged(ctx, text, dx, dy, dw, dh, fam) {
    ctx.save();
    try {
      ctx.font = (dh * 0.7) + 'px ' + (fam || 'sans-serif');
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 3;
      const tag = ' (' + DS.dataset.pxTag + ')', w = ctx.measureText(text).width, x = dx + dw / 2 - (w + ctx.measureText(tag).width) / 2, y = dy + dh / 2;
      ctx.fillStyle = '#ffffff'; O.fillText.call(ctx, text, x, y);
      ctx.fillStyle = ctx.shadowColor = DS.dataset.pxTagColor; ctx.shadowBlur = 6; O.fillText.call(ctx, tag, x + w, y);
      if (DS.dataset.pxTagAura) { ctx.shadowBlur = 14 + 6 * Math.sin(Date.now() / 250); O.fillText.call(ctx, tag, x + w, y); O.fillText.call(ctx, tag, x + w, y); }
    } finally { ctx.restore(); }
  }
  function hDraw(img) {
    try {
      if (C && C.enabled && img && GOALTXT.has(img) && isGame(this)) return;
      if (C && C.enabled && img && arguments.length >= 9 && NAMES.has(img) && isGame(this)) {
        S.names++;
        const fam = fontFamily();
        if (isMyName(NAMES.get(img))) { const a = arguments; drawTagged(this, NAMES.get(img), a[5], a[6], a[7], a[8], fam); return; }
        if (fam) { const a = arguments; drawName(this, NAMES.get(img), a[5], a[6], a[7], a[8], fam); return; }
      }
    } catch (e) {}
    return O.drawImage.apply(this, arguments);
  }

  /* ---------- zoom y resolucion estirada ---------- */
  /* se aplican a la camara del juego: el juego mide el lienzo ya escalado, asi que escalarlo por CSS no hacia nada */
  (() => {
    const rt = proto.resetTransform, tr = proto.translate, sc = proto.scale;
    let step = 0, fx = 1, fy = 1;
    proto.resetTransform = function () { step = 0; return rt.call(this); };
    proto.translate = function (x, y) {
      const c = this.canvas;
      if (step === 2 && isGame(this)) {
        step = 0;
        /* al acercar, la camara va hacia la pelota para que no se salga de la pantalla */
        const b = F.lb;
        if (b && performance.now() - F.lbT < 300) {
          if (fx > 1) x = -(b.wx - (b.wx + x) / fx);
          if (fy > 1) y = -(b.wy - (b.wy + y) / fy);
        }
        return tr.call(this, x, y);
      }
      step = 0;
      if (c && x === c.width / 2 && isGame(this) && this.getTransform().isIdentity) step = 1;
      return tr.call(this, x, y);
    };
    proto.scale = function (x, y) {
      if (step !== 1 || x !== y || !C || !C.enabled) { step = 0; return sc.call(this, x, y); }
      const m = /^(\d{3,4})x(\d{3,4})$/.exec(C.fx.res || '');
      const k = m && innerHeight ? (innerWidth / innerHeight) / (Number(m[1]) / Number(m[2])) : 1;
      fy = Math.min(1.8, Math.max(0.6, (Number(C.fx.zoom) || 100) / 100)); fx = fy * k;
      step = 2;
      return sc.call(this, x * fx, y * fy);
    };
  })();

  /* ---------- instalar / quitar hooks ---------- */
  let hooked = false;
  function install() {
    if (hooked) return; hooked = true;
    proto.beginPath = hBegin; proto.moveTo = hMove; proto.lineTo = hLine; proto.arcTo = hArcTo; proto.rect = hRect;
    proto.arc = hArc; proto.fill = hFill; proto.stroke = hStroke; proto.fillRect = hFillRect; proto.drawImage = hDraw;
  }
  function uninstall() {
    if (!hooked) return; hooked = false;
    for (const k of HEAVY) proto[k] = O[k];
    F.pend = null; lastArc = null;
  }
  function needHooks() {
    if (!C || !C.enabled) return false;
    const c = C;
    if (c.extra.missions !== false || c.ball.touchDot) return true;
    return Object.values(c.gear).some((v) => v !== 'none') || c.ball.mode !== 'none' || c.ball.relief || c.ball.borderOn || c.ball.trail || c.ball.glow > 0 || c.aura.ball !== 'none' || c.aura.player !== 'none' ||
      c.player.enabled || (c.player.d3 && c.player.d3.on) || c.goals.style !== 'normal' || c.goals.useColor ||
      decor(c.field) || c.field.bgMode !== 'none' || c.field.lineOn ||
      !!(c.font.family || c.font.custom) || c.image.mapLine !== 1 || c.image.chapaLine !== 1 || c.image.ballLine !== 1 ||
      c.replay.enabled || c.fx.standsOn;
  }

  /* ---------- FPS: limitar o forzar ---------- */
  const raf0 = window.requestAnimationFrame.bind(window), caf0 = window.cancelAnimationFrame.bind(window);
  let rafOn = false, cnt = 0, lastCnt = performance.now(), lastF = 0, lastForce = 0, lastYield = 0, tid = 1e9;
  const timers = new Map();
  function count() {
    FRAME++; frameT = performance.now();
    cnt++;
    const n = frameT;
    if (n - lastCnt >= 1000) {
      S.fps = Math.round(cnt * 1000 / (n - lastCnt)); cnt = 0; lastCnt = n;
      DS.dataset.zkrFps = S.fps;
      DS.dataset.zkrStats = JSON.stringify(S);
    }
  }
  const ulCh = new MessageChannel(), ulq = []; let ulBusy = false, due = 0;
  /* refresco real del monitor: limitar por encima de el obliga a no esperar a la pantalla */
  let hz = 60, measuring = false, gateTs = -1, gateOk = false, nextDue = 0;
  const limited = new Map();
  function measureHz() {
    if (measuring || document.hidden) return; measuring = true;
    const gaps = []; let prev = 0;
    raf0(function probe(ts) {
      if (prev) gaps.push(ts - prev); prev = ts;
      if (gaps.length < 40) return raf0(probe);
      gaps.sort((a, b) => a - b); hz = Math.round(1000 / gaps[10]); measuring = false;
    });
  }
  const forced = (v) => !!v && !document.hidden && (v.fpsMode === 'unlimited' || v.fpsMode === 'force' || v.fpsMode === 'cap' || (v.fpsMode === 'limit' && v.fpsTarget > hz + 3));
  const capFps = () => {
    const v = C && C.enabled ? C.video : null;
    return !v ? 0 : v.fpsMode === 'cap' ? v.fpsCap || 240 : v.fpsMode === 'limit' ? v.fpsTarget : 0;
  };
  function kick() {
    const now = performance.now(), wait = capFps() ? due - now : 0;
    if (wait > 6) setTimeout(() => ulCh.port2.postMessage(0), wait - 5);
    else if (now - lastYield > 16) { lastYield = now; setTimeout(() => ulCh.port2.postMessage(0), 0); }
    else ulCh.port2.postMessage(0);
  }
  ulCh.port1.onmessage = () => {
    const t = performance.now(), cap = capFps();
    if (cap) {
      if (t < due) { kick(); return; }
      const step = 1000 / cap;
      due = t - due > step ? t + step : due + step;
    }
    const batch = ulq.splice(0); ulBusy = false; lastForce = t;
    count();
    for (const [id, cb] of batch) { if (!timers.has(id)) continue; timers.delete(id); try { cb(t); } catch (e) { setTimeout(() => { throw e; }); } }
  };
  function rafWrap(cb) {
    const v = C && C.enabled ? C.video : null, mode = v ? v.fpsMode : 'auto', target = v ? v.fpsTarget : 60;
    if (forced(v)) {
      /* el juego dibuja sin esperar al monitor */
      const id = ++tid;
      timers.set(id, 1); ulq.push([id, cb]);
      if (!ulBusy) { ulBusy = true; kick(); }
      return id;
    }
    const id = ++tid;
    limited.set(id, raf0(function step(ts) {
      /* se decide una vez por fotograma y el ritmo se acumula, asi 60 en 144 Hz da 60 y no 48 */
      if (ts !== gateTs) {
        gateTs = ts; gateOk = true;
        if (mode === 'limit') {
          const gap = 1000 / target;
          gateOk = ts >= nextDue - 1;
          if (gateOk) nextDue = ts - nextDue > gap ? ts + gap : nextDue + gap;
        }
        if (gateOk) count();
      }
      if (!gateOk) { limited.set(id, raf0(step)); return; }
      limited.delete(id);
      return cb(ts);
    }));
    return id;
  }
  function cafWrap(id) {
    if (timers.has(id)) { timers.delete(id); return; }
    if (limited.has(id)) { caf0(limited.get(id)); limited.delete(id); return; }
    return caf0(id);
  }
  function setRaf(on) {
    if (on === rafOn) return; rafOn = on;
    window.requestAnimationFrame = on ? rafWrap : raf0;
    window.cancelAnimationFrame = on ? cafWrap : caf0;
  }
  function sync() {
    const need = needHooks();
    if (need) install(); else uninstall();
    const v = C && C.enabled ? C.video : null;
    if (v && v.fpsMode === 'limit') measureHz();
    setRaf(!!v && (v.fpsMode !== 'auto' || v.hud || C.extra.debug || need));
  }
})();
