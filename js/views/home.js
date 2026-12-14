import { state, save } from '../store.js';
import { esc } from '../ui.js';
import { drawMachine, drawBag, icon, MACHINE_TYPES } from '../drawings.js';
import { today, italianDate } from '../data/quotes.js';
import { activeMachine, activeBean, activeGrinder, activeFrother, devices, label, settingsLine, maintenanceDue, go, commit, setActive } from '../core.js';

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;

export function home() {
  const q = today();
  const m = activeMachine(), b = activeBean();
  const banners = [];
  if (isIOS() && !standalone() && !state.ui.installWeg) banners.push(`<div class="banner"><span>${icon('phone')}</span><div class="grow"><b>Zet Koffie Maestro op je beginscherm.</b> Tik in Safari op ${icon('share').replace('class="ic ', 'style="width:16px;height:16px;vertical-align:-3px" class="ic ')} <b>Deel</b> en kies <b>Zet op beginscherm</b>.</div><button class="iconbtn" data-act="install-weg" aria-label="Sluiten">${icon('x')}</button></div>`);
  if (window.__installPrompt && !standalone()) banners.push(`<div class="banner"><span>${icon('phone')}</span><div class="grow"><b>Installeer de app</b> voor snel openen vanaf je beginscherm.</div><button class="btn small" data-act="install">Installeer</button></div>`);
  for (const d of state.apparaten) for (const t of maintenanceDue(d)) if (t.overdue) banners.push(`<a class="banner warn" href="#/apparaat/${d.id}" style="text-decoration:none"><span style="color:var(--red)">${icon('bell')}</span><div class="grow"><b>${esc(t.naam)}</b>: ${esc(label(d))} is aan de beurt.</div>${icon('chev', 'chev')}</a>`);
  const spegni = state.tips.spegni;
  if (m && m.automatisch_uit === false && spegni?.uit && !spegni.gedaan && (spegni.hint || 0) < 3) banners.push(`<div class="banner green"><span style="color:var(--green)">${icon('leaf')}</span><div class="grow small">Kleine tip: zet de machine uit na je laatste kopje.</div><button class="iconbtn" data-act="spegni-hint" aria-label="Sluiten">${icon('x')}</button></div>`);

  const machineCell = m
    ? `<a class="cell" href="#/apparaat/${m.id}" style="text-decoration:none;color:inherit">${drawMachine(m.type, m.look)}<div class="name">${esc(m.model || MACHINE_TYPES[m.type]?.naam)}</div><div class="meta">${esc(m.merk || 'La macchina')}</div></a>`
    : `<button class="cell" data-act="add-machine">${drawMachine('volautomaat', {})}<div class="name">La macchina</div><div class="meta">Voeg je machine toe</div></button>`;
  const beanCell = b
    ? `<a class="cell" href="#/bonen/${b.id}" style="text-decoration:none;color:inherit">${drawBag(b)}<div class="name">${esc(b.naam || 'Bonen')}</div><div class="meta">${esc([b.land, b.branding && b.branding + ' gebrand'].filter(Boolean).join(' · ') || b.brander)}</div></a>`
    : `<button class="cell" data-act="pick-bean">${drawBag({ verpakking: 'zak' })}<div class="name">I chicchi</div><div class="meta">${state.bonen.some(x => x.status === 'voorraad') ? 'Kies je bonen' : 'Scan je bonen'}</div></button>`;
  const rec = m && b && state.recepten[`${m.id}|${b.id}`];
  const extras = [activeGrinder(), activeFrother()].filter(Boolean);

  const list = (cat, title) => {
    const ds = devices(cat); if (!ds.length) return '';
    return `<h3>${title}</h3><div class="card" style="padding:4px 14px">${ds.map(d => `<a class="row" href="#/apparaat/${d.id}" style="text-decoration:none;color:inherit"><span class="thumb">${drawMachine(d.type, d.look)}</span><span class="grow"><span class="t">${esc(label(d))}</span><br><span class="s">${esc(MACHINE_TYPES[d.type]?.naam || '')}${state.actief[d.categorie] === d.id ? ' · in gebruik' : ''}</span></span>${state.actief[d.categorie] === d.id ? '<span class="pill on">attivo</span>' : `<button class="btn small ghost" data-act="activate" data-id="${d.id}">Gebruik</button>`}</a>`).join('')}</div>`;
  };

  return {
    landscape: 'colline',
    html: `
    <p class="eyebrow">${esc(italianDate())}</p>
    <h1 class="hello">${esc(q.greeting)}</h1>
    <p class="quote">“${esc(q.it)}”</p>
    <p class="quote-nl">${esc(q.nl)}</p>
    <div style="margin-top:18px">${banners.join('')}</div>
    <p class="eyebrow center" style="margin-top:30px">La tua postazione</p>
    <div class="duo">${machineCell}<span class="divider"></span>${beanCell}</div>
    ${extras.length ? `<p class="center muted small" style="margin:6px 0 0">met ${extras.map(e => esc(label(e))).join(' en ')}</p>` : ''}
    <p class="settings-line">${esc(settingsLine(m)) || (m ? '' : '&nbsp;')}</p>
    ${rec ? `<p class="center tiny muted" style="margin-top:-8px">${icon('star').replace('class="ic ', 'style="width:13px;height:13px;vertical-align:-2px" class="ic ')} Perfetto-instelling voor deze bonen</p>` : ''}
    <div class="center"><button class="btn serif" data-act="perfeziona" ${m ? '' : 'disabled'}>${icon('cup')} Perfeziona la mia tazza</button></div>
    <div style="margin-top:40px">
      ${list('machine', 'Le macchine <span class="muted small">· machines</span>')}
      ${list('molen', 'Il macinino <span class="muted small">· molens</span>')}
      ${list('opschuimer', 'Il montalatte <span class="muted small">· opschuimers</span>')}
      <div class="btnrow"><a class="btn ghost" href="#/scan/apparaat">${icon('camera')} Apparaat scannen</a><a class="btn ghost" href="#/bibliotheek">${icon('postazione')} Uit de bibliotheek</a></div>
    </div>`,
    mount(root) {
      root.onclick = (e) => {
        const t = e.target.closest('[data-act]'); if (!t) return;
        const act = t.dataset.act;
        if (act === 'add-machine') go('/scan/apparaat');
        if (act === 'pick-bean') go(state.bonen.some(x => x.status === 'voorraad') ? '/dispensa' : '/scan/bonen');
        if (act === 'perfeziona') go('/perfeziona');
        if (act === 'install-weg') { state.ui.installWeg = true; save(); t.closest('.banner').remove(); }
        if (act === 'install') { window.__installPrompt?.prompt(); window.__installPrompt = null; t.closest('.banner').remove(); }
        if (act === 'spegni-hint') { const s = state.tips.spegni; s.hint = (s.hint || 0) + 1; save(); t.closest('.banner').remove(); }
        if (act === 'activate') { e.preventDefault(); const d = state.apparaten.find(x => x.id === t.dataset.id); setActive(d); commit(); }
      };
    },
  };
}
