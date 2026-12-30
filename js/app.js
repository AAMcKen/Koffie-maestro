import { load, state } from './store.js';
import { icon, landscape, drawMachine } from './drawings.js';
import { setRender, bumpNav, commit, maybeTip, zakjeVerouderd, vernieuwZakje } from './core.js';
import { unlockedItems } from './achievements.js';
import { home } from './views/home.js';
import { library, devicePage } from './views/devices.js';
import { scan, pendingScanRoute } from './views/scan.js';
import { extrasSheet } from './views/menus.js';
import { idealeBonen } from './views/ideaal.js';
import { onderhoudFlow, handleidingPage } from './views/onderhoud.js';
import { marchi } from './views/marchi.js';
import { showWhatsNew } from './views/nieuw.js';
import { dispensa, archivio, beanPage, beanForm } from './views/beans.js';
import { latteArt } from './views/latteart.js';
import { perfeziona } from './views/perfeziona.js';
import { barista, gezicht, vestiti, successi, verdi, verdiDetail, impostazioni } from './views/barista.js';
import { sheet } from './ui.js';

const app = document.getElementById('app');
const land = document.getElementById('landscape');
const nav = document.getElementById('tabs');

function route() {
  const raw = location.hash.slice(1) || '/';
  const [path, qs] = raw.split('?');
  const params = new URLSearchParams(qs || '');
  const seg = path.split('/').filter(Boolean);
  let tab = 'postazione', v;
  switch (seg[0]) {
    case undefined: v = home(); break;
    case 'dispensa': v = dispensa(); tab = 'dispensa'; break;
    case 'archivio': v = archivio(params); tab = 'archivio'; break;
    case 'barista': v = barista(); tab = 'barista'; break;
    case 'gezicht': v = gezicht(); tab = 'barista'; break;
    case 'vestiti': v = vestiti(); tab = 'barista'; break;
    case 'successi': v = successi(); tab = 'barista'; break;
    case 'verdi': v = seg[1] ? verdiDetail(seg[1]) : verdi(); tab = 'barista'; break;
    case 'impostazioni': v = impostazioni(); tab = 'barista'; break;
    case 'bibliotheek': v = library(params); break;
    case 'apparaat': v = devicePage(seg[1]); break;
    case 'scan': v = scan(seg[1] === 'bonen' ? 'bonen' : 'apparaat', params); tab = seg[1] === 'bonen' ? 'dispensa' : 'postazione'; break;
    case 'bonen': v = seg[2] === 'bewerk' ? beanForm(seg[1]) : beanPage(seg[1]); tab = 'dispensa'; break;
    case 'bonen-nieuw': v = beanForm(); tab = 'dispensa'; break;
    case 'perfeziona': v = perfeziona(params); break;
    case 'latteart': v = latteArt(seg[1]); tab = 'barista'; break;
    case 'marchi': v = marchi(); tab = 'barista'; break;
    case 'handleiding': v = handleidingPage(seg[1], params); break;
    case 'onderhoud': v = onderhoudFlow(seg[1], seg[2] === 'ontkalken' ? 'ontkalken' : 'reinigen', params); break;
    case 'ideale-bonen': v = idealeBonen(params); tab = 'dispensa'; break;
    default: v = home();
  }
  return { v, tab };
}

let lastPath = null, lastLand = null;
function render() {
  const { v, tab } = route();
  const path = location.hash.split('?')[0];
  app.innerHTML = v.html;
  app.onclick = null; app.onchange = null; app.oninput = null;
  v.mount?.(app);
  fitSvgs(app);
  const lk = v.landscape || 'colline';
  if (lk !== lastLand) { land.innerHTML = lk === 'none' ? '' : landscape(lk); lastLand = lk; }
  // Op de vier hoofdtabbladen het volle landschap; op tekstpagina's vervaagd, zodat tekst rustig leest.
  land.classList.toggle('zacht', !['/', '#/', '#/dispensa', '#/archivio', '#/barista'].includes(path || '/'));
  nav.querySelectorAll('a[data-tab]').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
  if (path !== lastPath) { window.scrollTo(0, 0); lastPath = path; setTimeout(maybeTip, 700); }
  document.title = 'Koffie Maestro';
}
setRender(render);
// Maak kleine itemtekeningen passend in hun vakje.
export function fitSvgs(root) {
  root.querySelectorAll('svg[data-fit]').forEach(s => {
    try { const b = s.getBBox(); if (!b.width) return; const pad = Math.max(b.width, b.height) * 0.12 + 2; const size = Math.max(b.width, b.height) + pad * 2; s.setAttribute('viewBox', `${b.x + b.width / 2 - size / 2} ${b.y + b.height / 2 - size / 2} ${size} ${size}`); s.removeAttribute('data-fit'); } catch {}
  });
}
new MutationObserver(() => fitSvgs(document.body)).observe(document.body, { childList: true, subtree: true });

// Lijntekening als menu-icoon: zonder grondlijn en strak bijgesneden, zodat hij net zo groot oogt als de andere icoontjes.
const fitDraw = type => drawMachine(type, {}, { aanrecht: true }).replace('<svg ', '<svg data-fit ');
function plusSheet() {
  const row = (href, ic, t, sub, extra = '') => `<a class="row" href="${href}" ${extra || 'data-close'} style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${ic}</span><span class="grow"><span class="t">${t}</span><br><span class="s">${sub}</span></span>${icon('chev', 'chev')}</a>`;
  sheet(`<h2>Aggiungi</h2>
    ${row('#/scan/bonen', icon('bag'), 'Bonen', 'Scannen of zelf invullen')}
    ${row('#/scan/apparaat', fitDraw('volautomaat'), 'Machine', 'Scannen, uit de bibliotheek of zelf invullen')}
    ${row('#/', fitDraw('opschuimer'), 'Toevoeging', 'Melkopschuimer, molen of iets anders', 'data-extras')}
    ${row('#/ideale-bonen', icon('star'), 'Ideale bonen', 'Waar let je op bij je volgende zak?')}`, { onMount: (el, close) => { el.querySelector('[data-extras]').onclick = e => { e.preventDefault(); close(); setTimeout(extrasSheet, 150); }; } });
}

async function boot() {
  nav.innerHTML = `<div class="in">
    <a href="#/" data-tab="postazione">${icon('postazione')}<span>Opstelling</span></a>
    <a href="#/dispensa" data-tab="dispensa">${icon('dispensa')}<span>Voorraad</span></a>
    <button class="plus" id="plus" aria-label="Toevoegen: bonen of apparaat scannen">${icon('plus')}</button>
    <a href="#/archivio" data-tab="archivio">${icon('archivio')}<span>Archief</span></a>
    <a href="#/barista" data-tab="barista">${icon('barista')}<span>Il Barista</span></a></div>`;
  document.getElementById('plus').onclick = plusSheet;
  await load();
  // App opnieuw geopend terwijl je nog op het antwoord van Claude wacht: meteen naar plakken.
  const open = (location.hash.slice(1) || '/') === '/' && pendingScanRoute();
  if (open) history.replaceState(null, '', '#' + open);
  window.addEventListener('hashchange', () => { bumpNav(); render(); });
  bumpNav();
  render();
  showWhatsNew(); // eerst, zodat tips en traguardi erachter wachten
  commit({ rerender: false });
  // Bonen zonder zakje-icoon, of met de oude kleurherkenning, een (nieuw) icoon geven
  const todo = state.bonen.filter(zakjeVerouderd);
  if (todo.length) { for (const b of todo) await vernieuwZakje(b); commit(); }
  // Achtergrond die (nog) niet verdiend is, terugzetten naar de standaard.
  const ak = state.avatar.aangekleed; const un = unlockedItems(state);
  if (ak.achtergrond && !un.has(ak.achtergrond)) { ak.achtergrond = 'toscana'; commit(); }
  if (ak.cornice && !un.has(ak.cornice)) { ak.cornice = null; commit(); }
  setTimeout(maybeTip, 1200);
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__installPrompt = e; });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js');
boot();
