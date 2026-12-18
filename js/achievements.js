// Achievements: gebaseerd op scans en set-up, niet op elk kopje (afspraak met Arno).
import { AUTOMATIC_TYPES } from './data/machines.js';
import { freeItems } from './avatar.js';

const all = s => s.bonen;
const count = (arr, f) => arr.filter(f).length;
const activeMachine = s => s.apparaten.find(a => a.id === s.actief.machine);
const uniq = (arr) => new Set(arr.filter(Boolean).map(x => x.trim().toLowerCase())).size;
const tipDone = (s, id) => s.tips[id]?.gedaan ? 1 : 0;
// Punten per zak naar betrouwbaarheid van het keurmerk: zie js/data/marchi.js en de pagina Keurmerken.
import { certPoints, CERT_GOALS } from './data/marchi.js';
import { TIPS } from './tips.js';
export { certPoints };
const certTotal = s => all(s).reduce((t, b) => t + certPoints(b), 0);
// Werelddelen voor Il Sommelier (koffielanden).
const CONTINENT = [
  [/ethiop|kenia|kenya|rwanda|burundi|tanzania|oeganda|uganda|congo|malawi|zambia|zimbabwe|kameroen|cameroon|jemen|yemen/i, 'Afrika en Arabië'],
  [/brazil|braził|brazilië|colombia|peru|bolivia|ecuador|venezuela/i, 'Zuid-Amerika'],
  [/guatemala|honduras|costa rica|nicaragua|el salvador|panama|mexic|jamaica|haïti|haiti|cuba|dominican|hawaii|puerto rico/i, 'Midden- en Noord-Amerika'],
  [/indonesi|sumatra|java|sulawesi|bali|india|vietnam|laos|thailand|myanmar|china|yunnan|filipijn|philippin|timor|nepal/i, 'Azië'],
  [/papoea|papua|australi/i, 'Oceanië'],
];
export const continentOf = land => (CONTINENT.find(([re]) => re.test(land || '')) || [])[1] || null;
const perfettoCombos = s => Object.keys(s.recepten || {}).map(k => { const [m, b] = k.split('|'); return { m: s.apparaten.find(a => a.id === m), b: s.bonen.find(x => x.id === b) }; });
const isLever = a => a?.type === 'piston' && (a.look?.bediening === 'hendel' || /flair|robot|pavoni|ponte vecchio|hendel|lever/i.test(`${a.merk} ${a.model}`));
const brewTypes = s => new Set(s.apparaten.filter(a => a.categorie === 'machine').map(a => a.type)).size;
const DAY = 864e5;

export const ACHIEVEMENTS = [
  { id: 'apprendista', naam: 'Apprendista', nl: 'Leerling', hoe: 'Je eerste scan (apparaat of bonen).', item: 'snor', goal: 1, val: s => s.apparaten.length + s.bonen.length },
  { id: 'primo', naam: 'Primo Perfetto', nl: 'Eerste perfecte kop', hoe: 'Rond Perfeziona af met "Perfetto!".', item: 'sole', goal: 1, val: s => s.tellers.perfetto },
  { id: 'romano', naam: 'Il Romano', nl: 'Alle wegen leiden naar Rome', hoe: '3 zakken bonen gescand.', item: 'roma', goal: 3, val: s => s.bonen.length },
  { id: 'costiera', naam: 'La Costiera', nl: 'Aan de kust', hoe: '3 keer Perfeziona afgerond met "Perfetto!".', item: 'amalfi', goal: 3, val: s => s.tellers.perfetto },
  { id: 'veneziano', naam: 'Il Veneziano', nl: 'Koopman van Venetië', hoe: 'Een tweede apparaat toegevoegd, zoals een molen of melkopschuimer.', item: 'venezia', goal: 2, val: s => s.apparaten.length },
  { id: 'commercio', naam: 'Commercio Equo', nl: 'Eerlijke handel · brons', hoe: '3 zakken Fairtrade-bonen gescand.', item: 'pianta', goal: 3, val: s => count(all(s), b => b.fairtrade), trede: 1 },
  { id: 'commercio2', naam: 'Commercio Equo Argento', nl: 'Eerlijke handel · zilver', hoe: '10 zakken Fairtrade-bonen gescand.', item: 'pianta2', goal: 10, val: s => count(all(s), b => b.fairtrade), trede: 2 },
  { id: 'commercio3', naam: 'Commercio Equo Oro', nl: 'Eerlijke handel · goud', hoe: '25 zakken Fairtrade-bonen gescand.', item: 'pianta3', goal: 25, val: s => count(all(s), b => b.fairtrade), trede: 3 },
  { id: 'biologico', naam: 'Biologico', nl: 'Biologisch · brons', hoe: '3 zakken biologische bonen gescand.', item: 'kroon', goal: 3, val: s => count(all(s), b => b.biologisch), trede: 1 },
  { id: 'biologico2', naam: 'Biologico Argento', nl: 'Biologisch · zilver', hoe: '10 zakken biologische bonen gescand.', item: 'kroon2', goal: 10, val: s => count(all(s), b => b.biologisch), trede: 2 },
  { id: 'biologico3', naam: 'Biologico Oro', nl: 'Biologisch · goud', hoe: '25 zakken biologische bonen gescand.', item: 'kroon3', goal: 25, val: s => count(all(s), b => b.biologisch), trede: 3 },
  { id: 'purista', naam: 'Purista', nl: 'Single origin-purist', hoe: '5 zakken single origin gescand.', item: 'monocle', goal: 5, val: s => count(all(s), b => b.single_origin) },
  { id: 'oneclick', naam: 'One click warrior', nl: 'Eén druk op de knop', hoe: 'Een volautomaat, capsule- of padmachine als actieve machine.', item: 'cape', goal: 1, val: s => AUTOMATIC_TYPES.includes(activeMachine(s)?.type) ? 1 : 0, sticky: true },
  { id: 'cowboy', naam: 'Piston cowboy', nl: 'Pistonheld', hoe: 'Een pistonmachine als actieve machine.', item: 'cowboy', goal: 1, val: s => activeMachine(s)?.type === 'piston' ? 1 : 0, sticky: true },
  { id: 'moka', naam: 'Moka Maestro', nl: 'Meester van de mokapot', hoe: 'Een mokapot toegevoegd aan je opstelling.', item: 'mokapot', goal: 1, val: s => count(s.apparaten, a => a.type === 'moka') },
  { id: 'sacrilegio', naam: 'Sacrilegio!', nl: 'Heiligschennis', hoe: 'Een cappuccino geperfectioneerd na 12:00 uur. Een Italiaan zou huilen.', item: 'corna', goal: 1, val: s => s.tellers.sacrilegio },
  { id: 'nonno', naam: 'Il Nonno', nl: 'Opa weet het', hoe: '10 zakken bonen in je archief.', item: 'coppola', goal: 10, val: s => count(all(s), b => b.status === 'archief') },
  { id: 'mammamia', naam: 'Mamma Mia!', nl: 'Zonder cafeïne?!', hoe: 'Een zak cafeïnevrije bonen gescand.', item: 'tazzina', goal: 1, val: s => count(all(s), b => b.cafeinevrij) },
  { id: 'casanova', naam: 'Casanova', nl: 'Versierder', hoe: 'Bonen van 5 verschillende branders.', item: 'rosa', goal: 5, val: s => uniq(all(s).map(b => b.brander)) },
  { id: 'criceto', naam: 'Il Criceto', nl: 'De hamster', hoe: '5 zakken tegelijk in je voorraad.', item: 'voorraad', goal: 5, val: s => count(all(s), b => b.status === 'voorraad') },
  { id: 'infedele', naam: 'Infedele', nl: 'Ontrouw', hoe: '5 keer van actieve bonen gewisseld.', item: 'zonnebril', goal: 5, val: s => s.tellers.wissels },
  { id: 'fedele', naam: 'Fedele', nl: 'Trouw', hoe: 'Dezelfde bonen opnieuw gekocht via het archief.', item: 'cuori', goal: 1, val: s => s.tellers.herkocht },
  { id: 'robusta', naam: 'Robusta Rebel', nl: 'Robusta-rebel', hoe: 'Bonen met robusta gescand.', item: 'bandana', goal: 1, val: s => count(all(s), b => b.robusta) },
  { id: 'viaggiatore', naam: 'Il Viaggiatore', nl: 'De reiziger', hoe: 'Bonen uit 5 verschillende landen.', item: 'mappa', goal: 5, val: s => uniq(all(s).map(b => b.land)) },
  { id: 'collezionista', naam: 'Attrezzato', nl: 'Goed uitgerust', hoe: '3 apparaten in je opstelling.', item: 'scaffale', goal: 3, val: s => s.apparaten.length },
  { id: 'pulito', naam: 'Il Pulito', nl: 'Schoon is fijn', hoe: '3 keer onderhoud afgevinkt.', item: 'bolle', goal: 3, val: s => s.tellers.onderhoud },
  { id: 'perfezionista', naam: 'Perfezionista', nl: 'Perfectionist', hoe: '5 Perfeziona-tests met dezelfde machine en bonen.', item: 'trofeo', goal: 5, val: s => Math.max(0, ...Object.values(s.tests || {})) },
  // groen
  { id: 'cialda', naam: 'Cialda Libera', nl: 'Vrij cupje', hoe: 'Groene tip: herbruikbare cupjes of pads.', item: 'cupje', goal: 1, val: s => tipDone(s, 'cialda'), groen: true },
  { id: 'lattev', naam: 'Latte Verde', nl: 'Groene melk', hoe: 'Groene tip: plantaardige melk.', item: 'plantmelk', goal: 1, val: s => tipDone(s, 'lattev'), groen: true },
  { id: 'spegni', naam: 'Spegni!', nl: 'Zet hem uit!', hoe: 'Groene tip: machine uitzetten na gebruik.', item: 'slaapmuts', goal: 1, val: s => tipDone(s, 'spegni'), groen: true },
  { id: 'fungo', naam: 'Fungo', nl: 'Paddenstoel', hoe: 'Groene tip: iets nuttigs met koffiedik.', item: 'fungo', goal: 1, val: s => tipDone(s, 'fungo'), groen: true },
  { id: 'eroelocale', naam: 'Eroe Locale', nl: 'Lokale held', hoe: 'Bonen van een Nederlandse brander gescand.', item: 'molen', goal: 1, val: s => count(all(s), b => /nederland|netherlands|holland/i.test(b.brander_land || '')), groen: true },
  { id: 'senzausa', naam: 'Senza Usa e Getta', nl: 'Zonder wegwerp', hoe: 'Je actieve machine zet koffie zonder wegwerp per kopje: geen capsules of pads.', item: 'tazzaverde', goal: 1, val: s => { const m = activeMachine(s); return m && !['capsule', 'pad'].includes(m.type) ? 1 : 0; }, groen: true },
  { id: 'filtro', naam: 'Filtro Giusto', nl: 'Goed gefilterd', hoe: 'Groene tip: je papieren filter composteren.', item: 'dripper', goal: 1, val: s => tipDone(s, 'filtro'), groen: true },
  { id: 'eco', naam: 'Modalità Eco', nl: 'Zuinig aan', hoe: 'Groene tip: de eco-stand van je machine aanzetten.', item: 'spina', goal: 1, val: s => tipDone(s, 'eco'), groen: true },
  { id: 'riciclo', naam: 'Riciclo', nl: 'Recycler', hoe: 'Groene tip: aluminium cupjes inleveren.', item: 'riciclo', goal: 1, val: s => tipDone(s, 'riciclo'), groen: true },
  { id: 'quanto', naam: 'Quanto Basta', nl: 'Precies genoeg melk', hoe: 'Groene tip: niet meer melk opschuimen dan je nodig hebt.', item: 'lattiera', goal: 1, val: s => tipDone(s, 'quanto'), groen: true },
  { id: 'certificato', naam: 'Certificato', nl: 'Met keurmerk · brons', hoe: `${CERT_GOALS[0]} keurmerkpunten. Per zak: beste natuurkeurmerk plus beste boerenkeurmerk. Zie Keurmerken.`, item: 'piantagione', goal: CERT_GOALS[0], val: certTotal, groen: true, trede: 1 },
  { id: 'certificato2', naam: 'Certificato Argento', nl: 'Met keurmerk · zilver', hoe: `${CERT_GOALS[1]} keurmerkpunten.`, item: 'piantagione2', goal: CERT_GOALS[1], val: certTotal, groen: true, trede: 2 },
  { id: 'certificato3', naam: 'Certificato Oro', nl: 'Met keurmerk · goud', hoe: `${CERT_GOALS[2]} keurmerkpunten.`, item: 'piantagione3', goal: CERT_GOALS[2], val: certTotal, groen: true, trede: 3 },
  { id: 'uccelli', naam: 'Amico degli Uccelli', nl: 'Vogelvriend', hoe: 'Een zak met het Smithsonian Bird Friendly-keurmerk gescand, het strengste keurmerk voor natuur op de plantage.', item: 'uccellino', goal: 1, val: s => count(all(s), b => b.birdfriendly), groen: true },
  { id: 'eroeverde', naam: 'Eroe Verde', nl: 'Groene held', hoe: '4 andere groene achievements behaald.', item: 'verde', goal: 4, val: s => ['cialda', 'lattev', 'spegni', 'fungo', 'eroelocale', 'biologico', 'commercio', 'certificato', 'uccelli', 'filtro', 'eco', 'riciclo', 'quanto'].filter(id => s.behaald[id]).length, groen: true },
  // altijd beschikbaar
  // Pro
  { id: 'giro', naam: "Giro d'Italia", nl: 'Rondje Italië', hoe: '"Perfetto!" gehaald met 4 verschillende zetmethodes.', item: 'maglia', goal: 4, val: s => new Set(perfettoCombos(s).map(c => c.m?.type).filter(Boolean)).size },
  { id: 'sommelier', naam: 'Il Sommelier', nl: 'De proever', hoe: '"Perfetto!" gehaald met bonen uit 3 werelddelen.', item: 'cucchiaio', goal: 3, val: s => new Set(perfettoCombos(s).map(c => continentOf(c.b?.land)).filter(Boolean)).size },
  { id: 'manoferma', naam: 'Mano Ferma', nl: 'Vaste hand', hoe: 'Een hendelmachine en een losse molen in je opstelling, en "Perfetto!" op die hendelmachine.', item: 'braccia', goal: 1, val: s => s.apparaten.some(a => a.categorie === 'molen') && perfettoCombos(s).some(c => isLever(c.m)) ? 1 : 0 },
  { id: 'collezionista50', naam: 'Collezionista', nl: 'Verzamelaar', hoe: '50 verschillende zakken bonen gescand.', item: 'dispensa', goal: 50, val: s => s.bonen.length },
  // Grappig
  { id: 'eresia', naam: 'Eresia!', nl: 'Ketterij!', hoe: 'Gearomatiseerde bonen gescand, zoals vanille of hazelnoot. Nonna is geschokt.', item: 'nonna', goal: 1, val: s => count(all(s), b => b.gearomatiseerd) },
  { id: 'solubile', naam: 'Solubile?!', nl: 'Oploskoffie?!', hoe: 'Oploskoffie gescand. Er rolt een traantje.', item: 'lacrima', goal: 1, val: s => count(all(s), b => b.oploskoffie) },
  { id: 'archeologo', naam: 'Archeologo', nl: 'De archeoloog', hoe: 'Een zak gescand die al meer dan 6 maanden geleden gebrand is.', item: 'pennello', goal: 1, val: s => count(all(s), b => b.brand_datum && b.toegevoegd && new Date(b.toegevoegd) - new Date(b.brand_datum) > 182 * DAY) },
  { id: 'lidlfan', naam: 'Lidl fan', nl: 'Fan van de Lidl', hoe: 'Bonen van de Lidl gescand (ook huismerken als Bellarom en Fairglobe).', item: 'spesa', goal: 1, val: s => count(all(s), b => /\b(lidl|bellarom|fairglobe)\b/i.test([b.brander, b.merk, b.naam, b.winkel].filter(Boolean).join(' '))) },
  { id: 'carbonaro', naam: 'Carbonaro', nl: 'De kolenbrander', hoe: 'Een zeer donkere branding gescand.', item: 'fuliggine', goal: 1, val: s => count(all(s), b => b.branding === 'zeer donker') },
  { id: 'poligamo', naam: 'Poligamo', nl: 'Veelwijverij', hoe: '3 of meer verschillende zetmethodes in je opstelling.', item: 'anelli', goal: 3, val: brewTypes },
  // Perfeziona en melkschuim (tests, geen kopjes bijhouden)
  { id: 'vaporista', naam: 'Il Vaporista', nl: 'De stoommeester', hoe: 'Je eerste perfecte melkschuim met de stoompijp, in Perfeziona.', item: 'bricco', goal: 1, val: s => s.tellers.schuim || 0 },
  { id: 'cappuperfetto', naam: 'Cappuccino Perfetto', nl: 'De perfecte cappuccino', hoe: 'Bij een cappuccino zowel de koffie als het schuim op "Perfetto!".', item: 'cappuccuore', goal: 1, val: s => Math.min(s.tellers.perfettoDranken?.cappuccino || 0, s.tellers.schuimDranken?.cappuccino || 0) },
  { id: 'menu', naam: 'Il Menù', nl: 'Het hele menu', hoe: '5 verschillende soorten koffie gekozen in Perfeziona.', item: 'lavagna', goal: 5, val: s => Object.keys(s.tellers.dranken || {}).length },
  { id: 'latteartista', naam: 'Latte Artista', nl: 'Latte-artiest', hoe: 'Je eerste latte-art-figuurtje gelukt.', item: 'basco', goal: 1, val: s => Object.keys(s.tellers.latteart || {}).length },
  { id: 'fiorista', naam: 'Il Fiorista', nl: 'De bloemist', hoe: 'Een tulp in je schuim gelukt.', item: 'tulipani', goal: 1, val: s => s.tellers.latteart?.tulipano ? 1 : 0 },
  { id: 'cigno', naam: 'Il Cigno', nl: 'De zwaan', hoe: 'Een zwaan in je schuim gelukt.', item: 'cigni', goal: 1, val: s => s.tellers.latteart?.cigno ? 1 : 0 },
  { id: 'galleria', naam: 'La Galleria', nl: 'De galerie', hoe: 'Alle vier de latte-art-figuurtjes gelukt.', item: 'tavolozza', goal: 4, val: s => Object.keys(s.tellers.latteart || {}).length },
  // Cornici: grotere mijlpalen
  { id: 'rosetta', naam: 'Maestro della Rosetta', nl: 'Meester van de rosetta', hoe: 'Een rosetta in je schuim gelukt.', item: 'felce', goal: 1, val: s => s.tellers.latteart?.rosetta ? 1 : 0 },
  { id: 'poliedrico', naam: 'Poliedrico', nl: 'Veelzijdig', hoe: '4 verschillende soorten koffie op "Perfetto!" in Perfeziona.', item: 'ottone', goal: 4, val: s => Object.keys(s.tellers.perfettoDranken || {}).length },
  { id: 'dispensiere', naam: 'Il Dispensiere', nl: 'De voorraadmeester', hoe: '25 zakken bonen gescand.', item: 'ulivo', goal: 25, val: s => s.bonen.length },
  { id: 'scultore', naam: 'Lo Scultore', nl: 'De beeldhouwer', hoe: '10 keer "Perfetto!" in Perfeziona.', item: 'marmo', goal: 10, val: s => s.tellers.perfetto },
  { id: 'mosaico', naam: 'Il Mosaico', nl: 'Het mozaïek', hoe: 'Bonen uit 10 verschillende landen.', item: 'mosaico', goal: 10, val: s => uniq(all(s).map(b => b.land)) },
  { id: 'laureato', naam: 'Laureato Verde', nl: 'Groen afgestudeerd', hoe: 'Alle groene tips die voor jou gelden afgerond met "D\'accordo!" (minstens 4).', item: 'alloro', goal: 1, val: s => { const rel = TIPS.filter(t => { try { return t.trigger(s); } catch { return false; } }); return rel.length >= 4 && rel.every(t => s.tips[t.id]?.gedaan) ? 1 : 0; }, groen: true },
  { id: 'splendente', naam: 'Splendente', nl: 'Stralend schoon', hoe: '10 keer een reinigings- of ontkalkprogramma helemaal doorlopen.', item: 'maiolica', goal: 10, val: s => s.tellers.programma || 0 },
  { id: 'tuttoincasa', naam: 'Tutto in Casa', nl: 'Alles in huis', hoe: 'Een machine, een molen én een melkopschuimer in je opstelling.', item: 'rame', goal: 1, val: s => ['machine', 'molen', 'opschuimer'].every(c => s.apparaten.some(a => a.categorie === c)) ? 1 : 0 },
  { id: 'maestro', naam: 'Il Maestro', nl: 'De meester', hoe: 'Alle andere traguardi behaald.', item: 'cornice', goal: 1, val: s => ACHIEVEMENTS.filter(a => !a.hidden && a.id !== 'maestro' && s.behaald[a.id]).length },
  { id: 'base', naam: 'Benvenuto', nl: 'Welkom', hoe: 'Gewoon de app openen.', item: 'foglie', goal: 1, val: () => 1, hidden: true },
];

// Logische volgorde: per onderwerp, en binnen een onderwerp van makkelijk naar moeilijk.
// De traguardi-pagina toont deze groepen als kopjes; de groene volgorde volgt de groene tips.
export const GROEPEN = [
  { naam: 'Je opstelling', ids: ['apprendista', 'veneziano', 'collezionista', 'oneclick', 'cowboy', 'moka', 'poligamo', 'pulito', 'tuttoincasa', 'splendente'] },
  { naam: 'Je bonen', ids: ['romano', 'criceto', 'casanova', 'purista', 'viaggiatore', 'nonno', 'fedele', 'infedele', 'dispensiere', 'mosaico', 'collezionista50'] },
  { naam: 'Perfeziona', ids: ['primo', 'costiera', 'perfezionista', 'menu', 'giro', 'sommelier', 'manoferma', 'poliedrico', 'scultore'] },
  { naam: 'Melk en latte art', ids: ['vaporista', 'cappuperfetto', 'latteartista', 'fiorista', 'rosetta', 'cigno', 'galleria'] },
  { naam: 'Voor de grap', ids: ['sacrilegio', 'mammamia', 'robusta', 'eresia', 'solubile', 'archeologo', 'lidlfan', 'carbonaro'] },
  { naam: 'Groen', groen: true, ids: ['commercio', 'commercio2', 'commercio3', 'biologico', 'biologico2', 'biologico3', 'certificato', 'certificato2', 'certificato3', 'uccelli', 'eroelocale', 'senzausa', 'cialda', 'riciclo', 'spegni', 'eco', 'lattev', 'quanto', 'fungo', 'filtro', 'eroeverde', 'laureato'] },
  { naam: '', ids: ['maestro'] },
];
{
  const order = GROEPEN.flatMap(g => g.ids);
  const pos = id => { const i = order.indexOf(id); return i < 0 ? 1e6 : i; };
  ACHIEVEMENTS.sort((a, b) => pos(a.id) - pos(b.id));
}

// Il Maestro: het doel is het aantal andere (zichtbare) traguardi.
ACHIEVEMENTS.find(a => a.id === 'maestro').goal = ACHIEVEMENTS.filter(a => !a.hidden && a.id !== 'maestro').length;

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
