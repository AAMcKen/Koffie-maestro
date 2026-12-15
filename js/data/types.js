// Korte uitleg per soort apparaat, gram koffie per kopje en kennis over bonen.
// Bronnen: SCA Brewing Control Chart en Golden Cup (55 g/L ± 10%); SCA/Illy espresso-richtlijnen
// (7–9 g enkel, 14–20 g dubbel, ongeveer 9 bar). Grammen per kopje zijn gemiddelden: een schatting.

export const TYPE_INFO = {
  volautomaat: { tekst: 'Maalt per kopje vers en zet espresso onder druk (rond 9 bar bij het zetten). Je stuurt de smaak vooral met maalgraad, sterkte en hoeveelheid water.', gram: 9 },
  piston: { tekst: 'Een pistonmachine (met filterhouder) zet espresso met ongeveer 9 bar. Jij bepaalt dosis, maalgraad en opbrengst, dus hier valt het meest te finetunen.', gram: 18 },
  capsule: { tekst: 'Een capsule bevat 5 tot 6 gram gemalen koffie, zuurstofdicht verpakt. Je kiest vooral de capsule en de hoeveelheid water.', gram: 5.5 },
  pad: { tekst: 'Een pad bevat ongeveer 7 gram gemalen koffie en wordt met weinig druk doorgespoeld. Mild en eenvoudig.', gram: 7 },
  filter: { tekst: 'Heet water druppelt door gemalen koffie in een papieren filter. Richtlijn: ongeveer 55 gram koffie per liter water, middelgrof gemalen.', gram: 9 },
  moka: { tekst: 'De Italiaanse mokapot duwt water met stoomdruk (1 tot 2 bar) door de koffie. Sterk en vol; fijn, maar niet zo fijn als espresso.', gram: 7 },
  frenchpress: { tekst: 'De koffie trekt vier minuten in het water en wordt dan weggedrukt met een metalen filter. Grof malen, vol van smaak.', gram: 15 },
  pourover: { tekst: 'Je schenkt zelf heet water over de koffie in een filter (V60, Chemex). Veel controle over tempo en smaak; middelfijn malen.', gram: 15 },
  aeropress: { tekst: 'Korte trektijd en een beetje druk met de hand. Vergeeflijk en veelzijdig, van espresso-achtig tot filterkoffie.', gram: 15 },
  coldbrew: { tekst: 'Grof gemalen koffie trekt 12 tot 24 uur in koud water. Zacht, weinig zuur, en je maakt meestal een concentraat.', gram: 20 },
  cezve: { tekst: 'Heel fijn gemalen koffie wordt samen met water (en eventueel suiker) langzaam opgewarmd tot het schuimt. Niet laten koken.', gram: 7 },
  molen: { tekst: 'Een molen met maalschijven of kegels maalt gelijkmatiger dan een messenmolen. Vers malen vlak voor het zetten geeft het meeste aroma.' },
  opschuimer: { tekst: 'Melk schuimt het mooist tussen 55 en 65 °C; heter smaakt minder zoet. Volle melk en barista-varianten van plantaardige melk schuimen het best.' },
};

// Gram koffie per kopje voor dit apparaat: eerst de eigen dosis-instelling, anders het gemiddelde.
export function gramPerKop(m) {
  if (!m) return null;
  const v = m.waarden?.dosis;
  if (m.params?.dosis && isFinite(v)) return { gram: Number(v), bron: 'instelling' };
  const g = TYPE_INFO[m.type]?.gram;
  return g ? { gram: g, bron: 'schatting' } : null;
}

export function prijsPerKop(bean, m) {
  if (!bean?.prijs || !(bean.prijs_gewicht_g || bean.gewicht_g)) return null;
  const g = gramPerKop(m) || { gram: 9, bron: 'schatting' };
  const perKop = bean.prijs / (bean.prijs_gewicht_g || bean.gewicht_g) * g.gram;
  return { perKop, gram: g.gram, gramBron: g.bron };
}

export const SOORT_INFO = {
  arabica: 'Arabica (Coffea arabica) groeit hoger en langzamer. Meer zoetheid en zuren, minder cafeïne (ongeveer 1 tot 1,5%).',
  robusta: 'Robusta (Coffea canephora) is sterker en bitterder, met ongeveer twee keer zoveel cafeïne. Geeft body en een stevige crema.',
  blend: 'Een melange van arabica en robusta: arabica voor smaak, robusta voor body, crema en kracht.',
};

export const VARIETEIT_INFO = [
  [/heirloom|landrace|ethiopi/i, 'Heirloom: verzamelnaam voor honderden lokale Ethiopische varianten. Vaak bloemig en fris, met citrus en jasmijn.'],
  [/gesha|geisha/i, 'Gesha (Geisha): oorspronkelijk uit Ethiopië, beroemd geworden in Panama. Zeer bloemig en theeachtig, vaak duur.'],
  [/bourbon/i, 'Bourbon: klassieke variëteit van het eiland Réunion (vroeger Bourbon). Zoet, rond en vol.'],
  [/typica/i, 'Typica: een van de oudste variëteiten, de basis van veel andere. Schoon en zoet.'],
  [/caturra/i, 'Caturra: een kleine mutatie van Bourbon uit Brazilië. Helder en fruitig.'],
  [/catua[ií]/i, 'Catuaí: kruising van Mundo Novo en Caturra, veel in Brazilië en Midden-Amerika. Mild en evenwichtig.'],
  [/sl ?28|sl ?34/i, 'SL28 en SL34: in de jaren 30 in Kenia geselecteerd. Sappig, met zwarte bes en tomaat-achtige zuren.'],
  [/pacamara/i, 'Pacamara: kruising van Pacas en Maragogype uit El Salvador. Grote bonen, complex en uitgesproken.'],
  [/maragogyp/i, 'Maragogype: "olifantenboon", heel grote bonen met een milde smaak.'],
  [/castillo/i, 'Castillo: in Colombia ontwikkeld, bestand tegen bladroest. Zacht en evenwichtig.'],
  [/mundo novo/i, 'Mundo Novo: natuurlijke kruising van Typica en Bourbon uit Brazilië. Zoet, met noten en chocolade.'],
  [/catimor|sarchimor/i, 'Catimor/Sarchimor: kruisingen met Timor-hybride (deels robusta), sterk tegen ziektes. Vaak wat eenvoudiger van smaak.'],
];

export const PROCES_INFO = [
  [/natur|dry|droog/i, 'Natural: de bes droogt in zijn geheel in de zon. Geeft zoete, fruitige en soms wijnachtige smaken.'],
  [/honey|pulped/i, 'Honey: de schil gaat eraf, maar een deel van het vruchtvlees droogt mee. Tussen gewassen en natural in: zoet en rond.'],
  [/anaero|ferment|carbonic/i, 'Anaerobe of gecontroleerde fermentatie: fermenteren zonder zuurstof. Uitgesproken, soms exotische smaken.'],
  [/wash|gewassen|lav/i, 'Gewassen: het vruchtvlees wordt verwijderd en de boon gewassen voordat hij droogt. Schoon, helder en fris.'],
  [/wet.?hull|giling/i, 'Wet-hulled (Giling Basah): typisch voor Indonesië. Aards, kruidig en met veel body.'],
];
export const lookup = (list, s) => (s ? list.find(([re]) => re.test(s))?.[1] || '' : '');
