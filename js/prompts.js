// Vragen voor de eigen Claude van de gebruiker, en het inlezen van het antwoord.
const PARAM_LIJST = `maling (maalgraad), sterkte (aroma/bonenhoeveelheid), dosis (gram koffie), opbrengst (gram espresso), volume (ml water per kop), temp (watertemperatuur), preinfusie (voorbevochtiging), druk (bar), zettijd, bloei, capsuletype, vuur (mokapot), startwater (mokapot)`;

export function machinePrompt(hint = '') {
  return `Je helpt mij met mijn koffie-app "Koffie Maestro". Ik stuur je 2 foto's van een koffieapparaat: 1) de voorkant, 2) het typeplaatje (meestal onderop of achter het waterreservoir).${hint ? `\nExtra info van mij: ${hint}` : ''}

Doe dit:
1. Herken merk, model en typenummer. Lees het typeplaatje zo nauwkeurig mogelijk.
2. Zoek op welke instellingen de gebruiker op DIT model zelf kan aanpassen, met het bereik (bijvoorbeeld maalgraad 1 tot 13, en of een lager getal fijner is).
3. Gebruik zoveel mogelijk betrouwbare bronnen: de handleiding of website van de fabrikant EN onafhankelijke reviews of tests (bijvoorbeeld Consumentenbond, Which?, Stiftung Warentest, gespecialiseerde koffiesites). Noem ze bij "bronnen".
4. Zoek op hoe vaak ontkalken en reinigen wordt aangeraden, met korte instructies uit de handleiding.
5. Ben je ergens niet zeker van? Zet het in "onzeker_over" en verzin niets. Gebruik null als je iets niet weet.

Antwoord in het Nederlands, met eerst één korte zin en daarna PRECIES één JSON-blok in dit formaat (\`\`\`json ... \`\`\`):

\`\`\`json
{
  "soort": "apparaat",
  "categorie": "machine | molen | opschuimer",
  "merk": "",
  "model": "",
  "typenummer": "",
  "type": "volautomaat | piston | capsule | pad | filter | moka | frenchpress | pourover | aeropress | coldbrew | cezve | molen | opschuimer",
  "zekerheid": "hoog | middel | laag",
  "onzeker_over": [],
  "instelbaar": [
    {"sleutel": "maling", "label": "Maalgraad", "soort": "bereik", "min": 1, "max": 13, "stap": 1, "fijner": "lager", "standaard": 7, "eenheid": "", "uitleg": "Waar de knop zit en hoe je hem verstelt"},
    {"sleutel": "temp", "label": "Temperatuur", "soort": "keuze", "opties": ["laag", "middel", "hoog"], "standaard": "middel", "uitleg": ""}
  ],
  "melksysteem": "geen | stoompijp | karaf | automatisch | opschuimer",
  "automatisch_uit": true,
  "gemalen_koffie": false,
  "eco_modus": false,
  "capsule_materiaal": "aluminium | plastic | papier | geen",
  "tekening": {"vorm": "smal | compact | breed | vertuo", "bediening": "scherm | touch | knoppen | draaiknop", "bonenbak": false, "manometer": false, "stijl": ""},
  "onderhoud": {"ontkalken_weken": 8, "reinigen_weken": 2, "instructies": ["..."]},
  "bronnen": [{"titel": "", "url": "", "soort": "fabrikant | onafhankelijk"}]
}
\`\`\`

Regels voor "instelbaar": gebruik alleen deze sleutels: ${PARAM_LIJST}. Neem alleen instellingen op die op dit model echt instelbaar zijn. Zet "gemalen_koffie" op true als je al gemalen koffie in deze machine kunt doen (bij een volautomaat: een aparte klep of schacht voor gemalen koffie). Zet "eco_modus" alleen op true als dit model een eco- of energiebesparende stand heeft. Vul "capsule_materiaal" alleen in bij capsulemachines (anders "geen"). Bij "keuze" zet je de opties van laag/mild naar hoog/sterk.`;
}

export function beanPrompt(hint = '') {
  return `Je helpt mij met mijn koffie-app "Koffie Maestro". Ik stuur je 2 foto's van een zak koffiebonen: de voorkant en de achterkant.${hint ? `\nExtra info van mij: ${hint}` : ''}

Doe dit:
1. Lees alles wat op de zak staat: naam, brander, land en regio van herkomst, boerderij of coöperatie, variëteit, verwerking (bijvoorbeeld washed/natural), brandingsgraad, smaaknotities, keurmerken (Fairtrade, biologisch, Rainforest Alliance), gewicht en vooral de BRANDDATUM.
2. Zoek aanvullende informatie op bij betrouwbare bronnen: de website van de brander EN onafhankelijke bronnen (reviews, koffiedatabases). Noem ze bij "bronnen".
3. Kijk naar de vorm van de verpakking: stazak (zak die rechtop staat, onderaan breder), blokbodem (rechthoekige zak met platte bodem), papier (papieren zak met ventiel en omgevouwen bovenkant), blik, of capsuledoos (doos met capsules of pads). Vul \"verpakking\" in.
4. Schrijf een kort, leuk weetje over de herkomst of de boon.
5. Ben je ergens niet zeker van of staat het niet op de zak? Gebruik null en zet het in "onzeker_over". Verzin niets. Staat er geen branddatum op? Zet "brand_datum": null. LET OP: "brand_datum" is ALLEEN een datum die expliciet de branddatum is (bijvoorbeeld "gebrand op", "roasted on", "tostado el", "torrefatto il"). Een houdbaarheidsdatum ("THT", "ten minste houdbaar tot", "best before", "vence", "consumir antes de", "da consumarsi entro") zet je bij "tht_datum". Een lotnummer ("lot", "lote", "L:") is nooit een datum.
7. "gemalen" is true als het gemalen koffie is (bijvoorbeeld "gemalen", "ground", "molido", "macinato"), false bij hele bonen.
6. "keurmerk" is true bij elk keurmerk (Fairtrade, biologisch, Rainforest Alliance enz.). Zet daarnaast "rainforest" (Rainforest Alliance of UTZ), "bird_friendly" (Smithsonian Bird Friendly) en "vierc" (4C) op true als dat keurmerk op de zak staat. "gearomatiseerd" is true bij toegevoegd aroma (zoals vanille of hazelnoot). "oploskoffie" is true bij oploskoffie (instant).

Antwoord in het Nederlands, met eerst één korte zin en daarna PRECIES één JSON-blok (\`\`\`json ... \`\`\`):

\`\`\`json
{
  "soort": "bonen",
  "naam": "",
  "brander": "",
  "brander_land": "",
  "land": "",
  "regio": "",
  "boerderij": "",
  "varieteit": "",
  "proces": "",
  "branding": "licht | medium | donker | zeer donker",
  "brand_datum": "JJJJ-MM-DD of null",
  "tht_datum": "JJJJ-MM-DD of null",
  "gemalen": false,
  "gewicht_g": 250,
  "smaaknotities": [],
  "arabica_procent": 100,
  "robusta": false,
  "single_origin": true,
  "fairtrade": false,
  "biologisch": false,
  "cafeinevrij": false,
  "keurmerk": false,
  "rainforest": false,
  "bird_friendly": false,
  "vierc": false,
  "gearomatiseerd": false,
  "oploskoffie": false,
  "geschikt_voor": ["espresso", "filter"],
  "beschrijving": "",
  "weetje": "",
  "verpakking": "stazak | blokbodem | papier | blik | capsuledoos",
  "zekerheid": "hoog | middel | laag",
  "onzeker_over": [],
  "bronnen": [{"titel": "", "url": "", "soort": "brander | onafhankelijk"}]
}
\`\`\``;
}

// Haal het JSON-blok uit een (geplakt) Claude-antwoord. Verdraagt slimme aanhalingstekens en komma's aan het eind.
export function parseClaudeAnswer(text) {
  if (!text || !text.trim()) throw new Error('Er is nog niets geplakt.');
  let t = text.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/ /g, ' ');
  const fence = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  let body = fence ? fence[1] : null;
  if (!body) {
    const s = t.indexOf('{'), e = t.lastIndexOf('}');
    if (s < 0 || e <= s) throw new Error('Ik vind geen gegevensblok (JSON) in de tekst. Kopieer het hele antwoord van Claude.');
    body = t.slice(s, e + 1);
  }
  body = body.replace(/,\s*([}\]])/g, '$1').replace(/:\s*(?:null|"null")\b/g, ': null');
  try { return JSON.parse(body); }
  catch { throw new Error('Het gegevensblok is niet compleet. Kopieer het hele antwoord, inclusief het laatste }-teken.'); }
}

export function normalizeMachine(j) {
  const allowed = ['maling', 'sterkte', 'dosis', 'opbrengst', 'volume', 'temp', 'preinfusie', 'druk', 'zettijd', 'bloei', 'capsuletype', 'vuur', 'startwater'];
  const types = ['volautomaat', 'piston', 'capsule', 'pad', 'filter', 'moka', 'frenchpress', 'pourover', 'aeropress', 'coldbrew', 'cezve', 'molen', 'opschuimer'];
  const params = {};
  for (const p of Array.isArray(j.instelbaar) ? j.instelbaar : []) {
    if (!p || !allowed.includes(p.sleutel)) continue;
    if (p.soort === 'keuze' && Array.isArray(p.opties) && p.opties.length > 1) params[p.sleutel] = { soort: 'keuze', opties: p.opties.map(String), standaard: p.standaard != null ? String(p.standaard) : p.opties[0], label: p.label || undefined, uitleg: p.uitleg || '', fijner: p.fijner };
    else if (isFinite(p.min) && isFinite(p.max) && Number(p.max) > Number(p.min)) params[p.sleutel] = { soort: 'bereik', min: Number(p.min), max: Number(p.max), stap: Number(p.stap) > 0 ? Number(p.stap) : 1, standaard: isFinite(p.standaard) ? Number(p.standaard) : Number(p.min), eenheid: p.eenheid || '', fijner: p.fijner === 'hoger' ? 'hoger' : 'lager', label: p.label || undefined, uitleg: p.uitleg || '' };
  }
  const type = types.includes(j.type) ? j.type : (j.categorie === 'molen' ? 'molen' : j.categorie === 'opschuimer' ? 'opschuimer' : 'volautomaat');
  const tk = j.tekening || {};
  return {
    merk: j.merk || '', model: j.model || '', typenummer: j.typenummer || '', type,
    params, melksysteem: j.melksysteem || 'geen', automatisch_uit: j.automatisch_uit ?? null, eco_modus: j.eco_modus === true, gemalen_koffie: typeof j.gemalen_koffie === 'boolean' ? j.gemalen_koffie : null, capsule_materiaal: ['aluminium', 'plastic', 'papier'].includes(j.capsule_materiaal) ? j.capsule_materiaal : null,
    look: { vorm: tk.vorm || '', bediening: tk.bediening || '', bonenbak: !!tk.bonenbak, manometer: tk.manometer, stijl: tk.stijl || '', melk: ['karaf', 'stoompijp', 'automatisch'].includes(j.melksysteem) ? j.melksysteem : undefined },
    onderhoud: j.onderhoud && typeof j.onderhoud === 'object' ? { ontkalken_weken: Number(j.onderhoud.ontkalken_weken) || 0, reinigen_weken: Number(j.onderhoud.reinigen_weken) || 0, instructies: Array.isArray(j.onderhoud.instructies) ? j.onderhoud.instructies.map(String) : [] } : null,
    zekerheid: j.zekerheid || '', onzeker_over: Array.isArray(j.onzeker_over) ? j.onzeker_over.map(String) : [],
    bronnen: Array.isArray(j.bronnen) ? j.bronnen.filter(b => b && (b.url || b.titel)).map(b => ({ titel: String(b.titel || b.url), url: /^https?:\/\//.test(b.url || '') ? b.url : '', soort: b.soort || '' })) : [],
  };
}

export function normalizeBean(j) {
  const bool = v => v === true || v === 'true' || v === 'ja';
  const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const tht = isDate(j.tht_datum) ? j.tht_datum : '';
  // Een branddatum in de toekomst of gelijk aan de houdbaarheidsdatum is vrijwel zeker verkeerd gelezen.
  let date = isDate(j.brand_datum) ? j.brand_datum : '';
  if (date && (date === tht || new Date(date) > new Date(Date.now() + 864e5))) date = '';
  return {
    naam: j.naam || '', brander: j.brander || '', brander_land: j.brander_land || '', land: j.land || '', regio: j.regio || '', boerderij: j.boerderij || '',
    varieteit: j.varieteit || j['variëteit'] || '', proces: j.proces || '', branding: ['licht', 'medium', 'donker', 'zeer donker'].includes(j.branding) ? j.branding : '',
    brand_datum: date, tht_datum: tht, gemalen: bool(j.gemalen), gewicht_g: Number(j.gewicht_g) || null, smaaknotities: Array.isArray(j.smaaknotities) ? j.smaaknotities.map(String) : [],
    arabica_procent: isFinite(j.arabica_procent) && j.arabica_procent !== null ? Number(j.arabica_procent) : null,
    robusta: bool(j.robusta) || (isFinite(j.arabica_procent) && j.arabica_procent !== null && Number(j.arabica_procent) < 100),
    single_origin: bool(j.single_origin), fairtrade: bool(j.fairtrade), biologisch: bool(j.biologisch), cafeinevrij: bool(j.cafeinevrij), keurmerk: bool(j.keurmerk) || bool(j.fairtrade) || bool(j.biologisch) || bool(j.rainforest) || bool(j.bird_friendly) || bool(j.vierc), rainforest: bool(j.rainforest), birdfriendly: bool(j.bird_friendly), vierc: bool(j.vierc), gearomatiseerd: bool(j.gearomatiseerd), oploskoffie: bool(j.oploskoffie),
    geschikt_voor: Array.isArray(j.geschikt_voor) ? j.geschikt_voor.map(String) : [], beschrijving: j.beschrijving || '', weetje: j.weetje || '',
    verpakking: ({ zak: 'stazak', blok: 'blokbodem', rol: 'papier', doos: 'capsuledoos' })[j.verpakking] || (['stazak', 'blokbodem', 'papier', 'blik', 'capsuledoos'].includes(j.verpakking) ? j.verpakking : ''),
    zekerheid: j.zekerheid || '', onzeker_over: Array.isArray(j.onzeker_over) ? j.onzeker_over.map(String) : [],
    bronnen: Array.isArray(j.bronnen) ? j.bronnen.filter(b => b && (b.url || b.titel)).map(b => ({ titel: String(b.titel || b.url), url: /^https?:\/\//.test(b.url || '') ? b.url : '', soort: b.soort || '' })) : [],
  };
}
