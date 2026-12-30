/* Kakaroto Client - boton flotante con acceso directo a pelotas, jugador, cancha... */
(() => {
  if (window !== window.top || window.__pxQuick) return;
  window.__pxQuick = true;
  const TABS = [['ball', 'Pelotas'], ['player', 'Jugador'], ['field', 'Cancha'], ['goals', 'Porterías'], ['scoreboard', 'Marcador'], ['fonts', 'Fuentes'], ['image', 'Imagen'], ['extra', 'Extras']];
  const CSS = `
.veil{position:fixed;inset:36px 0 0 0;background:rgba(0,0,0,.66);display:none;align-items:center;justify-content:center}
.veil.open{display:flex}
.box{width:100%;height:100%;border-radius:0!important;border:0!important;display:flex;flex-direction:column;background:rgba(14,14,17,.97);border:1px solid #333339;border-radius:28px;overflow:hidden;color:#fff;font:14px 'Segoe UI',Arial,sans-serif}
header{display:flex;align-items:center;gap:16px;padding:18px 24px;border-bottom:1px solid #27272c}
header img{width:30px;height:30px;padding:9px;border-radius:50%;border:1px solid #3a3a41}
h2{margin:0;font-size:24px}header p{margin:2px 0 0;color:#96969e;font-size:12.5px}
button{cursor:pointer;font:700 13px 'Segoe UI',Arial,sans-serif;color:#fff;background:#1b1b1f;border:1px solid #37373e;border-radius:12px}
.x{margin-left:auto;width:40px;height:40px;font-size:22px}
main{flex:1;min-height:0;display:flex}
nav{width:190px;flex:none;border-right:1px solid #27272c;padding:14px;display:flex;flex-direction:column;gap:6px;overflow-y:auto}
nav button{text-align:left;padding:13px 16px;background:transparent;border-color:transparent;color:#b9b9c0;text-transform:uppercase;border-radius:999px}
nav button{border:1px solid transparent;border-radius:14px}
nav button.on{background:linear-gradient(#2a2a2e,#1a1a1e);color:#fff;border-color:#6a6a72}
.body{flex:1;min-width:0;overflow-y:auto;padding:18px}
footer{display:flex;justify-content:flex-end;padding:12px 20px;border-top:1px solid #27272c}
footer button{padding:12px 34px;text-transform:uppercase}
.body .zk-sw.on{background:#22b35e}
.body .zk-sw.on::after{background:#fff}
@media(max-width:600px){nav{width:130px}}`;
  let host, sh, tab = 'ball';
  function draw() {
    sh.querySelectorAll('nav button').forEach((b) => b.classList.toggle('on', b.dataset.t === tab));
    const body = sh.querySelector('.body'); body.textContent = ''; body.scrollTop = 0;
    const sec = document.createElement('div'); sec.className = 'zk-sec selected'; body.appendChild(sec);
    if (window.__pxMenu) window.__pxMenu.mount(sec, tab);
  }
  const toggle = (open) => {
    host.style.pointerEvents = open ? 'auto' : 'none';
    sh.querySelector('.veil').classList.toggle('open', open);
    if (open) draw(); else sh.querySelector('.body').textContent = '';
  };
  function build() {
    host = document.createElement('div'); host.id = 'px-quick';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147481500;pointer-events:none';
    sh = host.attachShadow({ mode: 'open' });
    const logo = chrome.runtime.getURL('img/panther.png');
    sh.innerHTML = `<style>${(window.__pxMenu && window.__pxMenu.css) || ''}${CSS}</style>
<div class="veil"><div class="box"><header><img alt="" src="${logo}"><div><h2>Kakaroto</h2><p>Personalizá tu juego</p></div><button class="x" aria-label="Cerrar">×</button></header>
<main><nav>${TABS.map(([id, n]) => `<button data-t="${id}">${window.__pxMenu ? window.__pxMenu.icon(id) : ''}${n}</button>`).join('')}</nav><div class="body"></div></main>
<footer><button class="done">Listo</button></footer></div></div>`;
    sh.querySelector('.x').onclick = sh.querySelector('.done').onclick = () => document.querySelector('#px-top button')?.click();
    sh.querySelectorAll('nav button').forEach((b) => { b.onclick = () => { tab = b.dataset.t; draw(); }; });
    ['keydown', 'keyup', 'keypress'].forEach((t) => host.addEventListener(t, (e) => { e.stopPropagation(); if (t === 'keydown' && e.key === 'Escape') document.querySelector('#px-top button')?.click(); }));
    document.documentElement.appendChild(host);
    window.__pxQuickToggle = toggle;
  }
  if (document.body) build(); else document.addEventListener('DOMContentLoaded', build, { once: true });
})();
