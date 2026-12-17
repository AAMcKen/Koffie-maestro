// Perfeziona: regelgebaseerd advies, volledig offline.
// Basis: extractieprincipes (SCA Coffee Brewing Control Chart; Barista Hustle "Coffee Compass").
// Zuur/vlak = vaak te weinig extractie; bitter/wrang = vaak te veel; waterig/te sterk = sterkte (verhouding koffie:water).
import { PARAMS } from './data/machines.js';

export const TASTES = {
  zuur: { label: 'Zuur', sub: 'scherp, prikkelend' },
  bitter: { label: 'Bitter', sub: 'verbrand, hard' },
  waterig: { label: 'Waterig', sub: 'slap, dun' },
  sterk: { label: 'Te sterk', sub: 'zwaar, overheersend' },
  wrang: { label: 'Droog', sub: 'wrang, stroef' },
  crema: { label: 'Weinig crema', sub: 'dun schuimlaagje' },
  vlak: { label: 'Vlak', sub: 'weinig smaak' },
};

// dir +1 = meer extractie-richting zoals beschreven per parameter (maling +1 = fijner).
const RULES = {
  zuur: [['maling', 1, 'Fijner malen laat het water meer smaak oplossen; zuur is vaak een teken van te weinig extractie.'], ['temp', 1, 'Heter water haalt meer uit de koffie en tempert de zuren.'], ['preinfusie', 1, 'Langer voorbevochtigen zorgt dat het water gelijkmatiger door de koffie gaat.'], ['opbrengst', 1, 'Iets meer espresso laten doorlopen haalt meer zoetheid uit de koffie.'], ['zettijd', 1, 'Langer laten trekken lost meer smaakstoffen op.'], ['bloei', 1, 'Een langere bloei laat gas ontsnappen, zodat het water beter kan extraheren.'], ['vuur', 1, 'Iets hoger vuur kan helpen als de koffie te langzaam en te koel doorkomt.'], ['dosis', -1, 'Met iets minder koffie stroomt het water makkelijker en haalt het verhoudingsgewijs meer smaak uit de koffie.'], ['capsuletype', 1, 'Een intensere (donkerder gebrande) capsule is minder zuur.'], ['volume', 1, 'Iets meer water haalt meer uit de koffie (wordt wel wat slapper).']],
  bitter: [['maling', -1, 'Grover malen remt de extractie; bitter komt vaak door te veel extractie.'], ['temp', -1, 'Iets minder heet water haalt minder bittere stoffen uit de koffie.'], ['opbrengst', -1, 'De laatste druppels zijn het bitterst: stop iets eerder.'], ['zettijd', -1, 'Korter laten trekken voorkomt dat bittere stoffen oplossen.'], ['vuur', -1, 'Lager vuur voorkomt dat de koffie kookt en verbrandt.'], ['startwater', 1, 'Begin met heet water: dan staat het potje korter op het vuur en verbrandt de koffie minder.'], ['volume', -1, 'Minder water door de koffie: de laatste, bittere extractie blijft achterwege.'], ['dosis', 1, 'Iets meer koffie maakt de extractie per gram lager en de koffie ronder.'], ['capsuletype', -1, 'Een mildere capsule is minder bitter.']],
  waterig: [['dosis', 1, 'Meer koffie bij dezelfde hoeveelheid water maakt de kop voller.'], ['sterkte', 1, 'Een hogere sterktestand maalt meer bonen per kopje.'], ['opbrengst', -1, 'Minder espresso in het kopje maakt hem geconcentreerder.'], ['volume', -1, 'Minder water maakt de koffie sterker.'], ['maling', 1, 'Fijner malen lost meer op, waardoor de koffie voller wordt.'], ['capsuletype', 1, 'Een intensere capsule geeft meer body.'], ['zettijd', 1, 'Langer laten trekken maakt de koffie voller.']],
  sterk: [['opbrengst', 1, 'Meer espresso in het kopje maakt hem minder geconcentreerd.'], ['volume', 1, 'Meer water maakt de koffie milder.'], ['dosis', -1, 'Minder koffie bij hetzelfde water maakt hem lichter.'], ['sterkte', -1, 'Een lagere sterktestand maalt minder bonen per kopje.'], ['capsuletype', -1, 'Een mildere capsule.'], ['maling', -1, 'Iets grover malen maakt de koffie lichter.']],
  wrang: [['maling', -1, 'Een droog, stroef gevoel komt vaak door te fijn malen of ongelijkmatige doorstroming.'], ['preinfusie', 1, 'Voorbevochtigen zorgt voor gelijkmatige doorstroming en minder kanaaltjes.'], ['temp', -1, 'Iets lagere temperatuur haalt minder stroeve stoffen uit de koffie.'], ['opbrengst', -1, 'Stop iets eerder; aan het eind komen de wrange stoffen.'], ['volume', -1, 'Minder water door de koffie, zodat de wrange eindfase wegvalt.'], ['zettijd', -1, 'Korter laten trekken.'], ['druk', -1, 'Iets lagere druk geeft vaak een zachtere, gelijkmatigere extractie.']],
  crema: [['maling', 1, 'Fijner malen geeft meer weerstand en meestal meer crema.'], ['dosis', 1, 'Iets meer koffie geeft meer weerstand en crema.'], ['sterkte', 1, 'Meer bonen per kopje geeft meer crema.'], ['capsuletype', 1, 'Intensere capsules geven vaak meer crema.']],
  vlak: [['temp', 1, 'Heter water haalt meer aroma uit de koffie.'], ['dosis', 1, 'Meer koffie geeft meer smaak.'], ['sterkte', 1, 'Een hogere sterktestand geeft meer smaak.'], ['maling', 1, 'Fijner malen haalt meer smaak uit de koffie.'], ['bloei', 1, 'Een bloei laat de koffie beter openen.'], ['capsuletype', 1, 'Een intensere capsule.']],
};

export const TIPS = {
  zuur: 'Lichte brandingen zijn van nature frisser. Een beetje fris zuur kan bij de bonen horen; scherp zuur meestal niet.',
  bitter: 'Donkere brandingen zijn van nature bitterder. Geen enkele instelling haalt dat helemaal weg.',
  wrang: 'Bij een pistonmachine: verdeel de koffie gelijkmatig in de filterhouder en tamp recht. Scheve koffie geeft kanaaltjes en een wrange smaak.',
  crema: 'Crema komt vooral van koolzuurgas in verse bonen. Bonen die langer dan ongeveer 4 à 6 weken geleden gebrand zijn geven minder crema. Weinig crema betekent niet per se minder lekker.',
  vlak: 'Vlakke koffie komt vaak door oude bonen (lang na de branddatum of open bewaard). Bewaar bonen luchtdicht, koel en donker.',
  waterig: '',
  sterk: '',
};
export const GENERAL_TIPS = [
  'Ontkalk en reinig de machine; kalk en oude koffieresten beïnvloeden de smaak.',
  'Probeer verse bonen (2 tot 6 weken na de branddatum is een veelgebruikte vuistregel voor espresso).',
  'Hard of sterk gechloreerd water kan de smaak beïnvloeden; gefilterd water kan helpen.',
];

export function effectiveParams(machine, grinder, bean) {
  const out = {};
  for (const [k, def] of Object.entries(machine?.params || {})) out[k] = { ...def, bron: 'machine' };
  if (!out.maling && grinder?.params?.maling) out.maling = { ...grinder.params.maling, bron: 'molen' };
  // Al gemalen koffie: maalgraad en sterkte (bonen per kopje) kun je dan niet instellen.
  if (bean?.gemalen) { delete out.maling; delete out.sterkte; }
  return out;
}

const round = (v, stap) => Math.round(v / stap) * stap;
function stepFor(key, def) {
  const span = def.max - def.min, s = def.stap || 1;
  let st = s;
  if (key === 'maling') st = span > 24 ? 2 * s : s;
  else if (key === 'dosis') st = span <= 20 ? Math.max(s, 0.5) : Math.max(s, 2);
  else if (key === 'opbrengst') st = Math.max(s, 3);
  else if (key === 'volume') st = def.max <= 250 ? Math.max(s, 10) : Math.max(s, 50);
  else if (key === 'temp') st = Math.max(s, 2);
  else if (key === 'preinfusie') st = Math.max(s, 2);
  else if (key === 'druk') st = Math.max(s, 0.5);
  else if (key === 'zettijd') st = def.eenheid === 'min' ? Math.max(s, 0.5) : def.eenheid === 'uur' ? Math.max(s, 2) : Math.max(s, 15);
  else if (key === 'bloei') st = Math.max(s, 15);
  return st;
}
const WORDS = {
  maling: ['fijner', 'grover'], temp: ['hoger', 'lager'], dosis: ['meer', 'minder'], opbrengst: ['meer', 'minder'], volume: ['meer', 'minder'],
  sterkte: ['sterker', 'milder'], preinfusie: ['Langer', 'Korter'], druk: ['hoger', 'lager'], zettijd: ['langer', 'korter'], bloei: ['langer', 'korter'],
  capsuletype: ['intensere', 'mildere'], vuur: ['hoger', 'lager'], startwater: ['heet', 'koud'],
};
const SENT = {
  maling: w => `Maal ${w}`, temp: w => `Zet de temperatuur ${w}`, dosis: w => `Gebruik ${w} koffie`, opbrengst: w => `Laat ${w} espresso in het kopje lopen`,
  volume: w => `Gebruik ${w} water per kopje`, sterkte: w => `Zet de koffiesterkte ${w}`, preinfusie: w => `${w} voorbevochtigen`, druk: w => `Zet de druk ${w}`,
  zettijd: w => `Laat de koffie ${w} trekken`, bloei: w => `Laat de koffie ${w} bloeien`, capsuletype: w => `Kies een ${w} capsule`, vuur: w => `Zet het vuur ${w}`,
  startwater: w => `Begin met ${w} water in het onderste deel`,
};
const fmt = (v, def) => (def.soort === 'bereik' ? `${String(v).replace('.', ',')}${def.eenheid ? ' ' + def.eenheid : ''}` : `‘${v}’`);

// Bereken de concrete stap voor één parameter. Geeft null als het niet kan (al op de grens).
export function concrete(key, def, value, dir) {
  const label = (def.label || PARAMS[key]?.label || key).toLowerCase();
  const word = WORDS[key]?.[dir > 0 ? 0 : 1] || (dir > 0 ? 'hoger' : 'lager');
  const sent = (extra) => (SENT[key] ? SENT[key](word) : `Zet de ${label} ${word}`) + extra;
  if (def.soort === 'keuze') {
    const opts = def.opties || [];
    let idx = opts.indexOf(value);
    let d = dir;
    if (key === 'maling' && def.fijner !== 'hoger') d = -dir;
    if (idx < 0) return { key, from: null, to: null, text: sent(key === 'startwater' ? '.' : ' (één stand).'), short: word };
    const ni = idx + d;
    if (ni < 0 || ni >= opts.length) return null;
    return { key, from: opts[idx], to: opts[ni], text: key === 'startwater' ? sent('.') : sent(`: van ${fmt(opts[idx], def)} naar ${fmt(opts[ni], def)}.`), short: word };
  }
  const st = stepFor(key, def);
  let delta = dir * st;
  if (key === 'maling' && def.fijner !== 'hoger') delta = -delta;
  const steps = Math.round(st / (def.stap || 1));
  const stapTxt = key === 'maling' ? ` (${steps} ${steps === 1 ? 'stap' : 'stappen'})` : '';
  if (value === undefined || value === null || value === '' || isNaN(Number(value))) {
    return { key, from: null, to: null, text: sent(key === 'maling' ? stapTxt + '.' : ` (ongeveer ${String(st).replace('.', ',')}${def.eenheid ? ' ' + def.eenheid : ''}).`), short: word };
  }
  const v = Number(value);
  let to = round(v + delta, def.stap || 1);
  to = Math.min(def.max, Math.max(def.min, to));
  to = Math.round(to * 100) / 100;
  if (to === v) return null;
  return { key, from: v, to, text: sent(`${stapTxt}: van ${fmt(v, def)} naar ${fmt(to, def)}.`), short: word };
}

// Volgende advies voor een smaak. tried = set van "key:dir" die al geprobeerd zijn in deze ronde.
export function nextAdvice(taste, params, values, tried = []) {
  const triedSet = new Set(tried);
  for (const [key, dir, why] of RULES[taste] || []) {
    const def = params[key];
    if (!def) continue;
    if (triedSet.has(`${key}:${dir}`)) continue;
    const step = concrete(key, def, values?.[key], dir);
    if (!step) continue;
    return { ...step, dir, why, uitleg: def.uitleg || '', bron: def.bron, icon: PARAMS[key]?.icon || 'info', id: `${key}:${dir}` };
  }
  return null;
}
export function rulesFor(taste) { return (RULES[taste] || []).map(([k, d]) => `${k}:${d}`); }

// Startinstelling voor deze bonen op dit apparaat, vóór het finetunen.
// Vuistregels (expert-consensus, geen harde wetenschap): lichte branding = fijner, heter, iets langere verhouding;
// donkere branding = grover, minder heet, kortere verhouding (SCA: zettemperatuur 90–96 °C; espresso ongeveer 1:2).
const GRIND_POS = { piston: 0.2, volautomaat: 0.5, moka: 0.35, aeropress: 0.45, filter: 0.6, pourover: 0.55, frenchpress: 0.85, coldbrew: 0.9, cezve: 0.02 };
const ESPRESSO_TYPES = ['piston', 'volautomaat', 'capsule', 'pad'];
export function startAdvice(params, bean, type, drank) {
  const roast = bean?.branding || 'medium';
  const r = roast === 'licht' ? -1 : roast === 'donker' || roast === 'zeer donker' ? 1 : 0;
  const out = [];
  const pick = (def, idx) => def.opties[Math.max(0, Math.min(def.opties.length - 1, idx))];
  const clamp = (def, v) => Math.round(Math.min(def.max, Math.max(def.min, Math.round(v / (def.stap || 1)) * (def.stap || 1))) * 100) / 100;
  const roastWord = { '-1': 'lichte', 0: 'middelmatige', 1: 'donkere' }[r];
  for (const [k, def] of Object.entries(params)) {
    let to = null, why = '';
    if (k === 'maling' && def.soort === 'bereik') {
      const f = Math.max(0, Math.min(1, (GRIND_POS[type] ?? 0.5) + r * 0.2));
      const v = def.fijner === 'hoger' ? def.max - f * (def.max - def.min) : def.min + f * (def.max - def.min);
      to = clamp(def, v); why = `Startpunt voor ${type === 'piston' ? 'espresso' : 'dit apparaat'}${r ? `, ${r < 0 ? 'iets fijner' : 'iets grover'} voor een ${roastWord} branding` : ''}.`;
    } else if (k === 'temp') {
      if (def.soort === 'keuze') to = pick(def, r < 0 ? def.opties.length - 1 : r > 0 ? 0 : Math.floor(def.opties.length / 2));
      else to = clamp(def, r < 0 ? 95 : r > 0 ? 90 : 93);
      why = r < 0 ? 'Lichte branding: heter water haalt meer zoetheid eruit.' : r > 0 ? 'Donkere branding: iets koeler water voorkomt bitterheid.' : 'Gemiddelde temperatuur voor een middelmatige branding.';
    } else if (k === 'sterkte' && def.soort === 'keuze') {
      const n = def.opties.length; to = pick(def, ['espresso', 'ristretto', 'cortado', 'cappuccino', 'latte'].includes(drank) ? n - 1 - (r > 0 ? 1 : 0) : Math.floor(n / 2));
      why = ['cappuccino', 'latte', 'cortado'].includes(drank) ? 'Met melk mag de koffie krachtiger.' : 'Een goed startpunt voor deze drank.';
    } else if (k === 'volume' && def.soort === 'bereik' && ESPRESSO_TYPES.includes(type)) {
      to = clamp(def, drank === 'lungo' ? 110 : drank === 'ristretto' ? 20 : 40); why = drank === 'lungo' ? 'Een lungo is ongeveer 110 ml.' : drank === 'ristretto' ? 'Een ristretto is kort: ongeveer 15 tot 25 ml.' : 'Een espresso is ongeveer 25 tot 40 ml.';
    } else if (k === 'dosis' && def.soort === 'bereik' && type === 'piston') {
      to = clamp(def, 18); why = 'Een dubbele espresso: ongeveer 18 gram.';
    } else if (k === 'opbrengst' && def.soort === 'bereik') {
      if (drank === 'ristretto') { to = clamp(def, 18 * 1.3); why = 'Een ristretto loopt kort door: verhouding ongeveer 1:1 tot 1:1,5.'; }
      else {
        to = clamp(def, 18 * (r < 0 ? 2.3 : r > 0 ? 1.6 : 2));
        why = `Verhouding ongeveer 1:${r < 0 ? '2,3' : r > 0 ? '1,6' : '2'} voor een ${roastWord} branding.`;
      }
    } else if (k === 'preinfusie' && def.soort === 'keuze') {
      to = pick(def, r < 0 ? def.opties.length - 1 : 1); why = 'Voorbevochtigen helpt een gelijkmatige extractie.';
    } else if (k === 'zettijd' && def.soort === 'bereik') {
      const t = { frenchpress: 4, aeropress: 2, coldbrew: 16, pourover: 3, filter: 5 }[type];
      if (t != null) { to = clamp(def, def.eenheid === 's' ? t * 60 : t); why = type === 'coldbrew' ? 'Cold brew trekt 12 tot 24 uur; 16 is een goed midden.' : 'Een gangbare trektijd voor dit apparaat.'; }
    } else if (k === 'bloei' && def.soort === 'bereik') {
      to = clamp(def, r < 0 ? 45 : 30); why = 'Eerst 30 tot 45 seconden laten bloeien.';
    } else if (k === 'vuur' && def.soort === 'keuze') {
      to = pick(def, Math.floor((def.opties.length - 1) / 2)); why = 'Middelmatig vuur: dan kookt de koffie niet.';
    } else if (k === 'startwater' && def.soort === 'keuze') {
      to = def.opties.includes('heet') ? 'heet' : def.opties.at(-1); why = 'Met heet water verbrandt de koffie minder.';
    }
    if (to !== null && to !== undefined) out.push({ key: k, to, why, bron: def.bron });
  }
  return out;
}
