import { state, save } from '../store.js';
import { esc, toast, confirmDialog, download, icsFile, fmtDate, isoDay, sheet } from '../ui.js';
import { drawMachine, icon, MACHINE_TYPES } from '../drawings.js';
import { CATALOG, GENERIC, PARAMS, NEEDS_GRINDER } from '../data/machines.js';
import { getDevice, label, go, back, commit, setActive, newDevice, addDevice, maintenanceDue, paramLabel, fmtN, activeGrinder } from '../core.js';
import { scanDraft, clearScan } from './scan.js';
import { actionBar } from './menus.js';
import { TYPE_INFO } from '../data/types.js';
import { stepsFor } from './onderhoud.js';

const LOOK_OPTIONS = {
  vorm: { label: 'Vorm', types: ['volautomaat', 'piston', 'capsule'], opties: { smal: 'Smal', compact: 'Compact', '': 'Normaal', breed: 'Breed', vertuo: 'Rond (Vertuo)' } },
  bediening: { label: 'Bediening', types: ['volautomaat', 'piston', 'capsule'], opties: { draaiknop: 'Draaiknop', knoppen: 'Knopjes', scherm: 'Schermpje', touch: 'Touchscreen' } },
  melk: { label: 'Melk', types: ['volautomaat', 'piston'], opties: { '': 'Geen', stoompijp: 'Stoompijpje', karaf: 'Melkkaraf', automatisch: 'Melkuitloop' } },
  bonenbak: { label: 'Bonenbak bovenop', types: ['piston'], opties: { false: 'Nee', true: 'Ja' } },
  manometer: { label: 'Drukmeter', types: ['piston'], opties: { true: 'Ja', false: 'Nee' } },
  stijl: { label: 'Stijl', types: ['filter', 'pourover', 'molen', 'opschuimer'], opties: { '': 'Standaard', toren: 'Toren (filter)', chemex: 'Zandloper (Chemex)', hand: 'Handmolen', garde: 'Garde', kan: 'Melkkan' } },
};

export function library(params) {
  const q = (params.get('q') || '').toLowerCase();
  const cat = params.get('cat') || '';
  const fromScan = params.get('scan') === '1';
  const zelf = params.get('zelf') === '1';
  const items = CATALOG.filter(c => (!cat || c.type === cat) && (!q || `${c.merk} ${c.model}`.toLowerCase().includes(q)));
  const chips = [['', 'Alles'], ...Object.entries(MACHINE_TYPES).map(([k, v]) => [k, v.naam])];
  return {
    html: zelf ? `<button class="back" data-act="back">${icon('back')} Terug</button>
      <p class="eyebrow">Zelf invullen</p><h1 class="title">Che cos'è?</h1>
      <div class="grid2">${GENERIC.map(g => `<button class="tile" data-act="pick" data-id="${g.catId}">${drawMachine(g.type, {})}<div class="name">${esc(MACHINE_TYPES[g.type].naam)}</div></button>`).join('')}</div>` : `<button class="back" data-act="back">${icon('back')} Terug</button>
      <p class="eyebrow">Bibliotheek</p><h1 class="title">La Biblioteca</h1>
      <label class="f"><span>Zoek op merk of model</span><input type="text" id="q" value="${esc(q)}" placeholder="bijv. Siemens, Sage, V60" autocomplete="off"></label>
      <div class="seg" role="group" aria-label="Soort">${chips.map(([k, v]) => `<button class="${k === cat ? 'on' : ''}" data-act="cat" data-k="${k}">${esc(v)}</button>`).join('')}</div>
      <div class="card" style="padding:4px 14px">${items.map(c => `<button class="row" data-act="pick" data-id="${c.catId}"><span class="thumb">${drawMachine(c.type, c.look)}</span><span class="grow"><span class="t">${esc(c.merk)} ${esc(c.model)}</span><br><span class="s">${esc(MACHINE_TYPES[c.type].naam)} · ${Object.keys(c.params).map(k => paramLabel(k, c.params[k]).toLowerCase()).join(', ') || 'geen instellingen'}</span></span>${icon('chev', 'chev')}</button>`).join('') || '<p class="empty">Niets gevonden. Kies hieronder een algemeen type.</p>'}</div>
      <h3>Staat hij er niet tussen?</h3>
      <div class="grid2">${GENERIC.map(g => `<button class="tile" data-act="pick" data-id="${g.catId}">${drawMachine(g.type, {})}<div class="name">${esc(MACHINE_TYPES[g.type].naam)}</div></button>`).join('')}</div>
      <p class="tiny muted" style="margin-top:18px">Gegevens per model zijn een indicatie. Scan met Claude voor jouw exacte typenummer.</p>`,
    mount(root) {
      const qi = root.querySelector('#q');
      let t; if (qi) qi.oninput = () => { clearTimeout(t); t = setTimeout(() => { const p = new URLSearchParams(params); p.set('q', qi.value); history.replaceState(null, '', '#/bibliotheek?' + p); window.dispatchEvent(new Event('hashchange')); }, 250); };
      root.onclick = e => {
        const b = e.target.closest('[data-act]'); if (!b) return;
        if (b.dataset.act === 'back') back();
        if (b.dataset.act === 'cat') { const p = new URLSearchParams(params); p.set('cat', b.dataset.k); go('/bibliotheek?' + p); }
        if (b.dataset.act === 'pick') {
          const c = [...CATALOG, ...GENERIC].find(x => x.catId === b.dataset.id);
          const d = newDevice({ ...c, params: structuredClone(c.params), look: { ...c.look }, bron: 'bibliotheek', fotos: fromScan ? scanDraft().fotos.filter(Boolean) : [] });
          if (c.generic) d.model = '';
          addDevice(d); if (fromScan) clearScan();
          commit({ rerender: false });
          go('/apparaat/' + d.id);
          toast(c.generic ? 'Toegevoegd. Vul merk en model in als je wilt.' : `${label(d)} toegevoegd`);
        }
      };
      requestAnimationFrame(() => { if (q && qi) { qi.focus(); qi.setSelectionRange(q.length, q.length); } });
    },
  };
}

function paramRow(k, def, val, owner) {
  const lab = paramLabel(k, def);
  const desc = def.uitleg || PARAMS[k]?.uitleg || '';
  const show = val == null ? '–' : def.soort === 'bereik' ? `${fmtN(val)}${def.eenheid ? ' ' + def.eenheid : ''}` : val;
  const hint = def.soort === 'bereik' ? `${fmtN(def.min)} – ${fmtN(def.max)}${k === 'maling' ? (def.fijner === 'hoger' ? ' · hoger = fijner' : ' · lager = fijner') : ''}` : '';
  return `<div class="param"><span style="width:26px;flex:none">${icon(PARAMS[k]?.icon || 'info')}</span><span class="lbl"><b>${esc(lab)}</b><small>${esc([hint, desc].filter(Boolean).join(' · '))}</small></span>
    <span class="stepper"><button data-act="dec" data-k="${k}" data-owner="${owner}" aria-label="${esc(lab)} lager">−</button><output>${esc(show)}</output><button data-act="inc" data-k="${k}" data-owner="${owner}" aria-label="${esc(lab)} hoger">+</button></span></div>`;
}
export function stepValue(def, val, dir) {
  if (def.soort === 'keuze') { const o = def.opties; let i = o.indexOf(val); if (i < 0) i = Math.floor(o.length / 2); else i = Math.min(o.length - 1, Math.max(0, i + dir)); return o[i]; }
  const v = val == null ? def.standaard ?? def.min : Number(val) + dir * (def.stap || 1);
  return Math.round(Math.min(def.max, Math.max(def.min, v)) * 100) / 100;
}

export function devicePage(id) {
  const d = getDevice(id);
  if (!d) return { html: '<p class="empty">Dit apparaat bestaat niet (meer).</p><a class="btn" href="#/">Naar La Postazione</a>' };
  const isActive = state.actief[d.categorie] === d.id;
  const params = Object.entries(d.params || {});
  const grinder = activeGrinder();
  const needsGrinder = NEEDS_GRINDER.includes(d.type) && !d.params.maling;
  const tasks = maintenanceDue(d);
  return {
    html: `<button class="back" data-act="back">${icon('back')} Terug</button>
    ${actionBar(d.categorie)}
    <p class="eyebrow">${esc(MACHINE_TYPES[d.type]?.naam || '')}</p>
    <h1 class="title">${esc(label(d))}</h1>
    ${d.typenummer ? `<p class="subtitle">Typenummer ${esc(d.typenummer)}</p>` : '<p class="subtitle"></p>'}
    <div class="drawing-box">${drawMachine(d.type, d.look)}</div>
    <div class="btnrow">${isActive ? '<span class="btn ghost" aria-disabled="true">' + icon('check') + ' In gebruik</span>' : `<button class="btn primary" data-act="activate">Gebruik deze</button>`}<button class="btn ghost" data-act="look">${icon('edit')} Tekening aanpassen</button></div>
    ${d.onzeker_over?.length && !d.twijfel_weg ? `<div class="banner warn"><span>${icon('info')}</span><div class="grow small"><b>Claude twijfelde over:</b> ${esc(d.onzeker_over.join('; '))}. Controleer dit even.</div><button class="bclose" data-act="twijfel-weg" aria-label="Wegklikken">×</button></div>` : ''}
    ${d.bron === 'bibliotheek' ? `<p class="tiny muted">Gegevens uit de bibliotheek (indicatie). <a href="#/scan/apparaat?voor=${d.id}">Scan met Claude</a> voor jouw exacte model.</p>` : ''}

    ${d.categorie !== 'opschuimer' ? `<h2>Le impostazioni <span class="muted small">· instellingen</span></h2>
    
    <div class="card">${params.length ? params.map(([k, def]) => paramRow(k, def, d.waarden?.[k], 'self')).join('') : '<p class="muted">Geen instelbare onderdelen bekend.</p>'}
    ${needsGrinder ? (grinder ? paramRow('maling', grinder.params.maling, grinder.waarden?.maling, 'grinder') + `<p class="tiny muted" style="margin:6px 0 0">Maalgraad van je molen: ${esc(label(grinder))}</p>` : `<p class="small" style="margin:10px 0 0">Deze machine heeft een aparte molen nodig. <a href="#/bibliotheek?cat=molen">Voeg je molen toe</a> zodat Perfeziona ook de maalgraad kan adviseren.</p>`) : ''}
    </div>
    <button class="linkbtn" data-act="edit-params">Instellingen van deze machine aanpassen (welke knoppen er zijn)</button>` : ''}

    <h2>Manutenzione <span class="muted small">· onderhoud</span></h2>
    <div class="card">
      ${tasks.length ? tasks.map(t => `<div class="param"><span style="width:26px;flex:none;color:${t.overdue ? 'var(--red)' : 'inherit'}">${icon('bell')}</span><span class="lbl"><b>${t.naam}</b><small>${t.last ? 'Laatst ' + fmtDate(t.last) + ' · ' : ''}${t.overdue ? 'Nu aan de beurt' : 'Volgende: ' + fmtDate(t.due)}</small></span><button class="btn small ${t.overdue ? 'primary' : 'ghost'}" data-act="done" data-k="${t.key}">Gedaan</button></div>`).join('') : '<p class="muted small">Geen vaste onderhoudsmomenten.</p>'}
      <div class="grid2" style="margin-top:10px">
        <label class="f" style="margin:0"><span>Reinigen elke (weken)</span><input type="number" min="0" max="52" inputmode="numeric" data-mt="reinigen_weken" value="${esc(d.onderhoud?.reinigen_weken ?? 0)}"></label>
        <label class="f" style="margin:0"><span>Ontkalken elke (weken)</span><input type="number" min="0" max="52" inputmode="numeric" data-mt="ontkalken_weken" value="${esc(d.onderhoud?.ontkalken_weken ?? 0)}"></label>
      </div>
      ${d.onderhoud?.handleiding?.url ? `<p class="small" style="margin:12px 0 0">${icon('book')} <a href="${esc(d.onderhoud.handleiding.url)}" target="_blank" rel="noopener">${esc(d.onderhoud.handleiding.titel)}</a></p>` : ''}
      ${['reinigen', 'ontkalken'].filter(k => stepsFor(d, k)).map(k => `<a class="btn block ${k === 'reinigen' ? 'primary' : 'ghost'}" style="margin-top:12px" href="#/onderhoud/${d.id}/${k}">${icon('check')} Start ${k === 'reinigen' ? 'reinigingsprogramma' : 'ontkalkprogramma'}</a>`).join('')}
      ${tasks.length ? `<button class="btn block ghost" style="margin-top:12px" data-act="ics">${icon('cal')} Zet in agenda</button>` : ''}
      ${d.onderhoud?.instructies?.length ? `<h3>Zo doe je het</h3><ol class="small" style="padding-left:18px;margin:0">${d.onderhoud.instructies.map(i => `<li style="margin:4px 0">${esc(i)}</li>`).join('')}</ol>` : ''}
    </div>
    ${d.automatisch_uit === false ? `<p class="small muted">${icon('leaf').replace('class="ic ', 'style="width:15px;height:15px;vertical-align:-3px;color:var(--green)" class="ic ')} Deze machine zet zichzelf niet automatisch uit.</p>` : ''}

    ${d.fotos?.length ? `<h2>Foto's</h2><div class="photos">${d.fotos.map(f => `<img src="${f}" alt="Foto van het apparaat" style="border-radius:14px;aspect-ratio:4/3;object-fit:cover;width:100%">`).join('')}</div>` : ''}
    ${d.bronnen?.length ? `<h3>Bronnen</h3><ul class="small src">${d.bronnen.map(b => `<li>${b.url ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(b.titel)}</a>` : esc(b.titel)}${b.soort ? ` <span class="muted">(${esc(b.soort)})</span>` : ''}</li>`).join('')}</ul>` : ''}
    <h3>Gegevens</h3>
    <label class="f"><span>Merk</span><input type="text" data-f="merk" value="${esc(d.merk)}"></label>
    <label class="f"><span>Model</span><input type="text" data-f="model" value="${esc(d.model)}"></label>
    <label class="f"><span>Typenummer</span><input type="text" data-f="typenummer" value="${esc(d.typenummer)}"></label>
    ${d.categorie === 'machine' ? `<label class="check"><input type="checkbox" data-act="autouit" ${d.automatisch_uit !== false ? 'checked' : ''}> Zet zichzelf automatisch uit</label><label class="check"><input type="checkbox" data-act="eco" ${d.eco_modus ? 'checked' : ''}> Heeft een eco-stand</label>${d.type === 'volautomaat' ? `<label class="check"><input type="checkbox" data-act="gemalen" ${d.gemalen_koffie ? 'checked' : ''}> Heeft een klep voor gemalen koffie</label>` : ''}` : ''}
    ${TYPE_INFO[d.type] ? `<div class="card" style="margin-top:22px"><p class="eyebrow">${esc(MACHINE_TYPES[d.type]?.naam || '')}</p><p class="small" style="margin:0">${esc(TYPE_INFO[d.type].tekst)}</p></div>` : ''}
    <div class="btnrow" style="margin-top:24px"><button class="btn ghost" data-act="delete" style="color:var(--red);border-color:var(--red)">${icon('trash')} Verwijderen</button></div>`,
    mount(root) {
      root.onclick = async e => {
        const b = e.target.closest('[data-act]'); if (!b) return;
        const a = b.dataset.act;
        if (a === 'back') back();
        if (a === 'twijfel-weg') { d.twijfel_weg = true; commit(); }
        if (a === 'activate') { setActive(d); commit(); toast('Staat nu in je postazione'); }
        if (a === 'inc' || a === 'dec') {
          const owner = b.dataset.owner === 'grinder' ? grinder : d;
          const def = owner.params[b.dataset.k];
          owner.waarden = owner.waarden || {};
          owner.waarden[b.dataset.k] = stepValue(def, owner.waarden[b.dataset.k], a === 'inc' ? 1 : -1);
          save();
          const v = owner.waarden[b.dataset.k];
          b.parentElement.querySelector('output').textContent = def.soort === 'bereik' ? `${fmtN(v)}${def.eenheid ? ' ' + def.eenheid : ''}` : v;
        }
        if (a === 'done') {
          const k = b.dataset.k === 'reinigen' ? 'laatst_gereinigd' : 'laatst_ontkalkt';
          d.onderhoud[k] = new Date().toISOString(); state.tellers.onderhoud++; commit(); toast('Bravo! Afgevinkt.');
        }
        if (a === 'ics') {
          const parts = maintenanceDue(d).map(t => `${t.naam}: elke ${t.key === 'reinigen' ? d.onderhoud.reinigen_weken : d.onderhoud.ontkalken_weken} weken`);
          const tasks2 = maintenanceDue(d);
          sheet(`<h2>Zet in agenda</h2><p class="muted small">Je telefoon maakt een terugkerende afspraak met herinnering. Kies welke:</p>${tasks2.map(t => `<button class="btn block ghost" style="margin:8px 0" data-ics="${t.key}">${icon('cal')} ${t.naam} (${parts.find(p => p.startsWith(t.naam)).split(': ')[1]})</button>`).join('')}<button class="linkbtn" data-close>Annuleer</button>`, {
            onMount: (el, close) => el.querySelectorAll('[data-ics]').forEach(btn => btn.onclick = () => {
              const t = tasks2.find(x => x.key === btn.dataset.ics);
              const weeks = t.key === 'reinigen' ? d.onderhoud.reinigen_weken : d.onderhoud.ontkalken_weken;
              const start = t.due < new Date() ? isoDay() : isoDay(t.due);
              download(icsFile({ title: `${t.naam}: ${label(d)} ☕`, start, weeks, description: (d.onderhoud.instructies || []).join('\n') + '\n\nVinkt het af in Koffie Maestro.' }), `${t.key}-${(label(d) || 'machine').replace(/\W+/g, '-').toLowerCase()}.ics`);
              close(); toast('Agenda-bestand gemaakt. Open het om toe te voegen.');
            }),
          });
        }
        if (a === 'look') lookEditor(d);
        if (a === 'edit-params') paramsEditor(d);
        if (a === 'delete') {
          if (await confirmDialog(`${label(d)} verwijderen? Dit kan niet ongedaan worden.`, 'Verwijderen')) {
            state.apparaten = state.apparaten.filter(x => x.id !== d.id);
            for (const k of Object.keys(state.actief)) if (state.actief[k] === d.id) state.actief[k] = state.apparaten.find(x => x.categorie === k)?.id || null;
            for (const k of Object.keys(state.recepten)) if (k.startsWith(d.id + '|')) delete state.recepten[k];
            commit({ rerender: false }); go('/'); toast('Verwijderd');
          }
        }
      };
      root.onchange = e => {
        const t = e.target;
        if (t.dataset.f) { d[t.dataset.f] = t.value.trim(); save(); }
        if (t.dataset.mt) { d.onderhoud[t.dataset.mt] = Math.max(0, Math.min(52, parseInt(t.value) || 0)); commit(); }
        if (t.dataset.act === 'autouit') { d.automatisch_uit = t.checked; commit(); }
        if (t.dataset.act === 'eco') { d.eco_modus = t.checked; commit(); }
        if (t.dataset.act === 'gemalen') { d.gemalen_koffie = t.checked; commit(); }
      };
    },
  };
}

function lookEditor(d) {
  const render = () => `<h2>Tekening aanpassen</h2>
    <div class="drawing-box" id="lk">${drawMachine(d.type, d.look)}</div>
    <label class="f"><span>Soort apparaat</span><select data-type>${Object.entries(MACHINE_TYPES).filter(([, v]) => v.categorie === d.categorie).map(([k, v]) => `<option value="${k}" ${k === d.type ? 'selected' : ''}>${v.naam}</option>`).join('')}</select></label>
    ${Object.entries(LOOK_OPTIONS).filter(([, o]) => o.types.includes(d.type)).map(([k, o]) => `<div><span class="small muted">${o.label}</span><div class="seg">${Object.entries(o.opties).filter(([v]) => !(k === 'stijl' && !stijlFits(d.type, v)) && !(k === 'vorm' && v === 'vertuo' && d.type !== 'capsule')).map(([v, t]) => `<button data-look="${k}" data-v="${v}" class="${String(d.look?.[k] ?? '') === v ? 'on' : ''}">${t}</button>`).join('')}</div></div>`).join('')}
    <div class="btnrow"><button class="btn primary" data-close>Klaar</button></div>`;
  sheet(render(), {
    onMount: (el) => {
      el.onclick = e => {
        const b = e.target.closest('[data-look]'); if (!b) return;
        let v = b.dataset.v; if (v === 'true') v = true; else if (v === 'false') v = false;
        d.look = { ...d.look, [b.dataset.look]: v }; save(); el.innerHTML = '<div class="grab"></div>' + render();
      };
      el.onchange = e => { if (e.target.dataset.type !== undefined) { d.type = e.target.value; save(); el.innerHTML = '<div class="grab"></div>' + render(); } };
    }, onClose: () => window.dispatchEvent(new Event('hashchange')),
  });
}
const stijlFits = (type, v) => v === '' || (type === 'filter' && v === 'toren') || (type === 'pourover' && v === 'chemex') || (type === 'molen' && v === 'hand') || (type === 'opschuimer' && ['garde', 'kan'].includes(v));

function paramsEditor(d) {
  const keys = Object.keys(PARAMS);
  const render = () => `<h2>Welke knoppen heeft je machine?</h2><p class="muted small">Perfeziona adviseert alleen over wat aan staat.</p>
    ${keys.map(k => { const def = d.params[k]; return `<div class="card" style="padding:10px 14px;margin:8px 0"><label class="check" style="margin:0"><input type="checkbox" data-on="${k}" ${def ? 'checked' : ''}> <b style="font-weight:500">${esc(PARAMS[k].label)}</b></label>
      ${def ? (def.soort === 'bereik' ? `<div class="grid2" style="grid-template-columns:repeat(3,1fr);gap:8px"><label class="f" style="margin:4px 0"><span>Van</span><input type="number" step="any" data-p="${k}" data-x="min" value="${def.min}"></label><label class="f" style="margin:4px 0"><span>Tot</span><input type="number" step="any" data-p="${k}" data-x="max" value="${def.max}"></label><label class="f" style="margin:4px 0"><span>Stap</span><input type="number" step="any" data-p="${k}" data-x="stap" value="${def.stap}"></label></div>${k === 'maling' ? `<div class="seg"><button data-fijner="lager" class="${def.fijner !== 'hoger' ? 'on' : ''}">Lager getal = fijner</button><button data-fijner="hoger" class="${def.fijner === 'hoger' ? 'on' : ''}">Hoger getal = fijner</button></div>` : ''}`
        : `<label class="f" style="margin:4px 0"><span>Standen (van laag naar hoog, met komma's)</span><input type="text" data-p="${k}" data-x="opties" value="${esc(def.opties.join(', '))}"></label>`) : ''}</div>`; }).join('')}
    <div class="btnrow"><button class="btn primary" data-close>Klaar</button></div>`;
  sheet(render(), {
    onMount: (el) => {
      const rerender = () => { el.innerHTML = '<div class="grab"></div>' + render(); };
      el.onchange = e => {
        const t = e.target;
        if (t.dataset.on) {
          const k = t.dataset.on;
          if (t.checked) { const tmpl = { maling: { soort: 'bereik', min: 1, max: 10, stap: 1, standaard: 5, fijner: 'lager' }, temp: { soort: 'keuze', opties: ['laag', 'middel', 'hoog'], standaard: 'middel' }, sterkte: { soort: 'keuze', opties: ['mild', 'normaal', 'sterk'], standaard: 'normaal' }, capsuletype: { soort: 'keuze', opties: ['mild', 'gemiddeld', 'intens'], standaard: 'gemiddeld' }, vuur: { soort: 'keuze', opties: ['laag', 'middel', 'hoog'], standaard: 'middel' }, startwater: { soort: 'keuze', opties: ['koud', 'heet'], standaard: 'heet' }, preinfusie: { soort: 'keuze', opties: ['uit', 'kort', 'lang'], standaard: 'kort' }, dosis: { soort: 'bereik', min: 7, max: 22, stap: 0.5, standaard: 18, eenheid: 'g' }, opbrengst: { soort: 'bereik', min: 14, max: 60, stap: 1, standaard: 36, eenheid: 'g' }, volume: { soort: 'bereik', min: 20, max: 250, stap: 5, standaard: 40, eenheid: 'ml' }, druk: { soort: 'bereik', min: 6, max: 10, stap: 0.5, standaard: 9, eenheid: 'bar' }, zettijd: { soort: 'bereik', min: 1, max: 8, stap: 0.5, standaard: 4, eenheid: 'min' }, bloei: { soort: 'bereik', min: 0, max: 60, stap: 15, standaard: 30, eenheid: 's' } }[k];
            d.params[k] = { ...tmpl }; d.waarden[k] = tmpl.standaard; }
          else { delete d.params[k]; delete d.waarden[k]; }
          save(); rerender();
        }
        if (t.dataset.p) {
          const def = d.params[t.dataset.p];
          if (t.dataset.x === 'opties') { const o = t.value.split(',').map(s => s.trim()).filter(Boolean); if (o.length > 1) def.opties = o; }
          else { const n = parseFloat(t.value.replace(',', '.')); if (isFinite(n)) def[t.dataset.x] = n; if (def.max <= def.min) def.max = def.min + (def.stap || 1); if (!(def.stap > 0)) def.stap = 1; }
          save();
        }
      };
      el.onclick = e => { const b = e.target.closest('[data-fijner]'); if (b) { d.params.maling.fijner = b.dataset.fijner; save(); rerender(); } };
    }, onClose: () => window.dispatchEvent(new Event('hashchange')),
  });
}

// Melkopschuimer zonder scan: alleen het soort kiezen.
const FROTHERS = [
  ['stoompijp', 'Stoompijp met melkkan', { stijl: 'kan' }],
  ['elektrisch', 'Elektrische opschuimer', {}],
  ['inductie', 'Inductie-opschuimer', {}],
  ['hand', 'Handopschuimer (pompje)', { stijl: 'hand' }],
  ['garde', 'Garde op batterij', { stijl: 'garde' }],
];
export function frotherSheet() {
  sheet(`<h2>Il montalatte</h2><div class="grid2">${FROTHERS.map(([k, n, look]) => `<button class="tile" data-f="${k}">${drawMachine('opschuimer', look)}<div class="name">${esc(n)}</div></button>`).join('')}</div>`, {
    onMount: (el, close) => {
      el.onclick = e => {
        const b = e.target.closest('[data-f]'); if (!b) return;
        const [, naam, look] = FROTHERS.find(f => f[0] === b.dataset.f);
        const d = newDevice({ type: 'opschuimer', merk: '', model: naam, look, bron: 'zelf' });
        addDevice(d); state.actief.opschuimer = d.id; close(); go('/'); commit(); toast(`${naam} toegevoegd`);
      };
    },
  });
}
