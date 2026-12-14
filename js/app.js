import { load, state } from './store.js';
import { icon, landscape, drawMachine } from './drawings.js';
import { setRender, bumpNav, commit, maybeTip, makeZakje } from './core.js';
import { unlockedItems } from './achievements.js';
import { home } from './views/home.js';
import { library, devicePage } from './views/devices.js';
import { scan } from './views/scan.js';
import { frotherSheet } from './views/devices.js';
import { dispensa, archivio, beanPage, beanForm } from './views/beans.js';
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

function plusSheet() {
  sheet(`<h2>Aggiungi</h2><p class="muted small">Wat wil je toevoegen?</p>
    <a class="row" href="#/scan/bonen" data-close style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${icon('bag')}</span><span class="grow"><span class="t">Bonen scannen</span><br><span class="s">Foto van voor- en achterkant van de zak</span></span>${icon('chev', 'chev')}</a>
    <a class="row" href="#/scan/apparaat" data-close style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${icon('camera')}</span><span class="grow"><span class="t">Apparaat scannen</span><br><span class="s">Machine, molen of melkopschuimer</span></span>${icon('chev', 'chev')}</a>
    <a class="row" href="#/bibliotheek" data-close style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${icon('postazione')}</span><span class="grow"><span class="t">Uit de bibliotheek</span><br><span class="s">Kies je apparaat zonder te scannen</span></span>${icon('chev', 'chev')}</a>
    <a class="row" href="#/" data-frother style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${drawMachine('opschuimer', {})}</span><span class="grow"><span class="t">Melkopschuimer</span><br><span class="s">Kies alleen het soort, zonder scan</span></span>${icon('chev', 'chev')}</a>
    <a class="row" href="#/bonen-nieuw" data-close style="text-decoration:none;color:inherit"><span class="thumb" style="width:40px;height:40px">${icon('edit')}</span><span class="grow"><span class="t">Bonen zelf invullen</span><br><span class="s">Zonder foto's of Claude</span></span>${icon('chev', 'chev')}</a>`, { onMount: (el, close) => { el.querySelector('[data-frother]').onclick = e => { e.preventDefault(); close(); setTimeout(frotherSheet, 150); }; } });
}

async function boot() {
  nav.innerHTML = `<div class="in">
    <a href="#/" data-tab="postazione">${icon('postazione')}<span>La Postazione</span></a>
    <a href="#/dispensa" data-tab="dispensa">${icon('dispensa')}<span>La Dispensa</span></a>
    <button class="plus" id="plus" aria-label="Toevoegen: bonen of apparaat scannen">${icon('plus')}</button>
    <a href="#/archivio" data-tab="archivio">${icon('archivio')}<span>L'Archivio</span></a>
    <a href="#/barista" data-tab="barista">${icon('barista')}<span>Il Barista</span></a></div>`;
  document.getElementById('plus').onclick = plusSheet;
  await load();
  window.addEventListener('hashchange', () => { bumpNav(); render(); });
  bumpNav();
  render();
  commit({ rerender: false });
  // Oudere bonen zonder zakje-icoon alsnog een icoon geven
  const todo = state.bonen.filter(b => !b.zakje);
  if (todo.length) { for (const b of todo) await makeZakje(b); commit(); }
  // Achtergrond die (nog) niet verdiend is, terugzetten naar de standaard.
  const ak = state.avatar.aangekleed; const un = unlockedItems(state);
  if (ak.achtergrond && !un.has(ak.achtergrond)) { ak.achtergrond = 'toscana'; commit(); }
  if (ak.cornice && !un.has(ak.cornice)) { ak.cornice = null; commit(); }
  setTimeout(maybeTip, 1200);
}
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__installPrompt = e; });
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('./sw.js');
boot();
