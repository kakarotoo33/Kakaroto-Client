/* Kakaroto Client - un solo temporizador para las tareas de interfaz */
(() => {
  'use strict';
  const jobs = [];
  const hasGame = (d) => { try { return !!d?.querySelector('.game-view'); } catch (e) { return false; } };
  const playing = () => hasGame(document) || [...document.querySelectorAll('iframe')].some((f) => { try { return hasGame(f.contentDocument); } catch (e) { return false; } });
  /* fuera = true: la tarea solo sirve fuera del partido y se para mientras se juega */
  window.kkCada = (fn, ms, fuera) => jobs.push({ fn, ms, fuera, at: performance.now() + ms });
  setInterval(() => {
    const now = performance.now();
    let game = null;
    for (const j of jobs) {
      if (now < j.at - 20) continue;
      j.at = now + j.ms;
      if (j.fuera && (game ??= playing())) continue;
      try { j.fn(); } catch (e) { console.error(e); }
    }
  }, 100);
})();
