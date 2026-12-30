// Eenmalig na een update: kort overzicht van wat nieuw is.
import { sheet, sheetOpen, esc } from '../ui.js';
import { state, save } from '../store.js';

export const APP_VERSION = '1.17';
const NIEUW = {
  '1.17': ['Het icoontje van je zak lijkt nu echt op je zak: betere kleuren en een nieuwe vorm, de zijvouwzak. Je bestaande zakken krijgen nieuwe kleuren; hun vorm pas je zelf aan.', 'Bonen scannen: geen reeks waarschuwingen meer over info die niet op de zak staat.'],
  '1.16': ['Scannen: Claude vragen en het antwoord plakken staan nu op één pagina.', 'Sluit je de app terwijl je op Claude wacht? Bij het openen sta je meteen weer op die pagina, klaar om te plakken.'],
  '1.15': ['Traguardi staan nu op volgorde van wat je krijgt (hoofd, hand, achtergrond, lijst), van makkelijk naar moeilijk.', 'Groene tips zonder dubbele link naar Keurmerken.'],
  '1.14': ['Ideale bonen: kies welke koffie je zet, het advies past zich erop aan.', 'Traguardi en groene tips staan nu per onderwerp.', 'Tip bij cupjes en pads: een machine met bonen is nog beter.'],
  '1.13': ['Nieuw kapsel voor je barista: een knot.', 'Latte art staat onder Il Barista nu onder Keurmerken.'],
  '1.12': ['Melkschuim in Perfeziona: kies je melk, volg drie stappen met de stoompijp en krijg advies over je schuim.', 'Ristretto en cortado erbij.', 'Word latte artist: vier figuurtjes, van hartje tot zwaan, met korte uitleg.', 'Negen nieuwe traguardi, met onder meer een schildersbaret, een tulpenveld en een zwanenmeer.', 'Vestiti: wat je hebt staat bovenaan.'],
  '1.11': ['De app onthoudt per zak bonen je laatste Perfetto-instelling. Wissel je naar die bonen of koop je ze opnieuw, dan zie je meteen hoe je je machine zet.'],
  '1.10': ['Alle icoontjes hebben nu dezelfde lijndikte.'],
  '1.9': ['Duidelijke Nederlandse namen: Opstelling, Voorraad, Archief, Groene tips en Keurmerken.', 'Italiaans alleen nog voor de leuke dingen, met een korte vertaling erbij.', 'Antwoordt Claude bij het scannen in gewone tekst? Dan krijg je een korte vervolgvraag om te kopiëren, of je kiest je merk uit de bibliotheek.'],
  '1.8': ['Bij Perfeziona heeft elke soort koffie nu een eigen icoontje.', 'Op de toonbank staat een kopje van de koffie die je het vaakst kiest.', 'Ideale bonen ook in La Dispensa.', 'L\'Archivio sorteren op beoordeling, datum, branding of land.', 'Opnieuw gekocht: met het plusje in L\'Archivio, alleen de nieuwe branddatum invullen.', 'Rustiger: vervaagd landschap op tekstpagina\'s, minder uitleg en duidelijkere titels.'],
  '1.7': ['I marchi begint nu met de uitleg waarom keurmerken verschillen; je punten staan lager.', 'Het enorme blaadje op de bonenpagina is weer klein.', 'Zes nieuwe cornici om te verdienen: olijfhout, marmer, mozaïek, laurier, majolica en koper.'],
  '1.6': ['Reinigen en ontkalken: haal met één vraag aan Claude de stappen uit je handleiding, met knoppen en lampjes. Werkt ook voor apparaten uit de bibliotheek.', 'Elk tabblad heeft een eigen Italiaans landschap: Toscane, de Langhe en het Comomeer.', 'Vestiti staat weer netjes op de iPhone.', 'Pistol cowboy heet nu Piston cowboy.', 'Op de toonbank alleen een plusje waar nog iets ontbreekt.', 'Nieuw traguardo: Lidl fan.', 'I marchi: welke keurmerken het betrouwbaarst zijn. Natuur- en boerenkeurmerk tellen nu allebei mee.'],
  '1.5': ['Verwijderen van apparaten en bonen werkt weer.', 'Reinigen en ontkalken stap voor stap, met de stappen uit je handleiding als die bekend zijn.', 'Na een update zie je voortaan één keer wat er nieuw is.'],
};
const num = v => (v || '0').split('.').map(Number).reduce((a, n) => a * 1000 + n, 0);

export function showWhatsNew() {
  const seen = state.ui.gezienVersie;
  const hasData = state.apparaten.length || state.bonen.length;
  if (seen === APP_VERSION) return false;
  state.ui.gezienVersie = APP_VERSION; save();
  if (!hasData || sheetOpen()) return false;
  const items = Object.entries(NIEUW).filter(([v]) => num(v) > num(seen)).flatMap(([, l]) => l);
  if (!items.length) return false;
  sheet(`<p class="eyebrow center">Versie ${APP_VERSION}</p><h2 class="title center" style="margin-top:0">Wat is er nieuw</h2>
    <ul class="small" style="padding-left:18px">${items.map(i => `<li style="margin:6px 0">${esc(i)}</li>`).join('')}</ul>
    <button class="btn block primary" data-ok>Verder</button>`, { onMount: (el, close) => { el.querySelector('[data-ok]').onclick = close; } });
  return true;
}
