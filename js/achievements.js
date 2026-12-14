// Achievements: gebaseerd op scans en set-up, niet op elk kopje (afspraak met Arno).
import { AUTOMATIC_TYPES } from './data/machines.js';
import { freeItems } from './avatar.js';

const all = s => s.bonen;
const count = (arr, f) => arr.filter(f).length;
const activeMachine = s => s.apparaten.find(a => a.id === s.actief.machine);
const uniq = (arr) => new Set(arr.filter(Boolean).map(x => x.trim().toLowerCase())).size;
const tipDone = (s, id) => s.tips[id]?.gedaan ? 1 : 0;

export const ACHIEVEMENTS = [
  { id: 'apprendista', naam: 'Apprendista', nl: 'Leerling', hoe: 'Je eerste scan (apparaat of bonen).', item: 'snor', goal: 1, val: s => s.apparaten.length + s.bonen.length },
  { id: 'primo', naam: 'Primo Perfetto', nl: 'Eerste perfecte kop', hoe: 'Rond Perfeziona af met "Perfetto!".', item: 'sole', goal: 1, val: s => s.tellers.perfetto },
  { id: 'romano', naam: 'Il Romano', nl: 'Alle wegen leiden naar Rome', hoe: '3 zakken bonen gescand.', item: 'roma', goal: 3, val: s => s.bonen.length },
  { id: 'costiera', naam: 'La Costiera', nl: 'Aan de kust', hoe: '3 keer Perfeziona afgerond met "Perfetto!".', item: 'amalfi', goal: 3, val: s => s.tellers.perfetto },
  { id: 'veneziano', naam: 'Il Veneziano', nl: 'Koopman van Venetië', hoe: 'Een tweede apparaat toegevoegd, zoals een molen of melkopschuimer.', item: 'venezia', goal: 2, val: s => s.apparaten.length },
  { id: 'commercio', naam: 'Commercio Equo', nl: 'Eerlijke handel', hoe: '3 zakken Fairtrade-bonen gescand.', item: 'pianta', goal: 3, val: s => count(all(s), b => b.fairtrade) },
  { id: 'biologico', naam: 'Biologico', nl: 'Biologisch', hoe: '3 zakken biologische bonen gescand.', item: 'kroon', goal: 3, val: s => count(all(s), b => b.biologisch) },
  { id: 'purista', naam: 'Purista', nl: 'Single origin-purist', hoe: '5 zakken single origin gescand.', item: 'monocle', goal: 5, val: s => count(all(s), b => b.single_origin) },
  { id: 'oneclick', naam: 'One click warrior', nl: 'Eén druk op de knop', hoe: 'Een volautomaat, capsule- of padmachine als actieve machine.', item: 'cape', goal: 1, val: s => AUTOMATIC_TYPES.includes(activeMachine(s)?.type) ? 1 : 0, sticky: true },
  { id: 'cowboy', naam: 'Pistol cowboy', nl: 'Pistonheld', hoe: 'Een pistonmachine als actieve machine.', item: 'cowboy', goal: 1, val: s => activeMachine(s)?.type === 'piston' ? 1 : 0, sticky: true },
  { id: 'moka', naam: 'Moka Maestro', nl: 'Meester van de mokapot', hoe: 'Een mokapot toegevoegd aan je postazione.', item: 'mokapot', goal: 1, val: s => count(s.apparaten, a => a.type === 'moka') },
  { id: 'sacrilegio', naam: 'Sacrilegio!', nl: 'Heiligschennis', hoe: 'Een cappuccino geperfectioneerd na 12:00 uur. Een Italiaan zou huilen.', item: 'corna', goal: 1, val: s => s.tellers.sacrilegio },
  { id: 'nonno', naam: 'Il Nonno', nl: 'Opa weet het', hoe: '10 zakken bonen in L\'Archivio.', item: 'coppola', goal: 10, val: s => count(all(s), b => b.status === 'archief') },
  { id: 'mammamia', naam: 'Mamma Mia!', nl: 'Zonder cafeïne?!', hoe: 'Een zak cafeïnevrije bonen gescand.', item: 'tazzina', goal: 1, val: s => count(all(s), b => b.cafeinevrij) },
  { id: 'casanova', naam: 'Casanova', nl: 'Versierder', hoe: 'Bonen van 5 verschillende branders.', item: 'rosa', goal: 5, val: s => uniq(all(s).map(b => b.brander)) },
  { id: 'criceto', naam: 'Il Criceto', nl: 'De hamster', hoe: '5 zakken tegelijk in La Dispensa.', item: 'voorraad', goal: 5, val: s => count(all(s), b => b.status === 'voorraad') },
  { id: 'infedele', naam: 'Infedele', nl: 'Ontrouw', hoe: '5 keer van actieve bonen gewisseld.', item: 'zonnebril', goal: 5, val: s => s.tellers.wissels },
  { id: 'fedele', naam: 'Fedele', nl: 'Trouw', hoe: 'Dezelfde bonen opnieuw gekocht via L\'Archivio.', item: 'cuori', goal: 1, val: s => s.tellers.herkocht },
  { id: 'robusta', naam: 'Robusta Rebel', nl: 'Robusta-rebel', hoe: 'Bonen met robusta gescand.', item: 'bandana', goal: 1, val: s => count(all(s), b => b.robusta) },
  { id: 'viaggiatore', naam: 'Il Viaggiatore', nl: 'De reiziger', hoe: 'Bonen uit 5 verschillende landen.', item: 'mappa', goal: 5, val: s => uniq(all(s).map(b => b.land)) },
  { id: 'collezionista', naam: 'Collezionista', nl: 'Verzamelaar', hoe: '3 apparaten in je postazione.', item: 'scaffale', goal: 3, val: s => s.apparaten.length },
  { id: 'pulito', naam: 'Il Pulito', nl: 'Schoon is fijn', hoe: '3 keer onderhoud afgevinkt.', item: 'bolle', goal: 3, val: s => s.tellers.onderhoud },
  { id: 'perfezionista', naam: 'Perfezionista', nl: 'Perfectionist', hoe: '5 Perfeziona-tests met dezelfde machine en bonen.', item: 'trofeo', goal: 5, val: s => Math.max(0, ...Object.values(s.tests || {})) },
  // groen
  { id: 'cialda', naam: 'Cialda Libera', nl: 'Vrij cupje', hoe: 'Groene tip: herbruikbare cupjes.', item: 'cupje', goal: 1, val: s => tipDone(s, 'cialda'), groen: true },
  { id: 'lattev', naam: 'Latte Verde', nl: 'Groene melk', hoe: 'Groene tip: plantaardige melk.', item: 'plantmelk', goal: 1, val: s => tipDone(s, 'lattev'), groen: true },
  { id: 'spegni', naam: 'Spegni!', nl: 'Zet hem uit!', hoe: 'Groene tip: machine uitzetten na gebruik.', item: 'slaapmuts', goal: 1, val: s => tipDone(s, 'spegni'), groen: true },
  { id: 'fungo', naam: 'Fungo', nl: 'Paddenstoel', hoe: 'Groene tip: iets nuttigs met koffiedik.', item: 'fungo', goal: 1, val: s => tipDone(s, 'fungo'), groen: true },
  { id: 'eroelocale', naam: 'Eroe Locale', nl: 'Lokale held', hoe: 'Bonen van een Nederlandse brander gescand.', item: 'molen', goal: 1, val: s => count(all(s), b => /nederland|netherlands|holland/i.test(b.brander_land || '')), groen: true },
  { id: 'filtro', naam: 'Filtro Giusto', nl: 'Goed gefilterd', hoe: 'Groene tip: je papieren filter composteren.', item: 'dripper', goal: 1, val: s => tipDone(s, 'filtro'), groen: true },
  { id: 'eco', naam: 'Modalità Eco', nl: 'Zuinig aan', hoe: 'Groene tip: de eco-stand van je machine aanzetten.', item: 'spina', goal: 1, val: s => tipDone(s, 'eco'), groen: true },
  { id: 'riciclo', naam: 'Riciclo', nl: 'Recycler', hoe: 'Groene tip: aluminium cupjes inleveren.', item: 'riciclo', goal: 1, val: s => tipDone(s, 'riciclo'), groen: true },
  { id: 'quanto', naam: 'Quanto Basta', nl: 'Precies genoeg melk', hoe: 'Groene tip: niet meer melk opschuimen dan je nodig hebt.', item: 'lattiera', goal: 1, val: s => tipDone(s, 'quanto'), groen: true },
  { id: 'certificato', naam: 'Certificato', nl: 'Met keurmerk', hoe: 'Een zak bonen met een keurmerk gescand.', item: 'piantagione', goal: 1, val: s => tipDone(s, 'certificato'), groen: true },
  { id: 'eroeverde', naam: 'Eroe Verde', nl: 'Groene held', hoe: '4 andere groene achievements behaald.', item: 'verde', goal: 4, val: s => ['cialda', 'lattev', 'spegni', 'fungo', 'eroelocale', 'biologico', 'commercio', 'filtro', 'eco', 'riciclo', 'quanto', 'certificato'].filter(id => s.behaald[id]).length, groen: true },
  // altijd beschikbaar
  { id: 'base', naam: 'Benvenuto', nl: 'Welkom', hoe: 'Gewoon de app openen.', item: 'foglie', goal: 1, val: () => 1, hidden: true },
];

export function progress(s, a) { const v = a.val(s) || 0; return { v: Math.min(v, a.goal), goal: a.goal, done: !!s.behaald[a.id] || v >= a.goal }; }

// Werk behaalde achievements bij; geeft lijst met nieuw behaalde terug.
export function evaluate(s) {
  const fresh = [];
  for (let pass = 0; pass < 2; pass++) {
    for (const a of ACHIEVEMENTS) {
      if (s.behaald[a.id]) continue;
      if ((a.val(s) || 0) >= a.goal) { s.behaald[a.id] = new Date().toISOString(); if (!a.hidden) fresh.push(a); }
    }
  }
  return fresh;
}
export function unlockedItems(s) {
  const set = new Set(freeItems());
  for (const a of ACHIEVEMENTS) if (s.behaald[a.id]) set.add(a.item);
  return set;
}
export function achievementForItem(key) { return ACHIEVEMENTS.find(a => a.item === key); }
