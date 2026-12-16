import { certPoints } from '../data/marchi.js';
import { state, save, uid, shrinkPhoto } from '../store.js';
import { esc, toast, confirmDialog, sheet, fmtDate, daysSince, isoDay } from '../ui.js';
import { icon, drawBag, BAG_SHAPES } from '../drawings.js';
import { actionBar } from './menus.js';
import { SOORT_INFO, VARIETEIT_INFO, PROCES_INFO, lookup, prijsPerKop } from '../data/types.js';
import { loadMap, originMap } from '../map.js';
import { MACHINE_TYPES } from '../drawings.js';
import { go, back, commit, getBean, setActiveBean, activeMachine, activeBean, makeZakje, groundInfo, recipeFor, showRecipe, applyRecipe, paramLabel } from '../core.js';

const stars = (n, act = '') => `<span class="stars">${[1, 2, 3, 4, 5].map(i => act ? `<button data-act="${act}" data-n="${i}" aria-label="${i} ster${i > 1 ? 'ren' : ''}">${icon('star').replace('<svg', `<svg style="fill:${i <= n ? 'currentColor' : 'none'}"`)}</button>` : icon('star').replace('<svg', `<svg style="width:15px;height:15px;fill:${i <= n ? 'currentColor' : 'none'}"`)).join('')}</span>`;

function freshness(b) {
  const d = daysSince(b.brand_datum);
  if (d == null) return '';
  let t, cls = '';
  if (d < 0) return '';
  if (d < 4) { t = 'Heel vers gebrand; voor espresso is een paar dagen rust vaak beter.'; }
  else if (d <= 42) { t = 'Mooi vers.'; cls = 'green'; }
  else if (d <= 90) { t = 'Over zijn beste moment heen; nog prima, wel minder aroma en crema.'; }
  else { t = 'Al vrij oud; verwacht minder smaak.'; cls = 'red'; }
  return `<span class="pill ${cls}">${d} dagen na branden</span> <span class="small muted">${t}</span>`;
}

export function dispensa() {
  const list = state.bonen.filter(b => b.status === 'voorraad');
  return {
    landscape: 'vigneto',
    html: `<h1 class="title">Voorraad</h1>
      ${list.length ? `<div class="grid2">${list.map(b => `<a class="tile" href="#/bonen/${b.id}" style="text-decoration:none;color:inherit">${state.actief.bonen === b.id ? '<span class="pill on badge">in gebruik</span>' : ''}${drawBag(b)}<div class="name">${esc(b.naam || 'Bonen')}</div><div class="meta">${esc([b.land, b.brander].filter(Boolean).join(' · '))}</div></a>`).join('')}</div>`
        : `<div class="empty">${drawBag({})}<p>Nog geen bonen. Scan je eerste zak!</p></div>`}
      <div class="btnrow"><a class="btn primary" href="#/scan/bonen">${icon('camera')} Bonen scannen</a><a class="btn ghost" href="#/bonen-nieuw">Zelf invullen</a></div>
      <a class="btn block ghost" style="margin-top:10px" href="#/ideale-bonen">${icon('star')} Ideale bonen voor jouw machine</a>`,
  };
}

export function archivio(params) {
  const sort = params.get('sort') || 'score';
  let list = state.bonen.filter(b => b.status === 'archief');
  const ROAST = ['licht', 'medium-licht', 'medium', 'medium-donker', 'donker', 'zeer donker'];
  const ri = b => { const i = ROAST.indexOf(String(b.branding || '').toLowerCase()); return i < 0 ? 99 : i; };
  const byScore = (a, b) => (b.beoordeling || 0) - (a.beoordeling || 0);
  const SORTS = { score: byScore, datum: (a, b) => new Date(b.op_datum || 0) - new Date(a.op_datum || 0), branding: (a, b) => ri(a) - ri(b) || byScore(a, b), land: (a, b) => String(a.land || '~').localeCompare(String(b.land || '~'), 'nl') || byScore(a, b) };
  list = list.sort(SORTS[sort] || byScore);
  return {
    landscape: 'lago',
    html: `<h1 class="title">Archief</h1>
      ${list.length ? `<div class="seg seg4">${[['score', 'Beoordeling'], ['datum', 'Nieuwste'], ['branding', 'Branding'], ['land', 'Land']].map(([k, t]) => `<button class="${sort === k ? 'on' : ''}" data-act="sort" data-s="${k}">${t}</button>`).join('')}</div>
      <div class="card" style="padding:4px 14px">${list.map(b => `<a class="row" href="#/bonen/${b.id}" style="text-decoration:none;color:inherit"><span class="thumb">${drawBag(b)}</span><span class="grow"><span class="t">${esc(b.naam || 'Bonen')}</span><br>${stars(b.beoordeling || 0)}<br><span class="s">${esc([b.brander, b.land, sort === 'branding' && b.branding].filter(Boolean).join(' · '))}${b.op_datum ? ' · op ' + fmtDate(b.op_datum) : ''}</span></span><span class="rebuy" role="button" tabindex="0" data-act="rebuy" data-id="${b.id}" aria-label="Opnieuw gekocht">${icon('plus')}</span></a>`).join('')}</div>`
        : `<div class="empty"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2">${'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>'}</svg><p>Het archief is nog leeg. Als een zak op is, zet je hem hier met een beoordeling.</p></div>`}`,
    mount(root) { root.onclick = e => { const r = e.target.closest('[data-act="rebuy"]'); if (r) { e.preventDefault(); rebuySheet(getBean(r.dataset.id)); return; } const b = e.target.closest('[data-act="sort"]'); if (b) go('/archivio?sort=' + b.dataset.s); }; },
  };
}

export function beanPage(id) {
  const b = getBean(id);
  if (!b) return { html: '<p class="empty">Deze bonen bestaan niet (meer).</p><a class="btn" href="#/dispensa">Naar je voorraad</a>' };
  const archived = b.status === 'archief';
  const flags = [b.gemalen && 'gemalen', b.single_origin && 'single origin', b.fairtrade && 'fairtrade', b.biologisch && 'biologisch', b.robusta && 'met robusta', b.cafeinevrij && 'cafeïnevrij', b.rainforest && 'Rainforest Alliance', b.birdfriendly && 'Bird Friendly', b.demeter && 'Demeter', b.fairforlife && 'Fair for Life', b.fairtradeusa && 'Fair Trade USA', b.vierc && '4C', b.keurmerk && !b.fairtrade && !b.biologisch && !b.rainforest && !b.birdfriendly && !b.vierc && !b.demeter && !b.fairforlife && !b.fairtradeusa && 'keurmerk', b.gearomatiseerd && 'gearomatiseerd', b.oploskoffie && 'oploskoffie'].filter(Boolean);
  const kv = [['Brander', [b.brander, b.brander_land].filter(Boolean).join(', ')], ['Boerderij', b.boerderij], ['Gewicht', b.gewicht_g && b.gewicht_g + ' g'], ['Arabica', b.arabica_procent != null && b.arabica_procent !== '' ? b.arabica_procent + '%' : ''], ['Geschikt voor', (b.geschikt_voor || []).join(', ')]].filter(([, v]) => v);
  const soort = b.arabica_procent === 0 ? 'robusta' : b.robusta ? 'blend' : 'arabica';
  const uitleg = [lookup(VARIETEIT_INFO, b.varieteit) || (soort === 'arabica' && !b.varieteit ? '' : ''), lookup(PROCES_INFO, b.proces), SOORT_INFO[soort]].filter(Boolean);
  const boon = [['Soort', { arabica: 'Arabica', robusta: 'Robusta', blend: 'Arabica + robusta' }[soort]], ['Variëteit', b.varieteit], ['Verwerking', b.proces], ['Branding', b.branding], ['Branddatum', b.brand_datum && fmtDate(b.brand_datum)]].filter(([, v]) => v);
  const m = activeMachine();
  const rec = recipeFor(m, b);
  const pk = prijsPerKop(b, m);
  const euro = n => '€ ' + n.toFixed(2).replace('.', ',');
  return {
    landscape: archived ? 'borgo' : 'vigneto',
    html: `<button class="back" data-act="back">${icon('back')} Terug</button>
      ${archived ? '' : actionBar('bonen')}
      <div class="beanhero">${drawBag(b)}</div>
      <p class="center" style="margin:-2px 0 4px"><button class="linkbtn" data-act="zakje">Vorm en kleur aanpassen</button></p>
      <p class="eyebrow center">${esc([b.brander, archived ? 'Archief' : state.actief.bonen === b.id ? 'in gebruik' : 'Voorraad'].filter(Boolean).join(' · '))}</p>
      <h1 class="title center">${esc(b.naam || 'Bonen')}</h1>
      ${archived ? `<p class="center">${stars(b.beoordeling || 0, 'rate')}</p>` : ''}
      <div class="tags center">${flags.map(f => `<span class="pill">${esc(f)}</span>`).join('')}</div>${certPoints(b) ? `<p class="center small" style="margin:6px 0 0"><a href="#/marchi">${icon('leaf')} ${certPoints(b)} keurmerkpunten · Over keurmerken</a></p>` : ''}
      <p>${freshness(b)}</p>
      ${groundInfo(b, activeMachine())}
      ${b.tht_datum ? `<p class="small muted">Houdbaar tot ${fmtDate(b.tht_datum)}${b.brand_datum ? '' : ' (dit is geen branddatum)'}.</p>` : ''}
      ${!b.brand_datum && !archived ? `<p class="small muted">Geen branddatum bekend. <a href="#/bonen/${b.id}/bewerk">Vul hem in</a> als je hem weet.</p>` : ''}
      ${rec ? `<div class="card" style="margin-top:18px"><p class="eyebrow">${icon('star').replace('class="ic ', 'style="width:13px;height:13px;vertical-align:-2px" class="ic ')} Perfetto op ${esc(m.model || 'je machine')}</p><p class="small" style="margin:0">${esc(Object.entries(rec.waarden).map(([k, v]) => `${paramLabel(k, m.params?.[k])} ${typeof v === 'number' ? String(v).replace('.', ',') : v}`).join(' · '))} <span class="muted">(${fmtDate(rec.datum)}${rec.eigen ? '' : ', vorige zak'})</span></p><button class="linkbtn" data-act="recipe" style="margin-top:6px">Zet je machine zo</button></div>` : ''}
      ${b.land ? `<h3>Herkomst</h3><div class="card mapcard"><div data-map></div><p class="small" style="margin:10px 2px 0"><b>${esc(b.land)}</b>${b.regio ? ' · ' + esc(b.regio) : ''}${b.boerderij ? ' · ' + esc(b.boerderij) : ''}</p></div>` : ''}
      ${boon.length || b.smaaknotities?.length ? `<h3>De boon</h3><div class="card"><div class="kv2">${boon.map(([k, v]) => `<div><small>${k}</small><b>${esc(v)}</b></div>`).join('')}</div>
        ${b.smaaknotities?.length ? `<div class="notes">${b.smaaknotities.map(n => `<span>${esc(n)}</span>`).join('')}</div>` : ''}
        ${uitleg.length ? `<p class="small muted" style="margin:12px 0 0">${uitleg.map(esc).join(' ')}</p>` : ''}</div>` : ''}
      <h3>Prijs</h3><div class="card">${pk ? `<div class="price"><span class="small">${euro(b.prijs)} voor ${b.prijs_gewicht_g || b.gewicht_g} g${b.prijs_bron === 'schatting' ? ' <span class="muted">(schatting)</span>' : ''}</span><b>${euro(pk.perKop)}</b></div><p class="tiny muted" style="margin:4px 0 0">per kopje · ${String(pk.gram).replace('.', ',')} g per kopje${m ? ' bij ' + esc(m.model || MACHINE_TYPES[m.type]?.naam || 'je machine') : ''}${pk.gramBron === 'schatting' ? ' (gemiddelde)' : ''}</p>`
        : `<p class="small" style="margin:0 0 8px">Wat kostte deze zak?</p>`}
        <div class="grid2" style="margin-top:8px"><label class="f" style="margin:0"><span>Prijs (€)</span><input type="number" step="0.01" min="0" inputmode="decimal" data-prijs value="${b.prijs ?? ''}"></label><label class="f" style="margin:0"><span>Voor (gram)</span><input type="number" min="1" inputmode="numeric" data-prijsg value="${b.prijs_gewicht_g || b.gewicht_g || ''}"></label></div></div>
      ${b.beschrijving ? `<p>${esc(b.beschrijving)}</p>` : ''}
      ${b.weetje ? `<div class="card"><p class="eyebrow">Lo sapevi? · wist je dat</p><p style="margin:0">${esc(b.weetje)}</p></div>` : ''}
      ${archived && b.notitie ? `<div class="card"><p class="eyebrow">Jouw notitie</p><p style="margin:0">${esc(b.notitie)}</p></div>` : ''}
      <div class="btnrow">${archived ? `<button class="btn primary" data-act="rebuy">${icon('bag')} Opnieuw gekocht</button>` : `${state.actief.bonen === b.id ? '<span class="btn ghost">' + icon('check') + ' In gebruik</span>' : `<button class="btn primary" data-act="use">${icon('cup')} Gebruik nu</button>`}<button class="btn ghost" data-act="finish">De zak is op</button>`}</div>
      ${kv.length ? `<h3>Details</h3><dl class="kv">${kv.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : ''}
      ${b.fotos?.length ? `<h3>Foto's</h3><div class="photos">${b.fotos.map(f => `<img src="${f}" alt="Foto van de zak" style="border-radius:14px;aspect-ratio:4/3;object-fit:cover;width:100%">`).join('')}</div>` : ''}
      ${b.bronnen?.length ? `<h3>Bronnen</h3><ul class="small src">${b.bronnen.map(x => `<li>${x.url ? `<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(x.titel)}</a>` : esc(x.titel)}${x.soort ? ` <span class="muted">(${esc(x.soort)})</span>` : ''}</li>`).join('')}</ul>` : ''}
      <div class="btnrow" style="margin-top:24px"><a class="btn ghost" href="#/bonen/${b.id}/bewerk">${icon('edit')} Bewerken</a><button class="btn ghost" data-act="delete" style="color:var(--red);border-color:var(--red)">${icon('trash')} Verwijderen</button></div>`,
    mount(root) {
      const mp = root.querySelector('[data-map]');
      if (mp) loadMap().then(() => { const svg = originMap(b.land, { kleur: b.zakje?.kleuren?.[0] }); if (svg) mp.innerHTML = svg; else mp.closest('.mapcard').classList.add('nomap'); });
      root.onchange = e => {
        if (e.target.dataset.prijs !== undefined) { const v = parseFloat(String(e.target.value).replace(',', '.')); b.prijs = v > 0 ? Math.round(v * 100) / 100 : null; b.prijs_bron = b.prijs ? 'zelf' : ''; commit(); }
        if (e.target.dataset.prijsg !== undefined) { const v = parseInt(e.target.value); b.prijs_gewicht_g = v > 0 ? v : null; commit(); }
      };
      root.onclick = async e => {
        const t = e.target.closest('[data-act]'); if (!t) return;
        const a = t.dataset.act;
        if (a === 'back') back(archived ? '/archivio' : '/dispensa');
        if (a === 'recipe') { applyRecipe(m, rec); commit({ rerender: false }); showRecipe(m, rec, b); }
        if (a === 'use') { const rec = setActiveBean(b.id); if (rec) showRecipe(activeMachine(), rec, b); commit(); if (!rec) toast('Deze bonen staan nu naast je machine'); }
        if (a === 'rate') { b.beoordeling = Number(t.dataset.n); commit(); }
        if (a === 'finish') finishSheet(b);
        if (a === 'zakje') zakjeSheet(b);
        if (a === 'rebuy') rebuySheet(b);
        if (a === 'delete') {
          if (await confirmDialog(`${b.naam || 'Deze bonen'} verwijderen? Dit kan niet ongedaan worden.`, 'Verwijderen')) {
            state.bonen = state.bonen.filter(x => x.id !== b.id);
            if (state.actief.bonen === b.id) state.actief.bonen = null;
            commit({ rerender: false }); go(archived ? '/archivio' : '/dispensa'); toast('Verwijderd');
          }
        }
      };
    },
  };
}

export function finishSheet(b, { stay = false } = {}) {
  let n = 0;
  const html = () => `<h2>Zak op. Hoe was ${esc(b.naam || 'deze koffie')}?</h2>
    <p class="center">${stars(n, 'r')}</p>
    <label class="f"><span>Notitie (optioneel)</span><input type="text" data-note placeholder="bijv. heerlijk als cappuccino"></label>
    <div class="btnrow"><button class="btn ghost" data-close>Annuleer</button><button class="btn primary" data-ok>Naar het archief</button></div>`;
  sheet(html(), {
    onMount: (el, close) => {
      el.onclick = e => {
        const s = e.target.closest('[data-act="r"]');
        if (s) { n = Number(s.dataset.n); const note = el.querySelector('[data-note]').value; el.innerHTML = '<div class="grab"></div>' + html(); el.querySelector('[data-note]').value = note; }
        if (e.target.closest('[data-ok]')) {
          b.status = 'archief'; b.beoordeling = n || null; b.notitie = el.querySelector('[data-note]').value.trim(); b.op_datum = new Date().toISOString();
          if (state.actief.bonen === b.id) state.actief.bonen = state.bonen.find(x => x.status === 'voorraad' && x.id !== b.id)?.id || null;
          close(); if (stay) commit(); else { commit({ rerender: false }); go('/archivio'); } toast('Bewaard in het archief');
        }
      };
    },
  });
}

export function beanForm(id) {
  const existing = id && getBean(id);
  const b = existing || { naam: '', brander: '', brander_land: '', land: '', regio: '', proces: '', varieteit: '', branding: '', brand_datum: '', smaaknotities: [], fotos: [] };
  const field = (k, l, type = 'text', extra = '') => `<label class="f"><span>${l}</span><input type="${type}" name="${k}" value="${esc(b[k] ?? '')}" ${extra}></label>`;
  return {
    html: `<button class="back" data-act="back">${icon('back')} Terug</button>
      <h1 class="title">${existing ? 'Bonen bewerken' : 'Nuovi chicchi'}</h1>
      <form data-form>
      ${field('naam', 'Naam')}${field('brander', 'Brander')}${field('brander_land', 'Land van de brander', 'text', 'placeholder="bijv. Nederland"')}
      <div class="grid2">${field('brand_datum', 'Branddatum', 'date', `max="${isoDay()}"`)}${field('tht_datum', 'Houdbaar tot', 'date')}</div>
      <div class="grid2">${field('land', 'Herkomst (land)')}${field('regio', 'Regio')}</div>
      <div class="grid2">${field('proces', 'Verwerking')}${field('varieteit', 'Variëteit')}</div>
      <label class="f"><span>Branding</span><select name="branding">${['', 'licht', 'medium', 'donker', 'zeer donker'].map(v => `<option value="${v}" ${b.branding === v ? 'selected' : ''}>${v || 'onbekend'}</option>`).join('')}</select></label>
      <div class="grid2">${field('prijs', 'Prijs (€)', 'number', 'step="0.01" min="0" inputmode="decimal"')}${field('prijs_gewicht_g', 'Voor (gram)', 'number', 'min="1" inputmode="numeric"')}</div>
      <label class="f"><span>Smaaknotities (met komma's)</span><input type="text" name="smaaknotities" value="${esc((b.smaaknotities || []).join(', '))}" placeholder="bijv. chocolade, noten"></label>
      <label class="f"><span>Weetje of beschrijving</span><input type="text" name="beschrijving" value="${esc(b.beschrijving || '')}"></label>
      ${[['gemalen', 'Gemalen koffie'], ['single_origin', 'Single origin'], ['fairtrade', 'Fairtrade'], ['biologisch', 'Biologisch'], ['robusta', 'Bevat robusta'], ['cafeinevrij', 'Cafeïnevrij'], ['rainforest', 'Rainforest Alliance'], ['birdfriendly', 'Bird Friendly'], ['demeter', 'Demeter'], ['fairforlife', 'Fair for Life'], ['fairtradeusa', 'Fair Trade USA'], ['vierc', '4C'], ['keurmerk', 'Ander keurmerk'], ['gearomatiseerd', 'Gearomatiseerd'], ['oploskoffie', 'Oploskoffie']].map(([k, l]) => `<label class="check"><input type="checkbox" name="${k}" ${b[k] ? 'checked' : ''}> ${l}</label>`).join('')}
      ${existing ? '' : `<label class="photoslot" style="aspect-ratio:3/1;margin-top:10px">${icon('camera')}<span>Foto van de zak (optioneel)</span><input type="file" accept="image/*" capture="environment" name="foto"></label>`}
      <div class="btnrow"><button class="btn primary block" type="submit">${icon('check')} Opslaan</button></div></form>`,
    mount(root) {
      let foto = null;
      root.onclick = e => { if (e.target.closest('[data-act="back"]')) back('/dispensa'); };
      root.onchange = async e => { if (e.target.name === 'foto' && e.target.files[0]) { foto = await shrinkPhoto(e.target.files[0]); e.target.parentElement.insertAdjacentHTML('afterbegin', `<img src="${foto}" alt="">`); } };
      root.querySelector('[data-form]').onsubmit = async e => {
        e.preventDefault();
        const f = new FormData(e.target);
        const target = existing || { id: uid(), status: 'voorraad', toegevoegd: new Date().toISOString(), fotos: [], bronnen: [] };
        for (const k of ['naam', 'brander', 'brander_land', 'land', 'regio', 'proces', 'varieteit', 'branding', 'brand_datum', 'tht_datum', 'beschrijving']) target[k] = (f.get(k) || '').trim();
        { const pr = parseFloat(String(f.get('prijs') || '').replace(',', '.')); const pg = parseInt(f.get('prijs_gewicht_g')); if (pr > 0) { if (pr !== target.prijs) target.prijs_bron = 'zelf'; target.prijs = Math.round(pr * 100) / 100; } else target.prijs = null; target.prijs_gewicht_g = pg > 0 ? pg : null; }
        target.smaaknotities = (f.get('smaaknotities') || '').split(',').map(s => s.trim()).filter(Boolean);
        for (const k of ['gemalen', 'single_origin', 'fairtrade', 'biologisch', 'robusta', 'cafeinevrij', 'rainforest', 'birdfriendly', 'demeter', 'fairforlife', 'fairtradeusa', 'vierc', 'keurmerk', 'gearomatiseerd', 'oploskoffie']) target[k] = f.get(k) === 'on';
        if (foto) target.fotos = [foto];
        if (!target.naam && !target.brander) { toast('Vul minstens een naam of brander in.'); return; }
        if (foto || !target.zakje) await makeZakje(target);
        if (!existing) { state.bonen.push(target); if (!state.actief.bonen) setActiveBean(target.id); }
        commit({ rerender: false }); go('/bonen/' + target.id); toast('Opgeslagen');
      };
    },
  };
}

function zakjeSheet(b) {
  const z = b.zakje || (b.zakje = { vorm: 'stazak', vormBron: 'standaard', kleuren: null, palet: [] });
  const render = () => `<h2>Je zakje</h2><p class="muted small">${z.fotoKleuren ? 'De kleuren komen uit je foto.' : 'Geen foto: standaardkleuren.'} ${z.vormBron === 'claude' ? 'De vorm herkende Claude.' : z.vormBron === 'foto' ? 'De vorm is geschat uit de foto.' : z.vormBron === 'zelf' ? 'Je koos de vorm zelf.' : ''}</p>
    <div class="drawing-box">${drawBag(b)}</div>
    <p class="small muted" style="margin:10px 0 4px">Vorm</p>
    <div class="bagpick">${Object.entries(BAG_SHAPES).map(([k, n]) => `<button class="${z.vorm === k ? 'on' : ''}" data-vorm="${k}">${drawBag(b, { vorm: k })}${n.split(' ')[0]}</button>`).join('')}</div>
    ${z.palet?.length ? `<p class="small muted" style="margin:14px 0 4px">Hoofdkleur</p><div class="seg">${z.palet.slice(0, 9).map(c => `<button class="swatch ${z.kleuren?.[0] === c ? 'on' : ''}" style="background:${c}" data-kleur="${c}" aria-label="Kleur ${c}"></button>`).join('')}</div>` : ''}
    <div class="btnrow">${z.kleuren ? '<button class="btn ghost small" data-wissel>Kleuren wisselen</button>' : ''}${z.fotoKleuren ? '<button class="btn ghost small" data-reset>Terug naar foto</button>' : ''}<button class="btn primary small" data-close>Klaar</button></div>`;
  sheet(render(), {
    onMount: (el) => {
      el.onclick = e => {
        const t = e.target.closest('button'); if (!t) return;
        if (t.dataset.vorm) { z.vorm = t.dataset.vorm; z.vormBron = 'zelf'; }
        else if (t.dataset.kleur) { const k = z.kleuren || ['#D8CDB8', '#F4EDE1', '#8A7F6E']; z.kleuren = [t.dataset.kleur, ...k.slice(1)]; }
        else if (t.dataset.wissel !== undefined) { const k = z.kleuren; z.kleuren = [k[1] === '#F4EDE1' ? k[2] : k[1], k[0], k[2]]; if (z.kleuren[0] === z.kleuren[2]) z.kleuren = [k[2], k[1], k[0]]; }
        else if (t.dataset.reset !== undefined) { z.kleuren = [...z.fotoKleuren]; }
        else return;
        save(); el.innerHTML = '<div class="grab"></div>' + render();
      };
    }, onClose: () => window.dispatchEvent(new Event('hashchange')),
  });
}

// Opnieuw gekocht: zelfde bonen terug in je voorraad, alleen de nieuwe branddatum invullen. Geen nieuwe scan.
export function rebuySheet(b) {
  if (!b) return;
  sheet(`<p class="eyebrow center">Opnieuw gekocht</p><h2 class="title center" style="margin-top:0">${esc(b.naam || 'Bonen')}</h2>
    <label class="f"><span>Nieuwe branddatum</span><input type="date" data-bd max="${isoDay()}"></label>
    <button class="btn block primary" data-ok>${icon('check')} Terug in voorraad</button>
    <button class="linkbtn" data-skip style="display:block;margin:10px auto 0">Weet ik niet</button>`, {
    onMount: (el, close) => {
      const done = bd => {
        const copy = { ...structuredClone(b), id: uid(), status: 'voorraad', beoordeling: null, notitie: '', op_datum: null, brand_datum: bd || '', toegevoegd: new Date().toISOString(), herkocht_van: b.id };
        state.bonen.push(copy); state.tellers.herkocht++;
        if (!activeBean()) setActiveBean(copy.id);
        close(); commit({ rerender: false }); go(`/bonen/${copy.id}`); toast(recipeFor(activeMachine(), copy) ? 'Weer in je voorraad. Je Perfetto-instelling staat klaar.' : 'Weer in je voorraad.', 3600);
      };
      el.querySelector('[data-ok]').onclick = () => done(el.querySelector('[data-bd]').value);
      el.querySelector('[data-skip]').onclick = () => done('');
    },
  });
}
