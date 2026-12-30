/* mundo de la pagina: copia las repeticiones .hbr2 que descarga Haxball */
(() => {
  const click = HTMLAnchorElement.prototype.click;
  const grab = (a) => {
    if (/\.hbr2$/i.test(a.download || '') && !a.dataset.kk) fetch(a.href).then((r) => r.blob()).then((blob) => window.postMessage({ kkReplay: blob, name: a.download }, location.origin)).catch(() => {});
  };
  HTMLAnchorElement.prototype.click = function () { grab(this); return click.call(this); };
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[download]'); if (a && e.isTrusted) grab(a); }, true);
})();
