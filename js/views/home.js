import { state, save } from '../store.js';
import { esc, sheet, toast } from '../ui.js';
import { drawMachine, drawBag, icon, MACHINE_TYPES } from '../drawings.js';
import { today, italianDate } from '../data/quotes.js';
import { activeMachine, activeBean, activeGrinder, activeFrother, devices, label, settingsLine, maintenanceDue, go, commit, setActive, groundWarning, setActiveBean } from '../core.js';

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

  // Alleen icoontjes, naast elkaar: machine, molen, opschuimer en bonen.
  const g = activeGrinder(), fr = activeFrother();
  const plus = `<span class="addbadge">${icon('plus')}</span>`;
  const items = [
    m ? `<a class="seticon big" href="#/apparaat/${m.id}" aria-label="${esc(label(m))}">${drawMachine(m.type, m.look, { aanrecht: true })}</a>`
      : `<button class="seticon big empty" data-act="add-machine" aria-label="Machine toevoegen">${drawMachine('volautomaat', {}, { aanrecht: true })}${plus}</button>`,
    ...[g, fr].filter(Boolean).map(d => `<a class="seticon ${d.categorie}" href="#/apparaat/${d.id}" aria-label="${esc(label(d))}">${drawMachine(d.type, d.look, { aanrecht: true })}</a>`),
    b ? `<button class="seticon bag" data-act="beans" aria-label="${esc(b.naam || 'Bonen')}: bonen wisselen">${drawBag(b, { aanrecht: true })}</button>`
      : `<button class="seticon bag empty" data-act="pick-bean" aria-label="Bonen kiezen">${drawBag({}, { aanrecht: true })}${plus}</button>`,
  ];

  return {
    landscape: 'colline',
    html: `
    <p class="eyebrow center">${esc(italianDate())}</p>
    <h1 class="hello center${q.greeting ? '' : ' line'}">${esc(q.line)}</h1>
    <div style="margin-top:18px">${banners.join('')}</div>
    <div class="counter"><div class="setrow">${items.join('')}</div><div class="aanrecht" aria-hidden="true"></div></div>
    <div class="center" style="margin:6px 0 22px"><button class="linkbtn" data-act="wijzig">${icon('gear').replace('class="ic ', 'style="width:15px;height:15px;vertical-align:-3px" class="ic ')} Wijzig</button></div>
    <div class="center"><button class="btn serif" data-act="perfeziona" ${m ? '' : 'disabled'}>${icon('cup')} Perfeziona la mia tazza</button></div>`,
    mount(root) {
      root.onclick = (e) => {
        const t = e.target.closest('[data-act]'); if (!t) return;
        const act = t.dataset.act;
        if (act === 'add-machine') go('/scan/apparaat');
        if (act === 'pick-bean' || act === 'beans') { if (state.bonen.some(x => x.status === 'voorraad')) beanPicker(); else go('/scan/bonen'); }
        if (act === 'perfeziona') go('/perfeziona');
        if (act === 'install-weg') { state.ui.installWeg = true; save(); t.closest('.banner').remove(); }
        if (act === 'install') { window.__installPrompt?.prompt(); window.__installPrompt = null; t.closest('.banner').remove(); }
        if (act === 'spegni-hint') { const s = state.tips.spegni; s.hint = (s.hint || 0) + 1; save(); t.closest('.banner').remove(); }
        if (act === 'wijzig') wijzigSheet();
      };
    },
  };
}

// Eén knop voor alles wat je wilt veranderen: instellingen, wisselen, toevoegen.
function wijzigSheet() {
  const row = d => `<a class="row" href="#/apparaat/${d.id}" style="text-decoration:none;color:inherit"><span class="thumb">${drawMachine(d.type, d.look)}</span><span class="grow"><span class="t">${esc(label(d))}</span></span>${state.actief[d.categorie] === d.id ? '<span class="pill on">attivo</span>' : `<button class="btn small ghost" data-use="${d.id}">Gebruik</button>`}</a>`;
  const ds = ['machine', 'molen', 'opschuimer'].flatMap(c => devices(c));
  sheet(`<h2>La postazione</h2>
    ${ds.length ? `<div class="card" style="padding:4px 14px">${ds.map(row).join('')}</div>` : ''}
    <div class="btnrow" style="margin-top:12px"><a class="btn ghost" href="#/dispensa" data-close>${icon('dispensa')} Bonen</a></div>
    <div class="btnrow"><a class="btn ghost" href="#/scan/apparaat" data-close>${icon('camera')} Scannen</a><a class="btn ghost" href="#/bibliotheek" data-close>${icon('postazione')} Bibliotheek</a></div>`, {
    onMount: (el, close) => {
      el.onclick = e => {
        const u = e.target.closest('[data-use]');
        if (u) { e.preventDefault(); setActive(state.apparaten.find(x => x.id === u.dataset.use)); commit(); close(); return; }
        if (e.target.closest('a.row')) close();
      };
    },
  });
}

// Bonen wisselen vanaf de beginpagina: tik op een zak om hem te gebruiken.
function beanPicker() {
  const list = state.bonen.filter(x => x.status === 'voorraad');
  const cur = activeBean();
  sheet(`<h2>I chicchi</h2><div class="grid2">${list.map(x => `<button class="tile ${cur?.id === x.id ? 'on' : ''}" data-bean="${x.id}">${cur?.id === x.id ? '<span class="pill on badge">in uso</span>' : ''}${drawBag(x)}<div class="name">${esc(x.naam || 'Bonen')}</div></button>`).join('')}</div>
    <div class="btnrow" style="margin-top:12px">${cur ? `<a class="btn ghost" href="#/bonen/${cur.id}" data-close>Over deze zak</a>` : ''}<a class="btn ghost" href="#/scan/bonen" data-close>${icon('camera')} Nieuwe zak</a></div>`, {
    onMount: (el, close) => {
      el.addEventListener('click', e => {
        const t = e.target.closest('[data-bean]'); if (!t) return;
        const restored = setActiveBean(t.dataset.bean);
        close(); commit();
        toast(restored ? 'Gewisseld. Je Perfetto-instellingen zijn teruggezet.' : 'Gewisseld.');
      });
    },
  });
}
