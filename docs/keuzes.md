# Keuzes die Claude zelf maakte (versie 1)

Arno gaf toestemming om kleine keuzes zelf te maken. Hier staan ze, zodat ze makkelijk terug te draaien zijn.

## Techniek
- Gewone HTML/CSS/JavaScript zonder framework of build-stap: makkelijk te onderhouden en gratis te hosten op GitHub Pages.
- Gegevens in IndexedDB op het toestel. Foto's worden verkleind (max. 1000 px) om ruimte te sparen.
- Lettertypes (Cormorant Garamond, Inter) zitten in de app zelf, zodat hij offline werkt en geen Google-servers aanroept.
- Service worker: eerst netwerk (updates komen direct binnen), anders de opgeslagen versie.

## Scannen via Claude
- Op telefoons die het kunnen, deelt de knop "Deel met Claude" foto's en vraag in één keer; de vraag staat altijd ook op het klembord.
- Het concept-scan (foto's en geplakt antwoord) wordt bewaard, zodat het niet verloren gaat als je even naar de Claude-app gaat.
- Claude antwoordt met één vast JSON-blok. De app verdraagt kleine fouten (slimme aanhalingstekens, komma's) en laat je alles controleren.
- Naast scannen: een bibliotheek met 81 veelgebruikte apparaten. De instellingen daarin zijn een **indicatie** per model; dat staat ook in de app.

## Tekeningen
- 11 soorten lijntekeningen (volautomaat, piston, capsule, pad, filter, mokapot, French press, pour-over, AeroPress, molen, opschuimer), elk met varianten (vorm, bediening, melksysteem, bonenbak, drukmeter, stijl). Je kunt de tekening zelf aanpassen.
- Per tab een ander vervaagd landschap: heuvels (Postazione), wijngaard (Dispensa), dorpje (Archivio), kust (Barista).

## Perfeziona
- Volgorde van adviezen per smaak volgt de extractieprincipes van de SCA en de Barista Hustle "Coffee Compass": eerst maalgraad, dan temperatuur, dan verhouding.
- Alleen parameters die de machine heeft. Heeft de machine geen molen (piston, filter, handmatig), dan komt de maalgraad van je actieve molen.
- "Slechter" zet de vorige stand terug en probeert iets anders; "Zelfde" houdt de stand en probeert iets anders; "Beter" vraagt opnieuw hoe hij smaakt.
- Als alles geprobeerd is: algemene tips (verse bonen, ontkalken, water).
- Perfetto bewaart de instellingen per machine + bonen; kies je die bonen later weer, dan worden ze teruggezet.
- Een "Perfeziona-test" (voor Perfezionista) is één keer proeven en beter/zelfde/slechter kiezen.

## Achievements (keuzes waar nog geen afspraak over was)
- Il Nonno: 10 zakken in L'Archivio (pet). Mamma Mia!: cafeïnevrije bonen (kopje met hartje). Casanova: 5 branders (roos). Il Criceto: 5 zakken tegelijk (voorraadpot). Infedele: 5x van bonen gewisseld (zonnebril). Fedele: opnieuw gekocht via L'Archivio (hartjes-achtergrond). Robusta Rebel: robusta (bandana). Il Viaggiatore: 5 landen (wereldkaart). Collezionista: 3 apparaten (schappen). Il Pulito: 3x onderhoud afgevinkt (zeepbellen). Perfezionista: gouden kopje. Primo Perfetto (nieuw): eerste Perfetto (zon).
- Groene: Cialda Libera (cupje), Latte Verde (plantaardige melk), Spegni! (slaapmuts), Fungo (paddenstoel), Eroe Locale (Hollandse molen), Eroe Verde (groene vallei).
- Sacrilegio! telt als je Perfeziona afrondt met "cappuccino" na 12:00.
- Twee hoeden tegelijk kan niet; een nieuwe hoed vervangt de oude.

## Groene tips
- Hooguit één groene pop-up per keer dat je de app opent, en nooit midden in scannen of Perfeziona.
- Spegni!: één pop-up; daarna hooguit 3 keer een klein regeltje op La Postazione.
- Bij elke tip staat een bron en hoe zeker de informatie is.

## Begroeting
- Dagelijks wisselend (Buongiorno!, Ciao a tutti!, Salve!, Ben arrivato!, Ben svegliato!); 's avonds Buonasera! of Ciao a tutti!. 14 Italiaanse citaten met Nederlandse vertaling.

## Bewust nog niet gedaan
- Pushmeldingen (vereisen een server); in plaats daarvan agenda-bestand (.ics) en melding in de app.
- Lijntekening van precies jouw machine uit de foto (kan niet zonder AI in de app).
- Tekening die laat zien wáár de knop zit; nu staat dat als tekst bij het advies (uit de scan of bibliotheek).
