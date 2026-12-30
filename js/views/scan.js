import { state, save, shrinkPhoto, dataUrlToFile, uid } from '../store.js';
import { esc, toast, copy, download, isoDay } from '../ui.js';
import { icon, drawMachine, drawBag, MACHINE_TYPES } from '../drawings.js';
import { machinePrompt, beanPrompt, parseClaudeAnswer, normalizeMachine, normalizeBean, FOLLOWUP_PROMPT, guessBrand } from '../prompts.js';
import { go, back, commit, newDevice, addDevice, getDevice, setActiveBean, label, paramLabel, makeZakje } from '../core.js';
import { PARAMS, TYPE_DEFAULTS, CATALOG } from '../data/machines.js';

export function scanDraft(kind) {
  if (!state.scanDraft || (kind && state.scanDraft.kind !== kind)) state.scanDraft = { kind: kind || 'apparaat', fotos: [null, null], hint: '', antwoord: '', parsed: null };
  return state.scanDraft;
}
export function clearScan() { state.scanDraft = null; save(); }

// Na het openen van de app: staat er nog een scan open waarop je Claude om een antwoord vroeg?
// Dan meteen terug naar die pagina (plakken), of naar het controleren als het antwoord al ingelezen is.
// Na 3 dagen gaat de app ervan uit dat je de scan bent vergeten en opent hij gewoon de beginpagina.
const OPEN_DAGEN = 3;
export function pendingScanRoute(now = Date.now()) {
  const d = state.scanDraft;
  if (!d || !d.gevraagd || now - d.gevraagd > OPEN_DAGEN * 864e5) return null;
  const kind = d.kind === 'bonen' ? 'bonen' : 'apparaat';
  return d.parsed ? `/scan/${kind}?stap=3` : `/scan/${kind}?stap=2&terug=1`;
}

const SLOTS = { apparaat: ['Voorkant', 'Typeplaatje'], bonen: ['Voorkant zak', 'Achterkant zak'] };
const SLOT_HELP = { apparaat: ['Het hele apparaat, recht van voren.', 'Het plaatje met typenummer, meestal onderop of achter het waterreservoir.'], bonen: ['Met naam en brander goed leesbaar.', 'Met herkomst, smaak en branddatum.'] };

export function scan(kind, params) {
  const d = scanDraft(kind);
  const stap = Number(params.get('stap') || 1);
  const voor = params.get('voor');
  if (voor) d.voor = voor;
  const steps = `<div class="steps" aria-label="Stap ${stap} van 3">${[1, 2, 3].map(i => `<i class="${i <= stap ? 'on' : ''}"></i>`).join('')}</div>`;
  const title = kind === 'apparaat' ? 'Apparaat scannen' : 'Bonen scannen';
  const prompt = () => (kind === 'apparaat' ? machinePrompt(d.hint) : beanPrompt(d.hint));
  let body = '';
  if (stap === 1) {
    const hintBox = `<label class="f"><span>Weet je al iets? (optioneel)</span><input type="text" data-hint value="${esc(d.hint)}" placeholder="${kind === 'apparaat' ? 'bijv. Siemens Surpresso Compact' : 'bijv. gekocht bij brander X'}" autocomplete="off"></label>`;
    body = `<p class="muted">Maak twee foto's. Claude leest ze straks voor je uit.</p>
      <div class="photos">${SLOTS[kind].map((s, i) => `<label class="photoslot">${d.fotos[i] ? `<img src="${d.fotos[i]}" alt="${esc(s)}">` : `${icon('camera')}<b>${esc(s)}</b><span class="tiny">${esc(SLOT_HELP[kind][i])}</span>`}<input type="file" accept="image/*" capture="environment" data-slot="${i}" aria-label="${esc(s)} fotograferen"></label>`).join('')}</div>
      
      ${hintBox}
      <div class="btnrow"><button class="btn primary block" data-act="next" ${d.fotos.some(Boolean) ? '' : 'disabled'}>Volgende</button></div>
      <p class="small muted center" style="margin:22px 0 8px">Of zonder Claude</p>
      <div class="btnrow">${kind === 'apparaat' ? `<a class="btn ghost block" href="#/bibliotheek${d.fotos.some(Boolean) ? '?scan=1' : ''}">${icon('postazione')} Uit de bibliotheek</a><a class="btn ghost block" href="#/bibliotheek?zelf=1${d.fotos.some(Boolean) ? '&scan=1' : ''}">${icon('edit')} Zelf invullen</a>` : `<a class="btn ghost block" href="#/bonen-nieuw">${icon('edit')} Zelf invullen</a>`}</div>`;
  } else if (stap === 2) {
    // Vragen en plakken op één pagina: wie de app sluit en later terugkomt, kan meteen plakken (Arno, v1.16).
    // Alleen delen (vraag + foto's samen) waar de telefoon bestanden kan delen: zo kan niemand de vraag zonder foto's versturen.
    // Kan dat niet (vaak op een computer), dan kopiëren en de foto's apart bewaren.
    if (!d.gevraagd) { d.gevraagd = Date.now(); save(); }
    let canShare = false;
    try { canShare = !!navigator.canShare?.({ files: [new File(['x'], 'x.jpg', { type: 'image/jpeg' })] }); } catch { canShare = false; }
    const thumbs = d.fotos.some(Boolean) ? `<div class="thumbs">${d.fotos.filter(Boolean).map((f, i) => `<img src="${f}" alt="Foto ${i + 1}">`).join('')}</div>` : '';
    body = `      <section class="scanstap"><h3><span class="nr">1</span> Vraag het aan je eigen Claude</h3>${thumbs}
      ${canShare ? `<p class="small muted">Tik op <b>Deel met Claude</b> en kies Claude. De foto's gaan mee.</p>
      <div class="btnrow"><button class="btn ${d.antwoord ? 'ghost' : 'primary'} block" data-act="share">${icon('share')} Deel met Claude</button></div>`
    : `<p class="small muted">Bewaar de foto's en kopieer de vraag. Plak de vraag in Claude en voeg <b>beide foto's</b> toe.</p>
      <div class="btnrow"><button class="btn ghost block" data-act="savephotos">${icon('download')} Bewaar foto's</button><button class="btn ${d.antwoord ? 'ghost' : 'primary'} block" data-act="copy">${icon('copy')} Kopieer vraag</button></div>`}</section>
      ${params.get('terug') ? `<div class="banner" data-plak><span>${icon('info')}</span><div class="grow small"><b>Welkom terug.</b> Je scan staat nog klaar: plak hieronder het antwoord van Claude.</div></div>` : ''}
      <section class="scanstap" data-plak><h3><span class="nr">2</span> Plak het antwoord</h3>
      <p class="small muted">Kopieer het <b>hele</b> antwoord van Claude en plak het hier.</p>
      <textarea data-answer placeholder="Plak hier het antwoord…" aria-label="Antwoord van Claude">${esc(d.antwoord)}</textarea>
      <div class="btnrow">${navigator.clipboard?.readText ? `<button class="btn ghost" data-act="paste">${icon('copy')} Plakken</button>` : ''}<button class="btn primary" data-act="parse">Lees in</button></div>
      <div data-err></div></section>
      <p class="tiny muted center">Lukt het niet? Je kunt altijd ${kind === 'apparaat' ? '<a href="#/bibliotheek?scan=1">kiezen uit de bibliotheek</a>' : '<a href="#/bonen-nieuw">zelf invullen</a>'}, of <button class="linkbtn" data-act="discard" style="font-size:inherit;padding:0">stoppen met deze scan</button>.</p>`;
  } else {
    body = kind === 'apparaat' ? reviewMachine(d) : reviewBean(d);
  }
  return {
    html: `<button class="back" data-act="back">${icon('back')} ${stap > 1 ? 'Vorige stap' : 'Terug'}</button>
      <h1 class="title">${title}</h1>${steps}${body}`,
    mount(root) {
      const to = (n) => go(`/scan/${kind}?stap=${n}`);
      // Terug in de app: het plakvak in beeld.
      if (stap === 2 && params.get('terug')) setTimeout(() => root.querySelector('[data-plak]')?.scrollIntoView({ block: 'start' }), 60);
      root.onchange = async e => {
        const t = e.target;
        if (t.dataset.slot !== undefined && t.files?.[0]) {
          const file = t.files[0], slot = Number(t.dataset.slot);
          // Kleinere foto's: minder rekenwerk bij Claude. Het typeplaatje en de achterkant (kleine tekst) iets scherper.
          try { d.fotos[slot] = await shrinkPhoto(file, slot === 0 ? 800 : 1000, 0.72); save(); window.dispatchEvent(new Event('hashchange')); }
          catch (err) { toast(err.message); }
        }
        if (t.dataset.hint !== undefined) { d.hint = t.value; save(); }
        if (t.dataset.answer !== undefined) { d.antwoord = t.value; save(); }
        if (t.dataset.pf) { d.parsed[t.dataset.pf] = t.type === 'checkbox' ? t.checked : t.type === 'number' ? (t.value === '' ? null : Number(t.value)) : t.value; save(); if (t.dataset.pf === 'type') window.dispatchEvent(new Event('hashchange')); }
      };
      root.oninput = e => {
        if (e.target.dataset.answer !== undefined) { d.antwoord = e.target.value; save(); }
      };
      root.onclick = async e => {
        const b = e.target.closest('[data-act]'); if (!b) return;
        const a = b.dataset.act;
        if (a === 'back') stap > 1 ? to(stap - 1) : (clearScan(), back());
        if (a === 'next') to(stap + 1);
        if (a === 'copy') { (await copy(prompt())) ? toast('Vraag gekopieerd. Plak hem in Claude.') : toast('Kopiëren lukte niet; open "Bekijk de vraag" en kopieer handmatig.'); }
        if (a === 'savephotos') d.fotos.forEach((f, i) => f && download(dataUrlToFile(f, `${kind}-${i + 1}.jpg`), `${kind}-${i + 1}.jpg`));
        if (a === 'share') {
          const files = d.fotos.filter(Boolean).map((f, i) => dataUrlToFile(f, `${kind}-${i + 1}.jpg`));
          await copy(prompt());
          const data = { text: prompt(), files };
          try {
            const metFotos = files.length > 0 && navigator.canShare(data);
            if (metFotos) await navigator.share(data);
            else await navigator.share({ text: prompt() });
            toast(metFotos ? 'Vraag staat ook op je klembord.' : 'Alleen de vraag is gedeeld. Voeg de foto\'s zelf toe in Claude.');
          } catch (err) { if (err.name !== 'AbortError') toast('Delen lukte niet. De vraag staat op je klembord.'); }
        }
        if (a === 'paste') { try { const txt = await navigator.clipboard.readText(); d.antwoord = txt; save(); root.querySelector('[data-answer]').value = txt; } catch { toast('Plakken mag niet; houd je vinger in het vak en kies Plakken.'); } }
        if (a === 'parse') {
          d.antwoord = root.querySelector('[data-answer]').value; save();
          try {
            const j = parseClaudeAnswer(d.antwoord);
            d.parsed = kind === 'apparaat' ? normalizeMachine(j) : normalizeBean(j);
            if (kind === 'bonen' && !d.parsed.naam && !d.parsed.brander) throw new Error('Ik vind geen naam of brander in het antwoord. Klopt het dat het over bonen gaat?');
            if (kind === 'apparaat' && j.soort === 'bonen') throw new Error('Dit antwoord gaat over bonen, niet over een apparaat.');
            if (kind === 'bonen' && j.soort === 'apparaat') throw new Error('Dit antwoord gaat over een apparaat, niet over bonen.');
            if (kind === 'bonen') await makeZakje({ ...d.parsed, fotos: d.fotos.filter(Boolean) }).then(z => { d.parsed.zakje = z; });
            save(); to(3);
          } catch (err) {
            let extra = '';
            if (err.code === 'nojson') {
              // Claude antwoordde in gewone tekst (of zette het blok in een apart document). Twee uitwegen.
              const merk = kind === 'apparaat' ? guessBrand(d.antwoord, new Set(CATALOG.map(c => c.merk).filter(m => m !== 'Algemeen'))) : '';
              extra = `<p class="small" style="margin:6px 0 10px">Stuur Claude in hetzelfde gesprek deze korte vraag en plak het nieuwe antwoord hier.</p>
                <div class="btnrow" style="margin:0"><button class="btn primary block" data-act="followup">${icon('copy')} Kopieer vervolgvraag</button>${merk ? `<a class="btn ghost block" href="#/bibliotheek?scan=1&q=${encodeURIComponent(merk)}">Kies een ${esc(merk)} uit de bibliotheek</a>` : ''}</div>`;
            }
            root.querySelector('[data-err]').innerHTML = `<div class="banner warn"><span>${icon('info')}</span><div class="grow small"><b>${esc(err.message)}</b>${extra}</div></div>`;
          }
        }
        if (a === 'followup') {
          (await copy(FOLLOWUP_PROMPT)) ? toast('Gekopieerd. Plak hem in hetzelfde gesprek met Claude.') : toast('Kopiëren lukte niet.');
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
          clearScan(); commit({ rerender: false }); go('/bonen/' + bean.id); toast('Opgeslagen in je voorraad');
        }
        if (a === 'discard') { clearScan(); go('/'); toast(stap === 2 ? 'Scan gestopt' : 'Niet bewaard'); }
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
    <div class="btnrow"><button class="btn primary block" data-act="save-machine">${icon('check')} Opslaan in je opstelling</button></div>
    <p class="center"><button class="linkbtn" data-act="discard">Niet bewaren</button></p>`;
}
function reviewBean(d) {
  const p = d.parsed;
  if (!p) return '<p>Er is nog geen antwoord ingelezen.</p>';
  const field = (k, l, type = 'text', extra = '') => `<label class="f"><span>${l}</span><input type="${type}" data-pf="${k}" value="${esc(p[k] ?? '')}" ${extra}></label>`;
  // Gevulde velden meteen in beeld, lege velden samen achter één regel: ontbrekende info is geen fout.
  const velden = [['land', 'Herkomst (land)'], ['regio', 'Regio'], ['proces', 'Verwerking'], ['varieteit', 'Variëteit'], ['brander_land', 'Land van de brander'], ['tht_datum', 'Houdbaar tot', 'date'],
    ['prijs', 'Prijs (€)' + (p.prijs_bron === 'schatting' ? ', geschat' : ''), 'number', 'step="0.01" min="0" inputmode="decimal"'], ['prijs_gewicht_g', 'Voor (gram)', 'number', 'min="1" inputmode="numeric"']];
  const isLeeg = ([k]) => p[k] == null || p[k] === '';
  // Prijs en gewicht horen bij elkaar.
  const leeg = velden.filter(v => (v[0] === 'prijs_gewicht_g' ? p.prijs == null : isLeeg(v))), vol = velden.filter(v => !leeg.includes(v));
  const raster = l => l.length ? `<div class="grid2">${l.map(v => field(...v)).join('')}</div>` : '';
  const namen = leeg.filter(([k]) => k !== 'prijs_gewicht_g').map(([, l]) => l.replace(' (€)', '').replace(' (land)', '').toLowerCase());
  return `<div class="drawing-box">${drawBag(p)}</div>${warn(p)}
    ${field('naam', 'Naam')}${field('brander', 'Brander')}
    ${field('brand_datum', 'Branddatum', 'date', `max="${isoDay()}"`)}
    ${!p.brand_datum ? '<p class="tiny muted" style="margin:-6px 0 12px">Niet gevonden. Staat er een stempel met de branddatum op de zak? Vul hem dan in; anders kun je dit overslaan.</p>' : ''}
    ${raster(vol)}
    <label class="f"><span>Branding</span><select data-pf="branding">${['', 'licht', 'medium', 'donker', 'zeer donker'].map(v => `<option value="${v}" ${p.branding === v ? 'selected' : ''}>${v || 'onbekend'}</option>`).join('')}</select></label>
    <p class="small"><b>Smaak:</b> ${esc(p.smaaknotities.join(', ') || '–')}</p>
    ${[['gemalen', 'Gemalen koffie (geen hele bonen)'], ['single_origin', 'Single origin'], ['fairtrade', 'Fairtrade'], ['biologisch', 'Biologisch'], ['robusta', 'Bevat robusta'], ['cafeinevrij', 'Cafeïnevrij']].map(([k, l]) => `<label class="check"><input type="checkbox" data-pf="${k}" ${p[k] ? 'checked' : ''}> ${l}</label>`).join('')}
    ${leeg.length ? `<details class="leeg"><summary>Niet gevonden: ${esc(namen.join(', '))}. Aanvullen mag, hoeft niet.</summary>${raster(leeg)}</details>` : ''}
    <div class="btnrow"><button class="btn primary block" data-act="use-bean">${icon('cup')} Bewaar en gebruik nu</button><button class="btn ghost block" data-act="save-bean">Bewaar in voorraad</button></div>
    <p class="center"><button class="linkbtn" data-act="discard">Alleen bekeken, niet bewaren</button></p>`;
}
