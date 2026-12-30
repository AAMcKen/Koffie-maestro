// Gedeelde logica: wijzigingen opslaan, achievements en tips tonen, helpers voor apparaten.
import { state, save } from './store.js';
import { evaluate, ACHIEVEMENTS } from './achievements.js';
import { newlyRelevant, tipState, TIPS } from './tips.js';
import { sheet, sheetOpen, esc } from './ui.js';
import { drawItem, ITEMS } from './avatar.js';
import { icon } from './drawings.js';
import { DEFAULT_MAINTENANCE, machineLabel, PARAMS } from './data/machines.js';
import { effectiveParams } from './perfeziona.js';

let renderFn = () => {};
export function setRender(fn) { renderFn = fn; }
export function go(path) { if (location.hash !== '#' + path) location.hash = path; else renderFn(); }
let navCount = 0;
export function bumpNav() { navCount++; }
export function back(fallback = '/') { if (navCount > 1) history.back(); else go(fallback); }

export function commit({ rerender = true } = {}) {
  const fresh = evaluate(state);
  save();
  if (rerender) renderFn();
  achQueue.push(...fresh); pumpAchievements();
  maybeTip(); // legt een nieuw relevante tip vast; toont hem pas als er geen ander venster open is
}
// Nieuwe traguardi één voor één tonen, nooit over een ander venster heen.
const achQueue = [];
function pumpAchievements() {
  if (!achQueue.length) return;
  if (sheetOpen()) { setTimeout(pumpAchievements, 600); return; }
  showAchievement(achQueue.shift());
}
export function showAchievement(a) {
  const it = ITEMS[a.item];
  sheet(`<div class="center"><p class="eyebrow" style="margin-top:6px">Nuovo traguardo · nieuwe mijlpaal</p><h1 class="title">${esc(a.naam)}</h1><p class="muted">${esc(a.nl)}</p>
    <div class="itembox" style="${ITEMS[a.item]?.slot === 'achtergrond' ? 'width:112px' : ''}">${drawItem(a.item)}</div>
    <p>${esc(a.hoe)}</p><p class="muted small">Je kunt nu <b>${esc(it?.naam || '')}</b> gebruiken in Vestiti (aankleden).</p>
    <div class="btnrow"><button class="btn ghost" data-close>Later</button><a class="btn primary" href="#/vestiti" data-close>Naar Vestiti</a></div></div>`, { onClose: () => setTimeout(() => (achQueue.length ? pumpAchievements() : maybeTip()), 400) });
}
export function maybeTip() {
  // Nieuw relevant geworden tip onthouden (hooguit 10 minuten), en tonen zodra je op een rustige pagina bent:
  // nooit midden in scannen of Perfeziona.
  const fresh = newlyRelevant(state);
  if (fresh.length) { state.ui.tipPending = { id: fresh[0], tot: Date.now() + 10 * 60e3 }; save(); }
  const pend = state.ui?.tipPending;
  if (!pend) return;
  if (Date.now() > pend.tot) { state.ui.tipPending = null; save(); return; }
  if (sheetOpen() || achQueue.length) return;
  const r = location.hash.replace('#', '') || '/';
  if (!['/', '/dispensa', '/archivio', '/barista'].includes(r.split('?')[0]) && !r.startsWith('/bonen/') && !r.startsWith('/apparaat/')) return;
  const t = TIPS.find(x => x.id === pend.id);
  state.ui.tipPending = null;
  if (!t || !t.trigger(state)) { save(); return; }
  const st = tipState(state, t.id);
  if (st.uit || st.gedaan) { save(); return; }
  st.getoond = (st.getoond || 0) + 1; st.laatst = new Date().toISOString();
  if (t.auto) st.gedaan = true;
  save();
  sheet(`<div class="banner green" style="border:0;padding:0;background:none"><span style="color:var(--green)">${icon('leaf')}</span><div class="grow"><p class="eyebrow" style="color:var(--green)">Groene tip</p><h2 style="margin:0 0 4px">${esc(t.vraag)}</h2><p class="muted">${esc(t.kort)}</p></div></div>
    <div class="btnrow"><button class="btn ghost" data-no>${t.auto ? 'Sluiten' : 'Nee bedankt'}</button><a class="btn primary" href="#/verdi/${t.id}" data-close>Meer info</a></div>`, {
    onMount: (el, close) => { el.querySelector('[data-no]').onclick = () => { st.uit = true; save(); close(); }; },
  });
}

export const devices = (cat) => state.apparaten.filter(a => !cat || a.categorie === cat);
export const getDevice = (id) => state.apparaten.find(a => a.id === id);
export const activeMachine = () => getDevice(state.actief.machine);
export const activeGrinder = () => getDevice(state.actief.molen);
export const activeFrother = () => getDevice(state.actief.opschuimer);
export const activeBean = () => state.bonen.find(b => b.id === state.actief.bonen && b.status === 'voorraad');
export const getBean = (id) => state.bonen.find(b => b.id === id);

export function setActive(device) {
  state.actief[device.categorie] = device.id;
}
export function setActiveBean(id) {
  if (state.actief.bonen && state.actief.bonen !== id) state.tellers.wissels++;
  state.actief.bonen = id;
  // Bewaard recept voor deze machine + bonen (of dezelfde bonen eerder gekocht)? Dan die instellingen terugzetten.
  const m = activeMachine();
  const rec = recipeFor(m, getBean(id));
  if (rec) { applyRecipe(m, rec); return rec; }
  return null;
}

// Dezelfde bonen herkennen: via "Opnieuw gekocht" of via dezelfde brander + naam.
const beanKey = b => { const n = (b?.naam || '').toLowerCase().trim(); return n ? `${(b.brander || '').toLowerCase().trim()}|${n}` : ''; };
// Meest recente Perfetto-instelling voor deze machine en deze bonen, ook van een eerdere zak van dezelfde bonen.
export function recipeFor(m, b) {
  if (!m || !b) return null;
  const ids = new Set([b.id]);
  for (let x = b, n = 0; x?.herkocht_van && n < 50; x = getBean(x.herkocht_van), n++) ids.add(x.herkocht_van);
  const k = beanKey(b);
  if (k) for (const x of state.bonen) if (beanKey(x) === k) ids.add(x.id);
  for (const x of state.bonen) if (x.herkocht_van && ids.has(x.herkocht_van)) ids.add(x.id);
  let best = null;
  for (const bid of ids) {
    const r = state.recepten[`${m.id}|${bid}`];
    if (r && (!best || (r.datum || '') > (best.datum || ''))) best = { ...r, vanZak: bid, eigen: bid === b.id };
  }
  return best;
}
// Zet de waarden terug op de machine, en de maalgraad op de losse molen als die daarvoor zorgt.
export function applyRecipe(m, rec) {
  const g = activeGrinder();
  for (const [k, v] of Object.entries(rec.waarden || {})) {
    if (!m.params?.[k] && g?.params?.[k]) g.waarden = { ...g.waarden, [k]: v };
    else m.waarden = { ...m.waarden, [k]: v };
  }
}
// Laat duidelijk zien welke Perfetto-instelling klaarstaat, zodat je je machine meteen goed zet.
export function showRecipe(m, rec, b) {
  if (!m || !rec) return;
  const P = effectiveParams(m, activeGrinder(), b);
  const rows = Object.entries(rec.waarden).filter(([k]) => P[k]).map(([k, v]) => `<div class="param"><span style="width:26px;flex:none">${icon(PARAMS[k]?.icon || 'info')}</span><span class="lbl"><b>${esc(paramLabel(k, P[k]))}</b></span><span style="white-space:nowrap">${esc(P[k].soort === 'bereik' ? fmtN(v) + (P[k].eenheid ? ' ' + P[k].eenheid : '') : String(v))}</span></div>`).join('');
  if (!rows) return;
  const d = rec.datum ? new Date(rec.datum).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long' }) : '';
  sheet(`<p class="eyebrow center">${icon('star')} Perfetto</p><h2 class="title center" style="margin-top:0">Zet je machine zo</h2>
    <p class="center muted small">Je perfecte instelling voor ${esc(b?.naam || 'deze bonen')} op ${esc(label(m))}${d || rec.eigen === false ? ` (${[rec.eigen === false ? 'vorige zak' : '', d].filter(Boolean).join(', ')})` : ''}.</p>
    <div class="card">${rows}</div>
    <button class="btn block primary" data-ok>${icon('check')} Ingesteld</button>`, { onMount: (el, close) => { el.querySelector('[data-ok]').onclick = close; } });
}
export function newDevice(base) {
  const type = base.type;
  const cat = ['molen', 'opschuimer'].includes(type) ? type : 'machine';
  const mt = DEFAULT_MAINTENANCE[type] || { ontkalken_weken: 0, reinigen_weken: 0, instructies: [] };
  const onderhoud = { ...mt, ...(base.onderhoud || {}) };
  if (!onderhoud.instructies?.length) onderhoud.instructies = mt.instructies;
  const waarden = {};
  for (const [k, d] of Object.entries(base.params || {})) waarden[k] = d.standaard;
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), categorie: cat, type, merk: base.merk || '', model: base.model || '', typenummer: base.typenummer || '',
    params: base.params || {}, look: base.look || {}, melksysteem: base.melksysteem || 'geen', automatisch_uit: base.automatisch_uit ?? null, eco_modus: base.eco_modus ?? null, gemalen_koffie: base.gemalen_koffie ?? null, capsule_materiaal: base.capsule_materiaal ?? null,
    onderhoud: { ...onderhoud, laatst_ontkalkt: null, laatst_gereinigd: null }, waarden, fotos: base.fotos || [], bronnen: base.bronnen || [], onzeker_over: base.onzeker_over || [],
    zekerheid: base.zekerheid || '', bron: base.bron || 'bibliotheek', toegevoegd: new Date().toISOString(),
  };
}
export function addDevice(d) {
  state.apparaten.push(d);
  if (!state.actief[d.categorie]) state.actief[d.categorie] = d.id;
}
export function label(d) { return d ? machineLabel(d) : ''; }

// Korte regel met huidige instellingen, zoals op de mockup: "Maling 12 · 93 °C · 18 g → 36 g"
export function settingsLine(m) {
  if (!m) return '';
  const p = effectiveParams(m, activeGrinder(), activeBean());
  const vals = { ...(activeGrinder()?.waarden || {}), ...m.waarden };
  const parts = [];
  if (p.maling && vals.maling != null) parts.push(`Maling ${vals.maling}`);
  if (p.temp && vals.temp != null) parts.push(p.temp.soort === 'bereik' ? `${fmtN(vals.temp)} °C` : `temp. ${vals.temp}`);
  if (p.dosis && vals.dosis != null && p.opbrengst && vals.opbrengst != null) parts.push(`${fmtN(vals.dosis)} g → ${fmtN(vals.opbrengst)} g`);
  else {
    if (p.dosis && vals.dosis != null) parts.push(`${fmtN(vals.dosis)} g`);
    if (p.opbrengst && vals.opbrengst != null) parts.push(`${fmtN(vals.opbrengst)} g espresso`);
  }
  if (p.sterkte && vals.sterkte != null) parts.push(`sterkte ${vals.sterkte}`);
  if (p.volume && vals.volume != null) parts.push(p.volume.soort === 'bereik' ? `${vals.volume} ml` : vals.volume);
  if (p.capsuletype && vals.capsuletype != null) parts.push(vals.capsuletype);
  if (p.vuur && vals.vuur != null) parts.push(`vuur ${vals.vuur}`);
  if (p.zettijd && vals.zettijd != null) parts.push(`${fmtN(vals.zettijd)} ${p.zettijd.eenheid}`);
  return parts.slice(0, 4).join(' · ');
}
export const fmtN = (n) => String(n).replace('.', ',');
export function maintenanceDue(d) {
  const out = [];
  const o = d.onderhoud || {};
  const check = (key, weeks, last, naam) => {
    if (!weeks) return;
    const base = last || d.toegevoegd;
    const due = new Date(new Date(base).getTime() + weeks * 7 * 864e5);
    out.push({ key, naam, due, overdue: due <= new Date(), last });
  };
  check('reinigen', o.reinigen_weken, o.laatst_gereinigd, 'Reinigen');
  check('ontkalken', o.ontkalken_weken, o.laatst_ontkalkt, 'Ontkalken');
  return out;
}
export const paramLabel = (k, def) => def?.label || PARAMS[k]?.label || k;

// Zakje-icoon maken: kleuren uit de foto (op het toestel), vorm van Claude of geschat uit de foto.
import { extractPalette, guessShape, pastelHex, bagColors, uniekeKleuren } from './colors.js';
const ZAKJE_V = 2;
export async function makeZakje(bean, { force = false } = {}) {
  if (bean.zakje?.vormBron === 'zelf' && !force) return bean.zakje;
  const foto = (bean.fotos || [])[0];
  const z = { v: ZAKJE_V, vorm: 'stazak', vormBron: 'standaard', kleuren: null, palet: [] };
  // Kleuren: Claude ziet wat zak, etiket en achtergrond is; de foto is de terugval (en vult het palet aan).
  const claude = bean.zak_kleuren || [];
  if (bean.verpakking) { z.vorm = bean.verpakking; z.vormBron = 'claude'; }
  if (foto) {
    try {
      const p = await extractPalette(foto);
      z.kleuren = bagColors(p.sterk);
      z.palet = p.sterk.map(pastelHex);
      if (!bean.verpakking) { const g = await guessShape(foto); if (g) { z.vorm = g; z.vormBron = 'foto'; } }
    } catch {}
  }
  if (claude.length) { z.kleuren = bagColors(claude); z.palet = [...claude.map(pastelHex), ...z.palet]; }
  z.fotoKleuren = z.kleuren;
  z.palet = uniekeKleuren([...(z.kleuren ? [z.kleuren[0]] : []), ...z.palet]);
  bean.zakje = z;
  return z;
}
// Zakjes van voor versie 1.17 krijgen de betere kleuren. Zelf gekozen vorm of kleur blijft zoals hij was.
export const zakjeVerouderd = b => !b.zakje || (b.zakje.v !== ZAKJE_V && !!b.fotos?.length);
export async function vernieuwZakje(b) {
  const oud = b.zakje;
  if (!oud) return makeZakje(b);
  if (JSON.stringify(oud.kleuren) !== JSON.stringify(oud.fotoKleuren || null)) { oud.v = ZAKJE_V; return oud; }
  const z = await makeZakje(b, { force: true });
  if (oud.vormBron === 'zelf') { z.vorm = oud.vorm; z.vormBron = 'zelf'; }
  return z;
}

// Gemalen koffie: waarschuwing bij machines met bonenbak, en korte uitleg (bronnen in docs/keuzes.md).
export function groundWarning(b, m) {
  if (!b?.gemalen || !m) return '';
  if (m.type === 'volautomaat') {
    if (m.gemalen_koffie === true) return 'Doe gemalen koffie nooit in de bonenbak, maar in de aparte klep voor gemalen koffie (één schepje per kopje, zie je handleiding).';
    if (m.gemalen_koffie === false) return 'Je volautomaat heeft geen klep voor gemalen koffie. Doe gemalen koffie nooit in de bonenbak: dat kan het maalwerk verstoppen. Zet hem liever met een filter, French press of mokapot.';
    return 'Doe gemalen koffie nooit in de bonenbak: dat kan het maalwerk verstoppen. Heeft je machine een aparte klep voor gemalen koffie (kijk in de handleiding)? Gebruik die dan.';
  }
  if (['capsule', 'pad'].includes(m.type)) return 'Gemalen koffie werkt niet los in een capsule- of padmachine. Met een navulbaar cupje of padhouder kan het soms wel.';
  return '';
}
export function groundInfo(b, m) {
  if (!b?.gemalen) return '';
  const warn = groundWarning(b, m);
  return `${warn ? `<div class="banner warn"><span style="color:var(--red)">${icon('info')}</span><div class="grow small">${esc(warn)}</div></div>` : ''}
    <div class="card small"><p class="eyebrow">Gemalen koffie</p>
    <p style="margin:0 0 6px"><b>Versheid:</b> gemalen koffie verliest zijn aroma veel sneller dan hele bonen, omdat er veel meer oppervlak aan de lucht ligt. Gebruik een open pak liefst binnen een week of twee.</p>
    <p style="margin:0 0 6px"><b>Bewaren:</b> luchtdicht, koel en donker. Zuurstof, warmte, licht en vocht maken koffie sneller oud. De koelkast is geen goed idee (vocht en geurtjes); de vriezer kan wel, in een goed afgesloten bakje.</p>
    <p style="margin:0"><b>Maling:</b> voorgemalen koffie is meestal gemalen voor filter of de mokapot (middel). Voor espresso is het vaak te grof, voor de French press te fijn. Perfeziona stelt daarom geen andere maalgraad voor.</p></div>`;
}
