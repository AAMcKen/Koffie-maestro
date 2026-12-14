// Dagelijks wisselende begroeting en citaat. Vertalingen in het Nederlands.
export const GREETINGS = ['Buongiorno!', 'Ciao a tutti!', 'Buongiorno!', 'Salve!', 'Ben arrivato!', 'Ben svegliato!', 'Buongiorno!'];
export const QUOTES = [
  ['Ogni giorno merita un buon caffè.', 'Elke dag verdient een goede kop koffie.'],
  ['Prima il caffè, poi il resto.', 'Eerst koffie, dan de rest.'],
  ['Chi va piano va sano e va lontano.', 'Wie langzaam gaat, gaat veilig en komt ver.'],
  ['Il caffè è un piacere: se non è buono, che piacere è?', 'Koffie is een genot: als hij niet lekker is, wat voor genot is het dan?'],
  ['La vita è troppo breve per un caffè cattivo.', 'Het leven is te kort voor slechte koffie.'],
  ['Piano piano si arriva lontano.', 'Stapje voor stapje kom je ver.'],
  ['Un caffè al giorno toglie il malumore di torno.', 'Een koffie per dag houdt het chagrijn op afstand.'],
  ['Sbagliando si impara.', 'Van fouten leer je.'],
  ['Dolce far niente, con un espresso.', 'Heerlijk niksen, met een espresso.'],
  ['Il segreto è nella macinatura.', 'Het geheim zit in de maling.'],
  ['Pazienza: il caffè buono non ha fretta.', 'Geduld: goede koffie heeft geen haast.'],
  ['Tutto il mondo è paese, ma il caffè è casa.', 'De wereld is overal hetzelfde, maar koffie is thuis.'],
  ['Buon caffè, buona giornata.', 'Goede koffie, goede dag.'],
  ['Non c\'è rosa senza spine.', 'Geen roos zonder doornen.'],
];
export function dayIndex(d = new Date()) { return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5) + d.getFullYear() * 7; }
export function today(d = new Date()) {
  const i = dayIndex(d);
  const h = d.getHours();
  let greeting = GREETINGS[i % GREETINGS.length];
  if (h >= 18 || h < 4) greeting = i % 2 ? 'Buonasera!' : 'Ciao a tutti!';
  const [it, nl] = QUOTES[i % QUOTES.length];
  return { greeting, it, nl };
}
const GIORNI = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
export function italianDate(d = new Date()) { return `${GIORNI[d.getDay()]} ${d.getDate()} ${MESI[d.getMonth()]}`; }
