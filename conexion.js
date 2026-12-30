/* Kakaroto Client - Conexión: estado, diagnóstico, extrapolation automática y aviso de tirones */
(() => {
  'use strict';
  if (window === top || window.__kkNet) return;
  let cfg = { auto: false, cap: 150, warn: true };
  try { cfg = { ...cfg, ...JSON.parse(localStorage.getItem('kk_net')) }; } catch (e) {}
  const save = () => { try { localStorage.setItem('kk_net', JSON.stringify(cfg)); localStorage.setItem('kk_autoex', cfg.auto ? '1' : '0'); } catch (e) {} };
  const COL = { ok: '#3ddc84', mid: '#ffc53d', bad: '#ff5c5c', off: '#7b808c' };
  let pings = [], spikes = [], count = 0, frames = 0, fps = 0, best = 0, inMatch = false, score = '', applied = null, pending = true, lastT = performance.now(), ui = null, warnEnd = 0, badge = null;
  let counting = false;
  const tick = () => { if (!ui?.isConnected) { counting = false; fps = 0; return; } frames++; requestAnimationFrame(tick); };
  const count_ = () => { if (counting || !ui?.isConnected) return; counting = true; frames = 0; lastT = performance.now(); requestAnimationFrame(tick); };
  const median = (a) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; };
  const readPing = () => { const sv = document.querySelector('.stats-view'); const m = sv && sv.textContent.replace(/max\s*ping\D*\d+/i, '').match(/ping\D*(\d+)/i); return m ? +m[1] : null; };

  function diagnose() {
    if (pings.length < 5) return ['off', 'Entra en una sala para medir', 'Con unos segundos de partido basta.'];
    const ping = median(pings.map((p) => p.v)), recent = spikes.filter((t) => Date.now() - t < 60000).length;
    if (fps && (fps < 45 || (fps < 60 && fps < best * .7))) return ['bad', 'El problema parece tu PC', 'Los FPS están bajando. Pon el rendimiento en Ligero y cierra otras pestañas.'];
    if (recent >= 3) return ['bad', 'Tu conexión está dando saltos', 'Usa cable o acércate al router, y para descargas y vídeos.'];
    if (ping > 90) return ['mid', 'La sala te pilla lejos', 'El ping es alto pero estable. Busca una sala más cercana.'];
    return ['ok', 'Todo va bien', 'Ping estable y FPS correctos.'];
  }

  function extrapolate() {
    if (!cfg.auto || pings.length < 5 || !pending) return;
    const value = Math.min(cfg.cap, Math.round(median(pings.slice(-20).map((p) => p.v)) / 5) * 5);
    if (applied !== null && Math.abs(value - applied) < 10) { pending = false; return; }
    const i = document.querySelector('input[data-hook="input"]'), b = document.querySelector('[data-hook="send"]');
    if (!i || !b || i.value || document.activeElement === i) return;
    i.value = '/extrapolation ' + value; b.click(); applied = value; pending = false;
    try { localStorage.setItem('extrapolation', String(value)); } catch (e) {}
  }

  function warn(ping) {
    if (!badge || !badge.isConnected) { badge = document.createElement('div'); document.documentElement.appendChild(badge); }
    const low = document.documentElement.dataset.kkFps === 'bottom';
    badge.style.cssText = `position:fixed;left:180px;${low ? 'bottom' : 'top'}:12px;z-index:2147483000;pointer-events:none;padding:6px 12px;border-radius:10px;background:#2a1215ee;border:1px solid ${COL.bad};color:#fff;font:700 12px Arial`;
    badge.textContent = `⚠ Tirón ${ping} ms · ${count} en este partido`;
    warnEnd = Date.now() + 3000;
  }

  setInterval(() => {
    const now = performance.now(); fps = Math.round(frames * 1000 / (now - lastT)); frames = 0; lastT = now;
    if (!document.hidden) best = Math.max(best, fps); else fps = 0;
    const view = !!document.querySelector('.game-view'), ping = readPing();
    if (view !== inMatch) { inMatch = view; count = 0; pending = true; if (!view) { pings = []; applied = null; } }
    /* solo se cambia la extrapolation al entrar o después de un gol, nunca en mitad de una jugada */
    const s = ['red-score', 'blue-score'].map((h) => document.querySelector(`[data-hook="${h}"]`)?.textContent || '').join('-');
    if (s !== score) { score = s; pending = true; }
    if (view && ping !== null && !document.hidden) {
      const base = median(pings.map((p) => p.v));
      if (pings.length >= 5 && ping > base + Math.max(25, base * .4)) { spikes.push(Date.now()); count++; if (cfg.warn) warn(ping); }
      pings.push({ v: ping }); if (pings.length > 60) pings.shift();
      extrapolate();
    }
    spikes = spikes.filter((t) => Date.now() - t < 60000);
    if (badge && Date.now() > warnEnd) { badge.remove(); badge = null; }
    if (ui?.isConnected) { if (counting) paint(); else { paint(); count_(); } }
  }, 1000);

  const el = (tag, css, text) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (text !== undefined) e.textContent = text; return e; };
  const CARD = 'background:linear-gradient(160deg,#1d2130,#15171e);border:1px solid #2a2f3d;border-radius:18px;padding:18px;margin-bottom:12px';
  function paint() {
    const [level, title, help] = diagnose(), ping = pings.at(-1)?.v;
    const tone = ping === undefined ? COL.off : ping > 90 ? COL.bad : ping > 55 ? COL.mid : COL.ok;
    ui.ping.textContent = ping ?? '--'; ui.ping.style.color = tone;
    ui.fps.textContent = fps || '--'; ui.jumps.textContent = spikes.length;
    ui.dot.style.cssText = `width:12px;height:12px;flex:none;border-radius:50%;background:${COL[level]};box-shadow:0 0 14px ${COL[level]}`;
    ui.head.textContent = title; ui.help.textContent = help;
    ui.now.textContent = cfg.auto ? (applied === null ? 'Se aplicará al medir tu ping' : `Aplicada ahora: ${applied}`) : 'Apagada';
    const d = ui.chart.getContext('2d'), W = 600, H = 120, max = Math.max(100, ...pings.map((p) => p.v));
    d.clearRect(0, 0, W, H); d.strokeStyle = '#ffffff14'; d.lineWidth = 1;
    for (let y = 1; y < 4; y++) { d.beginPath(); d.moveTo(0, y * H / 4); d.lineTo(W, y * H / 4); d.stroke(); }
    if (pings.length < 2) return;
    const pts = pings.map((p, i) => [(i + 60 - pings.length) * W / 59, H - 6 - p.v / max * (H - 14)]);
    d.beginPath(); pts.forEach(([x, y], i) => d[i ? 'lineTo' : 'moveTo'](x, y)); d.strokeStyle = tone; d.lineWidth = 3; d.lineJoin = 'round'; d.stroke();
    d.lineTo(W, H); d.lineTo(pts[0][0], H); d.closePath(); d.fillStyle = tone + '22'; d.fill();
  }

  window.__kkNet = (host) => {
    host.textContent = '';
    ui = el('div', 'color:#f4f4f5;font:14px/1.4 Arial,sans-serif;width:100%');
    const stats = el('div', CARD), nums = el('div', 'display:flex;justify-content:space-around;text-align:center;margin-bottom:10px');
    const num = (key, label) => { const box = el('div'); ui[key] = el('div', 'font:900 38px Arial', '--'); box.append(ui[key], el('div', 'font-size:11px;color:#9096a1', label)); nums.append(box); };
    num('ping', 'PING (ms)'); num('fps', 'FPS'); num('jumps', 'TIRONES (último minuto)');
    ui.chart = el('canvas', 'width:100%;height:110px;display:block'); ui.chart.width = 600; ui.chart.height = 120;
    stats.append(nums, ui.chart);
    const diag = el('div', CARD + ';display:flex;gap:14px;align-items:center'), text = el('div');
    ui.dot = el('div'); ui.head = el('b', 'display:block;font-size:16px'); ui.help = el('span', 'color:#b4b8c2');
    text.append(ui.head, ui.help); diag.append(ui.dot, text);
    const opts = el('div', CARD);
    const row = (label, node) => { const r = el('div', 'display:flex;justify-content:space-between;align-items:center;gap:14px;min-height:40px'); r.append(el('span', '', label), node); opts.append(r); };
    const sw = (key) => { const b = el('button'); b.type = 'button'; const look = () => { b.textContent = cfg[key] ? 'Activado' : 'Apagado'; b.style.cssText = `border:0;border-radius:20px;padding:7px 16px;cursor:pointer;font:700 12px Arial;color:#fff;background:${cfg[key] ? '#8a5cf5' : '#3f3f46'}`; }; b.onclick = (e) => { e.preventDefault(); cfg[key] = !cfg[key]; pending = true; applied = null; save(); look(); paint(); }; look(); return b; };
    row('Extrapolation automática', sw('auto'));
    const cap = el('input', 'width:150px;accent-color:#8a5cf5'), val = el('b', 'min-width:34px;text-align:right', cfg.cap), wrap = el('div', 'display:flex;gap:10px;align-items:center');
    cap.type = 'range'; cap.min = 0; cap.max = 300; cap.step = 5; cap.value = cfg.cap;
    cap.oninput = () => { cfg.cap = +cap.value; val.textContent = cap.value; pending = true; save(); };
    wrap.append(cap, val); row('Tope máximo', wrap);
    ui.now = el('div', 'font-size:12px;color:#9096a1;margin-bottom:8px'); opts.append(ui.now);
    row('Aviso de tirones en partida', sw('warn'));
    ui.append(stats, diag, opts); host.append(ui); paint();
  };
  save();
})();
