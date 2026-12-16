// Kleine menu's: toevoegen, wisselen en toevoegingen. Gedeeld door beginpagina, apparaat- en bonenpagina.
import { state } from '../store.js';
import { esc, sheet, toast } from '../ui.js';
import { icon, drawMachine, drawBag } from '../drawings.js';
import { devices, label, setActive, setActiveBean, activeBean, commit, go, showRecipe, activeMachine, getBean } from '../core.js';

export const SWAP_ICON = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 8a7.5 7.5 0 0 0-13-1.5M5 4v3h3"/><path d="M5 16a7.5 7.5 0 0 0 13 1.5M19 20v-3h-3"/></svg>';
export const GEAR_ICON = '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M19.03 10.43 L21.48 10.47 L21.48 13.53 L19.03 13.57 L18.08 15.86 L19.78 17.62 L17.62 19.78 L15.86 18.08 L13.57 19.03 L13.53 21.48 L10.47 21.48 L10.43 19.03 L8.14 18.08 L6.38 19.78 L4.22 17.62 L5.92 15.86 L4.97 13.57 L2.52 13.53 L2.52 10.47 L4.97 10.43 L5.92 8.14 L4.22 6.38 L6.38 4.22 L8.14 5.92 L10.43 4.97 L10.47 2.52 L13.53 2.52 L13.57 4.97 L15.86 5.92 L17.62 4.22 L19.78 6.38 L18.08 8.14 Z"/><circle cx="12" cy="12" r="2.8"/></svg>';

const CAT_NAAM = { machine: 'machine', molen: 'molen', opschuimer: 'melkopschuimer' };
const row = (href, ic, t, s, extra = '') => `<a class="row" href="${href}" data-close ${extra} style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${ic}</span><span class="grow"><span class="t">${t}</span>${s ? `<br><span class="s">${s}</span>` : ''}</span>${icon('chev', 'chev')}</a>`;

// Bovenaan apparaat- en bonenpagina: Toevoegen en Wissel.
export function actionBar(kind) {
  return `<div class="actbar"><button class="btn primary" data-bar="add" data-kind="${kind}">${icon('plus')} Toevoegen</button><button class="btn ghost" data-bar="swap" data-kind="${kind}">${SWAP_ICON} Wissel</button></div>`;
}

export function addDeviceSheet(cat = 'machine') {
  const q = cat === 'machine' ? '' : `?cat=${cat}`;
  sheet(`<h2>Nieuwe ${cat === 'machine' ? 'machine' : cat === 'molen' ? 'molen' : 'toevoeging'}</h2>
    ${row('#/scan/apparaat', icon('camera'), 'Scannen', 'Twee foto\'s, Claude zoekt de rest op')}
    ${row('#/bibliotheek' + q, icon('postazione'), 'Uit de bibliotheek', 'Kies een bekend model')}
    ${row('#/bibliotheek?zelf=1', icon('edit'), 'Zelf invullen', 'Kies alleen het soort')}`);
}

export function extrasSheet() {
  sheet(`<h2>Toevoegen</h2>
    <a class="row" href="#/" data-frother style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${drawMachine('opschuimer', {})}</span><span class="grow"><span class="t">Melkopschuimer</span><br><span class="s">Alleen het soort, zonder scan</span></span>${icon('chev', 'chev')}</a>
    <a class="row" href="#/" data-grinder style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${drawMachine('molen', { stijl: 'hand' })}</span><span class="grow"><span class="t">Koffiemolen</span><br><span class="s">Scannen of uit de bibliotheek</span></span>${icon('chev', 'chev')}</a>
    ${row('#/bibliotheek', icon('plus'), 'Iets anders', 'Tweede machine, handzetter, mokapot…')}`, {
    onMount: (el, close) => {
      el.querySelector('[data-frother]').onclick = async e => { e.preventDefault(); close(); const { frotherSheet } = await import('./devices.js'); setTimeout(frotherSheet, 150); };
      el.querySelector('[data-grinder]').onclick = e => { e.preventDefault(); close(); setTimeout(() => addDeviceSheet('molen'), 150); };
    },
  });
}

export function swapDeviceSheet(cat = 'machine') {
  const ds = devices(cat);
  sheet(`<h2>Andere ${esc(CAT_NAAM[cat] || '')}</h2>
    ${ds.length ? `<div class="grid2">${ds.map(d => `<button class="tile ${state.actief[cat] === d.id ? 'on' : ''}" data-dev="${d.id}">${state.actief[cat] === d.id ? '<span class="pill on badge">in gebruik</span>' : ''}${drawMachine(d.type, d.look)}<div class="name">${esc(label(d))}</div></button>`).join('')}</div>` : '<p class="muted">Nog niets om uit te kiezen.</p>'}
    <div class="btnrow" style="margin-top:12px"><button class="btn ghost" data-new>${icon('plus')} Toevoegen</button></div>`, {
    onMount: (el, close) => el.addEventListener('click', e => {
      const t = e.target.closest('[data-dev]');
      if (t) { setActive(state.apparaten.find(x => x.id === t.dataset.dev)); close(); commit(); toast('Gewisseld'); }
      if (e.target.closest('[data-new]')) { close(); setTimeout(() => addDeviceSheet(cat), 150); }
    }),
  });
}

export function addBeanSheet() {
  sheet(`<h2>Nieuwe bonen</h2>
    ${row('#/scan/bonen', icon('camera'), 'Scannen', 'Voor- en achterkant van de zak')}
    ${row('#/bonen-nieuw', icon('edit'), 'Zelf invullen', 'Zonder foto\'s of Claude')}
    ${row('#/ideale-bonen', icon('star'), 'Welke bonen passen bij mij?', 'Advies voor je volgende zak')}`);
}

// Andere zak in gebruik kiezen. Is de vorige op? Dan kan hij meteen naar het archief.
export function swapBeanSheet() {
  const list = state.bonen.filter(x => x.status === 'voorraad');
  const cur = activeBean();
  if (!list.length) return addBeanSheet();
  sheet(`<h2>Andere bonen</h2><div class="grid2">${list.map(x => `<button class="tile ${cur?.id === x.id ? 'on' : ''}" data-bean="${x.id}">${cur?.id === x.id ? '<span class="pill on badge">in gebruik</span>' : ''}${drawBag(x)}<div class="name">${esc(x.naam || 'Bonen')}</div></button>`).join('')}</div>
    <div class="btnrow" style="margin-top:12px"><button class="btn ghost" data-new>${icon('plus')} Nieuwe zak</button></div>`, {
    onMount: (el, close) => el.addEventListener('click', e => {
      if (e.target.closest('[data-new]')) { close(); setTimeout(addBeanSheet, 150); return; }
      const t = e.target.closest('[data-bean]'); if (!t) return;
      const next = t.dataset.bean;
      close();
      if (!cur || cur.id === next) return;
      setTimeout(() => askFinished(cur, next), 150);
    }),
  });
}

function useBean(id) {
  const rec = setActiveBean(id);
  if (rec) showRecipe(activeMachine(), rec, getBean(id));
  commit();
  if (!rec) toast('Gewisseld.');
}

export function askFinished(cur, nextId) {
  sheet(`<h2>Is ${esc(cur.naam || 'de vorige zak')} op?</h2>
    <div class="center" style="margin:6px 0 12px"><div style="width:90px;height:100px;display:inline-block">${drawBag(cur)}</div></div>
    <div class="btnrow"><button class="btn primary block" data-op>Ja, naar het archief</button><button class="btn ghost block" data-nee>Nee, houd in voorraad</button></div>`, {
    onMount: (el, close) => {
      el.querySelector('[data-nee]').onclick = () => { close(); useBean(nextId); };
      el.querySelector('[data-op]').onclick = async () => {
        close(); useBean(nextId);
        const { finishSheet } = await import('./beans.js');
        setTimeout(() => finishSheet(cur, { stay: true }), 150);
      };
    },
  });
}

// Eén klik-afhandeling voor de Toevoegen/Wissel-balk, waar die ook staat.
document.addEventListener('click', e => {
  const b = e.target.closest('[data-bar]'); if (!b) return;
  const kind = b.dataset.kind;
  if (kind === 'bonen') (b.dataset.bar === 'add' ? addBeanSheet : swapBeanSheet)();
  else (b.dataset.bar === 'add' ? addDeviceSheet : swapDeviceSheet)(kind);
});
export { go };
