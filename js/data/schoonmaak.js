// Algemene stappen voor reinigen en ontkalken per soort apparaat, als de handleiding (via de scan) niets geeft.
// Gebaseerd op gangbare handleidingen; altijd ondergeschikt aan de handleiding van je eigen model.
export const STAPPEN = {
  volautomaat: {
    reinigen: ['Leeg de lekbak en de bak voor koffiedik en spoel ze om.', 'Haal de zetgroep eruit (als dat kan), spoel hem onder lauw water en laat hem drogen. Geen zeep.', 'Zet een opvangbak van ongeveer een halve liter onder de uitloop.', 'Start het reinigingsprogramma in het menu van de machine.', 'Doe een reinigingstablet in de schacht voor gemalen koffie als de machine erom vraagt.', 'Wacht tot het programma klaar is (vaak 10 tot 15 minuten) en leeg de opvangbak.'],
    ontkalken: ['Haal het waterfilter uit het waterreservoir, als je er een gebruikt.', 'Vul het reservoir met water en ontkalker tot de markering uit de handleiding.', 'Zet een opvangbak van minstens een liter onder de uitloop en het melksysteem.', 'Start het ontkalkingsprogramma in het menu.', 'Spoel het reservoir als de machine erom vraagt en vul het met vers water.', 'Laat het programma de spoelronde afmaken en zet het filter terug.'],
  },
  piston: {
    reinigen: ['Zet het blinde filtermandje (zonder gaatjes) in de filterhouder.', 'Doe er ongeveer een theelepel (3 g) espressomachinereiniger in.', 'Zet de filterhouder vast en zet de pomp 10 seconden aan en weer uit. Doe dit 5 keer.', 'Spoel de filterhouder om en herhaal 5 keer met alleen water.', 'Week filterhouder en mandjes even in heet water met reiniger en spoel ze goed.', 'Veeg de rubberen ring van de zetgroep schoon en blaas de stoompijp even door.'],
    ontkalken: ['Kijk eerst in de handleiding: bij een dual boiler of warmtewisselaar laat je ontkalken vaak aan de dealer over.', 'Leeg het waterreservoir en vul het met water en ontkalker volgens de verpakking.', 'Laat de helft door de zetgroep en de heetwaterkraan lopen en wacht 15 minuten.', 'Laat de rest doorlopen.', 'Spoel het reservoir en laat twee volle reservoirs schoon water door de machine lopen.'],
  },
  capsule: {
    reinigen: ['Leeg de capsulebak en de lekbak en spoel ze om.', 'Veeg de capsuleopening schoon.', 'Laat een kopje heet water zonder capsule doorlopen.'],
    ontkalken: ['Leeg de capsulebak en de lekbak.', 'Vul het reservoir met water en ontkalker volgens de verpakking.', 'Zet een opvangbak van minstens een liter onder de uitloop.', 'Zet de machine in de ontkalkstand (zie de handleiding: vaak een knoppencombinatie).', 'Laat de oplossing doorlopen.', 'Spoel het reservoir en laat een vol reservoir schoon water doorlopen.'],
  },
  pad: {
    reinigen: ['Spoel de padhouder en de lekbak om.', 'Veeg de sproeikop schoon.', 'Laat een kopje heet water zonder pad doorlopen.'],
    ontkalken: ['Vul het reservoir met water en ontkalker volgens de verpakking.', 'Zet een opvangbak onder de uitloop en start het ontkalken (zie de handleiding).', 'Spoel daarna twee keer met een vol reservoir schoon water.'],
  },
  filter: {
    reinigen: ['Was de kan en de filterhouder af met warm water en een beetje afwasmiddel.', 'Spoel goed na.'],
    ontkalken: ['Vul het reservoir met water en ontkalker (of citroenzuur) volgens de verpakking.', 'Laat de helft doorlopen zonder filter en koffie, en wacht 15 minuten.', 'Laat de rest doorlopen.', 'Laat daarna twee keer een vol reservoir schoon water doorlopen.'],
  },
  moka: { reinigen: ['Laat het potje afkoelen en haal het uit elkaar.', 'Spoel alles met warm water, zonder zeep en niet in de vaatwasser (aluminium).', 'Laat de delen los drogen en controleer de rubberen ring.'] },
  frenchpress: { reinigen: ['Schep het koffiedik eruit (op de composthoop of voor paddenstoelen).', 'Haal het filter uit elkaar en spoel alle delen.', 'Laat drogen en zet weer in elkaar.'] },
  pourover: { reinigen: ['Gooi filter en koffiedik weg (papier mag bij het gft).', 'Spoel de dripper en de kan met warm water.'] },
  aeropress: { reinigen: ['Druk het koffiedik eruit in de afvalbak.', 'Spoel de onderdelen en bewaar de stamper niet ingedrukt.'] },
  coldbrew: { reinigen: ['Gooi het koffiedik weg en spoel het filter.', 'Was de pot met warm water en laat drogen.'] },
  cezve: { reinigen: ['Spoel de cezve met warm water en droog hem af.'] },
  molen: { reinigen: ['Haal de stekker eruit en leeg de bonenbak.', 'Maal een portie reinigingskorrels (of borstel de maalschijven schoon).', 'Maal daarna een kleine portie bonen om resten weg te halen; die koffie gooi je weg.', 'Zet de maalgraad terug op je oude stand.'] },
  opschuimer: { reinigen: ['Spoel de opschuimer of het gardetje direct na gebruik.', 'Bij een stoompijp: blaas hem kort door en veeg hem af met een vochtige doek.', 'Week melkresten zo nodig los in warm water.'] },
};
