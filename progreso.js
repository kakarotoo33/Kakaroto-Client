/* Copia del progreso: Ctrl+Shift+E guarda, Ctrl+Shift+I restaura */
(() => {
  const LS = ['player_name', 'avatar', 'player_auth_key', 'kk_auths'];
  addEventListener('keydown', (e) => {
    if (!e.ctrlKey || !e.shiftKey) return;
    if (e.code === 'KeyE') {
      e.preventDefault();
      chrome.storage.local.get(null, (storage) => {
        const local = {};
        LS.forEach((k) => { const v = localStorage.getItem(k); if (v !== null) local[k] = v; });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'pxnteraApp', storage, local })], { type: 'application/json' }));
        a.download = 'kakaroto-progreso.json';
        a.click();
        alert('Este archivo incluye tus auth. Es como una contraseña: no se lo pases a nadie.');
      });
    } else if (e.code === 'KeyI') {
      e.preventDefault();
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = '.json';
      input.onchange = async () => {
        let d;
        try { d = JSON.parse(await input.files[0].text()); } catch { d = null; }
        if (!d || d.app !== 'pxnteraApp' || !d.storage) return alert('Ese archivo no es una copia de Kakaroto Client.');
        chrome.storage.local.set(d.storage, () => {
          if (chrome.runtime.lastError) return alert('No se pudo restaurar el progreso.');
          /* no se pierden los auth que ya hubiera aqui */
          const list = (s) => { try { return JSON.parse(s) || []; } catch { return []; } };
          const all = [...list(d.local?.kk_auths), ...list(localStorage.getItem('kk_auths'))];
          const cur = localStorage.getItem('player_auth_key');
          if (cur) all.push({ name: 'Auth anterior', key: cur });
          d.local = { ...d.local, kk_auths: JSON.stringify(all.filter((a, i) => all.findIndex((b) => b.key === a.key) === i)) };
          LS.forEach((k) => { if (d.local && typeof d.local[k] === 'string') localStorage.setItem(k, d.local[k]); });
          top.location.reload();
        });
      };
      input.click();
    }
  }, true);
})();
