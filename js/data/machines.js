// Instelbare parameters en machinebibliotheek.
// De bibliotheekwaarden zijn INDICATIEF (algemene kenmerken per model). De scan via Claude geeft de exacte gegevens.

export const PARAMS = {
  maling: { label: 'Maalgraad', icon: 'maling', uitleg: 'Hoe fijn de bonen gemalen worden.' },
  sterkte: { label: 'Koffiesterkte', icon: 'sterkte', uitleg: 'Hoeveel bonen de machine per kopje maalt.' },
  dosis: { label: 'Dosis', icon: 'dosis', eenheid: 'g', uitleg: 'Gram gemalen koffie.' },
  opbrengst: { label: 'Opbrengst in kopje', icon: 'opbrengst', eenheid: 'g', uitleg: 'Gram espresso in je kopje (weeg het kopje).' },
  volume: { label: 'Hoeveelheid water', icon: 'volume', eenheid: 'ml', uitleg: 'Hoeveel water er per kopje doorheen gaat.' },
  temp: { label: 'Watertemperatuur', icon: 'temp', uitleg: 'Heter water haalt meer smaak uit de koffie.' },
  preinfusie: { label: 'Voorbevochtiging', icon: 'preinfusie', uitleg: 'De koffie eerst kort nat maken, voor het eigenlijke zetten.' },
  druk: { label: 'Druk', icon: 'druk', eenheid: 'bar', uitleg: 'Pompdruk tijdens het zetten.' },
  zettijd: { label: 'Zettijd', icon: 'zettijd', uitleg: 'Hoe lang koffie en water contact hebben.' },
  bloei: { label: 'Bloei (blooming)', icon: 'bloei', eenheid: 's', uitleg: 'Eerst een klein beetje water, even wachten, dan verder schenken.' },
  capsuletype: { label: 'Soort capsule', icon: 'capsuletype', uitleg: 'Mildere of intensere capsules.' },
  vuur: { label: 'Vuurstand', icon: 'temp', uitleg: 'Hoe hard het fornuis staat.' },
  startwater: { label: 'Water in het potje', icon: 'volume', uitleg: 'Koud of al heet water in het onderste deel.' },
};

const R = (min, max, stap, standaard, eenheid = '', extra = {}) => ({ soort: 'bereik', min, max, stap, standaard, eenheid, ...extra });
const K = (opties, standaard, extra = {}) => ({ soort: 'keuze', opties, standaard: standaard ?? opties[Math.floor(opties.length / 2)], ...extra });

export const TYPE_DEFAULTS = {
  volautomaat: { maling: R(1, 5, 1, 3, '', { fijner: 'lager' }), sterkte: K(['mild', 'normaal', 'sterk']), volume: R(20, 250, 5, 40, 'ml'), temp: K(['laag', 'middel', 'hoog']) },
  piston: { dosis: R(7, 22, 0.5, 18, 'g'), opbrengst: R(14, 60, 1, 36, 'g') },
  capsule: { volume: R(15, 150, 5, 40, 'ml'), capsuletype: K(['mild', 'gemiddeld', 'intens']) },
  pad: { volume: K(['klein kopje', 'groot kopje']), capsuletype: K(['mild', 'normaal', 'sterk'], 'normaal', { label: 'Soort pad' }) },
  filter: { dosis: R(10, 90, 1, 60, 'g'), volume: R(250, 1500, 50, 1000, 'ml') },
  moka: { vuur: K(['laag', 'middel', 'hoog'], 'middel'), startwater: K(['koud', 'heet'], 'heet') },
  frenchpress: { dosis: R(10, 70, 1, 30, 'g'), volume: R(200, 1000, 50, 500, 'ml'), zettijd: R(2, 8, 0.5, 4, 'min'), temp: R(85, 100, 1, 94, '°C') },
  pourover: { dosis: R(10, 40, 0.5, 15, 'g'), volume: R(150, 600, 10, 250, 'ml'), temp: R(85, 100, 1, 94, '°C'), bloei: R(0, 60, 15, 30, 's') },
  aeropress: { dosis: R(10, 22, 0.5, 15, 'g'), volume: R(100, 250, 10, 200, 'ml'), zettijd: R(30, 240, 15, 90, 's'), temp: R(75, 100, 1, 90, '°C') },
  coldbrew: { dosis: R(40, 200, 5, 100, 'g'), volume: R(400, 2000, 100, 1000, 'ml'), zettijd: R(8, 24, 1, 16, 'uur') },
  cezve: { dosis: R(5, 14, 0.5, 7, 'g'), volume: R(50, 200, 10, 70, 'ml'), vuur: K(['laag', 'middel', 'hoog'], 'laag') },
  molen: { maling: R(1, 40, 1, 15, '', { fijner: 'lager' }) },
  opschuimer: {},
};
// Typen waarbij de maalgraad van een aparte molen komt (als de machine zelf geen molen heeft).
export const NEEDS_GRINDER = ['piston', 'filter', 'moka', 'frenchpress', 'pourover', 'aeropress', 'coldbrew', 'cezve'];
export const GROUNDS_TYPES = ['volautomaat', 'piston', 'filter', 'moka', 'frenchpress', 'pourover', 'aeropress', 'coldbrew', 'cezve'];
export const AUTOMATIC_TYPES = ['volautomaat', 'capsule', 'pad'];

// [merk, model, type, look, param-overschrijvingen, extra]
const V = 'volautomaat', P = 'piston';
const raw = [
  ['Siemens', 'Surpresso Compact', V, { vorm: 'compact', bediening: 'draaiknop', melk: 'stoompijp' }, { maling: R(1, 5, 1, 3, '', { fijner: 'lager', uitleg: 'Draaiknop bij de bonenbak; alleen verstellen terwijl de molen draait.' }), sterkte: K(['mild', 'normaal', 'sterk']) }],
  ['Siemens', 'EQ.300', V, { vorm: 'smal', bediening: 'knoppen', melk: 'stoompijp' }, { maling: R(1, 3, 1, 2, '', { fijner: 'lager' }), sterkte: K(['mild', 'normaal', 'sterk']) }],
  ['Siemens', 'EQ.500', V, { vorm: 'smal', bediening: 'scherm', melk: 'automatisch' }, { maling: R(1, 5, 1, 3, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk']) }],
  ['Siemens', 'EQ.6 plus', V, { vorm: 'breed', bediening: 'scherm', melk: 'automatisch' }, { maling: R(1, 5, 1, 3, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk']), temp: K(['normaal', 'hoog', 'max'], 'hoog') }],
  ['Siemens', 'EQ.700', V, { vorm: 'breed', bediening: 'touch', melk: 'automatisch' }, { maling: R(1, 6, 1, 3, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk', 'extra sterk']), temp: K(['normaal', 'hoog', 'max'], 'hoog') }],
  ['Bosch', 'VeroCup 100', V, { vorm: 'smal', bediening: 'knoppen', melk: 'stoompijp' }, { maling: R(1, 3, 1, 2, '', { fijner: 'lager' }) }],
  ['Philips', '2200 LatteGo', V, { vorm: 'smal', bediening: 'touch', melk: 'karaf' }, { maling: R(1, 12, 1, 6, '', { fijner: 'lager' }), sterkte: K(['mild', 'normaal', 'sterk']) }],
  ['Philips', '3200 LatteGo', V, { vorm: 'smal', bediening: 'touch', melk: 'karaf' }, { maling: R(1, 12, 1, 6, '', { fijner: 'lager' }), sterkte: K(['mild', 'normaal', 'sterk']) }],
  ['Philips', '5400 LatteGo', V, { vorm: 'breed', bediening: 'scherm', melk: 'karaf' }, { maling: R(1, 12, 1, 6, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk']), temp: K(['laag', 'middel', 'hoog']) }],
  ["De'Longhi", 'Magnifica S', V, { vorm: 'breed', bediening: 'draaiknop', melk: 'stoompijp' }, { maling: R(1, 13, 1, 7, '', { fijner: 'lager' }), sterkte: K(['extra mild', 'mild', 'normaal', 'sterk', 'extra sterk']), temp: K(['laag', 'middel', 'hoog', 'zeer hoog'], 'hoog') }],
  ["De'Longhi", 'Magnifica Evo', V, { vorm: 'breed', bediening: 'touch', melk: 'karaf' }, { maling: R(1, 13, 1, 7, '', { fijner: 'lager' }), sterkte: K(['extra mild', 'mild', 'normaal', 'sterk', 'extra sterk']), temp: K(['laag', 'middel', 'hoog', 'zeer hoog'], 'hoog') }],
  ["De'Longhi", 'Dinamica Plus', V, { vorm: 'breed', bediening: 'scherm', melk: 'karaf' }, { maling: R(1, 7, 1, 4, '', { fijner: 'lager' }), sterkte: K(['extra mild', 'mild', 'normaal', 'sterk', 'extra sterk']), temp: K(['laag', 'middel', 'hoog', 'zeer hoog'], 'hoog') }],
  ["De'Longhi", 'Eletta Explore', V, { vorm: 'breed', bediening: 'scherm', melk: 'karaf' }, { maling: R(1, 7, 1, 4, '', { fijner: 'lager' }), sterkte: K(['extra mild', 'mild', 'normaal', 'sterk', 'extra sterk']), temp: K(['laag', 'middel', 'hoog', 'zeer hoog'], 'hoog') }],
  ["De'Longhi", 'Rivelia', V, { vorm: 'breed', bediening: 'scherm', melk: 'karaf' }, { maling: R(1, 7, 1, 4, '', { fijner: 'lager' }), sterkte: K(['extra mild', 'mild', 'normaal', 'sterk', 'extra sterk']), temp: K(['laag', 'middel', 'hoog'], 'hoog') }],
  ['Jura', 'E6', V, { vorm: 'smal', bediening: 'scherm', melk: 'automatisch' }, { maling: R(1, 6, 1, 3, '', { fijner: 'lager' }), sterkte: K(['mild', 'normaal', 'sterk']), temp: K(['normaal', 'hoog']) }],
  ['Jura', 'E8', V, { vorm: 'smal', bediening: 'scherm', melk: 'automatisch' }, { maling: R(1, 6, 1, 3, '', { fijner: 'lager' }), sterkte: K(['1', '2', '3', '4', '5', '6', '7', '8'], '5'), temp: K(['normaal', 'hoog']) }],
  ['Jura', 'ENA 8', V, { vorm: 'smal', bediening: 'touch', melk: 'automatisch' }, { maling: R(1, 6, 1, 3, '', { fijner: 'lager' }), sterkte: K(['mild', 'normaal', 'sterk']), temp: K(['normaal', 'hoog']) }],
  ['Jura', 'S8', V, { vorm: 'breed', bediening: 'touch', melk: 'automatisch' }, { maling: R(1, 6, 1, 3, '', { fijner: 'lager' }), sterkte: K(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], '6'), temp: K(['laag', 'normaal', 'hoog'], 'normaal') }],
  ['Jura', 'Z10', V, { vorm: 'breed', bediening: 'touch', melk: 'automatisch' }, { maling: R(1, 8, 1, 4, '', { fijner: 'lager' }), sterkte: K(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], '6'), temp: K(['laag', 'normaal', 'hoog'], 'normaal') }],
  ['Melitta', 'Caffeo Solo', V, { vorm: 'smal', bediening: 'knoppen' }, { maling: R(1, 3, 1, 2, '', { fijner: 'lager' }), sterkte: K(['mild', 'normaal', 'sterk']), temp: K(['laag', 'middel', 'hoog']) }],
  ['Melitta', 'Purista', V, { vorm: 'smal', bediening: 'scherm' }, { maling: R(1, 3, 1, 2, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk']), temp: K(['laag', 'middel', 'hoog']) }],
  ['Melitta', 'Barista TS Smart', V, { vorm: 'breed', bediening: 'scherm', melk: 'automatisch' }, { maling: R(1, 3, 1, 2, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk']), temp: K(['laag', 'middel', 'hoog']) }],
  ['Krups', 'Evidence', V, { vorm: 'breed', bediening: 'scherm', melk: 'automatisch' }, { maling: R(1, 3, 1, 2, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk']), temp: K(['laag', 'middel', 'hoog']) }],
  ['Saeco', 'Xelsis', V, { vorm: 'breed', bediening: 'touch', melk: 'karaf' }, { maling: R(1, 12, 1, 6, '', { fijner: 'lager' }), sterkte: K(['zeer mild', 'mild', 'normaal', 'sterk', 'zeer sterk']), temp: K(['laag', 'middel', 'hoog']) }],
  // Pistonmachines
  ['Sage', 'Barista Express', P, { bonenbak: true, manometer: true, melk: 'stoompijp' }, { maling: R(1, 16, 1, 8, '', { fijner: 'lager' }), temp: R(86, 96, 1, 93, '°C'), preinfusie: K(['uit', 'kort', 'lang'], 'kort') }],
  ['Sage', 'Barista Express Impress', P, { bonenbak: true, manometer: true, melk: 'stoompijp' }, { maling: R(1, 25, 1, 12, '', { fijner: 'lager' }), temp: R(86, 96, 1, 93, '°C'), preinfusie: K(['uit', 'kort', 'lang'], 'kort') }],
  ['Sage', 'Barista Pro', P, { bonenbak: true, manometer: false, bediening: 'scherm', melk: 'stoompijp' }, { maling: R(1, 30, 1, 15, '', { fijner: 'lager' }), temp: R(88, 96, 1, 93, '°C'), preinfusie: R(0, 15, 1, 7, 's') }],
  ['Sage', 'Bambino Plus', P, { vorm: 'smal', manometer: false, melk: 'stoompijp' }, {}],
  ['Sage', 'Dual Boiler', P, { vorm: 'breed', manometer: true, bediening: 'scherm', melk: 'stoompijp' }, { temp: R(86, 96, 1, 93, '°C'), preinfusie: R(0, 15, 1, 7, 's'), druk: R(6, 10, 0.5, 9, 'bar', { uitleg: 'Instelbaar via de overdrukklep (OPV).' }) }],
  ['Sage', 'Oracle Touch', P, { vorm: 'breed', bonenbak: true, bediening: 'touch', melk: 'stoompijp' }, { maling: R(1, 45, 1, 20, '', { fijner: 'lager' }), temp: R(86, 96, 1, 93, '°C'), preinfusie: R(0, 15, 1, 7, 's') }],
  ['Gaggia', 'Classic Evo Pro', P, { manometer: false, bediening: 'knoppen', melk: 'stoompijp' }, {}],
  ['Rancilio', 'Silvia', P, { manometer: false, bediening: 'knoppen', melk: 'stoompijp' }, {}],
  ['Lelit', 'Mara X', P, { manometer: true, melk: 'stoompijp' }, { temp: K(['laag', 'middel', 'hoog'], 'middel') }],
  ['Lelit', 'Bianca', P, { vorm: 'breed', manometer: true, melk: 'stoompijp' }, { temp: R(88, 96, 0.5, 93, '°C'), preinfusie: R(0, 10, 1, 5, 's'), druk: R(3, 10, 0.5, 9, 'bar', { uitleg: 'Met de flowpaddle op de zetgroep.' }) }],
  ['Profitec', 'GO', P, { vorm: 'smal', manometer: true, melk: 'stoompijp' }, { temp: R(88, 96, 1, 93, '°C') }],
  ['Rocket', 'Appartamento', P, { manometer: true, melk: 'stoompijp' }, {}],
  ['La Marzocco', 'Linea Micra', P, { manometer: true, melk: 'stoompijp' }, { temp: R(88, 96, 0.5, 93, '°C'), preinfusie: R(0, 10, 1, 4, 's') }],
  ['La Marzocco', 'Linea Mini', P, { vorm: 'breed', manometer: true, melk: 'stoompijp' }, { temp: R(88, 96, 0.5, 93, '°C'), preinfusie: R(0, 10, 1, 4, 's') }],
  ['Decent', 'DE1', P, { vorm: 'smal', bediening: 'scherm', manometer: false, melk: 'stoompijp' }, { temp: R(85, 98, 0.5, 92, '°C'), preinfusie: R(0, 20, 1, 8, 's'), druk: R(3, 11, 0.5, 9, 'bar') }],
  ["De'Longhi", 'Dedica', P, { vorm: 'smal', bediening: 'knoppen', manometer: false, melk: 'stoompijp' }, { temp: K(['laag', 'middel', 'hoog'], 'middel') }],
  ["De'Longhi", 'La Specialista Arte', P, { bonenbak: true, manometer: true, melk: 'stoompijp' }, { maling: R(1, 8, 1, 4, '', { fijner: 'lager' }), temp: K(['laag', 'middel', 'hoog'], 'middel') }],
  ['Smeg', 'ECF01', P, { vorm: 'smal', bediening: 'draaiknop', manometer: false, melk: 'stoompijp' }, { temp: K(['laag', 'middel', 'hoog'], 'middel') }],
  ['Ascaso', 'Dream', P, { manometer: true, melk: 'stoompijp' }, {}],
  // Capsules en pads
  ['Nespresso', 'Essenza Mini', 'capsule', { vorm: 'smal', bediening: 'knoppen' }, {}],
  ['Nespresso', 'Inissia', 'capsule', { bediening: 'knoppen' }, {}],
  ['Nespresso', 'CitiZ', 'capsule', { bediening: 'knoppen' }, {}],
  ['Nespresso', 'Vertuo Next', 'capsule', { vorm: 'vertuo', bediening: 'knoppen' }, { volume: K(['espresso', 'double espresso', 'gran lungo', 'mug'], 'espresso', { uitleg: 'Bij Vertuo bepaalt de capsule de hoeveelheid.' }) }],
  ['Nespresso', 'Vertuo Pop', 'capsule', { vorm: 'vertuo', bediening: 'knoppen' }, { volume: K(['espresso', 'double espresso', 'gran lungo', 'mug'], 'espresso') }],
  ['Nescafé Dolce Gusto', 'Genio S', 'capsule', { vorm: 'breed', bediening: 'knoppen' }, { temp: K(['koud', 'normaal', 'heet'], 'normaal') }],
  ['Lavazza', 'A Modo Mio', 'capsule', { bediening: 'knoppen' }, {}],
  ['Bosch', 'Tassimo', 'capsule', { vorm: 'breed', bediening: 'knoppen' }, { volume: K(['kleiner', 'normaal', 'groter'], 'normaal') }],
  ['Philips', 'Senseo Original', 'pad', {}, {}],
  ['Philips', 'Senseo Switch', 'pad', {}, {}],
  // Filter en handmatig
  ['Moccamaster', 'KBG Select', 'filter', { stijl: 'toren' }, {}],
  ['Melitta', 'Aroma Elegance', 'filter', {}, {}],
  ['Philips', 'Café Gourmet', 'filter', {}, {}],
  ['Sage', 'Precision Brewer', 'filter', {}, { temp: R(85, 98, 1, 94, '°C'), bloei: R(0, 60, 5, 30, 's') }],
  ['Bialetti', 'Moka Express', 'moka', {}, {}],
  ['Bialetti', 'Brikka', 'moka', {}, {}],
  ['Bialetti', 'Venus (inductie)', 'moka', {}, {}],
  ['Bodum', 'Chambord', 'frenchpress', {}, {}],
  ['Hario', 'V60', 'pourover', {}, {}],
  ['Chemex', 'Classic', 'pourover', { stijl: 'chemex' }, {}],
  ['Kalita', 'Wave', 'pourover', {}, {}],
  ['Melitta', 'Filterhouder 1x4', 'pourover', {}, {}],
  ['AeroPress', 'Original', 'aeropress', {}, {}],
  ['AeroPress', 'Go', 'aeropress', {}, {}],
  ['Clever', 'Coffee Dripper', 'pourover', {}, { zettijd: R(1, 5, 0.5, 3, 'min', { uitleg: 'Hoe lang de koffie trekt voordat je hem laat doorlopen.' }) }],
  ['Hario', 'Switch', 'pourover', {}, { zettijd: R(1, 5, 0.5, 2.5, 'min', { uitleg: 'Hoe lang de klep dicht blijft.' }) }],
  ['Flair', '58', 'piston', { vorm: 'smal', bediening: 'hendel', manometer: true, melk: 'geen' }, { temp: K(['laag', 'middel', 'hoog'], 'middel', { label: 'Voorverwarmen' }), preinfusie: R(0, 15, 1, 5, 's', { uitleg: 'Even zacht drukken voordat je volle druk geeft.' }), druk: R(3, 10, 0.5, 8, 'bar', { uitleg: 'Hoe hard je de hendel naar beneden duwt (manometer).' }) }],
  ['Cafelat', 'Robot', 'piston', { vorm: 'smal', bediening: 'hendel', manometer: true, melk: 'geen' }, { preinfusie: R(0, 15, 1, 5, 's'), druk: R(3, 10, 0.5, 8, 'bar', { uitleg: 'Hoe hard je de armen naar beneden duwt (manometer).' }) }],
  ['Hario', 'Mizudashi (cold brew)', 'coldbrew', {}, {}],
  ['Toddy', 'Cold Brew System', 'coldbrew', {}, {}],
  ['Algemeen', 'Cezve (Turkse koffie)', 'cezve', {}, {}],
  // Molens
  ['Baratza', 'Encore', 'molen', {}, { maling: R(1, 40, 1, 15, '', { fijner: 'lager' }) }],
  ['Niche', 'Zero', 'molen', {}, { maling: R(0, 50, 1, 15, '', { fijner: 'lager' }) }],
  ['Eureka', 'Mignon Specialita', 'molen', {}, { maling: R(0, 100, 1, 30, '', { fijner: 'lager', uitleg: 'Traploos; gebruik de streepjes op de knop.' }) }],
  ['DF64', 'Gen 2', 'molen', {}, { maling: R(0, 90, 1, 20, '', { fijner: 'lager' }) }],
  ['Sage', 'Smart Grinder Pro', 'molen', {}, { maling: R(1, 60, 1, 15, '', { fijner: 'lager' }) }],
  ['Fellow', 'Ode Gen 2', 'molen', {}, { maling: R(1, 31, 1, 6, '', { fijner: 'lager' }) }],
  ['Comandante', 'C40', 'molen', { stijl: 'hand' }, { maling: R(5, 40, 1, 15, '', { fijner: 'lager', uitleg: 'Aantal klikjes vanaf helemaal dicht.' }) }],
  ['1Zpresso', 'J-Max', 'molen', { stijl: 'hand' }, { maling: R(10, 200, 1, 40, '', { fijner: 'lager' }) }],
  ['Timemore', 'C3', 'molen', { stijl: 'hand' }, { maling: R(5, 36, 1, 12, '', { fijner: 'lager' }) }],
  ['Hario', 'Skerton Pro', 'molen', { stijl: 'hand' }, { maling: R(1, 20, 1, 8, '', { fijner: 'lager' }) }],
  // Opschuimers
  ['Nespresso', 'Aeroccino', 'opschuimer', {}, {}],
  ['Philips', 'Melkopschuimer', 'opschuimer', {}, {}],
  ['Bodum', 'Latteo (garde)', 'opschuimer', { stijl: 'garde' }, {}],
  ['Algemeen', 'Melkkan voor stoompijp', 'opschuimer', { stijl: 'kan' }, {}],
];

export const CATALOG = raw.map(([merk, model, type, look, params, extra = {}], i) => ({
  catId: 'c' + i, merk, model, type, look,
  params: { ...TYPE_DEFAULTS[type], ...params },
  melksysteem: look.melk || (type === 'piston' ? 'stoompijp' : 'geen'),
  automatisch_uit: !['moka', 'frenchpress', 'pourover', 'aeropress', 'coldbrew', 'cezve', 'molen', 'opschuimer'].includes(type) ? true : null,
  ...extra,
}));

export const GENERIC = Object.keys(TYPE_DEFAULTS).map(type => ({ catId: 'g-' + type, merk: '', model: '', type, look: {}, params: { ...TYPE_DEFAULTS[type] }, generic: true }));

export const DEFAULT_MAINTENANCE = {
  volautomaat: { ontkalken_weken: 8, reinigen_weken: 4, instructies: ['Spoel de zetgroep wekelijks onder de kraan (als die uitneembaar is).', 'Ontkalk wanneer de machine het aangeeft of elke 2 maanden.', 'Gebruik een reinigingstablet volgens de handleiding.'] },
  piston: { ontkalken_weken: 8, reinigen_weken: 1, instructies: ['Spoel de zetgroep na elke sessie kort door.', 'Wekelijks terugspoelen (backflush) met blindfilter als je machine een 3-wegklep heeft.', 'Ontkalk volgens de handleiding; bij een dual boiler vaak via de dealer.'] },
  capsule: { ontkalken_weken: 12, reinigen_weken: 4, instructies: ['Leeg en spoel de capsulebak en lekbak.', 'Ontkalk ongeveer elke 3 maanden of als de machine het aangeeft.'] },
  pad: { ontkalken_weken: 12, reinigen_weken: 4, instructies: ['Spoel de padhouder na gebruik.', 'Ontkalk ongeveer elke 3 maanden.'] },
  filter: { ontkalken_weken: 12, reinigen_weken: 4, instructies: ['Was kan en filterhouder af.', 'Ontkalk ongeveer elke 3 maanden.'] },
  moka: { ontkalken_weken: 0, reinigen_weken: 2, instructies: ['Alleen met warm water spoelen, geen zeep of vaatwasser (aluminium).', 'Controleer af en toe de rubberen ring en het filterplaatje.'] },
  frenchpress: { ontkalken_weken: 0, reinigen_weken: 1, instructies: ['Haal het filter af en toe uit elkaar en spoel het.'] },
  pourover: { ontkalken_weken: 0, reinigen_weken: 2, instructies: ['Spoel de dripper en kan.'] },
  aeropress: { ontkalken_weken: 0, reinigen_weken: 2, instructies: ['Spoel na gebruik; de rubberen afdichting niet in de vaatwasser bewaren onder spanning.'] },
  coldbrew: { ontkalken_weken: 0, reinigen_weken: 2, instructies: ['Spoel de pot en het filter na elke batch; bewaar cold brew afgesloten in de koelkast en drink hem binnen ongeveer een week op.'] },
  cezve: { ontkalken_weken: 0, reinigen_weken: 1, instructies: ['Spoel de cezve na gebruik met warm water.'] },
  molen: { ontkalken_weken: 0, reinigen_weken: 6, instructies: ['Borstel de maalschijven schoon of gebruik maalreinigingskorrels.'] },
  opschuimer: { ontkalken_weken: 0, reinigen_weken: 1, instructies: ['Spoel na elk gebruik; melkresten bederven snel.'] },
};

export function machineLabel(m) { return [m.merk, m.model].filter(Boolean).join(' ') || (m.typeNaam || 'Mijn apparaat'); }
