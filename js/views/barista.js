import { state, save, exportBlob, parseBackup, replaceState, EMPTY } from '../store.js';
import { esc, toast, sheet, download, confirmDialog, fmtDate, isoDay } from '../ui.js';
import { icon } from '../drawings.js';
import { drawAvatar, drawItem, ITEMS, FACE_OPTIONS, DEFAULT_FACE, SCENE_NAMES } from '../avatar.js';
import { ACHIEVEMENTS, GROEPEN, progress, unlockedItems, achievementForItem } from '../achievements.js';
import { TIPS, tipState } from '../tips.js';
import { go, back, commit } from '../core.js';
import { cup as laCup, FIGS as LA_FIGS } from './latteart.js';

const face = () => state.avatar.gezicht || DEFAULT_FACE;
const dressed = () => state.avatar.aangekleed;

const MEDAL = { apprendista: '#B5573A', giro: '#E8879F', uccelli: '#3F7C9C', sommelier: '#7A3B4E', manoferma: '#8C3B2E', collezionista50: '#7B5A3A', eresia: '#9E2B25', solubile: '#7FB7D6', archeologo: '#B08A56', carbonaro: '#2B2622', lidlfan: '#2F5DA8', dispensiere: '#9A6E45', scultore: '#9E9A94', mosaico: '#3F7C9C', laureato: '#5E7A3A', splendente: '#2F5DA8', tuttoincasa: '#C97A4A', poligamo: '#D9A54A', maestro: '#D9A54A', romano: '#C8414B', filtro: '#B08A56', eco: '#6F8F45', riciclo: '#4E6E8E', quanto: '#86A85A', certificato: '#5E7A3A', costiera: '#3F7C9C', veneziano: '#2F5F7A', primo: '#D9A54A', commercio: '#7E8450', biologico: '#5E7A3A', purista: '#D9A54A', oneclick: '#2F5F7A', cowboy: '#B5573A', moka: '#8A8275', sacrilegio: '#9E2B25', nonno: '#7A6A55', mammamia: '#C9827C', casanova: '#C8414B', criceto: '#B08A56', infedele: '#2B2622', fedele: '#C9827C', robusta: '#8C3B2E', viaggiatore: '#3F7C9C', collezionista: '#7B5A3A', pulito: '#6FA3B5', perfezionista: '#D9A54A', cialda: '#5E7A3A', senzausa: '#7FA36F', lattev: '#86A85A', spegni: '#4E6E8E', fungo: '#6F7A40', eroelocale: '#3F7C9C', eroeverde: '#5E7A3A' };
const LEVELS = ['Principiante', 'Apprendista', 'Appassionato', 'Intenditore', 'Esperto', 'Maestro', 'Gran Maestro'];
const laThumb = () => laCup(LA_FIGS.cuore.art);
export function medal(a, done) {
  return `<span class="disc" style="background:${a.trede ? ['#B0773E', '#9FA6AD', '#D9A54A'][a.trede - 1] : MEDAL[a.id] || '#8A8275'}">${drawMedalItem(a.item)}</span>`;
}
function drawMedalItem(key) {
  const it = ITEMS[key];
  if (!it) return '';
  if (it.slot === 'achtergrond') return `<svg viewBox="20 40 160 160" aria-hidden="true" style="width:58px;height:58px">${drawItemInner(key)}</svg>`;
  return drawItem(key);
}
const drawItemInner = (key) => drawItem(key).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
export function avatarName() { return state.avatar.naam || SCENE_NAMES[dressed().achtergrond] || 'Il Barista'; }

// Brons, zilver en goud van hetzelfde traguardo tonen we als één regel met één balk.
const tierBase = a => (a.trede ? a.id.replace(/\d$/, '') : a.id);
const tiersOf = a => ACHIEVEMENTS.filter(x => x.trede && tierBase(x) === tierBase(a)).sort((x, y) => x.trede - y.trede);
// Per groep: de hoogste behaalde trede, of de eerste als er nog niets behaald is.
function collapseTiers(list) {
  const seen = new Set(), out = [];
  for (const a of list) {
    if (!a.trede) { out.push(a); continue; }
    const base = tierBase(a); if (seen.has(base)) continue; seen.add(base);
    const t = tiersOf(a); out.push([...t].reverse().find(x => state.behaald[x.id]) || t[0]);
  }
  return out;
}
export function barista() {
  const visible = ACHIEVEMENTS.filter(a => !a.hidden);
  const done = visible.filter(a => state.behaald[a.id]);
  const shown = collapseTiers(visible), shownDone = shown.filter(a => state.behaald[a.id]);
  const lvl = Math.min(LEVELS.length, 1 + Math.floor(done.length / 3));
  const show = [...shownDone.sort((a, b) => state.behaald[b.id].localeCompare(state.behaald[a.id])), ...shown.filter(a => !state.behaald[a.id])].slice(0, 6);
  const greenDone = TIPS.filter(t => state.tips[t.id]?.gedaan).length;
  return {
    landscape: 'none',
    html: `<div class="avatar-stage" style="margin-top:6px">${drawAvatar(face(), dressed())}</div>
      <h1 class="title center" style="margin-top:12px">${esc(avatarName())}</h1>
      <p class="center muted small" style="letter-spacing:.04em;margin:4px 0 12px">Livello ${lvl} · ${LEVELS[lvl - 1]}</p>
      <div class="center"><a class="btn small" href="#/gezicht">Personalizza</a> <a class="btn small ghost" href="#/vestiti">Vestiti</a></div>
      <p class="eyebrow center" style="margin-top:30px">I tuoi traguardi · je mijlpalen</p>
      <div class="medals">${show.map(a => `<a class="medal2 ${state.behaald[a.id] ? '' : 'locked'}" href="#/successi" style="text-decoration:none">${medal(a)}<span>${esc(a.naam)}</span></a>`).join('')}</div>
      <p class="center"><a class="linkbtn" href="#/successi">Alle ${visible.length} traguardi (${done.length} behaald)</a></p>
      <div class="card" style="padding:4px 14px;margin-top:18px">
        <a class="row" href="#/verdi" style="text-decoration:none;color:inherit"><span class="thumb" style="width:36px;height:36px;color:var(--green)">${icon('leaf')}</span><span class="grow"><span class="t">Groene tips</span><span class="s">${greenDone} van ${TIPS.length} groene tips</span></span>${icon('chev', 'chev')}</a>
        <a class="row" href="#/marchi" style="text-decoration:none;color:inherit"><span class="thumb" style="width:36px;height:36px;color:var(--green)">${icon('check')}</span><span class="grow"><span class="t">Keurmerken</span><span class="s">Welke keurmerken het betrouwbaarst zijn</span></span>${icon('chev', 'chev')}</a>
        ${state.tellers.schuim ? `<a class="row" href="#/latteart" style="text-decoration:none;color:inherit"><span class="thumb" style="width:36px;height:36px">${laThumb()}</span><span class="grow"><span class="t">Latte art</span><span class="s">${Object.keys(state.tellers.latteart || {}).length} van 4 figuurtjes</span></span>${icon('chev', 'chev')}</a>` : ''}
        <a class="row" href="#/impostazioni" style="text-decoration:none;color:inherit"><span class="thumb" style="width:36px;height:36px">${icon('gear')}</span><span class="grow"><span class="t">Instellingen</span><span class="s">Back-up</span></span>${icon('chev', 'chev')}</a>
      </div>`,
  };
}

export function gezicht() {
  const f = { ...DEFAULT_FACE, ...face() };
  return {
    landscape: 'none',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><p class="eyebrow">Personalizza · je avatar maken</p><h1 class="title">Personalizza</h1>
      <div class="avatar-stage">${drawAvatar(f, dressed())}</div>
      <label class="f"><span>Naam van je barista</span><input type="text" data-naam maxlength="28" value="${esc(state.avatar.naam || '')}" placeholder="${esc(SCENE_NAMES[dressed().achtergrond] || 'Il Barista')}"></label>
      ${Object.entries(FACE_OPTIONS).map(([k, o]) => `<p class="small muted" style="margin:14px 0 4px">${o.label}</p><div class="seg">${Object.entries(o.opties).map(([v, l]) => o.kleur ? `<button class="swatch ${f[k] === v ? 'on' : ''}" style="background:${l}" data-k="${k}" data-v="${v}" aria-label="${esc(o.label)}: ${esc(v)}"></button>` : `<button class="${f[k] === v ? 'on' : ''}" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`).join('')}
      <div class="btnrow" style="margin-top:20px"><a class="btn primary block" href="#/vestiti">Verder naar Vestiti</a></div>`,
    mount(root) {
      root.onclick = e => {
        if (e.target.closest('[data-act="back"]')) return go('/barista');
        const b = e.target.closest('[data-k]'); if (!b) return;
        state.avatar.gezicht = { ...f, [b.dataset.k]: b.dataset.v }; commit();
      };
      root.onchange = e => { if (e.target.dataset.naam !== undefined) { state.avatar.naam = e.target.value.trim(); save(); } };
    },
  };
}

const SLOT_INFO = { hoofd: ['Testa', 'hoofd'], naast: ['In mano', 'in de hand'], achtergrond: ['Sfondo', 'achtergrond'], cornice: ['Cornice', 'lijst'] };
const slotOf = (key) => ['achtergrond', 'naast', 'cornice'].includes(ITEMS[key].slot) ? ITEMS[key].slot : 'hoofd';
const isOn = (key) => { const d = dressed(); const s = slotOf(key); return s === 'hoofd' ? d.hoofd.includes(key) : d[s] === key; };
function toggle(key) {
  const d = dressed(); const s = slotOf(key);
  if (s === 'hoofd') {
    if (d.hoofd.includes(key)) d.hoofd = d.hoofd.filter(k => k !== key);
    else {
      // twee hoeden tegelijk kan niet: vervang de vorige van hetzelfde soort
      const same = d.hoofd.find(k => ITEMS[k].slot === ITEMS[key].slot && ITEMS[key].slot === 'hoofd');
      if (same) d.hoofd = d.hoofd.filter(k => k !== same);
      d.hoofd.push(key);
      if (d.hoofd.length > 2) d.hoofd.shift();
    }
  } else d[s] = d[s] === key ? (s === 'achtergrond' ? 'toscana' : null) : key;
}
export function vestiti() {
  const un = unlockedItems(state);
  const groups = { hoofd: [], naast: [], achtergrond: [], cornice: [] };
  for (const k of Object.keys(ITEMS)) groups[slotOf(k)].push(k);
  // Wat je hebt staat bovenaan, de rest (op slot) eronder: minder scrollen.
  for (const g of Object.values(groups)) g.sort((a, b) => (un.has(b) ? 1 : 0) - (un.has(a) ? 1 : 0));
  return {
    landscape: 'none',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><p class="eyebrow">Vestiti · aankleden</p><h1 class="title">Vestiti</h1>
      <div class="avatar-stage">${drawAvatar(face(), dressed())}</div>
      ${Object.entries(groups).map(([s, keys]) => `<h3>${SLOT_INFO[s][0]} <span class="muted small" style="font-family:var(--sans)">· ${SLOT_INFO[s][1]}</span></h3><div class="vgrid">${keys.map(k => `<button class="vitem ${un.has(k) ? '' : 'locked'} ${isOn(k) ? 'on' : ''}" data-item="${k}" aria-label="${esc(ITEMS[k].naam)}${un.has(k) ? '' : ' (nog op slot)'}">${un.has(k) ? '' : icon('lock', 'lock')}${drawItem(k)}<span>${esc(ITEMS[k].naam)}</span></button>`).join('')}</div>`).join('')}`,
    mount(root) {
      root.onclick = e => {
        if (e.target.closest('[data-act="back"]')) return go('/barista');
        const b = e.target.closest('[data-item]'); if (!b) return;
        const k = b.dataset.item; const a = achievementForItem(k); const open = un.has(k);
        sheet(`<div class="center"><div style="width:160px;height:${slotOf(k) === 'achtergrond' ? 200 : 160}px;margin:0 auto">${drawItem(k)}</div><h2 style="margin-top:4px">${esc(ITEMS[k].naam)}</h2>
          ${a ? `<p class="eyebrow">${open ? 'Verdiend met' : 'Te verdienen met'}</p><p><b style="font-family:var(--serif);font-size:22px;font-weight:500">${esc(a.naam)}</b> <span class="muted">· ${esc(a.nl)}</span></p><p class="muted">${esc(a.hoe)}</p>${!open ? `<div class="prog" style="max-width:200px;margin:8px auto"><i style="width:${progress(state, a).v / a.goal * 100}%"></i></div><p class="tiny muted">${progress(state, a).v} van ${a.goal}</p>` : ''}` : '<p class="muted">Standaard achtergrond.</p>'}
          <div class="btnrow">${open ? `<button class="btn primary block" data-tog>${isOn(k) ? 'Uittrekken' : 'Aantrekken'}</button>` : '<button class="btn ghost block" data-close>Oké</button>'}</div></div>`, {
          onMount: (el, close) => { const t = el.querySelector('[data-tog]'); if (t) t.onclick = () => { toggle(k); close(); commit(); }; },
        });
      };
    },
  };
}

export function successi() {
  const vis = ACHIEVEMENTS.filter(a => !a.hidden);
  const tierRow = a => {
    const t = tiersOf(a), top = t[t.length - 1];
    const v = Math.min(a.val(state) || 0, top.goal);
    const got = [...t].reverse().find(x => state.behaald[x.id]);
    const next = t.find(x => !state.behaald[x.id]);
    const names = ['brons', 'zilver', 'goud'];
    return `<div class="ach"><span class="medal2 ${got ? '' : 'locked'}">${medal(got || t[0])}</span><span class="grow"><b style="font-family:var(--serif);font-size:20px;font-weight:500">${esc(t[0].naam)}</b> <span class="small muted">· ${esc(t[0].nl.replace(/ · brons$/, ''))}</span><br><span class="small">${esc(t[0].hoe.replace(/^\d+/, t.map(x => x.goal).join(' / ')))}</span>
      <div class="tierbar">${t.map((x, i) => { const lo = i ? t[i - 1].goal : 0; const f = Math.max(0, Math.min(1, (v - lo) / (x.goal - lo))); return `<span class="seg t${x.trede} ${state.behaald[x.id] ? 'on' : ''}"><i style="width:${f * 100}%"></i><em>${x.goal}</em></span>`; }).join('')}</div>
      <span class="tiny muted">${next ? `${v} van ${next.goal} voor ${names[next.trede - 1]}` : `Goud behaald ${fmtDate(state.behaald[top.id])}`}${got ? ` · ${esc(ITEMS[got.item]?.naam || '')}` : ''}</span></span></div>`;
  };
  const row = a => { if (a.trede) return a.trede === 1 ? tierRow(a) : ''; const p = progress(state, a); return `<div class="ach"><span class="medal2 ${p.done ? '' : 'locked'}">${medal(a)}</span><span class="grow"><b style="font-family:var(--serif);font-size:20px;font-weight:500">${esc(a.naam)}</b> <span class="small muted">· ${esc(a.nl)}</span><br><span class="small">${esc(a.hoe)}</span>${p.done ? `<br><span class="tiny muted">Behaald ${fmtDate(state.behaald[a.id])} · ${esc(ITEMS[a.item]?.naam || '')}</span>` : `<div class="prog"><i style="width:${p.v / p.goal * 100}%"></i></div><span class="tiny muted">${p.v} van ${p.goal}</span>`}</span></div>`; };
  return {
    landscape: 'none',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><p class="eyebrow">Mijlpalen</p><h1 class="title">I Traguardi</h1>
      ${GROEPEN.map(g => { const r = vis.filter(a => g.ids.includes(a.id)).map(row).join(''); return r ? `${g.naam ? `<h2${g.groen ? ' style="color:var(--green)"' : ''}>${esc(g.naam)}</h2>` : '<div style="height:18px"></div>'}${r}` : ''; }).join('')}`,
    mount(root) { root.onclick = e => { if (e.target.closest('[data-act="back"]')) go('/barista'); }; },
  };
}

export function verdi() {
  return {
    landscape: 'none',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><h1 class="title">Groene tips</h1>
      <a class="row" href="#/marchi" style="text-decoration:none;color:inherit"><span class="grow"><span class="t">Keurmerken</span><br><span class="s">Welke keurmerken het betrouwbaarst zijn</span></span>${icon('chev', 'chev')}</a>
      ${TIPS.map((t, i) => { const st = state.tips[t.id] || {}; return `${t.groep !== TIPS[i - 1]?.groep ? `<p class="eyebrow" style="margin:18px 0 2px">${esc(t.groep)}</p>` : ''}<a class="row" href="#/verdi/${t.id}" style="text-decoration:none;color:inherit"><span class="medal2 ${st.gedaan ? '' : 'locked'}" style="margin-right:4px">${medal(ACHIEVEMENTS.find(a => a.id === t.id))}</span><span class="grow"><span class="t">${esc(t.naam)}</span><br><span class="s">${esc(t.vraag)}</span></span>${st.gedaan ? '<span class="pill green">fatto</span>' : ''}${icon('chev', 'chev')}</a>`; }).join('')}`,
    mount(root) { root.onclick = e => { if (e.target.closest('[data-act="back"]')) go('/barista'); }; },
  };
}
export function verdiDetail(id) {
  const t = TIPS.find(x => x.id === id);
  if (!t) return { html: '<p>Onbekende tip.</p>' };
  const st = tipState(state, id);
  return {
    landscape: 'colline',
    html: `<button class="back" data-act="back">${icon('back')} Groene tips</button><p class="eyebrow" style="color:var(--green)">Groene tip</p><h1 class="title">${esc(t.naam)}</h1><p class="subtitle">${esc(t.kort)}</p>
      ${t.info.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}
      <div class="card small"><p class="eyebrow">Bron en zekerheid</p><p style="margin:0">${esc(t.bron)}</p></div>
      ${t.auto ? '' : `<div class="btnrow">${st.gedaan ? `<span class="btn ghost">${icon('check')} Fatto!</span><button class="linkbtn" data-act="undo">Toch niet</button>` : `<button class="btn primary block" data-act="doe">${icon('leaf')} D'accordo!</button>`}</div>`}`,
    mount(root) {
      root.onclick = e => {
        const b = e.target.closest('[data-act]'); if (!b) return;
        if (b.dataset.act === 'back') go('/verdi');
        if (b.dataset.act === 'doe') { st.gedaan = true; st.uit = true; commit(); }
        if (b.dataset.act === 'undo') { st.gedaan = false; commit(); }
      };
    },
  };
}

export function impostazioni() {
  const n = state.apparaten.length, nb = state.bonen.length;
  return {
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><h1 class="title">Instellingen</h1>
      <h2>Back-up</h2><p class="small muted">Alles staat alleen op dit toestel (${n} apparaten, ${nb} zakken). Bewaar af en toe een back-up, bijvoorbeeld in iCloud of Google Drive.</p>
      ${state.ui.laatsteBackup ? `<p class="tiny muted">Laatste back-up: ${fmtDate(state.ui.laatsteBackup)}</p>` : ''}
      <div class="btnrow"><button class="btn primary" data-act="export">${icon('download')} Back-up maken</button><label class="btn ghost" style="position:relative">${icon('upload')} Terugzetten<input type="file" accept="application/json,.json" data-import style="position:absolute;inset:0;opacity:0"></label></div>
      <h2>Installeren</h2>
      <p class="small"><b>iPhone:</b> open de app in Safari, tik op ${icon('share').replace('class="ic ', 'style="width:16px;height:16px;vertical-align:-3px" class="ic ')} <b>Deel</b> en kies <b>Zet op beginscherm</b>.</p>
      <p class="small"><b>Android:</b> open in Chrome, tik op het menu (⋮) en kies <b>App installeren</b> of <b>Toevoegen aan startscherm</b>.</p>
      <h2>Over Koffie Maestro</h2>
      <p class="small">Werkt zonder account en zonder internet. Scannen doe je met je eigen Claude.</p>
      <p class="small"><b>Perfeziona</b> volgt de extractieregels van de Specialty Coffee Association en het Coffee Compass van Barista Hustle: expertconsensus, geen bewezen recept. Proeven blijft de echte test.</p>
      <p class="small"><b>Bibliotheek:</b> instellingen per model zijn een indicatie.</p>
      <h2>Opnieuw beginnen</h2>
      <button class="btn ghost" data-act="reset" style="color:var(--red);border-color:var(--red)">${icon('trash')} Alle gegevens wissen</button>
      <p class="tiny muted" style="margin-top:20px">Versie 1.14 · ${isoDay()}</p>`,
    mount(root) {
      root.onclick = async e => {
        const b = e.target.closest('[data-act]'); if (!b) return;
        if (b.dataset.act === 'back') go('/barista');
        if (b.dataset.act === 'export') { download(exportBlob(), `koffie-maestro-backup-${isoDay()}.json`); state.ui.laatsteBackup = new Date().toISOString(); save(); toast('Back-up gemaakt'); }
        if (b.dataset.act === 'reset') { if (await confirmDialog('Echt alles wissen? Maak eerst een back-up als je twijfelt.', 'Alles wissen')) { replaceState(EMPTY()); go('/'); toast('Alles gewist'); } }
      };
      root.onchange = async e => {
        if (e.target.dataset.import === undefined) return;
        const f = e.target.files[0]; if (!f) return;
        try {
          const s = parseBackup(await f.text());
          if (await confirmDialog(`Back-up terugzetten met ${s.apparaten?.length || 0} apparaten en ${s.bonen?.length || 0} zakken bonen? Wat nu in de app staat wordt vervangen.`, 'Terugzetten')) { replaceState(s); commit({ rerender: false }); go('/'); toast('Back-up teruggezet'); }
        } catch (err) { toast(err.message || 'Kon dit bestand niet lezen.'); }
        e.target.value = '';
      };
    },
  };
}
