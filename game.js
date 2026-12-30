/* Kakaroto Client - misiones, monedas, tienda, perfiles y salas favoritas */
(() => {
  if (window.__pxGame) return;
  const DS = document.documentElement;
  /* [dato, nombre, meta, premio] */
  const MISSIONS = [
    ['goals', 'Marca 3 goles', 3, 60], ['goals', 'Artillero: marca 15 goles', 15, 250],
    ['doubles', 'Doblete: 2 goles en 1 minuto', 1, 120], ['saves', 'Haz 5 paradas', 5, 60], ['saves', 'Cerrojo: 25 paradas', 25, 250],
    ['touches', 'Toca el balón 100 veces', 100, 40], ['touches', 'Dueño del balón: 500 toques', 500, 180],
    ['team', 'Tu equipo marca 10 goles', 10, 50], ['matches', 'Juega 3 partidas', 3, 50], ['matches', 'Veterano: 20 partidas', 20, 300],
    ['minutes', 'Juega 20 minutos', 20, 30], ['minutes', 'Maratón: 90 minutos', 90, 200]
  ];
  /* [etiqueta, dato, mínimo, efecto] */
  const TAGS = [['Novato', 'goals', 0, 'plata'], ['Debutante', 'matches', 1, 'plata'], ['Goleador', 'goals', 25, 'fuego'], ['Muralla', 'saves', 25, 'hielo'],
    ['Imán', 'touches', 1000, 'neon'], ['Incansable', 'minutes', 120, 'toxico'], ['Doblete', 'doubles', 3, 'neon'], ['Socio', 'team', 50, 'hielo'],
    ['Portero', 'saves', 100, 'toxico'], ['Veterano', 'matches', 50, 'oro'], ['Crack', 'goals', 100, 'oro'], ['Leyenda', 'goals', 300, 'arcoiris'],
    /* con aura (5.º dato) */
    ['Aura', 'matches', 5, 'neon', 1], ['Sigma', 'goals', 50, 'sombra', 1], ['Demonio', 'touches', 2000, 'sangre', 1], ['Fantasma', 'minutes', 300, 'hielo', 1],
    ['El Muro', 'saves', 200, 'toxico', 1], ['Elegido', 'doubles', 10, 'oro', 1], ['GOAT', 'goals', 500, 'arcoiris', 1]];
  const UNIT = { goals: 'goles', saves: 'paradas', minutes: 'minutos', matches: 'partidas', touches: 'toques', doubles: 'dobletes', team: 'goles de equipo' };
  const COIN = '<svg class="coin" viewBox="0 0 24 24" width="18" height="18" style="vertical-align:-4px"><path d="M12 1l9.5 5.5v11L12 23l-9.500-5.500v-11z" fill="#8a5cf5" stroke="#e2d6ff" stroke-width="1.600"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9" fill="none" stroke="#fff" stroke-width="2.400"/></svg>';
  /* efectos de las etiquetas (panel y partida) */
  const FX = `.tg-fx{display:inline-block;padding:6px 16px;border-radius:8px;font:900 15px 'Segoe UI',Arial,sans-serif;letter-spacing:.06em;color:#111;background:linear-gradient(110deg,var(--a) 35%,#fff 50%,var(--a) 65%) 0 0/250% 100%;box-shadow:0 0 14px var(--a);animation:sh 2.4s linear infinite}
.plata{--a:#b9bec8}.fuego{--a:#ff6a2b}.hielo{--a:#6fd6ff}.neon{--a:#d35cff}.toxico{--a:#8dff4a}.oro{--a:#ffc933}.sombra{--a:#8f86ff}.sangre{--a:#ff3b4e}
.tg-fx.au{animation:sh 1.6s linear infinite,au 1.4s ease-in-out infinite alternate}
.tg-fx.au.arcoiris{animation:sh 1.6s linear infinite,au 1.4s ease-in-out infinite alternate,hue 3s linear infinite}
@keyframes au{from{box-shadow:0 0 4px 1px var(--a)}to{box-shadow:0 0 14px 4px var(--a),0 0 26px 6px var(--a)}}
.player-list-item .tg-fx{margin-left:8px;padding:1px 7px;font-size:11px;border-radius:5px;vertical-align:middle}
.player-list-item .tg-fx.au{animation-name:sh,au-s}.player-list-item .tg-fx.au.arcoiris{animation-name:sh,au-s,hue}
@keyframes au-s{from{box-shadow:0 0 2px var(--a)}to{box-shadow:0 0 8px 2px var(--a)}}
.arcoiris{--a:#ff5c8a;animation:sh 2.4s linear infinite,hue 3s linear infinite}
@keyframes sh{from{background-position:150% 0}to{background-position:-100% 0}}@keyframes hue{to{filter:hue-rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.tg-fx{animation:none!important}}`;
  const badge = (name) => { const t = TAGS.find((x) => x[0] === name) || TAGS[0], s = document.createElement('span'); s.className = 'tg-fx ' + t[3] + (t[4] ? ' au' : ''); s.textContent = t[0]; return s; };
  const level = (xp) => Math.floor(Math.sqrt(xp / 60)) + 1;
  const PRICES = {};
  const lock = (price, keys) => keys.forEach((k) => { PRICES[k] = price; });
  lock(150, ['pal:sunset', 'pal:neon', 'pal:fire', 'pal:galaxy']);
  lock(200, ['bg:aurora', 'bg:carbon', 'bg:grid', 'bg:waves']);
  lock(300, ['goal:Diamante', 'goal:Cyberpunk', 'goal:Galaxia', 'goal:Lava', 'goal:Blaugrana', 'goal:Blanca y oro']);

  const EMPTY = { coins: 0, stats: {}, owned: [], profiles: [], favs: [], onlyFavs: false, noMissions: true, noTag: true };
  let D = { ...EMPTY };
  const save = () => chrome.storage.local.set({ pxGame: D });
  chrome.storage.local.get('pxGame', (r) => { D = { ...EMPTY, ...(r.pxGame || {}) };
    /* una sola vez: misiones y etiquetas pasan a estar apagadas hasta que las actives */
    const first = !D.offByDefault; if (first) Object.assign(D, { noMissions: true, noTag: true, offByDefault: true });
    if (roll() || first) save(); });
  chrome.storage.onChanged.addListener((c) => { if (c.pxGame) D = { ...EMPTY, ...(c.pxGame.newValue || {}) }; });

  /* ---- misiones diarias: 3 al día, con racha ---- */
  const POOL = [['goals', 'Marca 5 goles', 5, 100], ['saves', 'Haz 8 paradas', 8, 100], ['touches', 'Toca el balón 200 veces', 200, 90],
    ['team', 'Tu equipo marca 12 goles', 12, 80], ['matches', 'Juega 4 partidas', 4, 90], ['minutes', 'Juega 25 minutos', 25, 70], ['doubles', 'Haz un doblete', 1, 150]];
  const day = (ago = 0) => { const d = new Date(); d.setDate(d.getDate() - ago); return d.toLocaleDateString('sv'); };
  const picks = () => { const s = Math.floor(Date.parse(day()) / 864e5); return [0, 2, 4].map((i) => POOL[(s + i) % POOL.length]); };
  const bonus = () => 1 + Math.min((D.daily?.streak || 1) - 1, 5) * 0.1;
  function roll() {
    if (D.daily?.date === day()) return false;
    D.daily = { date: day(), prog: {}, streak: D.daily?.date === day(1) ? D.daily.streak + 1 : 1 };
    return true;
  }

  function add(stat, n = 1) {
    roll();
    const had = D.daily.prog[stat] || 0;
    if (false) D.daily = { ...D.daily, prog: { ...D.daily.prog, [stat]: had + n } };
    const before = D.stats[stat] || 0, now = before + n;
    D.stats = { ...D.stats, [stat]: now };
    D.xp = D.xp ?? D.coins;
    { save(); return; } /* misiones quitadas */ /* las estadísticas siguen contando para las etiquetas */
    MISSIONS.forEach(([k, name, goal, pay]) => {
      if (k === stat && Math.floor(now / goal) > Math.floor(before / goal)) { D.coins += pay; D.xp += pay; toast(`Misión completada: ${name} (+${pay} monedas)`); }
    });
    picks().forEach(([k, name, goal, pay]) => {
      if (k === stat && had < goal && had + n >= goal) { const c = Math.round(pay * bonus()); D.coins += c; D.xp += c; toast(`Misión diaria completada: ${name} (+${c} monedas)`); }
    });
    save();
  }
  /* festejo al marcar, del color de tu etiqueta */
  function party() {
    return; /* apagado por rendimiento */
    if (window.ZkrBus.cfg().fx?.focus || window.ZkrBus.cfg().fx?.potato) return;
    const sel = chosen(), pool = sel.length > 1 ? sel.filter((v) => v !== lastCel) : sel; /* sin repetir la del gol anterior */
    if (pool.length) { lastCel = pool[Math.floor(Math.random() * pool.length)]; DS.dataset.pxCel = lastCel; DS.dataset.pxCelAt = Date.now(); }
    if (D.noTag) return;
    const t = TAGS.find((x) => x[0] === D.tag) || TAGS[0], color = COLORS[t[3]];
    const box = el('div'); box.style.cssText = 'position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:2147482000';
    if (t[4]) box.animate([{ boxShadow: `inset 0 0 0 0 ${color}` }, { boxShadow: `inset 0 0 90px 12px ${color}`, offset: 0.25 }, { boxShadow: `inset 0 0 0 0 ${color}` }], { duration: 2000 });
    for (let i = 0; i < (t[4] ? 90 : 45); i++) {
      const p = el('i'), a = Math.random() * 6.283, r = 120 + Math.random() * 320, s = 4 + Math.random() * 7;
      p.style.cssText = `position:absolute;left:50%;top:38%;width:${s}px;height:${s}px;border-radius:50%;background:${color};box-shadow:0 0 8px ${color}`;
      box.appendChild(p);
      p.animate([{ transform: 'translate(0,0)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r + 90}px)`, opacity: 0 }], { duration: 900 + Math.random() * 900, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'forwards' });
    }
    DS.appendChild(box); setTimeout(() => box.remove(), 2100);
  }
  const queue = []; let showing = false; /* los avisos salen de uno en uno */
  function toast(t) { queue.push(t); if (!showing) nextToast(); }
  function nextToast() {
    const t = queue.shift(); showing = t !== undefined; if (!showing) return;
    const d = document.createElement('div'); d.textContent = t;
    d.style.cssText = 'position:fixed;left:50%;top:64px;transform:translateX(-50%);background:#000;color:#fff;border:1px solid #8a5cf5;border-radius:999px;padding:8px 18px;font:600 13px Arial;z-index:2147483000;pointer-events:none';
    DS.appendChild(d); setTimeout(() => { d.remove(); setTimeout(nextToast, 300); }, 2500);
  }

  /* ---- seguimiento de la partida (los toques los marca inject.js) ---- */
  let touches = null, saves = null, score = null, secs = 0, played = false, played_s = 0, lastGoal = 0, inMatch = false;
  const num = (h) => { const e = document.querySelector(`[data-hook="${h}"]`); return e ? parseInt(e.textContent, 10) : NaN; };
  setInterval(() => {
    const t = +DS.dataset.pxTouches || 0, s = +DS.dataset.pxSaves || 0, last = +DS.dataset.pxLast || 0;
    if (touches !== null && t > touches) add('touches', t - touches);
    if (saves !== null && s > saves) add('saves', s - saves);
    touches = t; saves = s;
    const view = !!document.querySelector('.game-view');
    if (!view) { played = false; played_s = 0; }
    inMatch = view;
    if (view && !played && Date.now() - last < 2000 && ++played_s >= 20) { played = true; add('matches'); }
    if (score && Date.now() - last < 30000 && ++secs >= 120) { secs = 0; add('minutes'); }
  }, 500);

  /* gol tuyo: marca tu equipo y el último que tocó el balón fuiste tú (se mira rápido, antes de que otro lo toque) */
  setInterval(() => {
    const now = { red: num('red-score'), blue: num('blue-score') }, team = DS.dataset.zkrTeam, other = team === 'red' ? 'blue' : 'red';
    if (score && team && now[team] === score[team] + 1 && now[other] === score[other]) {
      add('team');
      if (DS.dataset.pxLastOwn === '1' && Date.now() - (+DS.dataset.pxLastOwnAt || 0) < 8000) {
        add('goals'); party(); window.dispatchEvent(new Event('kk-goal'));
        if (Date.now() - lastGoal < 60000) { add('doubles'); lastGoal = 0; } else lastGoal = Date.now();
      }
      DS.dataset.pxLastOwn = '0';
    }
    score = Number.isNaN(now.red) || Number.isNaN(now.blue) ? null : now;
  }, 100);

  /* ---- estadio vivo: murmullo que sube con el peligro, ovación al marcar y silencio si te marcan ---- */
  let crowd = null, cheerEnd = 0, hushEnd = 0, prev = null;
  function makeCrowd() {
    const ac = new AudioContext(), buf = ac.createBuffer(1, ac.sampleRate * 3, ac.sampleRate), d = buf.getChannelData(0);
    for (let i = 0, last = 0; i < d.length; i++) { last = (last + 0.04 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    const src = ac.createBufferSource(), band = ac.createBiquadFilter(), gain = ac.createGain();
    src.buffer = buf; src.loop = true; band.type = 'bandpass'; band.frequency.value = 500; band.Q.value = 0.6; gain.gain.value = 0;
    src.connect(band).connect(gain).connect(ac.destination); src.start();
    return { ac, band, gain };
  }
  setInterval(() => {
    const on = Date.now() - (+DS.dataset.pxLiveAt || 0) < 600;
    const now = { red: num('red-score'), blue: num('blue-score') }, mine = DS.dataset.zkrTeam;
    if (on && prev) ['red', 'blue'].forEach((t) => {
      if (now[t] !== prev[t] + 1) return;
      if (mine && t !== mine) hushEnd = Date.now() + 4000; else cheerEnd = Date.now() + 4000;
    });
    prev = Number.isNaN(now.red) ? null : now;
    if (!on && !crowd) return;
    if (!crowd) crowd = makeCrowd();
    const { ac, band, gain } = crowd, danger = +DS.dataset.pxDanger || 0, t = Date.now();
    if (ac.state === 'suspended') ac.resume();
    const vol = !on || t < hushEnd ? 0 : t < cheerEnd ? 0.6 : 0.05 + 0.25 * danger ** 3;
    gain.gain.setTargetAtTime(vol, ac.currentTime, 0.25);
    band.frequency.setTargetAtTime(t < cheerEnd ? 1100 : 450 + 450 * danger, ac.currentTime, 0.2);
  }, 200);

  /* ---- interfaz ---- */
  const el = (t, cls, txt) => { const e = document.createElement(t); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const row = (ct, label, btn, fn) => {
    const r = el('div', 'row'); r.appendChild(el('span', '', label));
    if (btn) { const b = el('button', 'bt', btn); b.onclick = fn; r.appendChild(b); }
    ct.appendChild(r); return r;
  };
  /* [dibujo, palabra, color claro, color oscuro] */
  const BALL = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#000" stroke-width="2.5"/><path d="M${x} ${y - r * 0.45}l${r * 0.43} ${r * 0.31}l${-r * 0.16} ${r * 0.5}h${-r * 0.54}l${-r * 0.16} ${-r * 0.5}z" fill="#000"/>`;
  const DISC = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffd9ce" stroke="#000" stroke-width="3"/>`;
  const NET = '<path d="M10 56V8h80v48" stroke="#fff" stroke-width="5" fill="none"/><path d="M26 8v48M42 8v48M58 8v48M74 8v48M10 24h80M10 40h80" stroke="#fff6" stroke-width="1.5"/>';
  const ART = {
    goals: [NET + BALL(60, 40, 14), 'GOLES', '#22c55e', '#14532d'],
    doubles: [NET + BALL(34, 40, 13) + BALL(66, 30, 13), 'DOBLETE', '#ec4899', '#831843'],
    saves: ['<path d="M30 58V36l-9-12q4-5 9 2l4 5V10q4-5 8 0v16V6q4-5 8 0v20V8q4-5 8 0v20V14q4-5 8 0v28l-6 16z" fill="#fff" stroke="#000" stroke-width="2.5"/>' + BALL(82, 18, 11), 'PARADAS', '#3b82f6', '#1e3a8a'],
    touches: [DISC(30, 32, 20) + BALL(62, 32, 12) + '<path d="M78 20l10-8M80 32h13M78 44l10 8" stroke="#fff" stroke-width="4"/>', 'TOQUES', '#a855f7', '#581c87'],
    team: [DISC(24, 38, 15) + DISC(76, 38, 15) + DISC(50, 24, 18) + BALL(50, 50, 10), 'GOLES EN EQUIPO', '#ef4444', '#7f1d1d'],
    matches: ['<rect x="8" y="8" width="84" height="48" rx="4" fill="#2e7d32" stroke="#fff" stroke-width="3"/><path d="M50 8v48M8 20h14v24H8M92 20H78v24h14" stroke="#fff" stroke-width="2.5" fill="none"/>' + BALL(50, 32, 9), 'PARTIDAS', '#14b8a6', '#134e4a'],
    minutes: ['<circle cx="50" cy="35" r="24" fill="#fff" stroke="#000" stroke-width="3"/><path d="M44 4h12M50 4v7" stroke="#fff" stroke-width="5"/><path d="M50 19v16l12 8" stroke="#e0203c" stroke-width="5" fill="none"/>', 'MINUTOS', '#f59e0b', '#713f12']
  };
  const CSS = `.pg{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px;margin-bottom:18px}
.pc{background:#181b21;border:1px solid #2a2e37;border-radius:16px;overflow:hidden;padding-bottom:12px;text-align:center;color:#fff}
.pc>*{margin:8px 12px 0}.pc>svg{display:block;width:100%;margin:0}
.bar{height:8px;border-radius:9px;background:#2a2e37;overflow:hidden}.bar i{display:block;height:100%;background:#8a5cf5}
.hero{display:flex;align-items:center;gap:18px;margin-bottom:18px}.hero b{font-size:22px;display:block}
.av{border-radius:50%;overflow:hidden;width:96px;height:96px;flex:none;margin:0 auto}.av canvas{width:100%;height:100%;transform:scale(1.5)}.pc>.av{width:72px;height:72px;margin:12px auto 0}`;
  const bar = (v, max) => { const b = el('div', 'bar'), i = el('i'); i.style.width = Math.min(100, v * 100 / max) + '%'; b.appendChild(i); return b; };
  function avatar(cfg) {
    const box = el('div', 'av');
    if (cfg.player.enabled && cfg.player.mode === 'image' && cfg.player.image) {
      const i = el('img'); i.src = cfg.player.image; i.style.cssText = 'width:100%;height:100%;object-fit:cover'; box.appendChild(i);
    } else {
      const c = el('canvas'); c.width = c.height = 144; c.style.cssText = 'width:100%;height:100%;transform:scale(1.5)';
      if (window.__pxAcc) window.__pxAcc.disc(c, cfg.gear); box.appendChild(c);
    }
    return box;
  }
  const GAME = `.ct{background:radial-gradient(700px 300px at 50% 0,#3b2378 0,transparent 70%)}
.pc{border:2px solid #3a3360;background:linear-gradient(#211d38,#12111c);transition:transform .15s}.pc:hover{transform:translateY(-3px);border-color:#8a5cf5}
.hud{display:flex;align-items:center;gap:22px;padding:20px;border-radius:18px;border:2px solid #8a5cf5;background:linear-gradient(120deg,#2a1d55,#0f0e18);box-shadow:0 0 24px #8a5cf566;margin-bottom:16px;color:#fff}
.hud>div:last-child{flex:1}.hud b{font-size:26px;margin-right:12px}.hud .bar{height:14px;margin:12px 0 4px}
.st{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:18px}.st div{background:#15131f;border:1px solid #3a3360;border-radius:12px;padding:10px;text-align:center;color:#aaa}.st b{display:block;font-size:24px;color:#fff}`;
  const nick = () => { let n = localStorage.getItem('player_name') || ''; try { n = JSON.parse(n) || n; } catch (e) {} return String(n); };
  /* insignia plateada con tus dos letras */
  function logo(size) {
    const d = el('div', '', (localStorage.getItem('avatar') || nick() || 'PX').replace(/"/g, '').slice(0, 2).toUpperCase());
    d.style.cssText = `width:${size}px;height:${size}px;box-sizing:border-box;flex:none;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#111;background:linear-gradient(135deg,#f4f4f4,#8d8d8d);border:${Math.max(2, size / 28)}px solid #fff;box-shadow:0 0 0 ${size / 16}px #ffffff55,0 0 ${size / 3}px #ffffff66;font:400 ${size * 0.4}px/1 'Times New Roman',serif;transform:scaleY(1)`;
    return d;
  }
  const MX = `.mx-top{display:flex;align-items:center;gap:14px;padding:18px 20px;border-radius:20px;color:#fff;background:linear-gradient(120deg,#5b32c9,#2a1a63 60%,#191430);border:1px solid #8a5cf566;box-shadow:0 10px 30px #0006}
.mx-box{padding:8px 16px;border-radius:14px;background:#0004;text-align:center;font-size:12px;color:#d9d0ff}.mx-box b{display:block;font-size:24px;color:#fff;white-space:nowrap}
.mx-sw{margin-left:auto;display:flex;align-items:center;gap:10px;font-weight:700;font-size:13px;background:none;border:0;color:#fff;cursor:pointer}
.mx-sw i{width:46px;height:26px;border-radius:20px;background:#4a4e59;position:relative;transition:.2s}.mx-sw i:after{content:'';position:absolute;width:20px;height:20px;left:3px;top:3px;border-radius:50%;background:#fff;transition:.2s}
.mx-sw.on i{background:#22c55e}.mx-sw.on i:after{left:23px}
.mx-h{display:flex;justify-content:space-between;margin:22px 0 10px;font-weight:800;font-size:16px;color:#fff}.mx-h span{font-size:12px;font-weight:600;color:#a9a3c4}
.mx-day{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.mx-c{padding:14px;border-radius:18px;color:#fff;background:linear-gradient(160deg,color-mix(in srgb,var(--c) 28%,#16181f),#16181f 70%);border:1px solid color-mix(in srgb,var(--c) 45%,transparent);transition:transform .15s}
.mx-c:hover{transform:translateY(-3px)}.mx-c .ic{font-size:30px}.mx-c .nm{font-weight:700;font-size:14px;margin:8px 0 12px;min-height:36px}
.mx-c .bar i{background:var(--c)}.mx-c .ft{display:flex;justify-content:space-between;align-items:center;margin-top:10px;font-size:12px;color:#b9bdc9}.mx-c .ft b{font-size:14px;color:#fff}`;
  const LOOK = { goals: ['<path d="M3 20V5h18v15M9 5v15M15 5v15M3 12h18"/>', '#22c55e'], saves: ['<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/>', '#38bdf8'],
    touches: ['<circle cx="12" cy="12" r="9"/><path d="M12 8l4 3-1.5 5h-5L8 11z"/>', '#f59e0b'], team: ['<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M3 20c0-7 10-7 10 0M11 20c0-7 10-7 10 0"/>', '#a78bfa'],
    matches: ['<path d="M5 21V4h12l-2 4 2 4H5"/>', '#fb7185'], minutes: ['<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>', '#2dd4bf'], doubles: ['<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', '#f43f5e'] };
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
    const c = CELS.find((v) => v[0] === id), put = CanvasRenderingContext2D.prototype.fillText, m = celMove(id, p), cy = y + m.y * r;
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
  const chosen = () => D.cels || (D.cel ? [D.cel] : []); /* hasta 3 equipadas */
  let lastCel = '';
  function celebrations(ct, redo) {
    const sel = chosen();
    ct.append(el('style', '', CSS + `.cl{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}.cl button{padding:0 0 10px;border-radius:18px;border:2px solid #2a2e37;background:radial-gradient(circle at 50% 40%,#2b2552,#12131a 75%);color:#fff;font:700 14px 'Segoe UI',Arial;cursor:pointer;overflow:hidden}.cl button.on{border-color:#22c55e;box-shadow:0 0 18px #22c55e66}.cl canvas{width:100%;display:block}`));
    ct.append(el('style', '', `.ch{padding:18px 20px;border-radius:20px;margin-bottom:16px;color:#fff;background:linear-gradient(120deg,#5b32c9,#2a1a63 60%,#191430);border:1px solid #8a5cf566;box-shadow:0 10px 30px #0006}
.ch-t{display:flex;align-items:center;justify-content:space-between;gap:12px}.ch-t b{font:italic 900 24px 'Segoe UI',Arial;display:block}.ch-t small{color:#d9d0ff;font-size:12px}.ch-n{font:900 22px 'Segoe UI',Arial;padding:6px 14px;border-radius:14px;background:#0004;white-space:nowrap}
.ch-s{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px}.ch-s button{display:flex;align-items:center;gap:8px;min-width:0;height:48px;padding:0 12px;border-radius:14px;border:2px dashed #ffffff40;background:#0003;color:#b7aee0;font:700 13px 'Segoe UI',Arial}
.ch-s button.on{border:2px solid var(--c);color:#fff;background:linear-gradient(90deg,color-mix(in srgb,var(--c) 35%,#0000),#0004);cursor:pointer}
.ch-s i{flex:none;width:12px;height:12px;border-radius:50%;background:var(--c,#ffffff30);box-shadow:0 0 10px var(--c,transparent)}.ch-s span{flex:1;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ch-s em{font-style:normal;opacity:.6}`));
    const head = el('div', 'ch'), title = el('div'), info = el('div', 'ch-t'), slots = el('div', 'ch-s');
    title.append(el('b', '', 'Tus celebraciones'), el('small', '', 'En cada gol tu chapa hace una al azar'));
    info.append(title, el('div', 'ch-n', `${sel.length}/3`));
    for (let i = 0; i < 3; i++) {
      const c = CELS.find((v) => v[0] === sel[i]), slot = el('button', c ? 'on' : '');
      slot.append(el('i'), el('span', '', c ? c[1] : 'Hueco libre'));
      if (c) {
        slot.style.setProperty('--c', c[3]); slot.title = `Quitar ${c[1]}`; slot.appendChild(el('em', '', '✕'));
        slot.onclick = () => { D.cels = sel.filter((v) => v !== c[0]); save(); redo(); };
      }
      slots.appendChild(slot);
    }
    head.append(info, slots); ct.appendChild(head);
    const grid = el('div', 'cl'); ct.appendChild(grid);
    const items = CELS.map(([id, name]) => {
      const b = el('button', sel.includes(id) ? 'on' : ''), cv = el('canvas'); cv.width = 420; cv.height = 300;
      b.append(cv, el('div', '', sel.includes(id) ? `✓ ${name}` : name));
      b.onclick = () => {
        if (!sel.includes(id) && sel.length >= 3) { toast('Ya tienes 3: quita una antes'); return; }
        D.cels = sel.includes(id) ? sel.filter((v) => v !== id) : [...sel, id]; save(); redo();
      };
      grid.appendChild(b); return [id, cv.getContext('2d')];
    });
    const me = (localStorage.getItem('avatar') || nick() || 'PX').replace(/"/g, '').slice(0, 2);
    const frame = () => {
      if (!grid.isConnected) return;
      const p = (performance.now() % 3000) / 3000;
      items.forEach(([id, c]) => {
        const m = celMove(id, p), r = 30;
        c.clearRect(0, 0, 420, 300); celExtras(c, 210, 190, r, id, p, '#e56e56');
        c.save(); c.translate(210, 190 + m.y * r); c.rotate(m.rot * Math.PI / 180); c.scale(m.sx, m.sy);
        c.beginPath(); c.arc(0, 0, r, 0, 6.3); c.fillStyle = id === 'camiseta' ? '#e8b48c' : '#e56e56'; c.fill(); c.lineWidth = 4; c.strokeStyle = '#000'; c.stroke();
        c.fillStyle = '#fff'; c.font = "900 30px 'Segoe UI'"; c.textAlign = 'center'; c.textBaseline = 'middle'; if (id !== 'camiseta') c.fillText(me, 0, 2); c.restore();
      });
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  /* ---- copia de seguridad: todo lo que guarda la extensión, en un archivo ---- */
  function backup(ct) {
    ct.appendChild(el('div', 'sec', 'Copia de seguridad'));
    row(ct, 'Guarda tu progreso y ajustes en un archivo', 'Exportar', () => chrome.storage.local.get(null, (data) => {
      const a = el('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'pxnteraApp', data })], { type: 'application/json' }));
      a.download = `kakaroto-progreso-${new Date().toLocaleDateString('sv')}.json`;
      DS.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }));
    row(ct, 'Recupera una copia (sustituye lo que tienes ahora)', 'Importar', () => {
      const input = el('input'); input.type = 'file'; input.accept = '.json';
      input.onchange = () => input.files[0]?.text().then((text) => {
        let copy = null; try { copy = JSON.parse(text); } catch (e) {}
        if (copy?.app !== 'pxnteraApp' || !copy.data?.pxGame) { toast('Ese archivo no es una copia de Kakaroto Client'); return; }
        chrome.storage.local.set(copy.data, () => {
          if (chrome.runtime.lastError) { toast('No se ha podido importar la copia'); return; }
          toast('Copia importada, recargando...'); setTimeout(() => window.top.location.reload(), 1500);
        });
      });
      input.click();
    });
  }

  function missions(ct) {
    ct.append(el('style', '', CSS + GAME + MX));
    if (roll()) save();
    const top = el('div', 'mx-top'), box = (html, label) => { const d = el('div', 'mx-box'); d.innerHTML = `<b>${html}</b>${label}`; top.appendChild(d); };
    box(`${COIN} ${D.coins}`, 'monedas');
    box(`${D.daily.streak}`, D.daily.streak === 1 ? 'día de racha' : 'días de racha');
    const sw = el('button', 'mx-sw' + (D.noMissions ? '' : ' on'));
    sw.append(el('span', '', D.noMissions ? 'Desactivadas' : 'Activadas'), el('i'));
    sw.onclick = () => { D.noMissions = !D.noMissions; save(); ct.textContent = ''; missions(ct); };
    top.appendChild(sw); ct.appendChild(top);
    if (D.noMissions) return;
    const head = (title, note) => { const h = el('div', 'mx-h', title); h.appendChild(el('span', '', note)); ct.appendChild(h); };
    const daily = picks(), done = daily.filter(([k, , goal]) => (D.daily.prog[k] || 0) >= goal).length;
    head('Misiones de hoy', `${done} de ${daily.length} hechas`);
    const days = el('div', 'mx-day'); ct.appendChild(days);
    daily.forEach(([k, name, goal, pay]) => {
      const v = Math.min(D.daily.prog[k] || 0, goal), c = el('div', 'mx-c'), [icon, color] = LOOK[k], ft = el('div', 'ft'), prize = el('b');
      c.style.setProperty('--c', color);
      const ic = el('div', 'ic'); ic.innerHTML = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</svg>`;
      prize.innerHTML = v >= goal ? 'Hecha ✓' : `${COIN} +${Math.round(pay * bonus())}`;
      ft.append(el('span', '', `${v} / ${goal}`), prize);
      c.append(ic, el('div', 'nm', name), bar(v, goal), ft); days.appendChild(c);
    });
    head('Misiones permanentes', 'Se repiten sin límite');
    const grid = el('div', 'pg'); ct.appendChild(grid);
    MISSIONS.forEach(([k, name, goal, pay]) => {
      const total = D.stats[k] || 0, v = total % goal, times = Math.floor(total / goal), c = el('div', 'pc'), [icon, word, c1, c2] = ART[k];
      const art = el('div'); art.style.cssText = `margin:0;padding:14px 6px 10px;background:radial-gradient(circle at 50% 30%,${c1},${c2})`;
      const pic = el('div'); pic.innerHTML = `<svg viewBox="0 0 100 64" width="100%" height="84">${icon}</svg>`; pic.style.filter = 'drop-shadow(0 4px 6px #0009)';
      const what = el('div', '', `${goal} ${word}`); what.style.cssText = "font:900 18px 'Segoe UI',Arial;text-shadow:0 2px 3px #000";
      art.append(pic, what); c.appendChild(art);
      const prize = el('div'); prize.innerHTML = `${COIN} <b>+${pay}</b>`;
      c.append(el('div', '', name), bar(v, goal), el('div', '', `${v} de ${goal}${times ? ` · hecha ×${times}` : ''}`), prize);
      grid.appendChild(c);
    });
  }
  function profiles(ct, redo) {
    const cfg = window.ZkrBus.cfg(), xp = D.xp ?? D.coins, lv = level(xp), from = 60 * (lv - 1) ** 2, to = 60 * lv ** 2;
    ct.appendChild(el('style', '', CSS + GAME + FX));
    const hud = el('div', 'hud'), info = el('div'), money = el('div');
    money.hidden = true;
    info.append(el('b', '', nick() || 'Jugador'), badge(D.tag), bar(xp - from, to - from), el('div', '', `Nivel ${lv} · ${xp - from} de ${to - from} XP`), money);
    hud.append(logo(110), info); ct.appendChild(hud);
    const st = el('div', 'st'); ct.appendChild(st);
    [['goals', 'Goles'], ['saves', 'Paradas'], ['matches', 'Partidas'], ['minutes', 'Minutos']].forEach(([k, n]) => { const d = el('div', '', n); d.prepend(el('b', '', D.stats[k] || 0)); st.appendChild(d); });
    ct.appendChild(el('div', 'sec', 'Colección de etiquetas'));
    row(ct, D.noTag ? 'Etiquetas desactivadas' : 'Etiquetas activadas', D.noTag ? 'Activar' : 'Desactivar', () => {
      D.noTag = !D.noTag; save(); shareTag(); redo();
    });
    const tags = el('div', 'pg'); ct.appendChild(tags);
    TAGS.forEach(([n, k, need]) => {
      const v = D.stats[k] || 0, got = v >= need, c = el('div', 'pc'); c.style.paddingTop = '8px';
      c.append(badge(n), bar(got ? 1 : v, got ? 1 : need), el('div', '', got ? ((D.tag || 'Novato') === n ? 'Equipada' : 'Equipar') : `Bloqueada · ${v} de ${need} ${UNIT[k]}`));
      if (got) { c.style.cursor = 'pointer'; c.onclick = () => { D.tag = n; save(); redo(); }; } else c.style.filter = 'grayscale(1) brightness(.7)';
      tags.appendChild(c);
    });
    window.__kkNames?.(ct);
    ct.appendChild(el('div', 'sec', 'Mis equipaciones'));
    const name = el('input'); name.placeholder = 'Nombre del perfil';
    const r = row(ct, '', 'Guardar actual', () => {
      const n = name.value.trim(); if (!n) { name.focus(); return; }
      D.profiles = [...D.profiles.filter((p) => p.name !== n), { name: n, tag: D.tag || 'Novato', cfg: JSON.parse(JSON.stringify(cfg)) }];
      save(); redo();
    });
    r.prepend(name);
    const list = el('div', 'pg'); ct.appendChild(list);
    D.profiles.forEach((p) => {
      const c = el('div', 'pc'), use = el('button', 'bt', 'Usar'), del = el('button', 'bt', 'Borrar');
      use.onclick = () => { window.ZkrBus.replace(JSON.parse(JSON.stringify(p.cfg))); D.tag = p.tag; save(); toast(`Perfil ${p.name} aplicado`); redo(); };
      del.onclick = () => { D.profiles = D.profiles.filter((q) => q !== p); save(); redo(); };
      c.append(avatar(p.cfg), el('b', '', p.name), badge(p.tag), el('br'), use, del); list.appendChild(c);
    });
    backup(ct);
  }

  /* la etiqueta se dibuja junto a tu nombre en la partida (inject.js) */
  const COLORS = { plata: '#d5d9e0', fuego: '#ff6a2b', hielo: '#6fd6ff', neon: '#d35cff', toxico: '#8dff4a', oro: '#ffc933', arcoiris: '#ff5c8a', sombra: '#8f86ff', sangre: '#ff3b4e' };
  function shareTag() {
    const t = TAGS.find((x) => x[0] === D.tag) || TAGS[0];
    DS.dataset.pxTag = D.noTag ? '' : t[0]; DS.dataset.pxTagColor = COLORS[t[3]]; DS.dataset.pxTagAura = t[4] ? '1' : '';
    listTag(t);
  }
  /* etiqueta junto a tu nombre en la lista de jugadores */
  function listTag(t) {
    const me = String(nick() || '');
    document.querySelectorAll('.player-list-item [data-hook="name"]').forEach((n) => {
      const old = n.querySelector('.tg-fx'), mine = !D.noTag && !!me && (n.firstChild?.textContent || '') === me;
      if (old && mine && old.textContent === t[0]) return;
      if (old) old.remove();
      if (!mine) return;
      if (!document.getElementById('px-tagfx')) { const st = document.createElement('style'); st.id = 'px-tagfx'; st.textContent = FX; DS.appendChild(st); }
      n.appendChild(badge(t[0]));
    });
  }
  window.kkCada(shareTag, 500);

  /* ---- tu insignia arriba a la derecha (abre el perfil) ---- */
  let me = null, drawn = '';
  function corner() {
    if (window !== window.top || !document.body) return;
    const docs = [document, ...[...document.querySelectorAll('iframe')].map((f) => { try { return f.contentDocument; } catch (e) { return null; } })];
    const playing = docs.some((d) => d && d.querySelector('.game-view'));
    if (!me) {
      me = el('button'); me.title = 'Mi perfil'; me.setAttribute('aria-label', 'Mi perfil');
      me.style.cssText = 'position:fixed;top:10px;right:14px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer;z-index:2147482500';
      me.onclick = () => window.__pxOpenTab && window.__pxOpenTab('profiles');
      document.body.appendChild(me);
    }
    const inRooms = docs.some((d) => d && [...d.querySelectorAll('.dialog h1')].some((h) => /room list/i.test(h.textContent)));
    me.style.display = !playing && docs.some((d) => d && d.getElementById('px-start')) ? '' : 'none';
    const key = nick() + localStorage.getItem('avatar');
    if (key !== drawn) { drawn = key; me.replaceChildren(logo(48)); }
  }
  window.kkCada(corner, 600);
  /* bloquea una tarjeta hasta comprarla */
  function guard(key, card, redo) {
    const price = 0; /* todo desbloqueado */
    if (!price || D.owned.includes(key)) return;
    const tagPrice = el('div'); tagPrice.innerHTML = `Bloqueado · ${COIN} ${price}`; card.appendChild(tagPrice);
    card.style.opacity = '.6';
    card.onclick = () => {
      if (D.coins < price) { toast(`Te faltan ${price - D.coins} monedas`); return; }
      D.coins -= price; D.owned = [...D.owned, key]; save(); toast('Desbloqueado'); redo();
    };
  }

  /* ---- salas favoritas ---- */
  function rooms() {
    const dlg = document.querySelector('.dialog.px-rooms'); if (!dlg) return;
    if (!document.getElementById('px-fav-css')) {
      const s = el('style', '', '.px-star{cursor:pointer;margin-right:8px}.px-star::before{content:"☆"}.px-star.on::before{content:"★";color:#ffcf33}#px-onlyfav{position:fixed;left:12px;bottom:12px;z-index:1000;background:#111;color:#fff;border:1px solid #444;border-radius:999px;padding:8px 16px;cursor:pointer}');
      s.id = 'px-fav-css'; DS.appendChild(s);
    }
    let btn = dlg.querySelector('#px-onlyfav');
    if (!btn) { btn = el('button'); btn.id = 'px-onlyfav'; btn.onclick = () => { D.onlyFavs = !D.onlyFavs; save(); rooms(); }; dlg.appendChild(btn); }
    /* a la derecha de los filtros (Show locked / full / empty), sin taparlos */
    const bar = dlg.querySelector('.filters');
    if (bar && btn.parentElement !== bar) { bar.style.display = 'flex'; bar.style.alignItems = 'center'; bar.style.gap = '6px'; bar.appendChild(btn); btn.style.cssText = 'position:static;margin:0 0 0 auto;cursor:pointer;white-space:nowrap;color:#fff;border:1px solid #444;font:inherit'; }
    const label = D.onlyFavs ? 'Ver todas las salas' : 'Ver solo favoritas';
    if (btn.textContent !== label) btn.textContent = label;
    dlg.querySelectorAll('tbody tr').forEach((tr) => {
      const cell = tr.querySelector('[data-hook="name"]') || tr.cells[0]; if (!cell) return;
      let star = cell.querySelector('.px-star');
      if (!star) {
        star = el('span', 'px-star'); cell.prepend(star);
        star.onclick = (e) => {
          e.stopPropagation(); const n = cell.textContent;
          D.favs = D.favs.includes(n) ? D.favs.filter((f) => f !== n) : [...D.favs, n]; save(); rooms();
        };
      }
      const fav = D.favs.includes(cell.textContent);
      if (star.classList.contains('on') !== fav) star.classList.toggle('on', fav);
      /* se usa una clase propia para no pisar el filtro por nombre y pais */
      tr.style.visibility = D.onlyFavs && !fav ? 'collapse' : '';
    });
  }
  window.kkCada(rooms, 500, true);
  window.__pxGame = { pages: { kkplus: (ct) => window.__kkPlusPage?.(ct, 'chat'), efectos: (ct) => window.__kkEfectosPage?.(ct), cele: celebrations, missions, profiles, video: (ct, redo) => window.__pxVideo.page(ct, redo) }, guard };
})();
