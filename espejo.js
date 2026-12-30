/* Kakaroto Client - segunda copia del progreso en haxball.com: si la extension
   se carga desde otra carpeta o se reinstala, se recupera sola */
(() => {
  'use strict';
  if (window !== window.top) return;
  const MARK = 'kkSpejo';
  const open = () => new Promise((ok, ko) => {
    const r = indexedDB.open('kk_espejo', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('s');
    r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error);
  });
  const run = async (mode, fn) => {
    const db = await open();
    return new Promise((ok, ko) => {
      const t = db.transaction('s', mode), q = fn(t.objectStore('s'));
      t.oncomplete = () => { db.close(); ok(q.result); };
      t.onerror = t.onabort = () => { db.close(); ko(t.error); };
    });
  };
  const all = () => new Promise((ok) => chrome.storage.local.get(null, ok));
  const set = (d) => new Promise((ok, ko) => chrome.storage.local.set(d, () => chrome.runtime.lastError ? ko(chrome.runtime.lastError) : ok()));
  const save = async () => { try { const d = await all(); await run('readwrite', (s) => s.put(d, 'progreso')); } catch (e) {} };
  let timer = null;
  const start = () => {
    save(); setInterval(save, 30000);
    chrome.storage.onChanged.addListener(() => { clearTimeout(timer); timer = setTimeout(save, 2000); });
  };
  (async () => {
    try {
      const marked = await new Promise((ok) => chrome.storage.local.get(MARK, (r) => ok(!!r[MARK])));
      if (!marked) {
        const copy = await run('readonly', (s) => s.get('progreso'));
        await set({ ...(copy || {}), [MARK]: true });
        if (copy) return location.reload();
      }
      start();
    } catch (e) { console.error('Kakaroto Client: copia del progreso', e); }
  })();
})();
