// Melk opschuimen met een stoompijp: offline regels, één advies per keer (net als Perfeziona voor de koffie).
// Bronnen: Gupta e.a. (2025) Beverages 11(1):24 (review plantaardige melk); Hassan e.a. (2024) Soft Matter 20:8215
// (labstudie, 8 soorten melk); review "Foaming properties of milk", Int. J. Dairy Technology 63(4):477-488 (2010).
// De 55 tot 65 °C is ervaringskennis van barista's (expertconsensus), geen gemeten optimum.

export const MILK_DRINKS = ['cappuccino', 'latte', 'cortado'];

export const MILKS = {
  vol: { naam: 'Volle melk', plant: false, tip: 'Geeft het romigste schuim. Het vet maakt het zachter en voller van smaak.' },
  halfvol: { naam: 'Halfvolle', plant: false, tip: 'Schuimt goed en is iets lichter dan volle melk.' },
  mager: { naam: 'Magere', plant: false, tip: 'Schuimt makkelijk en veel, maar het schuim is droger en minder romig.' },
  haver: { naam: 'Haver barista', plant: true, tip: 'Van de plantaardige melk schuimt haver het best. Neem de barista-versie, niet de gewone. Stop iets eerder, rond 55 tot 60 °C.' },
  soja: { naam: 'Soja', plant: true, tip: 'Kan goed schuimen, maar het verschilt per merk. Neem een barista-versie en stop rond 55 tot 60 °C.' },
  amandel: { naam: 'Amandel', plant: true, tip: 'Schuimt per merk heel verschillend. Een barista-versie werkt meestal beter. Stop rond 55 °C.' },
};

export const FOAM = {
  cappuccino: { ml: 150, schuim: '1 tot 1,5 cm schuim', lucht: '4 tot 6 tellen' },
  latte: { ml: 200, schuim: 'een dun laagje zijdezacht schuim', lucht: '2 tot 3 tellen' },
  cortado: { ml: 80, schuim: 'bijna geen schuim, alleen warme zachte melk', lucht: '1 tot 2 tellen' },
};

export const doelTemp = soort => MILKS[soort]?.plant ? '55 tot 60 °C' : 'ongeveer 60 °C';

// Heeft de gebruiker een stoompijp om zelf te schuimen? Met een automatisch melksysteem of een losse
// elektrische opschuimer hoef je niets in te stellen, dan slaan we het schuimen over.
export function hasSteamWand(s, m) {
  if (!m || m.melksysteem !== 'stoompijp') return false;
  const elektrisch = s.apparaten.some(a => a.categorie === 'opschuimer' && !/melkkan|stoompijp|kan voor/i.test(`${a.merk} ${a.model}`));
  return !elektrisch;
}

export function prepSteps(m, drank, soort) {
  const f = FOAM[drank] || FOAM.cappuccino;
  return [
    { icon: 'bell', t: 'Stoom aan', s: m.type === 'volautomaat' ? 'kies stoom of het melksymbool en wacht tot de machine klaar is' : 'wacht tot het stoomlampje rustig brandt' },
    { icon: 'check', t: 'Spoel de pijp', s: '2 tellen open boven de lekbak, zodat er geen water meer uit komt' },
    { icon: 'cup', t: `${f.ml} ml koude melk`, s: 'recht uit de koelkast, in een koude kan, tot net onder de tuit' },
  ];
}

// Lijntekeningen voor de drie stappen (kan, stoompijp, melk).
const K = '#2B2622', MELK = '#F4EDE1';
const ln = (d, w = 1.8) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fl = (d, f) => `<path d="${d}" fill="${f}"/>`;
export const jug = (tilt = 0, level = 56, foam = 0) => `<g transform="rotate(${tilt} 58 70)">${fl(`M38 ${level}h40l4 34H34z`, MELK)}${foam ? fl(`M38 ${level - foam}h40l.6 ${foam}H37.4z`, '#FFFDF8') : ''}${ln('M38 34h40l6 58H32z')}${ln('M38 34l-9-5')}${ln('M80 44c12 1 13 24 2 28', 1.6)}</g>`;
const wand = (x, y) => ln(`M${x + 30} 2 L${x} ${y}`, 3) + ln(`M${x + 30} 2 L${x + 44} 2`, 3);
const ILL = [
  `<svg viewBox="0 0 120 100" aria-hidden="true">${jug(-6, 52)}${wand(60, 54)}${ln('M68 44c3-3 6-3 9 0M72 37c3-3 6-3 9 0', 1.2)}</svg>`,
  `<svg viewBox="0 0 120 100" aria-hidden="true">${jug(-6, 48, 5)}${wand(66, 70)}${ln('M42 72c3-8 26-8 30 0s-27 8-30 0', 1.2)}${ln('M70 69l3 3-4 1.5', 1.2)}</svg>`,
  t => `<svg viewBox="0 0 120 100" aria-hidden="true">${jug(0, 44, 8)}${ln('M18 93h86')}${ln('M58 98v-2M48 98l2-3M68 98l-2-3', 1.2)}<text x="100" y="24" font-family="Inter,system-ui" font-size="14" font-weight="600" fill="${K}" text-anchor="middle">${t}°</text></svg>`,
];
export const jugIcon = () => `<svg viewBox="20 22 76 76" aria-hidden="true">${jug(0, 56, 6)}</svg>`;

export function foamSteps(drank, soort) {
  const f = FOAM[drank] || FOAM.cappuccino;
  return [
    { ill: ILL[0], t: 'Lucht erin', s: `Tuit net onder het melkoppervlak. Je hoort zacht sissen. Doe dit ${f.lucht}, tot de kan lauw voelt.` },
    { ill: ILL[1], t: 'Laten draaien', s: 'Zak iets dieper, uit het midden. De melk draait rond en de bellen worden fijn.' },
    { ill: ILL[2](MILKS[soort]?.plant ? 55 : 60), t: `Stop bij ${doelTemp(soort)}`, s: 'De kan is dan net te heet om vast te houden. Stoom dicht, tik de kan op het aanrecht en walsen tot het glanst. Veeg de pijp meteen af.' },
  ];
}

export const FOAM_FEEDBACK = {
  bellen: { label: 'Grote bellen', tips: [
    ['Tuit iets dieper', 'bij stap 1: net onder het oppervlak, niet erboven. Hard geborrel betekent dat hij te hoog zit.'],
    ['Tikken en walsen', 'direct na het schuimen: tik de kan op het aanrecht en walsen tot het schuim glanst.'],
    ['Minder lang lucht', 'en sneller dieper laten draaien: draaien maakt de bellen fijn.'],
  ] },
  weinig: { label: 'Te weinig schuim', tips: [
    ['Langer lucht erin', 'bij stap 1: tel 2 tellen langer en blijf net onder het oppervlak.'],
    ['Kouder beginnen', 'met melk recht uit de koelkast en een koude kan: dan heb je meer tijd om lucht toe te voegen.'],
    ['Barista-versie', 'bij plantaardige melk: gewone versies schuimen vaak slecht.'],
    ['Volle stoom', 'zet de stoom op de hoogste stand als dat kan, en wacht tot hij helemaal klaar is.'],
  ] },
  veel: { label: 'Te veel schuim', tips: [
    ['Korter lucht erin', 'bij stap 1: 1 tot 2 tellen korter.'],
    ['Eerder dieper', 'zodat de melk gaat draaien in plaats van bubbelen.'],
  ] },
  heet: { label: 'Te heet', tips: [
    ['Eerder stoppen', 'zodra de kan net te heet voelt om vast te houden. Boven de 70 °C smaakt melk gekookt en minder zoet.'],
    ['Thermometer', 'een kleine melkthermometer of een kan met temperatuurstip maakt het makkelijk.'],
  ] },
  zakt: { label: 'Zakt snel in', tips: [
    ['Verse koude melk', 'melk die al eens warm is geweest, schuimt slecht.'],
    ['Meteen gieten', 'schuim zakt binnen een minuut in: zet de koffie eerst klaar.'],
    ['Langer draaien', 'na de lucht: fijnere bellen blijven langer staan.'],
    ['Barista-versie', 'bij plantaardige melk: daar zitten stoffen in die het schuim stevig houden.'],
  ] },
  schift: { label: 'Schift', plant: true, tips: [
    ['Eerder stoppen', 'rond 55 °C: te heet schift sneller.'],
    ['Barista-versie', 'die heeft een zuurregelaar tegen schiften in koffie.'],
    ['Melk eerst', 'giet de koffie bij de melk, of laat de koffie heel even afkoelen.'],
  ] },
};
export function foamAdvice(fb, tried = 0) {
  const t = FOAM_FEEDBACK[fb]?.tips || [];
  return t.length ? t[tried % t.length] : null;
}
