import { state, save } from '../store.js';
import { esc, sheet, toast } from '../ui.js';
import { drawMachine, drawBag, icon } from '../drawings.js';
import { drinkIcon, favoriteDrink } from './perfeziona.js';
import { GEAR_ICON, addDeviceSheet, addBeanSheet, extrasSheet } from './menus.js';
import { today, italianDate } from '../data/quotes.js';
import { activeMachine, activeBean, activeGrinder, activeFrother, label, maintenanceDue, go, groundWarning } from '../core.js';

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;

export function home() {
  const q = today();
  const m = activeMachine(), b = activeBean();
  const banners = [];
  if (isIOS() && !standalone() && !state.ui.installWeg) banners.push(`<div class="banner"><span>${icon('phone')}</span><div class="grow"><b>Zet Koffie Maestro op je beginscherm.</b> Tik in Safari op ${icon('share').replace('class="ic ', 'style="width:16px;height:16px;vertical-align:-3px" class="ic ')} <b>Deel</b> en kies <b>Zet op beginscherm</b>.</div><button class="iconbtn" data-act="install-weg" aria-label="Sluiten">${icon('x')}</button></div>`);
  if (window.__installPrompt && !standalone()) banners.push(`<div class="banner"><span>${icon('phone')}</span><div class="grow"><b>Installeer de app</b> voor snel openen vanaf je beginscherm.</div><button class="btn small" data-act="install">Installeer</button></div>`);
  for (const d of state.apparaten) for (const t of maintenanceDue(d)) if (t.overdue) banners.push(`<a class="banner warn" href="#/apparaat/${d.id}" style="text-decoration:none"><span style="color:var(--red)">${icon('bell')}</span><div class="grow"><b>${esc(t.naam)}</b>: ${esc(label(d))} is aan de beurt.</div>${icon('chev', 'chev')}</a>`);
  const gw = groundWarning(b, m);
  if (gw) banners.push(`<a class="banner warn" href="#/bonen/${b.id}" style="text-decoration:none"><span style="color:var(--red)">${icon('info')}</span><div class="grow small">${esc(gw)}</div></a>`);
  const spegni = state.tips.spegni;
  if (m && m.automatisch_uit === false && spegni?.uit && !spegni.gedaan && (spegni.hint || 0) < 3) banners.push(`<div class="banner green"><span style="color:var(--green)">${icon('leaf')}</span><div class="grow small">Kleine tip: zet de machine uit na je laatste kopje.</div><button class="iconbtn" data-act="spegni-hint" aria-label="Sluiten">${icon('x')}</button></div>`);

  const last = state.ui.laatsteBackup ? (Date.now() - new Date(state.ui.laatsteBackup)) / 864e5 : null;
  const sinds = state.bonen.length + state.apparaten.length ? (last == null ? 99 : last) : 0;
  if (sinds > 30 && !(state.ui.backupHint && (Date.now() - new Date(state.ui.backupHint)) / 864e5 < 14)) banners.push(`<a class="banner" href="#/impostazioni" style="text-decoration:none"><span>${icon('download')}</span><div class="grow small">Tijd voor een back-up.</div><button class="iconbtn" data-act="backup-weg" aria-label="Sluiten">${icon('x')}</button></a>`);

  // Een toonbank: een zwarte streep met daarop machine, molen, opschuimer en de zak met een stapeltje bonen.
  const g = activeGrinder(), fr = activeFrother();
  const items = [
    ...(m ? [`<a class="it cup" href="#/perfeziona" aria-label="Perfeziona">${drinkIcon(favoriteDrink(m))}</a>`] : []),
    m ? `<a class="it m" href="#/apparaat/${m.id}" aria-label="${esc(label(m))}">${drawMachine(m.type, m.look, { aanrecht: true })}</a>`
      : `<button class="it m empty" data-act="add-machine" aria-label="Machine toevoegen">${drawMachine('volautomaat', {}, { aanrecht: true })}</button>`,
    ...(m ? [g, fr].filter(Boolean).map(d => `<a class="it x ${d.categorie}" href="#/apparaat/${d.id}" aria-label="${esc(label(d))}">${drawMachine(d.type, d.look, { aanrecht: true })}</a>`) : []),
    b ? `<a class="it bg" href="#/bonen/${b.id}" aria-label="${esc(b.naam || 'Bonen')}">${drawBag(b, { aanrecht: true })}</a>`
      : `<button class="it bg empty" data-act="add-bean" aria-label="Bonen toevoegen">${drawBag({}, { aanrecht: true })}</button>`,
  ];
  const dots = `<div class="dots">
    ${m ? `<a class="dot" data-for="m" href="#/apparaat/${m.id}" aria-label="Machine: instellingen, toevoegen of wisselen">${GEAR_ICON}</a>${fr ? '' : `<button class="dot small" data-for="p" data-act="extras" aria-label="Melkopschuimer, molen of iets anders toevoegen">${icon('plus')}</button>`}`
      : `<button class="dot" data-for="m" data-act="add-machine" aria-label="Machine toevoegen">${icon('plus')}</button>`}
    ${b ? `<a class="dot" data-for="b" href="#/bonen/${b.id}" aria-label="Bonen: info, toevoegen of wisselen">${GEAR_ICON}</a>` : `<button class="dot" data-for="b" data-act="add-bean" aria-label="Bonen toevoegen">${icon('plus')}</button>`}
  </div>`;

  return {
    landscape: 'colline',
    html: `
    <p class="eyebrow center">${esc(italianDate())}</p>
    <h1 class="hello center${q.greeting ? '' : ' line'}">${esc(q.line)}</h1>
    <div style="margin-top:18px">${banners.join('')}</div>
    <div class="toonbank-wrap"><div class="toonbank${m ? '' : ' leeg'}"><div class="row5">${items.join('')}</div><div class="streep" aria-hidden="true"></div>${dots}</div></div>
    <div class="center" style="margin-top:44px"><button class="btn serif" data-act="perfeziona" ${m ? '' : 'disabled'}>${icon('cup')} Perfeziona</button><p class="tiny muted" style="margin:8px 0 0">zet de perfecte kop</p></div>`,
    mount(root) {
      placeDots(root);
      root.onclick = (e) => {
        const t = e.target.closest('[data-act]'); if (!t) return;
        const act = t.dataset.act;
        if (act === 'add-machine') addDeviceSheet('machine');
        if (act === 'add-bean') addBeanSheet();
        if (act === 'extras') extrasSheet();
        if (act === 'backup-weg') { e.preventDefault(); state.ui.backupHint = new Date().toISOString(); save(); t.closest('.banner').remove(); }
        if (act === 'perfeziona') go('/perfeziona');
        if (act === 'install-weg') { state.ui.installWeg = true; save(); t.closest('.banner').remove(); }
        if (act === 'install') { window.__installPrompt?.prompt(); window.__installPrompt = null; t.closest('.banner').remove(); }
        if (act === 'spegni-hint') { const s = state.tips.spegni; s.hint = (s.hint || 0) + 1; save(); t.closest('.banner').remove(); }
      };
    },
  };
}

// Tandwieltjes midden onder machine en zak, het plusje ernaast. Past de toonbank in de breedte.
function placeDots(root) {
  const tb = root.querySelector('.toonbank'); if (!tb) return;
  requestAnimationFrame(() => {
    tb.style.zoom = '';
    const avail = root.querySelector('.toonbank-wrap').clientWidth;
    if (tb.offsetWidth > avail) tb.style.zoom = (avail / tb.offsetWidth).toFixed(3);
    const mid = sel => { const el = tb.querySelector(sel); return el ? el.offsetLeft + el.offsetWidth / 2 : null; };
    const set = (k, x) => { const d = tb.querySelector(`.dot[data-for="${k}"]`); if (d && x != null) d.style.left = (x - d.offsetWidth / 2) + 'px'; };
    const mx = mid('.it.m');
    set('m', mx); set('b', mid('.it.bg')); if (mx != null) set('p', mx + 46);
  });
}
