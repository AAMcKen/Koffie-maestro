// Lokale opslag in IndexedDB (blijft op het toestel). Eén state-object.
const DB = 'koffie-maestro', STORE = 'kv', KEY = 'state';
export const EMPTY = () => ({
  v: 1, apparaten: [], bonen: [], actief: { machine: null, molen: null, opschuimer: null, bonen: null },
  recepten: {}, tests: {}, avatar: { gezicht: null, aangekleed: { hoofd: [], naast: 'espresso', achtergrond: 'toscana' } },
  behaald: {}, tellers: { wissels: 0, onderhoud: 0, herkocht: 0, perfetto: 0, sacrilegio: 0 }, tips: {}, nieuw: [], ui: {}, keuzes: {},
});
function idb() {
  return new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(STORE);
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  });
}
async function get() {
  const db = await idb();
  return new Promise((res, rej) => { const t = db.transaction(STORE).objectStore(STORE).get(KEY); t.onsuccess = () => res(t.result); t.onerror = () => rej(t.error); });
}
async function put(v) {
  const db = await idb();
  return new Promise((res, rej) => { const t = db.transaction(STORE, 'readwrite'); t.objectStore(STORE).put(v, KEY); t.oncomplete = () => res(); t.onerror = () => rej(t.error); });
}
export let state = EMPTY();
const OLD_SHAPES = { zak: 'stazak', blok: 'blokbodem', rol: 'papier' };
export async function load() {
  try {
    const s = await get();
    if (s && s.v) state = migrate(s);
  } catch (e) {
    try { const ls = localStorage.getItem('km-state'); if (ls) state = migrate(JSON.parse(ls)); } catch {}
  }
  try { navigator.storage?.persist?.(); } catch {}
  return state;
}
function migrate(s) {
  const base = EMPTY();
  const ak = s.avatar?.aangekleed; if (ak && (!ak.achtergrond || ak.achtergrond === 'colline')) ak.achtergrond = 'toscana';
  for (const b of s.bonen || []) if (b.verpakking && OLD_SHAPES[b.verpakking]) b.verpakking = OLD_SHAPES[b.verpakking];
  return { ...base, ...s, actief: { ...base.actief, ...s.actief }, tellers: { ...base.tellers, ...s.tellers }, avatar: { ...base.avatar, ...s.avatar, aangekleed: { ...base.avatar.aangekleed, ...(s.avatar?.aangekleed || {}) } } };
}
let timer;
export function save() {
  clearTimeout(timer);
  timer = setTimeout(async () => {
    try { await put(JSON.parse(JSON.stringify(state))); }
    catch (e) { try { localStorage.setItem('km-state', JSON.stringify(state)); } catch {} }
  }, 150);
}
export async function saveNow() { clearTimeout(timer); await put(JSON.parse(JSON.stringify(state))); }
export function replaceState(s) { state = migrate(s); save(); }
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export function exportBlob() {
  const data = { app: 'koffie-maestro', exported: new Date().toISOString(), state };
  return new Blob([JSON.stringify(data)], { type: 'application/json' });
}
export function parseBackup(text) {
  const d = JSON.parse(text);
  if (d?.app !== 'koffie-maestro' || !d.state?.v) throw new Error('Dit is geen Koffie Maestro-back-up.');
  return d.state;
}

// Foto verkleinen tot max 1000px (JPEG), zodat opslag klein blijft.
export function shrinkPhoto(file, max = 1000, q = 0.75) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * k); cv.height = Math.round(img.height * k);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      res(cv.toDataURL('image/jpeg', q));
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Kon de foto niet lezen.')); };
    img.src = url;
  });
}
export function dataUrlToFile(dataUrl, name) {
  const [h, b] = dataUrl.split(',');
  const mime = h.match(/:(.*?);/)[1];
  const bin = atob(b); const arr = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
  return new File([arr], name, { type: mime });
}
