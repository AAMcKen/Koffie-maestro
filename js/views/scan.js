import { state, save, shrinkPhoto, dataUrlToFile, uid } from '../store.js';
import { esc, toast, copy, download, isoDay } from '../ui.js';
import { icon, drawMachine, drawBag, MACHINE_TYPES, BAG_SHAPES } from '../drawings.js';
import { machinePrompt, beanPrompt, parseClaudeAnswer, normalizeMachine, normalizeBean } from '../prompts.js';
import { go, back, commit, newDevice, addDevice, getDevice, setActiveBean, label, paramLabel, makeZakje } from '../core.js';
import { PARAMS, TYPE_DEFAULTS, CATALOG } from '../data/machines.js';
import { findBarcode, lookupOFF, knownSummary } from '../barcode.js';

// Zoekt bekende modellen in de eigen bibliotheek, zodat een vraag aan Claude vaak niet nodig is.
export function catalogMatches(q, n = 4) {
  const words = String(q || '').toLowerCase().split(/[^a-z0-9àèéìòù]+/).filter(w => w.length > 1);
  if (!words.length) return [];
  return CATALOG.map(c => { const t = `${c.merk} ${c.model}`.toLowerCase(); const hit = words.filter(w => t.includes(w)).length; return { c, hit }; })
    .filter(x => x.hit === words.length || x.hit >= 2).sort((a, b) => b.hit - a.hit).slice(0, n).map(x => x.c);
}
const matchRows = q => { const m = catalogMatches(q); return m.length ? `<p class="small" style="margin:4px 0 6px"><b>In de bibliotheek.</b> Kies hem: geen Claude nodig.</p><div class="card" style="padding:4px 14px">${m.map(c => `<button class="row" data-act="libpick" data-id="${c.catId}"><span class="thumb">${drawMachine(c.type, c.look)}</span><span class="grow"><span class="t">${esc(c.merk)} ${esc(c.model)}</span></span>${icon('chev', 'chev')}</button>`).join('')}</div>` : ''; };
const offCard = d => d.off ? `<div class="card" style="padding:12px 14px"><p class="small" style="margin:0 0 8px"><b>${d.off.eerder ? 'Deze zak had je al eens:' : 'Gevonden via de barcode:'}</b> ${esc([d.off.naam, d.off.brander].filter(Boolean).join(' · '))}</p><button class="btn ghost block" data-act="offonly">Zonder Claude verder</button><p class="tiny muted" style="margin:8px 0 0">Of tik Volgende: dan vult Claude alleen de rest aan. ${d.off.eerder ? 'Gegevens van je eerdere zak.' : 'Bron: Open Food Facts.'}</p></div>` : d.barcode ? `<p class="tiny muted">Barcode ${esc(d.barcode)} gelezen, maar nog niet bekend in Open Food Facts.</p>` : '';

export function scanDraft(kind) {
  if (!state.scanDraft || (kind && state.scanDraft.kind !== kind)) state.scanDraft = { kind: kind || 'apparaat', fotos: [null, null], hint: '', antwoord: '', parsed: null };
  return state.scanDraft;
}
export function clearScan() { state.scanDraft = null; save(); }

const SLOTS = { apparaat: ['Voorkant', 'Typeplaatje'], bonen: ['Voorkant zak', 'Achterkant zak'] };
const SLOT_HELP = { apparaat: ['Het hele apparaat, recht van voren.', 'Het plaatje met typenummer, meestal onderop of achter het waterreservoir.'], bonen: ['Met naam en brander goed leesbaar.', 'Met branddatum en barcode.'] };

export function scan(kind, params) {
  const d = scanDraft(kind);
  const stap = Number(params.get('stap') || 1);
  const voor = params.get('voor');
  if (voor) d.voor = voor;
  const steps = `<div class="steps" aria-label="Stap ${stap} van 4">${[1, 2, 3, 4].map(i => `<i class="${i <= stap ? 'on' : ''}"></i>`).join('')}</div>`;
  const title = kind === 'apparaat' ? 'Scansiona la macchina' : 'Scansiona i chicchi';
  const sub = kind === 'apparaat' ? 'Apparaat scannen' : 'Bonen scannen';
  const prompt = () => (kind === 'apparaat' ? machinePrompt(d.hint) : beanPrompt(d.hint, knownSummary(d.off)));
  let body = '';
  if (stap === 1) {
    const hintBox = `<label class="f"><span>${kind === 'apparaat' ? 'Merk en model (als je het weet)' : 'Weet je al iets? (optioneel)'}</span><input type="text" data-hint value="${esc(d.hint)}" placeholder="${kind === 'apparaat' ? 'bijv. Siemens Surpresso Compact' : 'bijv. gekocht bij brander X'}" autocomplete="off"></label>${kind === 'apparaat' ? `<div data-matches>${matchRows(d.hint)}</div>` : ''}`;
    body = `${kind === 'apparaat' ? hintBox : ''}<p class="muted">Maak twee foto's. Claude leest ze straks voor je uit.</p>
      <div class="photos">${SLOTS[kind].map((s, i) => `<label class="photoslot">${d.fotos[i] ? `<img src="${d.fotos[i]}" alt="${esc(s)}">` : `${icon('camera')}<b>${esc(s)}</b><span class="tiny">${esc(SLOT_HELP[kind][i])}</span>`}<input type="file" accept="image/*" capture="environment" data-slot="${i}" aria-label="${esc(s)} fotograferen"></label>`).join('')}</div>
      
      ${kind === 'bonen' ? `<div data-off>${offCard(d)}</div>` : ''}
      ${kind === 'bonen' ? hintBox : ''}
      <div class="btnrow"><button class="btn primary block" data-act="next" ${d.fotos.some(Boolean) ? '' : 'disabled'}>Volgende</button></div>
      <p class="center"><a class="linkbtn" href="${kind === 'apparaat' ? '#/bibliotheek' + (d.fotos.some(Boolean) ? '?scan=1' : '') : '#/bonen-nieuw'}">${kind === 'apparaat' ? 'Liever zonder Claude? Kies uit de bibliotheek' : 'Liever zelf invullen'}</a></p>`;
  } else if (stap === 2) {
    const canShare = !!navigator.canShare;
    body = `<p>Nu vraag je het aan <b>je eigen Claude</b>. Zo heeft de app geen account of sleutel nodig.</p>
      <ol class="small" style="padding-left:18px"><li>${canShare ? 'Tik op <b>Deel met Claude</b> en kies de Claude-app. Foto\'s en vraag gaan dan in één keer mee.' : 'Tik op <b>Kopieer vraag</b>.'}</li><li>${canShare ? 'Komt alleen de tekst of alleen de foto mee? Gebruik dan <b>Kopieer vraag</b> en voeg de foto\'s in Claude toe.' : 'Open Claude, plak de vraag en voeg de 2 foto\'s toe (bewaar ze eventueel eerst).'}</li><li>Kopieer het hele antwoord van Claude en kom terug naar deze app.</li></ol>
      <div class="btnrow">${canShare ? `<button class="btn primary block" data-act="share">${icon('share')} Deel met Claude</button>` : ''}<button class="btn ${canShare ? 'ghost' : 'primary'} block" data-act="copy">${icon('copy')} Kopieer vraag</button><button class="btn ghost block" data-act="savephotos">${icon('download')} Bewaar foto's</button></div>
      <details><summary class="small muted" style="cursor:pointer">Bekijk de vraag</summary><div class="pre" style="margin-top:8px">${esc(prompt())}</div></details>
      <div class="btnrow" style="margin-top:20px"><button class="btn primary block" data-act="next">Ik heb het antwoord</button></div>`;
  } else if (stap === 3) {
    body = `<p>Plak hier het <b>hele</b> antwoord van Claude.</p>
      <textarea data-answer placeholder="Plak hier het antwoord…" aria-label="Antwoord van Claude">${esc(d.antwoord)}</textarea>
      <div class="btnrow">${navigator.clipboard?.readText ? `<button class="btn ghost" data-act="paste">${icon('copy')} Plakken</button>` : ''}<button class="btn primary" data-act="parse">Lees in</button></div>
      <p class="tiny muted">Lukt het niet? Je kunt altijd ${kind === 'apparaat' ? '<a href="#/bibliotheek?scan=1">kiezen uit de bibliotheek</a>' : '<a href="#/bonen-nieuw">zelf invullen</a>'}.</p>
      <div data-err></div>`;
  } else {
    body = kind === 'apparaat' ? reviewMachine(d) : reviewBean(d);
  }
  return {
    html: `<button class="back" data-act="back">${icon('back')} ${stap > 1 ? 'Vorige stap' : 'Terug'}</button>
      <p class="eyebrow">${esc(sub)}</p><h1 class="title">${title}</h1>${steps}${body}`,
    mount(root) {
      const to = (n) => go(`/scan/${kind}?stap=${n}`);
      root.onchange = async e => {
        const t = e.target;
        if (t.dataset.slot !== undefined && t.files?.[0]) {
          const file = t.files[0], slot = Number(t.dataset.slot);
          // Kleinere foto's: minder rekenwerk bij Claude. Het typeplaatje en de achterkant (kleine tekst) iets scherper.
          try { d.fotos[slot] = await shrinkPhoto(file, slot === 0 ? 800 : 1000, 0.72); save(); window.dispatchEvent(new Event('hashchange')); }
          catch (err) { toast(err.message); }
          if (kind === 'bonen' && !d.off) {
            const code = await findBarcode(file);
            if (code && code !== d.barcode) {
              d.barcode = code; save();
              // Eerder dezelfde zak gehad? Dan weten we alles al.
              const prev = state.bonen.find(x => x.barcode === code);
              const off = prev ? { ...prev, bird_friendly: prev.birdfriendly, brand_datum: '', tht_datum: '', zekerheid: '', onzeker_over: [], eerder: true } : await lookupOFF(code);
              if (off && (off.naam || off.brander)) d.off = off;
              save(); const box = document.querySelector('[data-off]'); if (box) box.innerHTML = offCard(d);
            }
          }
        }
        if (t.dataset.hint !== undefined) { d.hint = t.value; save(); }
        if (t.dataset.answer !== undefined) { d.antwoord = t.value; save(); }
        if (t.dataset.pf) { d.parsed[t.dataset.pf] = t.type === 'checkbox' ? t.checked : t.type === 'number' ? (t.value === '' ? null : Number(t.value)) : t.value; save(); if (t.dataset.pf === 'type') window.dispatchEvent(new Event('hashchange')); }
      };
      root.oninput = e => {
        if (e.target.dataset.answer !== undefined) { d.antwoord = e.target.value; save(); }
        if (e.target.dataset.hint !== undefined) { d.hint = e.target.value; save(); const box = root.querySelector('[data-matches]'); if (box) box.innerHTML = matchRows(d.hint); }
      };
      root.onclick = async e => {
        const b = e.target.closest('[data-act]'); if (!b) return;
        const a = b.dataset.act;
        if (a === 'back') stap > 1 ? to(stap - 1) : (clearScan(), back());
        if (a === 'next') to(stap + 1);
        if (a === 'libpick') {
          const c = CATALOG.find(x => x.catId === b.dataset.id);
          const dev = newDevice({ ...c, params: structuredClone(c.params), look: { ...c.look }, bron: 'bibliotheek', fotos: d.fotos.filter(Boolean) });
          addDevice(dev); clearScan(); commit({ rerender: false }); go('/apparaat/' + dev.id); toast(`${label(dev)} toegevoegd`);
        }
        if (a === 'offonly') {
          d.parsed = normalizeBean(d.off);
          await makeZakje({ ...d.parsed, fotos: d.fotos.filter(Boolean) }).then(z => { d.parsed.zakje = z; });
          save(); to(4);
        }
        if (a === 'copy') { (await copy(prompt())) ? toast('Vraag gekopieerd. Plak hem in Claude.') : toast('Kopiëren lukte niet; open "Bekijk de vraag" en kopieer handmatig.'); }
        if (a === 'savephotos') d.fotos.forEach((f, i) => f && download(dataUrlToFile(f, `${kind}-${i + 1}.jpg`), `${kind}-${i + 1}.jpg`));
        if (a === 'share') {
          const files = d.fotos.filter(Boolean).map((f, i) => dataUrlToFile(f, `${kind}-${i + 1}.jpg`));
          await copy(prompt());
          const data = { text: prompt(), files };
          try {
            if (navigator.canShare(data)) await navigator.share(data);
            else await navigator.share({ text: prompt() });
            toast('Vraag staat ook op je klembord.');
          } catch (err) { if (err.name !== 'AbortError') toast('Delen lukte niet. De vraag staat op je klembord.'); }
        }
        if (a === 'paste') { try { const txt = await navigator.clipboard.readText(); d.antwoord = txt; save(); root.querySelector('[data-answer]').value = txt; } catch { toast('Plakken mag niet; houd je vinger in het vak en kies Plakken.'); } }
        if (a === 'parse') {
          d.antwoord = root.querySelector('[data-answer]').value; save();
          try {
            const j = parseClaudeAnswer(d.antwoord);
            d.parsed = kind === 'apparaat' ? normalizeMachine(j) : normalizeBean(j);
            // Wat de barcode-database al wist, vult lege velden aan.
            if (kind === 'bonen' && d.off) { const o = normalizeBean(d.off); for (const [k, v] of Object.entries(o)) if (v && (d.parsed[k] === '' || d.parsed[k] == null || d.parsed[k] === false)) d.parsed[k] = v; if (!d.off.eerder && o.bronnen.length) d.parsed.bronnen = [...d.parsed.bronnen, ...o.bronnen]; }
            if (kind === 'bonen' && !d.parsed.naam && !d.parsed.brander) throw new Error('Ik vind geen naam of brander in het antwoord. Klopt het dat het over bonen gaat?');
            if (kind === 'apparaat' && j.soort === 'bonen') throw new Error('Dit antwoord gaat over bonen, niet over een apparaat.');
            if (kind === 'bonen' && j.soort === 'apparaat') throw new Error('Dit antwoord gaat over een apparaat, niet over bonen.');
            if (kind === 'bonen') await makeZakje({ ...d.parsed, fotos: d.fotos.filter(Boolean) }).then(z => { d.parsed.zakje = z; });
            save(); to(4);
          } catch (err) { root.querySelector('[data-err]').innerHTML = `<div class="banner warn"><span>${icon('info')}</span><div class="grow small">${esc(err.message)}</div></div>`; }
        }
        if (a === 'save-machine') {
          const p = d.parsed;
          const params = Object.keys(p.params).length ? p.params : structuredClone(TYPE_DEFAULTS[p.type] || {});
          const look = Object.fromEntries(Object.entries(p.look || {}).filter(([, v]) => v !== '' && v !== undefined));
          let dev;
          const existing = d.voor && getDevice(d.voor);
          if (existing) {
            Object.assign(existing, { merk: p.merk, model: p.model, typenummer: p.typenummer, type: p.type, params, look: { ...existing.look, ...look }, melksysteem: p.melksysteem, automatisch_uit: p.automatisch_uit, eco_modus: p.eco_modus, gemalen_koffie: p.gemalen_koffie, capsule_materiaal: p.capsule_materiaal, bronnen: p.bronnen, onzeker_over: p.onzeker_over, zekerheid: p.zekerheid, bron: 'claude' });
            if (p.onderhoud) existing.onderhoud = { ...existing.onderhoud, ...p.onderhoud };
            existing.fotos = d.fotos.filter(Boolean);
            for (const [k, def] of Object.entries(params)) if (existing.waarden[k] == null) existing.waarden[k] = def.standaard;
            dev = existing;
          } else {
            dev = newDevice({ ...p, params, look, fotos: d.fotos.filter(Boolean), bron: 'claude' });
            addDevice(dev);
          }
          clearScan(); commit({ rerender: false }); go('/apparaat/' + dev.id); toast(`${label(dev)} opgeslagen`);
        }
        if (a === 'save-bean' || a === 'use-bean') {
          const bean = { ...d.parsed, id: uid(), fotos: d.fotos.filter(Boolean), status: 'voorraad', toegevoegd: new Date().toISOString() };
          if (!bean.zakje) await makeZakje(bean);
          state.bonen.push(bean);
          if (a === 'use-bean' || !state.actief.bonen) setActiveBean(bean.id);
          clearScan(); commit({ rerender: false }); go('/bonen/' + bean.id); toast('Opgeslagen in La Dispensa');
        }
        if (a === 'discard') { clearScan(); go('/'); toast('Niet bewaard'); }
      };
    },
  };
}

function warn(p) {
  return `${p.zekerheid === 'laag' ? `<div class="banner warn"><span>${icon('info')}</span><div class="grow small"><b>Claude is niet zeker.</b> Controleer de gegevens hieronder goed.</div></div>` : ''}
  ${p.onzeker_over?.length ? `<div class="banner warn"><span>${icon('info')}</span><div class="grow small"><b>Twijfel over:</b> ${esc(p.onzeker_over.join('; '))}. Vul in of verbeter wat je zelf weet.</div></div>` : ''}`;
}
function reviewMachine(d) {
  const p = d.parsed;
  if (!p) return '<p>Er is nog geen antwoord ingelezen.</p>';
  const params = Object.entries(p.params);
  return `<div class="drawing-box">${drawMachine(p.type, p.look)}</div>${warn(p)}
    <label class="f"><span>Merk</span><input type="text" data-pf="merk" value="${esc(p.merk)}"></label>
    <label class="f"><span>Model</span><input type="text" data-pf="model" value="${esc(p.model)}"></label>
    <label class="f"><span>Typenummer</span><input type="text" data-pf="typenummer" value="${esc(p.typenummer)}"></label>
    <label class="f"><span>Soort</span><select data-pf="type">${Object.entries(MACHINE_TYPES).map(([k, v]) => `<option value="${k}" ${k === p.type ? 'selected' : ''}>${v.naam}</option>`).join('')}</select></label>
    <h3>Instelbaar volgens Claude</h3>
    <div class="card">${params.length ? params.map(([k, def]) => `<div class="param"><span style="width:26px;flex:none">${icon(PARAMS[k]?.icon)}</span><span class="lbl"><b>${esc(paramLabel(k, def))}</b><small>${def.soort === 'bereik' ? `${def.min} – ${def.max}${def.eenheid ? ' ' + esc(def.eenheid) : ''}` : esc(def.opties.join(' · '))}${def.uitleg ? ' · ' + esc(def.uitleg) : ''}</small></span></div>`).join('') : '<p class="muted small">Geen instellingen gevonden. De app gebruikt de standaard voor dit soort apparaat; je kunt het later aanpassen.</p>'}</div>
    ${p.onderhoud ? `<p class="small muted">Onderhoud: reinigen elke ${p.onderhoud.reinigen_weken || '–'} weken, ontkalken elke ${p.onderhoud.ontkalken_weken || '–'} weken.</p>` : ''}
    ${p.bronnen?.length ? `<p class="small muted">Bronnen: ${p.bronnen.map(b => esc(b.titel)).join(', ')}</p>` : '<p class="small muted">Claude noemde geen bronnen.</p>'}
    <div class="btnrow"><button class="btn primary block" data-act="save-machine">${icon('check')} Opslaan in La Postazione</button></div>
    <p class="center"><button class="linkbtn" data-act="discard">Niet bewaren</button></p>`;
}
function reviewBean(d) {
  const p = d.parsed;
  if (!p) return '<p>Er is nog geen antwoord ingelezen.</p>';
  const field = (k, l, type = 'text', extra = '') => `<label class="f"><span>${l}</span><input type="${type}" data-pf="${k}" value="${esc(p[k] ?? '')}" ${extra}></label>`;
  return `<div class="drawing-box">${drawBag(p)}</div>${p.zakje?.vormBron && p.zakje.vormBron !== 'standaard' ? `<p class="center tiny muted">Kleuren uit je foto · vorm: ${esc(BAG_SHAPES[p.zakje.vorm].toLowerCase())} (${p.zakje.vormBron === 'claude' ? 'herkend door Claude' : 'geschat uit de foto'}). Aan te passen bij de bonen.</p>` : ''}${warn(p)}
    ${!p.brand_datum ? `<div class="banner warn"><span>${icon('cal')}</span><div class="grow small"><b>Geen branddatum gevonden.</b>${p.tht_datum ? ' Wel een houdbaarheidsdatum (' + esc(p.tht_datum) + '); dat is iets anders.' : ''} Staat de branddatum op de zak (soms als stempel)? Vul hem in.</div></div>` : ''}
    ${field('naam', 'Naam')}${field('brander', 'Brander')}${field('brander_land', 'Land van de brander')}
    <div class="grid2">${field('brand_datum', 'Branddatum', 'date', `max="${isoDay()}"`)}${field('tht_datum', 'Houdbaar tot', 'date')}</div>
    <div class="grid2">${field('land', 'Herkomst (land)')}${field('regio', 'Regio')}</div>
    <div class="grid2">${field('proces', 'Verwerking')}${field('varieteit', 'Variëteit')}</div>
    <label class="f"><span>Branding</span><select data-pf="branding">${['', 'licht', 'medium', 'donker', 'zeer donker'].map(v => `<option value="${v}" ${p.branding === v ? 'selected' : ''}>${v || 'onbekend'}</option>`).join('')}</select></label>
    <p class="small"><b>Smaak:</b> ${esc(p.smaaknotities.join(', ') || '–')}</p>
    ${[['gemalen', 'Gemalen koffie (geen hele bonen)'], ['single_origin', 'Single origin'], ['fairtrade', 'Fairtrade'], ['biologisch', 'Biologisch'], ['robusta', 'Bevat robusta'], ['cafeinevrij', 'Cafeïnevrij']].map(([k, l]) => `<label class="check"><input type="checkbox" data-pf="${k}" ${p[k] ? 'checked' : ''}> ${l}</label>`).join('')}
    <div class="btnrow"><button class="btn primary block" data-act="use-bean">${icon('cup')} Bewaar en gebruik nu</button><button class="btn ghost block" data-act="save-bean">Bewaar in La Dispensa</button></div>
    <p class="center"><button class="linkbtn" data-act="discard">Alleen bekeken, niet bewaren</button></p>`;
}
