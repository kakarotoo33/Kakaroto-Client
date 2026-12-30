/* Kakaroto Client - favoritas arriba, campanita, amigos, chat movible y gol del dia */
(() => {
  if (window.__kkPlus) return;
  window.__kkPlus = true;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (t, txt, css) => { const e = document.createElement(t); if (txt != null) e.textContent = txt; if (css) e.style.cssText = css; return e; };
  const S = { out: false, chat: false, color: '#000000', alpha: 35, size: 14, x: 10, py: null, clear: false, time: true, team: true, red: '#e8604c', blue: '#5689e5', names: 'player', name: '#ffd45c',
    ox: null, oy: 70, os: 14, them: '#e8604c', mine: '#2f9e55', oclear: false, w: 320, fpsPos: 'top', moved: false, bg: 'black' };
  const PAL = ['#ffd45c', '#ff7a6b', '#d77bff', '#7aa7ff', '#5ee38f', '#ff9f43', '#4fd8e0'];
  const rgba = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
  let friends = [], seen = {}, favs = null;
  const bells = new Set(), told = new Set(), teams = {};
  let lastRefresh = 0;
  const apply = () => { document.documentElement.dataset.kkFps = S.fpsPos; paintChat(); paintOut(); $$('.kk-preview').forEach(preview); };
  const save = () => { chrome.storage.local.set({ kkPlus2: S }); apply(); };
  const load = () => chrome.storage.local.get(['kkPlus2', 'kkFriends', 'kkSeen'], (r) => { Object.assign(S, r.kkPlus2); friends = r.kkFriends || []; seen = r.kkSeen || {}; apply(); });
  chrome.storage.onChanged.addListener(load);

  function toast(t) {
    const d = el('div', t, 'position:fixed;right:16px;top:16px;z-index:99999;background:#111;color:#fff;border:1px solid #8a5cf5;border-radius:12px;padding:10px 16px;font:600 14px Arial');
    d.dataset.kkToast = '1'; document.body.appendChild(d); setTimeout(() => d.remove(), 6000);
  }
  function beep() {
    try {
      const a = new AudioContext();
      [0, 0.25, 0.5].forEach((s) => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; g.gain.value = 0.15; o.connect(g).connect(a.destination); o.start(a.currentTime + s); o.stop(a.currentTime + s + 0.15); });
      setTimeout(() => a.close(), 1200);
    } catch (e) {}
  }

  /* ---------- lista de salas ---------- */
  function rooms() {
    const dlg = $('.dialog.px-rooms') || $('.roomlist-view');
    if (!dlg) return;
    if (!$('#kk-plus-css')) {
      const s = el('style', '.kk-bell{cursor:pointer;margin-left:6px;opacity:.35}.kk-bell::before{content:"🔔"}.kk-bell.on{opacity:1}[data-kkf]::after{content:attr(data-kkf);color:#ffd45c;margin-left:8px;font-size:12px}');
      s.id = 'kk-plus-css'; document.documentElement.appendChild(s);
    }
    const rows = $$('tbody tr', dlg), rank = new Map();
    for (const tr of rows) {
      const name = $('[data-hook="name"]', tr), num = $('[data-hook="players"]', tr);
      if (!name || !num) continue;
      const room = name.textContent, m = num.textContent.match(/(\d+)\s*\/\s*(\d+)/), full = m && +m[1] >= +m[2];
      const here = Object.keys(seen).filter((f) => seen[f].room === room && Date.now() - seen[f].t < 2 * 36e5 && friends.some((x) => x.name === f));
      const mark = here.length ? '👥 ' + here.join(', ') : '';
      if ((name.dataset.kkf || '') !== mark) mark ? (name.dataset.kkf = mark) : delete name.dataset.kkf;
      let b = $('.kk-bell', num);
      if (!b && (full || bells.has(room))) {
        b = el('span'); b.className = 'kk-bell'; b.title = 'Avísame cuando haya hueco'; num.appendChild(b);
        b.onclick = (e) => { e.stopPropagation(); bells.has(room) ? bells.delete(room) : bells.add(room); b.classList.toggle('on', bells.has(room)); };
      }
      if (b) b.classList.toggle('on', bells.has(room));
      if (bells.has(room) && m && !full) { bells.delete(room); beep(); toast('🔔 Ya puedes entrar en ' + room); }
      rank.set(tr, $('.px-star.on', tr) ? 0 : here.length ? 1 : 2);
    }
    /* favoritas arriba del todo, luego las de amigos; dentro de cada grupo, por distancia (ping) */
    const dist = (tr) => parseInt(($('[data-hook="distance"]', tr)?.textContent || '').replace(/[^\d]/g, '') || '99999', 10);
    const sorted = [...rank.keys()].sort((a, b) => rank.get(a) - rank.get(b) || dist(a) - dist(b));
    if (sorted.some((tr, i) => tr !== [...rank.keys()][i])) sorted.forEach((tr) => tr.parentNode.appendChild(tr));
    if (bells.size && Date.now() - lastRefresh > 10000) { lastRefresh = Date.now(); $('button[data-hook="refresh"]', dlg)?.click(); }
  }

  /* ---------- amigos dentro de la sala ---------- */
  function inside() {
    const view = $('.room-view');
    if (!view) { if (!$('.game-view')) told.clear(); return; }
    const room = $('[data-hook="room-name"]', view)?.textContent;
    let changed = false;
    for (const t of ['red', 'blue', 'spec']) $$(`.player-list-view.t-${t} .player-list-item [data-hook="name"]`, view).forEach((n) => {
      const who = n.firstChild?.textContent || '';
      teams[who] = t;
      if (!room || !friends.some((f) => f.name === who)) return;
      if (!seen[who] || seen[who].room !== room || Date.now() - seen[who].t > 60000) { seen[who] = { room, t: Date.now() }; changed = true; }
      if (!told.has(who)) { told.add(who); toast('👥 ' + who + ' está en esta sala'); }
    });
    if (changed) chrome.storage.local.set({ kkSeen: seen });
  }

  /* ---------- chat flotante ---------- */
  let box = null, list = null;
  function paintChat() {
    if (!box) return;
    box.style.left = (S.fpsPos === 'top' && !S.moved ? Math.max(0, (innerWidth - box.offsetWidth) / 2) : Math.max(0, Math.min(S.x, innerWidth - 60))) + 'px';
    place();
    box.style.setProperty('background-color', S.clear ? 'transparent' : (S.bg === 'gray' ? 'rgba(75,80,90,.9)' : 'rgba(0,0,0,.75)'), 'important');
    box.style.fontSize = S.size + 'px';
    box.style.width = S.w + 'px';
    list.style.maxHeight = (S.w > 320 ? 260 : S.w < 320 ? 130 : 180) + 'px';
    [...list.children].forEach(dress);
  }
  function place() {
    const free = innerHeight; /* se puede bajar hasta el borde */
    box.style.bottom = S.py == null ? '80px' : '';
    box.style.top = S.py == null ? '' : Math.max(0, Math.min(S.py, free - box.offsetHeight)) + 'px';
  }
  /* la caja de escribir es la del propio juego: se mueve dentro del chat flotante y se devuelve al apagarlo */
  let typed = null, home = null;
  function borrow() {
    const n = $('.chatbox-view .input');
    if (!n) return;
    home = n.parentNode; typed = n; box.appendChild(n);
  }
  function giveBack() {
    if (typed && home) home.appendChild(typed);
    typed = home = null;
  }

  /* pinta una linea con las opciones actuales */
  function dress(row) {
    const { who, text, at, t } = row.kk, team = t === 'red' ? S.red : t === 'blue' ? S.blue : '#9aa0a6';
    row.replaceChildren();
    row.style.cssText = 'padding:2px 0 2px 7px;border-left:3px solid ' + (S.team && who ? team : 'transparent');
    if (S.time) row.append(el('span', at + ' ', 'opacity:.6;font-size:.85em'));
    if (!who) return row.append(text);
    if (S.team) row.append(el('i', null, `display:inline-block;width:.65em;height:.65em;margin-right:5px;border-radius:2px;background:${team}`));
    const hash = [...who].reduce((h, c) => h + c.charCodeAt(0), 0);
    row.append(el('b', who + ': ', 'color:' + (S.names === 'team' ? team : S.names === 'one' ? S.name : PAL[hash % PAL.length])), text);
  }
  const line = (who, text, t) => { const row = el('div'); row.kk = { who, text, t, at: new Date().toTimeString().slice(0, 5) }; dress(row); return row; };

  /* ---------- aviso "sale de ellos / tuya" (se arrastra) ---------- */
  let out = null;
  function drag(node, grip, kx, ky) {
    grip.onpointerdown = (e) => {
      const dx = e.clientX - node.offsetLeft, dy = e.clientY - node.offsetTop;
      grip.setPointerCapture(e.pointerId); e.preventDefault();
      grip.onpointermove = (m) => { if (kx === 'x') S.moved = true; S[kx] = Math.max(0, m.clientX - dx); S[ky] = Math.max(0, m.clientY - dy); node.style.transform = ''; node.style.bottom = ''; node.style.left = S[kx] + 'px'; node.style.top = S[ky] + 'px'; };
      grip.onpointerup = grip.onpointercancel = () => { grip.onpointermove = null; save(); };
    };
  }
  function dressOut(node, theirs) {
    const col = theirs ? S.them : S.mine;
    node.textContent = theirs ? '▲ SALE DE ELLOS' : '▼ SALE TUYA';
    Object.assign(node.style, { color: S.oclear ? col : '#fff', background: S.oclear ? 'transparent' : col, border: '2px solid ' + col, borderRadius: '8px',
      font: `800 ${S.os}px Arial`, padding: '.4em 1em', textShadow: '0 1px 2px #000', whiteSpace: 'nowrap' });
    node.style.setProperty('background-color', S.oclear ? 'transparent' : col, 'important');
  }
  function paintOut() {
    const side = document.documentElement.dataset.kkSide;
    if (!S.out || !side || !$('.game-view')) { out?.remove(); out = null; return; }
    if (!out?.isConnected) {
      out = el('div', null, 'position:fixed;z-index:50;cursor:move;user-select:none');
      document.body.appendChild(out); drag(out, out, 'ox', 'oy');
      out.side = '';
    }
    const key = [side, S.os, S.them, S.mine, S.oclear].join();
    if (out.side === key) return;
    out.side = key; dressOut(out, side === 'them');
    out.style.left = S.ox == null ? '50%' : Math.min(S.ox, innerWidth - 80) + 'px'; out.style.top = Math.min(S.oy, innerHeight - 30) + 'px';
    out.style.transform = S.ox == null ? 'translateX(-50%)' : '';
  }
  new MutationObserver(paintOut).observe(document.documentElement, { attributes: true, attributeFilter: ['data-kk-side'] });

  /* centra el chat normal midiendo donde ha quedado en pantalla */
  function center() {
    const v = $('.game-view .chatbox-view');
    $$('[data-kkmid]').forEach((n) => { if (n !== v || S.chat || S.fpsPos !== 'top') { n.style.left = n.style.position = ''; delete n.dataset.kkmid; } });
    if (!v || S.chat || S.fpsPos !== 'top') return;
    const r = v.getBoundingClientRect(), old = +v.dataset.kkmid || 0;
    if (!r.width) return;
    const dx = Math.round(old + innerWidth / 2 - (r.left + r.width / 2));
    v.dataset.kkmid = dx; v.style.position = 'relative'; v.style.left = dx + 'px';
  }
  addEventListener('resize', center);

  function chat() {
    center();
    const log = $('.game-view') && $('.chatbox-view .log-contents');
    let css = $('#kk-chat-css');
    if (!css) { css = el('style'); css.id = 'kk-chat-css'; document.documentElement.appendChild(css); }
    const hide = S.chat && log ? '.chatbox-view .log,.chatbox-view [data-hook="drag"]{display:none!important}' +
      '#kk-box .input{display:flex;margin-top:6px}#kk-box .input button{display:none}#kk-box .input input{flex:1;min-width:0;padding:6px 9px;border-radius:7px;border:1px solid #fff4;background:#000c;color:#fff;font:inherit;outline:none}' +
      '.game-view .bottom-section,.game-view [data-hook="chatbox"],.game-view .chatbox-view,.game-view .chatbox-view-contents{height:auto!important;min-height:0!important;background:transparent!important}' : '';
    const mid = !S.chat && S.fpsPos === 'top' ? '.game-view .bottom-section{justify-content:center!important}.game-view .bottom-section>:has(.stats-view):not(:has(.chatbox-view)),.game-view .bottom-section>.stats-view{display:none!important}' +
      '.game-view .bottom-section>[data-hook="chatbox"]{flex:0 1 700px!important;margin:0 auto!important}.game-view .chatbox-view{width:100%!important;max-width:700px!important;margin-left:auto!important;margin-right:auto!important}' : '';
    const gray = S.bg === 'gray' && !(S.chat && log) ? 'html .chatbox-view,html .chatbox-view-contents,html .chatbox-view .log{background:#3f434b!important}html .chatbox-view input{background:#2e3138!important}' : '';
    if (css.textContent !== hide + mid + gray) css.textContent = hide + mid + gray;
    if (!S.chat || !log) { giveBack(); box?.remove(); box = null; return; }
    if (box?.isConnected && box.log === log) return;
    giveBack(); box?.remove();
    box = el('div', null, 'position:fixed;z-index:40;width:320px;padding:4px 8px 8px;border-radius:10px;color:#fff;font-family:Arial;text-shadow:0 1px 2px #000');
    const grip = el('div', '⠿', 'cursor:move;opacity:.6');
    list = el('div', null, 'max-height:180px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end');
    box.id = 'kk-box'; box.append(grip, list); borrow(); box.log = log; document.body.appendChild(box);
    drag(box, grip, 'x', 'py');
    const add = (p) => {
      if (p.nodeName !== 'P' || p.style.display === 'none' || /^(Controls|Extrapolation)/.test(p.textContent)) return;
      const m = !p.classList.contains('notice') && p.textContent.match(/^([^:]{1,25}): (.*)$/);
      list.appendChild(line(m ? m[1] : '', m ? m[2] : p.textContent, m ? teams[m[1]] : ''));
      while (list.children.length > 6) list.firstChild.remove();
      place();
    };
    [...log.children].slice(-6).forEach(add);
    new MutationObserver((l) => l.forEach((m) => m.addedNodes.forEach(add))).observe(log, { childList: true });
    paintChat();
  }

  /* ---------- gol del dia ---------- */
  let playing = false;
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  function replay(g) {
    if (!g || playing) return false;
    playing = true;
    const wrap = el('div', null, 'position:fixed;inset:0;z-index:100000;background:#000c;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;color:#fff;font:700 18px Arial');
    const c = el('canvas', null, 'width:min(90vw,800px);background:#4f8a4b;border-radius:12px'), x = el('button', 'Cerrar');
    c.width = 800; c.height = 450;
    wrap.append(el('div', 'Tu mejor gol del ' + g.day.split('-').reverse().join('/')), c, x); document.body.appendChild(wrap);
    const all = g.frames.flatMap((f) => [f.b, ...f.p]);
    const xs = all.map((a) => a[0]), ys = all.map((a) => a[1]);
    const x0 = Math.min(...xs) - 30, y0 = Math.min(...ys) - 30, k = Math.min(800 / (Math.max(...xs) + 30 - x0), 450 / (Math.max(...ys) + 30 - y0));
    const d = c.getContext('2d'), start = performance.now(), t0 = g.frames[0].t;
    const disc = (a, col) => { d.beginPath(); d.arc((a[0] - x0) * k, (a[1] - y0) * k, a[2] * k, 0, 7); d.fillStyle = col; d.fill(); d.stroke(); };
    let raf = 0, i = 0;
    const draw = (now) => {
      while (i < g.frames.length - 1 && g.frames[i + 1].t - t0 <= (now - start) * 0.7) i++;
      d.clearRect(0, 0, 800, 450); d.lineWidth = 2;
      g.frames[i].p.forEach((a) => disc(a, a[3])); disc(g.frames[i].b, '#fff');
      if (i < g.frames.length - 1) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    x.onclick = () => { cancelAnimationFrame(raf); wrap.remove(); playing = false; };
    return true;
  }
  function daily() {
    if ($('.game-view') || !$('.dialog') || document.hidden) return;
    const today = new Date().toLocaleDateString('sv'), b = read('kk_best'), g = b && b.day < today ? b : read('kk_prev');
    if (g && g.day < today && localStorage.getItem('kk_shown') !== g.day && replay(g)) localStorage.setItem('kk_shown', g.day);
  }

  /* ---------- ajustes: Client (aviso) y Visual (chat) ---------- */
  const CSS = `.kk-plus{color:#f4f4f5;font:14px/1.4 Arial,sans-serif;width:100%;margin:0 0 20px}
.kk-plus button.kk-dot{width:26px!important;min-width:26px!important;max-width:26px!important;height:26px!important;min-height:26px!important;padding:0!important;border-radius:50%!important;flex:none!important;border:1px solid #fff5!important}
.kk-plus button.kk-sw{width:40px!important;min-width:40px!important;height:22px!important;padding:0!important;flex:none!important;background:#3f3f46!important}.kk-plus button.kk-sw.on{background:#8a5cf5!important}
.kk-plus .kk-seg button{background:transparent!important}.kk-plus .kk-seg button.on{background:#8a5cf5!important}
.kk-plus .kk-preview{display:flex;align-items:center;justify-content:center;border-radius:16px;margin-bottom:12px;background:#718c5a}
.kk-plus[data-kind="chat"] .kk-preview{height:340px}.kk-plus[data-kind="chat"] .kk-preview>div{zoom:1.6}
.kk-plus[data-kind="out"] .kk-preview{height:140px}
.kk-plus .kk-r{display:flex;align-items:center;justify-content:space-between;gap:16px;min-height:56px;padding:0 18px;margin-bottom:9px;border-radius:16px;background:#181b21}
.kk-plus .kk-g{display:flex;gap:8px;align-items:center}
.kk-plus button{margin:0;min-width:0;height:auto;cursor:pointer;font:600 13px Arial;color:#f4f4f5;border:0;box-shadow:none}
.kk-plus button.kk-sw{width:40px;height:22px;padding:0;border-radius:22px;background:#3f3f46;position:relative;flex:none}
.kk-plus button.kk-sw::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:left .15s}
.kk-plus button.kk-sw.on{background:#8a5cf5}.kk-plus button.kk-sw.on::after{left:21px}
.kk-plus button.kk-dot{width:24px;height:24px;padding:0;border-radius:50%}
.kk-plus button.kk-dot.on{box-shadow:0 0 0 2px #121316,0 0 0 4px #fff}
.kk-plus .kk-seg{display:flex;background:#232429;border-radius:10px;padding:3px}
.kk-plus .kk-seg button{padding:6px 12px;border-radius:8px;background:transparent}.kk-plus .kk-seg button.on{background:#8a5cf5}`;
  const DOTS = ['#e8604c', '#f59e0b', '#ffd45c', '#2f9e55', '#5689e5', '#a855f7', '#ffffff', '#111111'];
  function preview(p) {
    if (p.dataset.kind === 'out') {
      const badge = el('div'); dressOut(badge, true);
      const mine = el('div', null, 'margin-left:14px'); dressOut(mine, false);
      p.replaceChildren(...(S.out ? [badge, mine] : [el('span', 'Aviso apagado')]));
      return;
    }
    const chatBox = el('div', null, `padding:8px 12px;border-radius:10px;color:#fff;text-shadow:0 1px 2px #000;font:${S.size}px Arial;background:${S.clear ? 'transparent' : (S.bg === 'gray' ? 'rgba(75,80,90,.9)' : 'rgba(0,0,0,.75)')}`);
    chatBox.append(line('Lauti', 'buena presión', 'blue'), line('Marce', 'ojo con la izquierda', 'red'), line('Nico', 'estoy solo', 'blue'));
    p.replaceChildren(chatBox);
  }
  window.__kkPlusPage = (ct, kind) => {
    $(`.kk-plus[data-kind="${kind}"]`, ct)?.remove();
    const root = el('div'); root.className = 'kk-plus'; root.dataset.kind = kind; kind === 'out' ? ct.prepend(root) : ct.append(root);
    const draw = () => {
      const prev = el('div'); prev.className = 'kk-preview'; prev.dataset.kind = kind; preview(prev); root.replaceChildren(el('style', CSS), prev);
      const set = (key, v) => { S[key] = v; save(); draw(); };
      const btn = (cls, txt, on, fn) => { const b = el('button', txt); b.type = 'button'; b.className = cls + (on ? ' on' : ''); b.onclick = (e) => { e.preventDefault(); fn(); }; return b; };
      const row = (label, ...nodes) => { const r = el('div'); r.className = 'kk-r'; const g = el('div'); g.className = 'kk-g'; g.append(...nodes); r.append(el('span', label), g); root.appendChild(r); };
      const toggle = (label, key) => { const b = btn('kk-sw', '', S[key], () => set(key, !S[key])); b.setAttribute('aria-label', label); row(label, b); };
      const colors = (label, key) => row(label, ...DOTS.map((c) => { const b = btn('kk-dot', '', S[key] === c, () => set(key, c)); b.style.setProperty('background-color', c, 'important'); b.setAttribute('aria-label', label + ' ' + c); return b; }));
      const pick = (label, key, opts) => { const g = el('div'); g.className = 'kk-seg'; g.append(...opts.map(([v, t]) => btn('', t, S[key] === v, () => set(key, v)))); row(label, g); };
      if (kind === 'out') {
        pick('Posición de los FPS', 'fpsPos', [['top', 'Arriba'], ['bottom', 'Abajo']]);
        toggle('Avisar de quién sale', 'out');
        if (!S.out) return;
        colors('Sale de ellos', 'them'); colors('Sale tuya', 'mine');
        pick('Tamaño', 'os', [[12, 'Pequeño'], [14, 'Normal'], [20, 'Grande']]);
        pick('Fondo', 'oclear', [[false, 'Color'], [true, 'Transparente']]);
        root.appendChild(el('p', 'En el partido puedes arrastrarlo donde quieras.', 'opacity:.6'));
        return;
      }
      pick('Color del chat', 'bg', [['black', 'Negro'], ['gray', 'Gris']]);
      toggle('Chat flotante', 'chat');
        pick('Tamaño del chat', 'w', [[260, 'Pequeño'], [320, 'Normal'], [460, 'Grande']]);
        pick('Tamaño de letra', 'size', [[12, 'Pequeña'], [14, 'Normal'], [18, 'Grande']]);
        pick('Fondo', 'clear', [[false, 'Oscuro'], [true, 'Transparente']]);
        toggle('Hora de cada mensaje', 'time'); toggle('Color de equipo', 'team');
        if (S.team) { colors('Equipo rojo', 'red'); colors('Equipo azul', 'blue'); }
        pick('Nombres', 'names', [['player', 'Variados'], ['team', 'Por equipo'], ['one', 'Un color']]);
        if (S.names === 'one') colors('Color de nombres', 'name');
    };
    draw();
  };

  load();
  window.kkCada(() => { if (document.body) rooms(); }, 500, true);
  window.kkCada(() => { if (!document.body) return; inside(); chat(); paintOut(); daily(); }, 500);
})();
