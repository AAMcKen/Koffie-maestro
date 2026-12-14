import { state, save, exportBlob, parseBackup, replaceState, EMPTY } from '../store.js';
import { esc, toast, sheet, download, confirmDialog, fmtDate, isoDay } from '../ui.js';
import { icon } from '../drawings.js';
import { drawAvatar, drawItem, ITEMS, FACE_OPTIONS, DEFAULT_FACE } from '../avatar.js';
import { ACHIEVEMENTS, progress, unlockedItems, achievementForItem } from '../achievements.js';
import { TIPS, tipState } from '../tips.js';
import { go, back, commit } from '../core.js';

const face = () => state.avatar.gezicht || DEFAULT_FACE;
const dressed = () => state.avatar.aangekleed;

export function barista() {
  const visible = ACHIEVEMENTS.filter(a => !a.hidden);
  const done = visible.filter(a => state.behaald[a.id]).length;
  const recent = visible.filter(a => state.behaald[a.id]).sort((a, b) => state.behaald[b.id].localeCompare(state.behaald[a.id])).slice(0, 3);
  const greenDone = TIPS.filter(t => state.tips[t.id]?.gedaan).length;
  return {
    landscape: 'costa',
    html: `<p class="eyebrow">Jij, de barista</p><h1 class="title">Il Barista</h1><p class="subtitle">Je avatar, je traguardi en je groene keuzes.</p>
      <div class="avatar-stage">${drawAvatar(face(), dressed())}</div>
      ${!state.avatar.gezicht ? `<p class="center small muted">Maak je avatar: tik op “Gezicht”.</p>` : ''}
      <div class="grid2" style="margin-top:14px">
        <a class="tile" href="#/gezicht" style="text-decoration:none;color:inherit">${icon('face')}<div class="name">Il Viso</div><div class="meta">Gezicht</div></a>
        <a class="tile" href="#/vestiti" style="text-decoration:none;color:inherit">${icon('hanger')}<div class="name">Vestiti</div><div class="meta">Aankleden</div></a>
        <a class="tile" href="#/successi" style="text-decoration:none;color:inherit">${icon('medal')}<div class="name">Traguardi</div><div class="meta">${done} van ${visible.length} behaald</div></a>
        <a class="tile" href="#/verdi" style="text-decoration:none;color:inherit"><span style="color:var(--green)">${icon('leaf')}</span><div class="name">Consigli verdi</div><div class="meta">${greenDone} van ${TIPS.length} groene tips</div></a>
      </div>
      ${recent.length ? `<h3>Laatst behaald</h3>${recent.map(a => `<div class="ach"><span class="medal">${drawItem(a.item)}</span><span class="grow"><b style="font-family:var(--serif);font-size:20px;font-weight:500">${esc(a.naam)}</b><br><span class="small muted">${esc(a.hoe)}</span></span></div>`).join('')}` : ''}
      <div class="btnrow" style="margin-top:26px"><a class="btn ghost block" href="#/impostazioni">${icon('gear')} Impostazioni · back-up en installeren</a></div>`,
  };
}

export function gezicht() {
  const f = { ...face() };
  return {
    landscape: 'costa',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><h1 class="title">Il Viso</h1><p class="subtitle">Een eenvoudige lijntekening, geen foto nodig.</p>
      <div class="avatar-stage">${drawAvatar(f, dressed())}</div>
      ${Object.entries(FACE_OPTIONS).map(([k, o]) => `<p class="small muted" style="margin:14px 0 2px">${o.label}</p><div class="seg">${Object.entries(o.opties).map(([v, l]) => `<button class="${f[k] === v ? 'on' : ''}" data-k="${k}" data-v="${v}">${l}</button>`).join('')}</div>`).join('')}
      <div class="btnrow" style="margin-top:20px"><a class="btn primary block" href="#/vestiti">Verder naar Vestiti</a></div>`,
    mount(root) {
      root.onclick = e => {
        if (e.target.closest('[data-act="back"]')) return go('/barista');
        const b = e.target.closest('[data-k]'); if (!b) return;
        state.avatar.gezicht = { ...face(), [b.dataset.k]: b.dataset.v }; commit();
      };
    },
  };
}

const SLOT_INFO = { hoofd: 'Hoofd en gezicht (max. 2)', naast: 'Naast je (1)', achtergrond: 'Achtergrond (1)' };
const slotOf = (key) => ITEMS[key].slot === 'achtergrond' ? 'achtergrond' : ITEMS[key].slot === 'naast' ? 'naast' : 'hoofd';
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
  } else d[s] = d[s] === key ? (s === 'achtergrond' ? 'colline' : null) : key;
}
export function vestiti() {
  const un = unlockedItems(state);
  const groups = { hoofd: [], naast: [], achtergrond: [] };
  for (const k of Object.keys(ITEMS)) groups[slotOf(k)].push(k);
  return {
    landscape: 'costa',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><h1 class="title">Vestiti</h1><p class="subtitle">Trek aan wat je verdiend hebt. Tik op een item voor meer uitleg.</p>
      <div class="avatar-stage">${drawAvatar(face(), dressed())}</div>
      ${Object.entries(groups).map(([s, keys]) => `<h3>${SLOT_INFO[s]}</h3><div class="vgrid">${keys.map(k => `<button class="vitem ${un.has(k) ? '' : 'locked'} ${isOn(k) ? 'on' : ''}" data-item="${k}" aria-label="${esc(ITEMS[k].naam)}${un.has(k) ? '' : ' (nog op slot)'}">${un.has(k) ? '' : icon('lock', 'lock')}${drawItem(k)}<span>${esc(ITEMS[k].naam)}</span></button>`).join('')}</div>`).join('')}`,
    mount(root) {
      root.onclick = e => {
        if (e.target.closest('[data-act="back"]')) return go('/barista');
        const b = e.target.closest('[data-item]'); if (!b) return;
        const k = b.dataset.item; const a = achievementForItem(k); const open = un.has(k);
        sheet(`<div class="center"><div style="width:160px;height:160px;margin:0 auto">${drawItem(k)}</div><h2 style="margin-top:4px">${esc(ITEMS[k].naam)}</h2>
          ${a ? `<p class="eyebrow">${open ? 'Verdiend met' : 'Te verdienen met'}</p><p><b style="font-family:var(--serif);font-size:22px;font-weight:500">${esc(a.naam)}</b> <span class="muted">· ${esc(a.nl)}</span></p><p class="muted">${esc(a.hoe)}</p>${!open ? `<div class="prog" style="max-width:200px;margin:8px auto"><i style="width:${progress(state, a).v / a.goal * 100}%"></i></div><p class="tiny muted">${progress(state, a).v} van ${a.goal}</p>` : ''}` : '<p class="muted">Standaard achtergrond.</p>'}
          <p class="small muted">Plek: ${SLOT_INFO[slotOf(k)].toLowerCase()}</p>
          <div class="btnrow">${open ? `<button class="btn primary block" data-tog>${isOn(k) ? 'Uittrekken' : 'Aantrekken'}</button>` : '<button class="btn ghost block" data-close>Oké</button>'}</div></div>`, {
          onMount: (el, close) => { const t = el.querySelector('[data-tog]'); if (t) t.onclick = () => { toggle(k); close(); commit(); }; },
        });
      };
    },
  };
}

export function successi() {
  const vis = ACHIEVEMENTS.filter(a => !a.hidden);
  const row = a => { const p = progress(state, a); return `<div class="ach ${p.done ? '' : 'locked'}"><span class="medal">${drawItem(a.item)}</span><span class="grow"><b style="font-family:var(--serif);font-size:20px;font-weight:500">${esc(a.naam)}</b> <span class="small muted">· ${esc(a.nl)}</span><br><span class="small">${esc(a.hoe)}</span>${p.done ? `<br><span class="tiny muted">Behaald ${fmtDate(state.behaald[a.id])} · ${esc(ITEMS[a.item]?.naam || '')}</span>` : `<div class="prog"><i style="width:${p.v / p.goal * 100}%"></i></div><span class="tiny muted">${p.v} van ${p.goal}</span>`}</span></div>`; };
  return {
    landscape: 'costa',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><h1 class="title">I Traguardi</h1><p class="subtitle">Achievements. Elk levert iets op voor je avatar.</p>
      ${row && vis.filter(a => !a.groen).map(row).join('')}
      <h2 style="color:var(--green)">Verde</h2>${vis.filter(a => a.groen).map(row).join('')}`,
    mount(root) { root.onclick = e => { if (e.target.closest('[data-act="back"]')) go('/barista'); }; },
  };
}

export function verdi() {
  return {
    landscape: 'costa',
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><p class="eyebrow" style="color:var(--green)">Groene tips</p><h1 class="title">Consigli verdi</h1><p class="subtitle">Kleine dingen met effect. Elke tip verschijnt hooguit één keer vanzelf; hier vind je ze allemaal.</p>
      ${TIPS.map(t => { const st = state.tips[t.id] || {}; return `<a class="row" href="#/verdi/${t.id}" style="text-decoration:none;color:inherit"><span class="thumb" style="color:var(--green)">${drawItem(ACHIEVEMENTS.find(a => a.id === t.id)?.item)}</span><span class="grow"><span class="t">${esc(t.naam)}</span><br><span class="s">${esc(t.vraag)}</span></span>${st.gedaan ? '<span class="pill green">fatto</span>' : ''}${icon('chev', 'chev')}</a>`; }).join('')}`,
    mount(root) { root.onclick = e => { if (e.target.closest('[data-act="back"]')) go('/barista'); }; },
  };
}
export function verdiDetail(id) {
  const t = TIPS.find(x => x.id === id);
  if (!t) return { html: '<p>Onbekende tip.</p>' };
  const st = tipState(state, id);
  return {
    landscape: 'colline',
    html: `<button class="back" data-act="back">${icon('back')} Consigli verdi</button><p class="eyebrow" style="color:var(--green)">Consiglio verde</p><h1 class="title">${esc(t.naam)}</h1><p class="subtitle">${esc(t.kort)}</p>
      ${t.info.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join('')}
      <div class="card small"><p class="eyebrow">Bron en zekerheid</p><p style="margin:0">${esc(t.bron)}</p></div>
      ${t.auto ? '' : `<div class="btnrow">${st.gedaan ? `<span class="btn ghost">${icon('check')} Fatto!</span><button class="linkbtn" data-act="undo">Toch niet</button>` : `<button class="btn primary block" data-act="doe">${icon('leaf')} ${esc(t.doe)}</button>`}</div>`}`,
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
    html: `<button class="back" data-act="back">${icon('back')} Il Barista</button><h1 class="title">Impostazioni</h1><p class="subtitle">Back-up, installeren en over de app.</p>
      <h2>Back-up</h2><p class="small muted">Alles staat alleen op dit toestel (${n} apparaten, ${nb} zakken bonen). Maak af en toe een back-up, bijvoorbeeld naar iCloud Drive of Google Drive, zodat je niets kwijtraakt als je van telefoon wisselt.</p>
      ${state.ui.laatsteBackup ? `<p class="tiny muted">Laatste back-up: ${fmtDate(state.ui.laatsteBackup)}</p>` : ''}
      <div class="btnrow"><button class="btn primary" data-act="export">${icon('download')} Back-up maken</button><label class="btn ghost" style="position:relative">${icon('upload')} Terugzetten<input type="file" accept="application/json,.json" data-import style="position:absolute;inset:0;opacity:0"></label></div>
      <h2>Installeren</h2>
      <p class="small"><b>iPhone:</b> open de app in Safari, tik op ${icon('share').replace('class="ic ', 'style="width:16px;height:16px;vertical-align:-3px" class="ic ')} <b>Deel</b> en kies <b>Zet op beginscherm</b>.</p>
      <p class="small"><b>Android:</b> open in Chrome, tik op het menu (⋮) en kies <b>App installeren</b> of <b>Toevoegen aan startscherm</b>.</p>
      <h2>Over Koffie Maestro</h2>
      <p class="small">De app werkt zonder account en zonder internet (na de eerste keer openen). Herkennen van apparaten en bonen doe je met je eigen Claude: de app maakt de vraag, jij plakt het antwoord terug.</p>
      <p class="small"><b>Perfeziona</b> geeft advies met vaste regels gebaseerd op de extractieprincipes van de Specialty Coffee Association (Coffee Brewing Control Chart) en de “Coffee Compass” van Barista Hustle. Dit is expertconsensus en praktijkervaring, geen wetenschappelijk bewezen recept per machine: proeven blijft de echte test.</p>
      <p class="small"><b>Bibliotheek:</b> de instellingen per model zijn een indicatie en kunnen per uitvoering verschillen.</p>
      <h2>Opnieuw beginnen</h2>
      <button class="btn ghost" data-act="reset" style="color:var(--red);border-color:var(--red)">${icon('trash')} Alle gegevens wissen</button>
      <p class="tiny muted" style="margin-top:20px">Versie 1.0 · ${isoDay()}</p>`,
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
