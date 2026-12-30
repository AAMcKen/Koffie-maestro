import { isHex } from './colors.js';
// Vragen voor de eigen Claude van de gebruiker, en het inlezen van het antwoord.
const PARAM_LIJST = `maling (maalgraad), sterkte (aroma/bonenhoeveelheid), dosis (gram koffie), opbrengst (gram espresso), volume (ml water per kop), temp (watertemperatuur), preinfusie (voorbevochtiging), druk (bar), zettijd, bloei, capsuletype, vuur (mokapot), startwater (mokapot)`;

export function machinePrompt(hint = '') {
  return `Je helpt mij met mijn koffie-app "Koffie Maestro". Ik stuur je 2 foto's van een koffieapparaat: 1) de voorkant, 2) het typeplaatje (meestal onderop of achter het waterreservoir).${hint ? `\nExtra info van mij: ${hint}` : ''}

Doe dit, zo zuinig mogelijk:
1. Lees eerst de foto's. Merk, model en typenummer staan meestal op het typeplaatje.
2. Zoek alleen online wat niet op de foto's staat: welke instellingen de gebruiker op DIT model zelf kan aanpassen (met bereik, bijvoorbeeld maalgraad 1 tot 13, en of lager fijner is), en hoe vaak ontkalken en reinigen. Zet bij "reinigen_stappen" en "ontkalken_stappen" het reinigings- en ontkalkingsprogramma uit de handleiding van dit model, stap voor stap, één korte handeling per stap. Noem per stap precies welke knop je indrukt (en hoe lang), welk lampje, symbool of welke melding je ziet, hoeveel water en welke tablet of ontkalker, en hoe lang je wacht. Staat het niet in de handleiding, laat die velden dan weg.
3. Begin bij de handleiding of website van de fabrikant. Controleer met één onafhankelijke bron (bijvoorbeeld Consumentenbond, Which?, Stiftung Warentest of een gespecialiseerde koffiesite) alleen als de fabrikant iets onduidelijk laat. Hooguit 3 bronnen; noem ze bij "bronnen".
4. Niet zeker? Zet het in "onzeker_over" en verzin niets. Weet je een veld niet, laat het dan weg.

Je antwoord bestaat uit precies dit, verder niets: de regel "Kopieer dit naar Koffie Maestro:" en daaronder één JSON-blok (\`\`\`json ... \`\`\`). Zet het blok gewoon in je chatbericht, niet in een apart document, bestand of artifact. Ook als een foto ontbreekt of onduidelijk is: geef toch het JSON-blok, vul in wat je weet en zet de rest in "onzeker_over". Geen uitleg, inleiding of samenvatting; die laat de app zelf zien. Tekst in de velden in het Nederlands. Formaat:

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
  "onderhoud": {"ontkalken_weken": 8, "reinigen_weken": 2, "instructies": ["..."], "reinigen_stappen": ["..."], "ontkalken_stappen": ["..."]},
  "bronnen": [{"titel": "", "url": "", "soort": "fabrikant | onafhankelijk"}]
}
\`\`\`

Regels voor "instelbaar": gebruik alleen deze sleutels: ${PARAM_LIJST}. Neem alleen instellingen op die op dit model echt instelbaar zijn. Zet "gemalen_koffie" op true als je al gemalen koffie in deze machine kunt doen (bij een volautomaat: een aparte klep of schacht voor gemalen koffie). Zet "eco_modus" alleen op true als dit model een eco- of energiebesparende stand heeft. Vul "capsule_materiaal" alleen in bij capsulemachines (anders "geen"). Bij "keuze" zet je de opties van laag/mild naar hoog/sterk.`;
}

export function beanPrompt(hint = '') {
  return `Je helpt mij met mijn koffie-app "Koffie Maestro". Ik stuur je 2 foto's van een zak koffiebonen: de voorkant en de achterkant.${hint ? `\nExtra info van mij: ${hint}` : ''}

Doe dit, zo zuinig mogelijk:
1. Lees eerst alles wat op de zak staat: naam, brander, herkomst (land, regio, boerderij), variëteit, verwerking, branding, smaaknotities, keurmerken, gewicht en vooral de BRANDDATUM.
2. Zoek alleen online wat niet op de zak staat en nog niet bekend is. Begin bij de website van de brander; een onafhankelijke bron alleen als dat nodig is. Hooguit 3 bronnen; noem ze bij "bronnen". Staat alles al op de zak, zoek dan niets op.
3. "verpakking" en "zak_kleuren" zijn voor het icoontje in de app; kijk hiervoor alleen naar de foto.
   Verpakking: stazak (plat zakje met dichtgelaste randen, vaak met hersluitstrip), zijvouw (hoog, bol pak met vouwen opzij en een platgeknepen bovenkant, zoals de meeste pakken uit de supermarkt), blokbodem (strak en hoekig als een doosje, met platte bodem en rechte zijkanten), papier (papieren zak met omgevouwen bovenkant), blik of capsuledoos.
   Zak_kleuren: precies 3 hex-kleuren in deze volgorde: 1) de zak zelf, 2) het etiket of het grootste vlak in een andere kleur, 3) een opvallend accent. Geef de echte drukkleur, zonder schaduw, glans of achtergrond, en maak hem niet zelf lichter of pastel. Heeft de zak meer kleuren, kies dan de kleuren waaraan je hem in de winkel herkent.
4. "huismerk_van": alleen invullen als dit een huismerk van een supermarkt is (bijvoorbeeld Bellarom = Lidl); anders weglaten. "weetje": één korte, leuke zin over de herkomst of de boon. "prijs_eur" en "prijs_gewicht_g": de prijs van deze zak (staat hij niet op de zak, kijk dan alleen op de site van de brander of een grote winkel). Vind je alleen een prijsrange of een vergelijkbaar product, neem dan het gemiddelde en zet "prijs_bron": "schatting"; anders "gevonden". Niets gevonden: laat de prijsvelden weg.
5. Staat iets niet op de zak en vind je het niet? Laat het veld gewoon weg en meld het nergens: dat is normaal. "onzeker_over" is alleen voor iets wat je WEL hebt ingevuld maar waar je echt aan twijfelt (bijvoorbeeld een half leesbare datum): hooguit 2 korte punten, meestal een lege lijst. "zekerheid" gaat over welke koffie dit is (naam en brander), niet over hoeveel velden je kon vullen. Verzin niets.
6. "brand_datum" is ALLEEN een datum die expliciet de branddatum is ("gebrand op", "roasted on", "tostado el", "torrefatto il"). Een houdbaarheidsdatum ("THT", "ten minste houdbaar tot", "best before", "vence", "consumir antes de", "da consumarsi entro") hoort bij "tht_datum". Een lotnummer ("lot", "lote", "L:") is nooit een datum.
7. "gemalen" is true bij gemalen koffie ("gemalen", "ground", "molido", "macinato"). "keurmerk" is true bij elk keurmerk; zet daarnaast "rainforest" (Rainforest Alliance of UTZ), "bird_friendly" (Smithsonian Bird Friendly), "demeter", "fair_for_life", "fairtrade_usa" (Fair Trade Certified) en "vierc" (4C) op true als dat keurmerk op de zak staat. "gearomatiseerd" bij toegevoegd aroma, "oploskoffie" bij instant.

Je antwoord bestaat uit precies dit, verder niets: de regel "Kopieer dit naar Koffie Maestro:" en daaronder één JSON-blok (\`\`\`json ... \`\`\`). Zet het blok gewoon in je chatbericht, niet in een apart document, bestand of artifact. Ook als een foto ontbreekt of onduidelijk is: geef toch het JSON-blok, vul in wat je weet en laat de rest weg. Geen uitleg, inleiding of samenvatting; die laat de app zelf zien. Tekst in de velden in het Nederlands. Formaat:

\`\`\`json
{
  "soort": "bonen",
  "naam": "",
  "brander": "",
  "huismerk_van": "",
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
  "demeter": false,
  "fair_for_life": false,
  "fairtrade_usa": false,
  "vierc": false,
  "gearomatiseerd": false,
  "oploskoffie": false,
  "geschikt_voor": ["espresso", "filter"],
  "beschrijving": "",
  "weetje": "",
  "prijs_eur": 12.5,
  "prijs_gewicht_g": 250,
  "prijs_bron": "gevonden | schatting",
  "verpakking": "stazak | zijvouw | blokbodem | papier | blik | capsuledoos",
  "zak_kleuren": ["#rrggbb", "#rrggbb", "#rrggbb"],
  "zekerheid": "hoog | middel | laag",
  "onzeker_over": [],
  "bronnen": [{"titel": "", "url": "", "soort": "brander | onafhankelijk"}]
}
\`\`\``;
}

// Haal het JSON-blok uit een (geplakt) Claude-antwoord. Verdraagt slimme aanhalingstekens en komma's aan het eind.
// Alleen de reinigings- en ontkalkstappen uit de handleiding, voor een apparaat dat al bekend is.
export function handleidingPrompt(d) {
  const naam = [d.merk, d.model].filter(Boolean).join(' ') || 'mijn koffieapparaat';
  return `Je helpt mij met mijn koffie-app "Koffie Maestro". Zoek de handleiding van: ${naam}${d.typenummer ? ` (typenummer ${d.typenummer})` : ''}.

Doe dit, zo zuinig mogelijk:
1. Zoek de officiële handleiding van dit model, bij voorkeur op de site van de fabrikant (pdf). Lukt dat niet, dan een betrouwbare handleidingensite. Hooguit 3 bronnen.
2. Haal er alleen het reinigingsprogramma en het ontkalkingsprogramma uit, stap voor stap, één korte handeling per stap, in het Nederlands.
3. Noem per stap precies: welke knop je indrukt (en hoe lang), welk lampje, symbool of welke melding je ziet of moet afwachten, hoeveel water en welke tablet of ontkalker, en hoe lang je wacht.
4. Verzin niets. Vind je de handleiding niet, of staat een programma er niet in, laat die stappen dan leeg en zet "gevonden" op false.

Je antwoord bestaat uit precies dit, verder niets: de regel "Kopieer dit naar Koffie Maestro:" en daaronder één JSON-blok (\`\`\`json ... \`\`\`). Zet het blok gewoon in je chatbericht, niet in een apart document, bestand of artifact. Formaat:

\`\`\`json
{
  "soort": "handleiding",
  "gevonden": true,
  "reinigen_stappen": ["..."],
  "ontkalken_stappen": ["..."],
  "handleiding": {"titel": "", "url": ""}
}
\`\`\``;
}
export function normalizeHandleiding(j) {
  const arr = v => Array.isArray(v) ? v.map(String).map(x => x.trim()).filter(Boolean) : [];
  const h = j.handleiding && typeof j.handleiding === 'object' ? j.handleiding : {};
  const reinigen_stappen = arr(j.reinigen_stappen), ontkalken_stappen = arr(j.ontkalken_stappen);
  return { gevonden: j.gevonden !== false && (reinigen_stappen.length > 0 || ontkalken_stappen.length > 0), reinigen_stappen, ontkalken_stappen,
    handleiding: h.url || h.titel ? { titel: String(h.titel || 'Handleiding'), url: /^https?:\/\//.test(h.url || '') ? h.url : '' } : null };
}

// Vervolgvraag voor als Claude in gewone tekst antwoordde: in hetzelfde gesprek plakken.
export const FOLLOWUP_PROMPT = 'Zet je antwoord nu in het JSON-formaat uit mijn eerste bericht: alleen de regel "Kopieer dit naar Koffie Maestro:" en daaronder het JSON-blok (```json ... ```), gewoon in de chat en niet in een apart document. Wat je niet weet laat je weg.';

// Merk uit een tekstantwoord halen (voor de bibliotheek als terugvaloptie).
export function guessBrand(text, brands) {
  const t = (text || '').toLowerCase();
  return [...brands].sort((a, b) => b.length - a.length).find(b => b && new RegExp('(^|[^a-z])' + b.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z]|$)').test(t)) || '';
}

export function parseClaudeAnswer(text) {
  if (!text || !text.trim()) throw new Error('Er is nog niets geplakt.');
  let t = text.replace(/[“”„]/g, '"').replace(/[‘’]/g, "'").replace(/ /g, ' ');
  const fence = t.match(/```(?:json)?\s*([\s\S]*?)```/i);
  let body = fence ? fence[1] : null;
  if (!body) {
    const s = t.indexOf('{'), e = t.lastIndexOf('}');
    if (s < 0 || e <= s) { const err = new Error('Claude gaf alleen tekst, zonder gegevensblok.'); err.code = 'nojson'; throw err; }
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
    onderhoud: j.onderhoud && typeof j.onderhoud === 'object' ? { ontkalken_weken: Number(j.onderhoud.ontkalken_weken) || 0, reinigen_weken: Number(j.onderhoud.reinigen_weken) || 0, instructies: Array.isArray(j.onderhoud.instructies) ? j.onderhoud.instructies.map(String) : [], ...(Array.isArray(j.onderhoud.reinigen_stappen) && j.onderhoud.reinigen_stappen.length ? { reinigen_stappen: j.onderhoud.reinigen_stappen.map(String) } : {}), ...(Array.isArray(j.onderhoud.ontkalken_stappen) && j.onderhoud.ontkalken_stappen.length ? { ontkalken_stappen: j.onderhoud.ontkalken_stappen.map(String) } : {}) } : null,
    ...(() => { const pr = parseFloat(String(j.prijs_eur ?? '').replace(',', '.')); const ok = isFinite(pr) && pr > 0; return { prijs: ok ? Math.round(pr * 100) / 100 : null, prijs_gewicht_g: ok ? Number(j.prijs_gewicht_g) || Number(j.gewicht_g) || null : null, prijs_bron: ok ? (j.prijs_bron === 'schatting' ? 'schatting' : 'gevonden') : '' }; })(),
    zekerheid: j.zekerheid || '', onzeker_over: Array.isArray(j.onzeker_over) ? j.onzeker_over.map(String) : [],
    bronnen: Array.isArray(j.bronnen) ? j.bronnen.filter(b => b && (b.url || b.titel)).map(b => ({ titel: String(b.titel || b.url), url: /^https?:\/\//.test(b.url || '') ? b.url : '', soort: b.soort || '' })) : [],
  };
}

// Claude noemt soms ook alles wat niet op de zak staat. Dat is geen twijfel: die velden staan leeg onder "Niet gevonden".
// Een aanname over iets wat wel is ingevuld blijft wel staan.
const ONTBREEKT = /\b(niet|geen|ontbre\w+|onbekend)\b/i;
const AANNAME = /aangenomen|aanname|geschat|schatting|afgeleid|waarschijnlijk|vermoed|mogelijk|lijkt|half|deels|moeilijk|slecht leesbaar|zeker|onduidelijk|twijfel/i;
export const echteTwijfel = lijst => lijst.filter(t => t.trim() && !(ONTBREEKT.test(t) && !AANNAME.test(t))).slice(0, 3);

export function normalizeBean(j) {
  const bool = v => v === true || v === 'true' || v === 'ja';
  const isDate = v => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v);
  const tht = isDate(j.tht_datum) ? j.tht_datum : '';
  // Een branddatum in de toekomst of gelijk aan de houdbaarheidsdatum is vrijwel zeker verkeerd gelezen.
  let date = isDate(j.brand_datum) ? j.brand_datum : '';
  if (date && (date === tht || new Date(date) > new Date(Date.now() + 864e5))) date = '';
  return {
    winkel: j.huismerk_van ? String(j.huismerk_van) : '',
    naam: j.naam || '', brander: j.brander || '', brander_land: j.brander_land || '', land: j.land || '', regio: j.regio || '', boerderij: j.boerderij || '',
    zak_kleuren: Array.isArray(j.zak_kleuren) ? j.zak_kleuren.filter(isHex).map(h => h.trim().toLowerCase()).slice(0, 3) : [],
    varieteit: j.varieteit || j['variëteit'] || '', proces: j.proces || '', branding: ['licht', 'medium', 'donker', 'zeer donker'].includes(j.branding) ? j.branding : '',
    brand_datum: date, tht_datum: tht, gemalen: bool(j.gemalen), gewicht_g: Number(j.gewicht_g) || null, smaaknotities: Array.isArray(j.smaaknotities) ? j.smaaknotities.map(String) : [],
    arabica_procent: isFinite(j.arabica_procent) && j.arabica_procent !== null ? Number(j.arabica_procent) : null,
    robusta: bool(j.robusta) || (isFinite(j.arabica_procent) && j.arabica_procent !== null && Number(j.arabica_procent) < 100),
    single_origin: bool(j.single_origin), fairtrade: bool(j.fairtrade), biologisch: bool(j.biologisch), cafeinevrij: bool(j.cafeinevrij), keurmerk: bool(j.keurmerk) || bool(j.fairtrade) || bool(j.biologisch) || bool(j.rainforest) || bool(j.bird_friendly) || bool(j.vierc) || bool(j.demeter) || bool(j.fair_for_life) || bool(j.fairtrade_usa), rainforest: bool(j.rainforest), birdfriendly: bool(j.bird_friendly), vierc: bool(j.vierc), demeter: bool(j.demeter), fairforlife: bool(j.fair_for_life), fairtradeusa: bool(j.fairtrade_usa), gearomatiseerd: bool(j.gearomatiseerd), oploskoffie: bool(j.oploskoffie),
    geschikt_voor: Array.isArray(j.geschikt_voor) ? j.geschikt_voor.map(String) : [], beschrijving: j.beschrijving || '', weetje: j.weetje || '',
    verpakking: ({ zak: 'stazak', blok: 'blokbodem', rol: 'papier', doos: 'capsuledoos' })[j.verpakking] || (['stazak', 'zijvouw', 'blokbodem', 'papier', 'blik', 'capsuledoos'].includes(j.verpakking) ? j.verpakking : ''),
    ...(() => { const pr = parseFloat(String(j.prijs_eur ?? '').replace(',', '.')); const ok = isFinite(pr) && pr > 0; return { prijs: ok ? Math.round(pr * 100) / 100 : null, prijs_gewicht_g: ok ? Number(j.prijs_gewicht_g) || Number(j.gewicht_g) || null : null, prijs_bron: ok ? (j.prijs_bron === 'schatting' ? 'schatting' : 'gevonden') : '' }; })(),
    zekerheid: j.zekerheid || '', onzeker_over: Array.isArray(j.onzeker_over) ? echteTwijfel(j.onzeker_over.map(String)) : [],
    bronnen: Array.isArray(j.bronnen) ? j.bronnen.filter(b => b && (b.url || b.titel)).map(b => ({ titel: String(b.titel || b.url), url: /^https?:\/\//.test(b.url || '') ? b.url : '', soort: b.soort || '' })) : [],
  };
}
