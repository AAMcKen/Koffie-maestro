// Koffiekeurmerken: wat ze regelen, hoe betrouwbaar ze zijn, en hoeveel punten ze geven.
// Punten per zak = beste natuurkeurmerk + beste boerenkeurmerk. Een onbekend keurmerk telt als 1.
// De punten zijn een eigen inschatting op basis van de Keurmerkenwijzer van Milieu Centraal (2025) en onderzoek; geen wetenschappelijke maat.
export const MARCHI = [
  { veld: 'birdfriendly', naam: 'Smithsonian Bird Friendly', natuur: 3, boer: 0,
    wat: 'Koffie moet biologisch zijn én groeien onder een gevarieerd bladerdak van bomen. De eisen komen van vogelonderzoekers van het Smithsonian.',
    oordeel: 'Niet beoordeeld in de Keurmerkenwijzer (in Nederland weinig te koop). Wel het strengste natuurkeurmerk voor koffie, omdat het biologisch al als basis eist.',
    bewijs: 'Veldonderzoek laat zien dat schaduwkoffie met veel bomen veel meer vogels en andere soorten herbergt dan zonnekoffie (Philpott e.a. 2007).' },
  { veld: 'demeter', naam: 'Demeter', natuur: 2, boer: 0,
    wat: 'Biologisch-dynamisch: alle eisen van biologisch, plus extra regels voor bodem en bedrijf.',
    oordeel: 'Topkeurmerk in de Keurmerkenwijzer (2025).',
    bewijs: 'Voor de extra eisen bovenop biologisch is weinig onafhankelijk onderzoek naar het effect.' },
  { veld: 'biologisch', naam: 'Biologisch (EU-blad, EKO)', natuur: 2, boer: 0,
    wat: 'Geen kunstmest en chemische bestrijdingsmiddelen. Wettelijk geregeld in de EU en verplicht gecontroleerd.',
    oordeel: 'EU-biologisch en EKO zijn topkeurmerken in de Keurmerkenwijzer (2025).',
    bewijs: 'Een grote meta-analyse vond op biologische bedrijven gemiddeld ongeveer 30% meer soorten (Tuck e.a. 2014). Over het inkomen van boeren zegt het weinig.' },
  { veld: 'rainforest', naam: 'Rainforest Alliance (en UTZ)', natuur: 2, boer: 1,
    wat: 'Eisen voor natuur, bos en werkomstandigheden. UTZ is erin opgegaan.',
    oordeel: 'Topkeurmerk in de Keurmerkenwijzer (2025). Geen minimumprijs voor boeren, daarom minder punten voor de boer.',
    bewijs: 'Systematische reviews vinden kleine en wisselende effecten voor boeren (Oya e.a. 2018; Meemken 2020).' },
  { veld: 'fairtrade', naam: 'Fairtrade (Max Havelaar)', natuur: 0, boer: 2,
    wat: 'Minimumprijs en een extra premie voor de coöperatie van de boeren.',
    oordeel: 'Topkeurmerk in de Keurmerkenwijzer (2025).',
    bewijs: 'Gemiddeld iets betere prijzen voor boeren, maar kleine en wisselende effecten op inkomen en geen duidelijk effect op lonen van arbeiders (Oya e.a. 2018; Meemken 2020).' },
  { veld: 'fairforlife', naam: 'Fair for Life', natuur: 0, boer: 2,
    wat: 'Eerlijke handel over de hele keten, met eisen voor prijs en werkomstandigheden.',
    oordeel: 'Topkeurmerk in de Keurmerkenwijzer (2025).',
    bewijs: 'Weinig onafhankelijk effectonderzoek specifiek voor koffie.' },
  { veld: 'fairtradeusa', naam: 'Fair Trade Certified (Fair Trade USA)', natuur: 0, boer: 2,
    wat: 'Amerikaans eerlijke-handelkeurmerk met een premie voor boeren en arbeiders.',
    oordeel: 'Topkeurmerk in de Keurmerkenwijzer (2025).',
    bewijs: 'Weinig onafhankelijk effectonderzoek specifiek voor koffie.' },
  { veld: 'vierc', naam: '4C', natuur: 1, boer: 0,
    wat: 'Basisstandaard voor de grote koffiehandel, met lagere eisen.',
    oordeel: 'Staat niet in de toplijst van de Keurmerkenwijzer (2025).',
    bewijs: 'Beter dan niets, maar de eisen zijn bescheiden.' },
];
export const MARCHI_BRONNEN = [
  ['Milieu Centraal, Keurmerkenwijzer (vernieuwd 30 september 2025; 22 onafhankelijke experts, tropische producten beoordeeld door Universiteit Utrecht)', 'https://www.uu.nl/en/news/utrecht-university-researchers-help-identify-top-sustainability-labels-for-food'],
  ['Oya, Schaefer & Skalidou (2018), World Development 112:282-312. Systematische review, 43 studies.', ''],
  ['Meemken (2020), Global Food Security 26:100373. Systematische review en meta-analyse.', ''],
  ['Tuck e.a. (2014), Journal of Applied Ecology 51:746-755. Meta-analyse biodiversiteit biologische landbouw.', ''],
  ['Philpott e.a. (2007), Conservation Biology 21:975-985. Veldstudie gecertificeerde koffie, Mexico.', ''],
];
export function certPoints(b) {
  const on = MARCHI.filter(m => b[m.veld]);
  const p = Math.max(0, ...on.map(m => m.natuur)) + Math.max(0, ...on.map(m => m.boer));
  return p || (b.keurmerk ? 1 : 0);
}
export const CERT_GOALS = [8, 25, 60];
