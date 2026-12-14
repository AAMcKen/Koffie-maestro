// Consigli verdi: groene tips. Elke tip verschijnt hooguit 1x als pop-up; "Nee bedankt" zet hem uit.
import { GROUNDS_TYPES } from './data/machines.js';

export const TIPS = [
  {
    id: 'cialda', naam: 'Cialda Libera', vraag: 'Herbruikbare cupjes?', kort: 'Een navulbaar cupje scheelt een berg aluminium of plastic afval.',
    trigger: s => s.apparaten.some(a => a.type === 'capsule' && !/vertuo|tassimo/i.test(a.model || '')),
    doe: 'Ik ga het proberen', 
    info: [
      ['Waarom', 'Een navulbaar (roestvrijstalen) cupje gebruik je honderden keren. Je kiest dan ook zelf je bonen, bijvoorbeeld uit La Dispensa.'],
      ['Welke maling', 'Fijn, net iets grover dan voor een pistonmachine (ongeveer als tafelzout). Te fijn kan de machine laten haperen; te grof geeft waterige koffie.'],
      ['Hoeveel koffie', 'Voor Nespresso Original-cupjes ongeveer 5 tot 6 gram. Licht aandrukken, niet hard tampen, en de rand schoonvegen zodat het dekseltje goed sluit.'],
      ['Welke bonen', 'Medium tot donker gebrande espressobonen werken het makkelijkst; lichte brandingen worden in capsulemachines snel zuur.'],
      ['Let op', 'Vertuo- en Tassimo-machines lezen een barcode op de capsule; daar werken navulbare cupjes meestal niet of slecht.'],
    ],
    bron: 'Levenscyclusstudies laten zien dat de impact vooral van de koffie zelf komt, en dat verpakking een kleiner maar wel reëel deel is (o.a. Humbert et al., 2009, Journal of Cleaner Production). Zekerheid: middel; hangt af van hoe vaak je het cupje gebruikt en hoe je afwast.',
  },
  {
    id: 'lattev', naam: 'Latte Verde', vraag: 'Plantaardige melk proberen?', kort: 'Haver- of sojamelk heeft een veel kleinere klimaatvoetafdruk dan koemelk.',
    trigger: s => s.apparaten.some(a => a.type === 'opschuimer' || ['stoompijp', 'karaf', 'automatisch'].includes(a.melksysteem)),
    doe: 'Ik ga het proberen',
    info: [
      ['Waarom', 'Een grote studie in Science (Poore & Nemecek, 2018) vond dat plantaardige melk per liter ongeveer 3 keer minder broeikasgas uitstoot en veel minder land gebruikt dan koemelk.'],
      ['Opschuimen', 'Kies een "barista"-versie: die bevat iets extra vet of eiwit en schuimt veel beter. Haver is het makkelijkst; soja geeft stevig schuim.'],
      ['Temperatuur', 'Niet te heet opschuimen (rond 55 tot 60 °C): plantaardige melk kan dan schiften of smaak verliezen.'],
    ],
    bron: 'Poore J. & Nemecek T. (2018). Reducing food\'s environmental impacts through producers and consumers. Science 360:987-992. Grote meta-analyse van ~38.700 bedrijven; sterk bewijs voor de vergelijking per liter.',
  },
  {
    id: 'spegni', naam: 'Spegni!', vraag: 'Zet je de machine uit na gebruik?', kort: 'Een machine die warm blijft staan, verbruikt onnodig stroom.',
    trigger: s => s.apparaten.some(a => a.categorie === 'machine' && a.automatisch_uit === false),
    doe: 'Ik zet hem voortaan uit', maxGetoond: 3,
    info: [
      ['Waarom', 'Een pistonmachine of oudere machine die de hele dag op temperatuur blijft, verbruikt zo een paar honderd kilowattuur per jaar.'],
      ['Wat te doen', 'Zet de machine uit na je laatste kopje, of gebruik een tijdschakelaar (slimme stekker) zodat hij alleen \'s ochtends opwarmt.'],
      ['Goed om te weten', 'Sinds 2015 moeten nieuwe koffiemachines in de EU zichzelf na een tijdje uitzetten (EU-verordening 801/2013). Voor nieuwere machines is deze tip dus minder nodig.'],
    ],
    bron: 'Verordening (EU) nr. 801/2013 (ecologisch ontwerp, stand-by). Het verbruik per jaar verschilt sterk per machine; zekerheid: middel.',
  },
  {
    id: 'fungo', naam: 'Fungo', vraag: 'Wat doe je met je koffiedik?', kort: 'Koffiedik is prima voedsel voor oesterzwammen of de compostbak.',
    trigger: s => s.apparaten.some(a => GROUNDS_TYPES.includes(a.type)),
    doe: 'Ik doe er iets mee',
    info: [
      ['Paddenstoelen kweken', 'Oesterzwammen groeien goed op vers koffiedik. Er zijn kweekpakketten te koop, en in Rotterdam kweekt bijvoorbeeld RotterZwam al jaren oesterzwammen op koffiedik.'],
      ['Compost', 'Koffiedik is een goede, stikstofrijke toevoeging aan de compostbak of wormenbak.'],
      ['Let op in de tuin', 'Puur koffiedik direct rond planten strooien kan de groei juist remmen (Hardgrove & Livesley, 2016). Composteer het liever eerst.'],
    ],
    bron: 'Hardgrove S.J. & Livesley S.J. (2016). Applying spent coffee grounds directly to urban agriculture soils greatly reduces plant growth. Urban Forestry & Urban Greening 18:1-8 (gecontroleerd kasexperiment). Over kweek op koffiedik: o.a. review van Murthy & Naidu (2012), Resources, Conservation and Recycling.',
  },
  {
    id: 'eroelocale', naam: 'Eroe Locale', vraag: 'Een Nederlandse brander!', kort: 'Bonen van een lokale brander zijn vaak verser en je steunt een ambachtelijk bedrijf.',
    trigger: s => s.bonen.some(b => /nederland|netherlands|holland/i.test(b.brander_land || '')),
    doe: 'Mooi!', auto: true,
    info: [
      ['Waarom lokaal', 'Een lokale brander verkoopt meestal kleine partijen, dus de branddatum ligt vaak dichterbij. Het transport van gebrande koffie is kort.'],
      ['Eerlijk gezegd', 'Het grootste deel van de milieu-impact van koffie zit in de teelt, niet in het branden of vervoeren binnen Europa. Lokaal kopen is dus vooral goed voor versheid en de lokale economie.'],
    ],
    bron: 'Levenscyclusanalyses van koffie (o.a. Humbert et al., 2009) tonen dat teelt en het zetten zelf de grootste posten zijn. Zekerheid: middel.',
  },
];
export function tipState(s, id) { return s.tips[id] || (s.tips[id] = { getoond: 0, uit: false, gedaan: false }); }
// Welke tip moet nu als pop-up verschijnen?
export function pendingTip(s) {
  for (const t of TIPS) {
    const st = s.tips[t.id] || {};
    if (st.uit || st.gedaan) continue;
    if ((st.getoond || 0) >= (t.maxGetoond || 1)) continue;
    if (t.maxGetoond && st.laatst && Date.now() - new Date(st.laatst) < 3 * 864e5) continue;
    if (t.trigger(s)) return t;
  }
  return null;
}
