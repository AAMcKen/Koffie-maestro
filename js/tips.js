// Consigli verdi: groene tips. Elke tip verschijnt hooguit 1x als pop-up; "Nee bedankt" zet hem uit.
import { GROUNDS_TYPES } from './data/machines.js';

export const TIPS = [
  {
    id: 'certificato', groep: 'Bonen kopen', naam: 'Certificato', vraag: 'Een keurmerk op je zak!', kort: 'Niet elk keurmerk is even streng. Wat zeggen ze eigenlijk?',
    trigger: s => s.bonen.some(b => b.keurmerk || b.fairtrade || b.biologisch),
    auto: true,
    info: [
      ['Natuur en boer', 'Keurmerken regelen iets anders: sommige zorgen voor de natuur (biologisch, Demeter, Bird Friendly), andere voor de boer (Fairtrade, Fair for Life). Rainforest Alliance doet een beetje van allebei. Een zak krijgt punten voor het beste natuurkeurmerk plus het beste boerenkeurmerk.'],
      ['De betrouwbaarste', 'Volgens de Keurmerkenwijzer van Milieu Centraal (2025) zijn Fairtrade, Rainforest Alliance, EU-biologisch, EKO, Demeter, Fair for Life en Fair Trade Certified topkeurmerken. Bird Friendly is daar niet beoordeeld, maar is het strengste voor natuur. 4C is een basisstandaard.'],
      ['Alles op een rij', 'Op de pagina Keurmerken (via Il Barista of de bonenpagina) staat per keurmerk wat het regelt, het oordeel, wat onderzoek zegt en hoeveel punten het geeft.'],
    ],
    bron: 'Oya, Schaefer & Skalidou (2018), World Development 112:282-312 (systematische review, 43 studies). Meemken (2020), Global Food Security 26:100373 (systematische review en meta-analyse). Tuck et al. (2014), Journal of Applied Ecology 51:746-755 (meta-analyse biodiversiteit biologische landbouw). Philpott et al. (2007), Conservation Biology 21:975-985 (veldstudie certificering koffie, Mexico). ISEAL-lidmaatschap: isealalliance.org. Milieu Centraal, Keurmerkenwijzer (september 2025). Zekerheid: middel; de puntentoekenning is een eigen inschatting.',
  },
  {
    id: 'eroelocale', groep: 'Bonen kopen', naam: 'Eroe Locale', vraag: 'Een Nederlandse brander!', kort: 'Bonen van een lokale brander zijn vaak verser en je steunt een ambachtelijk bedrijf.',
    trigger: s => s.bonen.some(b => /nederland|netherlands|holland/i.test(b.brander_land || '')),
    auto: true,
    info: [
      ['Waarom lokaal', 'Een lokale brander verkoopt meestal kleine partijen, dus de branddatum ligt vaak dichterbij. Het transport van gebrande koffie is kort.'],
      ['Eerlijk gezegd', 'Het grootste deel van de milieu-impact van koffie zit in de teelt, niet in het branden of vervoeren binnen Europa. Lokaal kopen is dus vooral goed voor versheid en de lokale economie.'],
    ],
    bron: 'Levenscyclusanalyses van koffie (o.a. Humbert et al., 2009) tonen dat teelt en het zetten zelf de grootste posten zijn. Zekerheid: middel.',
  },
  {
    id: 'cialda', groep: 'Cupjes en pads', naam: 'Cialda Libera', vraag: 'Herbruikbare cupjes of pads?', kort: 'Een navulbaar cupje of pad scheelt een berg afval. Een machine met bonen of gemalen koffie is nog beter.',
    trigger: s => s.apparaten.some(a => (a.type === 'capsule' && !/vertuo|tassimo/i.test(a.model || '')) || a.type === 'pad'),
    
    info: [
      ['Waarom', 'Een navulbaar (roestvrijstalen) cupje of padhouder gebruik je honderden keren. Je kiest dan ook zelf je bonen, bijvoorbeeld uit je voorraad.'],
      ['Nog beter', 'Een machine die met hele bonen of gemalen koffie werkt (volautomaat, pistonmachine, filter of mokapot) heeft helemaal geen verpakking per kopje. Gebruik dan wel niet meer koffie en water dan nodig: de koffie zelf weegt voor het klimaat het zwaarst.'],
      ['Pads', 'Voor padmachines (zoals Senseo) bestaan navulbare padhouders. Vul ze met fijn gemalen filterkoffie en druk licht aan.'],
      ['Welke maling', 'Fijn, net iets grover dan voor een pistonmachine (ongeveer als tafelzout). Te fijn kan de machine laten haperen; te grof geeft waterige koffie.'],
      ['Hoeveel koffie', 'Voor Nespresso Original-cupjes ongeveer 5 tot 6 gram. Licht aandrukken, niet hard tampen, en de rand schoonvegen zodat het dekseltje goed sluit.'],
      ['Welke bonen', 'Medium tot donker gebrande espressobonen werken het makkelijkst; lichte brandingen worden in capsulemachines snel zuur.'],
      ['Let op', 'Vertuo- en Tassimo-machines lezen een barcode op de capsule; daar werken navulbare cupjes meestal niet of slecht.'],
    ],
    bron: 'Levenscyclusstudies laten zien dat de impact vooral van de koffie zelf komt (teelt), en dat verpakking een kleiner maar reëel deel is (Humbert et al., 2009, Journal of Cleaner Production; literatuuroverzicht Marinello et al., 2021, Packaging Technology and Science). Capsules doseren precies; wie bij filter of bonen te veel koffie of water gebruikt, kan daardoor alsnog hoger uitkomen. Zekerheid: hoog dat er minder verpakkingsafval is, middel voor de totale klimaatwinst.',
  },
  {
    id: 'riciclo', groep: 'Cupjes en pads', naam: 'Riciclo', vraag: 'Aluminium cupjes?', kort: 'Aluminium kun je bijna eindeloos recyclen, als het cupje maar bij de recycling terechtkomt.',
    trigger: s => s.apparaten.some(a => a.type === 'capsule' && (a.capsule_materiaal === 'aluminium' || (!a.capsule_materiaal && /nespresso/i.test(a.merk || '')))),
    
    info: [
      ['Waarom', 'Aluminium opnieuw smelten kost maar een klein deel van de energie die nodig is om nieuw aluminium te maken.'],
      ['Hoe', 'Veel merken (zoals Nespresso) hebben een eigen inzamelprogramma voor gebruikte cupjes; kijk op de site van jouw merk. Of aluminium cupjes bij het plastic en metaal (PMD) mogen, verschilt per gemeente.'],
      ['Nog beter', 'Een navulbaar cupje (zie Cialda Libera) voorkomt het afval helemaal, als het in jouw machine werkt. En een machine met bonen of gemalen koffie heeft helemaal geen verpakking per kopje.'],
    ],
    bron: 'International Aluminium Institute: recycling van aluminium vraagt ongeveer 5% van de energie van primaire productie. Hoeveel cupjes werkelijk gerecycled worden is niet onafhankelijk goed bekend. Zekerheid: hoog voor de energiebesparing per kilo, laag voor de werkelijke inzamelgraad.',
  },
  {
    id: 'spegni', groep: 'Stroom', naam: 'Spegni!', vraag: 'Zet je de machine uit na gebruik?', kort: 'Een machine die warm blijft staan, verbruikt onnodig stroom.',
    trigger: s => s.apparaten.some(a => a.categorie === 'machine' && a.automatisch_uit === false),
    maxGetoond: 3,
    info: [
      ['Waarom', 'Een pistonmachine of oudere machine die de hele dag op temperatuur blijft, verbruikt zo een paar honderd kilowattuur per jaar.'],
      ['Wat te doen', 'Zet de machine uit na je laatste kopje, of gebruik een tijdschakelaar (slimme stekker) zodat hij alleen \'s ochtends opwarmt.'],
      ['Goed om te weten', 'Sinds 2015 moeten nieuwe koffiemachines in de EU zichzelf na een tijdje uitzetten (EU-verordening 801/2013). Voor nieuwere machines is deze tip dus minder nodig.'],
    ],
    bron: 'Verordening (EU) nr. 801/2013 (ecologisch ontwerp, stand-by). Het verbruik per jaar verschilt sterk per machine; zekerheid: middel.',
  },
  {
    id: 'eco', groep: 'Stroom', naam: 'Modalità Eco', vraag: 'Je machine heeft een eco-stand', kort: 'Met de eco-stand gaat je machine sneller in slaap en houdt hij minder water warm.',
    trigger: s => s.apparaten.some(a => a.categorie === 'machine' && a.eco_modus === true),
    
    info: [
      ['Wat het doet', 'Afhankelijk van het merk gaat de machine eerder uit, verwarmt hij minder voor of staat hij in een zuiniger stand-by. In de handleiding staat hoe je hem aanzet; vaak via het menu of een knop.'],
      ['Eerlijk gezegd', 'De besparing is meestal klein, omdat nieuwe machines in de EU zichzelf al uitzetten. Bij machines die je vaak aan laat staan telt het meer.'],
    ],
    bron: 'Verordening (EU) nr. 801/2013 (stand-by en automatisch uitschakelen). Hoeveel de eco-stand bespaart verschilt per machine en wordt zelden onafhankelijk gemeten. Zekerheid: laag voor het precieze bedrag, hoog dat het niet méér verbruikt.',
  },
  {
    id: 'lattev', groep: 'Melk', naam: 'Latte Verde', vraag: 'Plantaardige melk proberen?', kort: 'Haver- of sojamelk heeft een veel kleinere klimaatvoetafdruk dan koemelk.',
    trigger: s => s.apparaten.some(a => a.type === 'opschuimer' || ['stoompijp', 'karaf', 'automatisch'].includes(a.melksysteem)),
    
    info: [
      ['Waarom', 'Een grote studie in Science (Poore & Nemecek, 2018) vond dat plantaardige melk per liter ongeveer 3 keer minder broeikasgas uitstoot en veel minder land gebruikt dan koemelk.'],
      ['Opschuimen', 'Kies een "barista"-versie: die bevat iets extra vet of eiwit en schuimt veel beter. Haver is het makkelijkst; soja geeft stevig schuim.'],
      ['Temperatuur', 'Niet te heet opschuimen (rond 55 tot 60 °C): plantaardige melk kan dan schiften of smaak verliezen.'],
    ],
    bron: 'Poore J. & Nemecek T. (2018). Reducing food\'s environmental impacts through producers and consumers. Science 360:987-992. Grote meta-analyse van ~38.700 bedrijven; sterk bewijs voor de vergelijking per liter.',
  },
  {
    id: 'quanto', groep: 'Melk', naam: 'Quanto Basta', vraag: 'Schuim je precies genoeg melk?', kort: 'Melk die overblijft na het opschuimen gaat vaak door de gootsteen.',
    trigger: s => s.apparaten.some(a => a.type === 'opschuimer' || ['stoompijp', 'karaf', 'automatisch'].includes(a.melksysteem)),
    
    info: [
      ['Waarom', 'Melk heeft van alles in je kopje de grootste klimaatvoetafdruk, ruim meer dan de koffie per kopje. Elke scheut die je weggiet telt dus.'],
      ['Wat te doen', 'Vul de melkkan of opschuimer tot net onder de tuit of tot het streepje voor één kopje. Opgeschuimde melk die overblijft kun je in de koelkast bewaren voor een volgende keer, maar opnieuw opschuimen lukt daarna minder goed.'],
    ],
    bron: 'Poore J. & Nemecek T. (2018), Science 360:987-992: grote meta-analyse van ruim 38.000 boerenbedrijven; zuivel heeft een hoge uitstoot per liter. Zekerheid: hoog voor de vergelijking per liter; hoeveel melk je weggiet verschilt per persoon.',
  },
  {
    id: 'fungo', groep: 'Na het zetten', naam: 'Fungo', vraag: 'Wat doe je met je koffiedik?', kort: 'Koffiedik is prima voedsel voor oesterzwammen of de compostbak.',
    trigger: s => s.apparaten.some(a => GROUNDS_TYPES.includes(a.type)),
    
    info: [
      ['Paddenstoelen kweken', 'Oesterzwammen groeien goed op vers koffiedik. Er zijn kweekpakketten te koop, en in Rotterdam kweekt bijvoorbeeld RotterZwam al jaren oesterzwammen op koffiedik.'],
      ['Compost', 'Koffiedik is een goede, stikstofrijke toevoeging aan de compostbak of wormenbak.'],
      ['Let op in de tuin', 'Puur koffiedik direct rond planten strooien kan de groei juist remmen (Hardgrove & Livesley, 2016). Composteer het liever eerst.'],
    ],
    bron: 'Hardgrove S.J. & Livesley S.J. (2016). Applying spent coffee grounds directly to urban agriculture soils greatly reduces plant growth. Urban Forestry & Urban Greening 18:1-8 (gecontroleerd kasexperiment). Over kweek op koffiedik: o.a. review van Murthy & Naidu (2012), Resources, Conservation and Recycling.',
  },
  {
    id: 'filtro', groep: 'Na het zetten', naam: 'Filtro Giusto', vraag: 'Wat doe je met je papieren filter?', kort: 'Een papieren filter met koffiedik mag gewoon samen op de composthoop of bij het groenafval.',
    trigger: s => s.apparaten.some(a => ['filter', 'pourover'].includes(a.type)),
    
    info: [
      ['Papier', 'Ongebleekt papier en koffiedik composteren samen prima. Zo hoeft het filter niet bij het restafval. Kijk wel bij je gemeente wat bij het groenafval mag.'],
      ['Herbruikbaar?', 'Een stoffen of metalen filter kun je eindeloos gebruiken. Een metalen filter laat wel meer koffieoliën door (cafestol). Die verhogen bij dagelijks gebruik het LDL-cholesterol een beetje. Papier houdt ze bijna helemaal tegen.'],
      ['Eerlijk gezegd', 'Het filter is maar een klein deel van de milieu-impact van een kop koffie. Composteren is vooral een makkelijke kleine winst.'],
    ],
    bron: 'Van Dusseldorp et al. (1991), Arteriosclerosis and Thrombosis: de cholesterolverhogende stof uit gekookte koffie gaat niet door een papieren filter (gecontroleerde studie). Jee et al. (2001), American Journal of Epidemiology: meta-analyse van gerandomiseerde studies; ongefilterde koffie verhoogt het cholesterol meer dan gefilterde. Zekerheid: hoog voor het cholesterol-effect, laag voor de precieze milieuwinst van het filter.',
  },
];
export function tipState(s, id) { return s.tips[id] || (s.tips[id] = { getoond: 0, uit: false, gedaan: false }); }
// Een tip verschijnt alleen op het moment dat hij relevant WORDT: als een scan of een nieuw apparaat
// zijn voorwaarde voor het eerst waar maakt. Een andere wijziging (zoals een vinkje bij je machine) doet niets.
export function newlyRelevant(s) {
  s.ui = s.ui || {};
  const now = Object.fromEntries(TIPS.map(t => [t.id, !!t.trigger(s)]));
  const before = s.ui.tipBasis;
  s.ui.tipBasis = now;
  if (!before) return []; // eerste keer met deze regel: alleen vastleggen, niets tonen
  return TIPS.filter(t => now[t.id] && !before[t.id]).filter(t => { const st = s.tips[t.id] || {}; return !st.uit && !st.gedaan; }).map(t => t.id);
}
