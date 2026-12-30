/* mundo de la pagina: copia el sonido del juego para poder grabarlo en los videos */
(() => {
  if (window.__kkTap || !window.AudioContext) return;
  window.__kkTap = true;
  const connect = AudioNode.prototype.connect, taps = new WeakMap();
  const tap = (ac) => {
    let d = taps.get(ac);
    if (!d) {
      d = ac.createMediaStreamDestination(); taps.set(ac, d);
      /* el audio solo sirve de puente con la extension: no se reproduce */
      const el = document.createElement('audio');
      el.dataset.kkTap = '1'; el.muted = true; el.srcObject = d.stream;
      document.documentElement.appendChild(el);
    }
    return d;
  };
  AudioNode.prototype.connect = function (target, ...rest) {
    const out = connect.call(this, target, ...rest);
    try { if (this.context instanceof AudioContext && target === this.context.destination) connect.call(this, tap(this.context)); } catch (e) {}
    return out;
  };
})();
