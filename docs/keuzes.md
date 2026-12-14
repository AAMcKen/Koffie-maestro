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

## Nieuwe stijl (versie 1.1, goedgekeurd door Arno)
- Avatar in vlakke kleurvlakken (Italiaanse affichestijl) in een boogvenster, naar het goedgekeurde ontwerp. Daarmee vervalt de eerdere afspraak "alleen zwart-wit lijnen": er zijn nu huidskleur, haarkleur en kleding te kiezen.
- Achtergronden hangen af van je traguardi (wens Arno). Toscane is de standaard vanaf het begin. Rome verdien je met Il Romano (3 zakken bonen gescand), Amalfikust met La Costiera (3 keer "Perfetto!") en Venetië met Il Veneziano (een tweede apparaat). De overige verdiende achtergronden (zonsondergang, groene vallei, wereldkaart, schappen, hartjes, zeepbellen, Hollandse molen, bladeren) in dezelfde stijl.
- Het espressokopje naast je avatar is gratis; de andere items verdien je.
- Naam van je barista: zelf te kiezen, anders volgens de achtergrond (Toscane = Il Classico, Rome = Il Romano, Amalfi = La Costiera, Venetië = Il Veneziano).
- Livello: 1 + één niveau per 3 traguardi (Principiante, Apprendista, Appassionato, Intenditore, Esperto, Maestro, Gran Maestro).
- Bonenzak-icoon: 3 kleuren uit de voorkant-foto (op de telefoon zelf, met k-means), pastel gemaakt door 45% te mengen met crème. Hoofdkleur = meest voorkomend, etiket = lichtste, boontje = donkerste.
- Vorm van de verpakking (stazakje, blokbodemzak, papieren zak met ventiel, blik, capsuledoos): eerst wat Claude op de foto ziet; zonder Claude een schatting uit het silhouet op de foto (boven smaller dan onder = stazakje, breed = doos, enz.). Die schatting werkt goed op een effen achtergrond en is minder betrouwbaar op een drukke achtergrond. Altijd zelf aan te passen via "Vorm en kleur aanpassen".

## Bewust nog niet gedaan
- Pushmeldingen (vereisen een server); in plaats daarvan agenda-bestand (.ics) en melding in de app.
- Lijntekening van precies jouw machine uit de foto (kan niet zonder AI in de app).
- Tekening die laat zien wáár de knop zit; nu staat dat als tekst bij het advies (uit de scan of bibliotheek).
- Nieuwe traguardi (voorstel coördinator, door Arno goedgekeurd): niveaus brons/zilver/goud (3/10/25 zakken) voor Commercio Equo (plantje → struik → koffieboom), Biologico (krans → volle krans → gouden krans) en Certificato (plantage → oogst → gouden ochtend). Pro: Giro d'Italia (maglia rosa), Il Sommelier (proeflepel), Mano Ferma (sterke armen), Collezionista (50 zakken, kast vol potten), Il Maestro (gouden lijst, nieuw vak "Cornice"). Grappig: Eresia!, Solubile?!, Archeologo, Carbonaro, Poligamo.
- Het oude Collezionista (3 apparaten) heet nu Attrezzato, zodat de naam vrij is voor 50 zakken.
- De bonenscan vraagt nu ook naar keurmerk, gearomatiseerd, oploskoffie en de branding "zeer donker"; je kunt ze ook zelf aanvinken.

## Versie 1.3 (wensen Arno)
- Beginpagina: één regel tekst. Om de drie dagen "Buongiorno, ciao tutti!", de andere dagen een (Italiaans) koffiecitaat zonder vertaling.
- Apparaten en bonen groter, onderaan precies op één lijn op een aanrecht, iets overlappend. Het plusje is wit met een donker kruisje.
- Certificato telt nu punten naar betrouwbaarheid van het keurmerk (eigen inschatting op basis van strengheid en onderzoek): Bird Friendly 3; biologisch, Fairtrade, Rainforest Alliance 2; 4C of ander keurmerk 1 (per zak telt het hoogste). Brons 6, zilver 20, goud 50 punten. Extra traguardo Amico degli Uccelli voor een Bird Friendly-zak (vogeltje op je schouder). Bronnen staan in de tip Certificato.
- Groene tips verschijnen alleen op het moment dat ze relevant wórden (een scan of nieuw apparaat maakt de voorwaarde voor het eerst waar). Een andere wijziging, zoals een vinkje bij je machine, laat geen ongerelateerde tip meer zien. Tips die al relevant waren bij het bijwerken van de app verschijnen niet alsnog als pop-up; ze staan in Consigli verdi.
- Melkopschuimer toevoegen zonder scan: via de + kies je alleen het soort (stoompijp, elektrisch, inductie, handpompje, garde).
- Gemalen koffie: veld "gemalen" in scan en formulier. Bij een volautomaat een waarschuwing (niet in de bonenbak; wel in de klep voor gemalen koffie als de machine die heeft, veld uit de machinescan of zelf aan te vinken). Perfeziona stelt bij gemalen koffie geen maalgraad of sterkte voor. Uitleg over versheid en bewaren is gebaseerd op: SCA, "What is the shelf life of roasted coffee? A literature review on coffee staling" (2012); Glöss et al. (2014), CHIMIA 68:179-182 (versheidsindicatoren); Smrke et al. (2022), Food Packaging and Shelf Life (bewaarmethoden). De richtlijn "binnen een week of twee" is een vuistregel, geen hard getal.
- De bonenscan onderscheidt nu branddatum, houdbaarheidsdatum (THT) en lotnummer. Een "branddatum" in de toekomst of gelijk aan de THT wordt genegeerd, zodat Archeologo niet onterecht wordt gehaald.
- Op de beginpagina opent een tik op de bonen een keuzelijst met je zakken in La Dispensa; tik om te wisselen.

## Versie 1.4: zuiniger scannen (minder rekenwerk bij Claude)
- **Apparaat: eerst de eigen bibliotheek.** Bovenaan de scan staat "Merk en model". Tijdens het typen toont de app passende modellen uit de bibliotheek (81 apparaten); kies je er een, dan is er geen vraag aan Claude nodig. Let op: bibliotheekgegevens zijn een indicatie per model; voor het exacte typenummer kun je later alsnog scannen.
- **Bonen: eerst de barcode.** De app zoekt op het toestel zelf een barcode (EAN/UPC) in de foto's. Chrome op Android heeft daar een ingebouwde lezer voor (BarcodeDetector); Safari op iPhone niet (caniuse.com/mdn-api_barcodedetector), daarom zit er een lezer in de app: zxing-wasm 3.1.9 (MIT-licentie, js/vendor/zxing). Die wordt alleen geladen als hij nodig is (ongeveer 1 MB, één keer).
  - Eerst kijkt de app of je dezelfde zak al eens had (in La Dispensa of L'Archivio). Dan is niets meer nodig.
  - Anders vraagt de app het product op bij Open Food Facts (gratis open database, geen sleutel nodig; data onder ODbL, daarom staat "Bron: Open Food Facts" erbij en komt het als bron bij de bonen). Er wordt alleen het barcodenummer verstuurd, niets over de gebruiker. Limiet volgens hun documentatie: 15 opvragingen per minuut, ruim genoeg.
  - Gevonden: kies "Zonder Claude verder" (branddatum vul je zelf in), of "Volgende": dan staat in de vraag aan Claude wat al bekend is en zoekt Claude alleen de rest.
  - Niet getest tegen de echte Open Food Facts-server vanuit de bouwomgeving (die mag daar niet naartoe); wel met een nagebootst antwoord. Lukt het niet (offline, onbekend product), dan gaat alles gewoon via Claude zoals eerst.
- **Kleinere foto's.** Voorkant 800 pixels (was 1000), typeplaatje/achterkant 1000 pixels (kleine tekst), JPEG-kwaliteit 0,72. Claude rekent beeld ongeveer naar het aantal pixels, dus de voorkantfoto kost zo ongeveer een derde minder.
- **Zuiniger vragen.** Claude leest eerst de foto's en zoekt alleen online wat ontbreekt; bij apparaten eerst de handleiding van de fabrikant, een onafhankelijke bron alleen bij twijfel; hooguit 3 bronnen. Antwoord alleen het JSON-blok, zonder inleiding; onbekende velden mogen wegblijven. Afweging: minder bronnen betekent iets minder controle; daarom blijft de regel "niet zeker → onzeker_over, niets verzinnen".
