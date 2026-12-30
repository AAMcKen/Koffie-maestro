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

## Versie 1.4
### Scannen: zuinig, met gewone foto's
- Een eerdere proef met barcode lezen en Open Food Facts is op verzoek van Arno weer weggehaald: te veel stappen en niet altijd betrouwbaar. Scannen gaat weer met twee foto's.
- **Kleinere foto's.** Voorkant 800 pixels (was 1000), typeplaatje/achterkant 1000 pixels (kleine tekst), JPEG-kwaliteit 0,72. Claude rekent beeld ongeveer naar het aantal pixels, dus de voorkantfoto kost ongeveer een derde minder.
- **Zuiniger vraag.** Claude leest eerst de foto's en zoekt alleen online wat ontbreekt; bij apparaten eerst de handleiding van de fabrikant, een onafhankelijke bron alleen bij twijfel; hooguit 3 bronnen. Afweging: minder bronnen is iets minder controle; daarom blijft de regel "niet zeker → onzeker_over, niets verzinnen".
- **Kort antwoord.** Claude antwoordt alleen met de regel "Kopieer dit naar Koffie Maestro:" en het JSON-blok. Uitleg en tips laat de app zelf zien.
- **Prijs.** Claude zoekt de prijs van de zak op (site van de brander of een grote winkel). Alleen een range of vergelijkbaar product: gemiddelde, gemarkeerd als schatting. Niets gevonden: zelf invullen op de bonenpagina.

### Voorblad en menu's
- Toonbank = zwarte streep. Onder machine en zak een rondje met tandwieltje (zonder apparaat of bonen: een plusje). Klein plusje naast de machine voor melkopschuimer, molen of iets anders. De knop "Wijzig" is weg.
- Tandwieltje en tik op de machine openen de apparaatpagina; die heeft bovenaan "Toevoegen" en "Wissel". Hetzelfde voor de bonen.
- Melkopschuimer en molen staan half vóór de machine (gezellige toonbank). Past het niet in de breedte, dan schaalt de toonbank mee.
- Naast de zak een zwart-wit stapeltje bonen, of een hoopje gemalen koffie.
- Groot plusmenu: Bonen, Machine, Toevoeging, Ideale bonen. Bij scannen staan "Uit de bibliotheek" en "Zelf invullen" als alternatief.
- Andere zak in uso kiezen: de app vraagt of de vorige op is. Ja: beoordelen en naar L'Archivio.
- Herinnering op het voorblad als er 30 dagen geen back-up is gemaakt (weg te tikken, komt na 14 dagen terug).

### Bonenpagina
- Kaartje van het land van herkomst: Natural Earth 1:110m (publiek domein) via world-atlas 2.0.2 (ISC-licentie). 59 koffielanden; de stip staat in het midden van het land, niet op de exacte regio (die weten we niet nauwkeurig genoeg).
- "Il chicco": soort, variëteit, verwerking, branding, smaak en korte uitleg uit een ingebouwde lijst van bekende variëteiten en verwerkingen.
- Prijs per kopje = prijs / gewicht × gram per kopje. Gram per kopje: de dosis-instelling van de machine als die er is, anders een gemiddelde per soort apparaat (volautomaat 9 g, piston 18 g dubbel, capsule 5,5 g, pad 7 g, filter 9 g per 150 ml volgens de SCA-richtlijn van ongeveer 55 g/L, French press/pour-over/AeroPress 15 g, mokapot 7 g, cold brew 20 g, cezve 7 g). Dat is een schatting en staat er zo bij.

### Perfeziona: eerst een startinstelling
- Na het kiezen van de drank stelt de app een startinstelling voor, op basis van de branding van de bonen, het soort apparaat en de drank. Vuistregels (expert-consensus, geen harde wetenschap): lichte branding fijner en heter, donkere branding grover en minder heet; espresso ongeveer 1:2 (licht 1:2,3, donker 1:1,6); zettemperatuur binnen 90–96 °C (SCA). Is er al een Perfetto-instelling voor deze combinatie, dan wordt die voorgesteld.
- Alleen instellingen die de machine heeft. Daarna gewoon finetunen.

### Ideale bonen
- Advies zonder internet of Claude: branding, maling (hele bonen of gemalen en hoe fijn), soort, herkomst en verwerking, versheid en keurmerk, op basis van je machine, je smaak (4 keuzes) en of je melk gebruikt. Volautomaat: geen olieachtige of gearomatiseerde bonen (staat in handleidingen van volautomaten).

### Traguardi
- Nieuw groen traguardo **Senza Usa e Getta**: actieve machine zonder capsules of pads. Beloning: Tazza verde (in de hand). Telt bewust niet mee voor Eroe Verde, omdat je hem vaak meteen hebt.
- Brons, zilver en goud van hetzelfde traguardo staan als één regel met één balk in drie stukken.
- Nieuwe traguardi verschijnen één voor één, nooit over een ander venster heen.

## Versie 1.5

- **Verwijderen werkte niet**: het bevestigvenster gaf eerst "nee" door bij het sluiten en pas daarna "ja". Nu telt de knop die je indrukt. Dit gold ook voor "Alles wissen" en "Back-up terugzetten".
- **Reinigingsprogramma**: op de apparaatpagina staan knoppen "Start reinigingsprogramma" en "Start ontkalkprogramma". Je loopt één stap per scherm door (Vorige / Volgende / Klaar). Bij Klaar wordt de datum afgevinkt.
  - De scan vraagt Claude nu om de stappen uit de handleiding (`reinigen_stappen`, `ontkalken_stappen`). Staan die er niet in, dan laat Claude ze weg.
  - Zonder handleidingstappen gebruikt de app algemene stappen per soort apparaat (js/data/schoonmaak.js), met de melding dat de handleiding voorgaat.
  - Al gescande apparaten hebben nog geen handleidingstappen; opnieuw scannen haalt ze op.
- **Novità**: na een update zie je één keer een kort lijstje van wat nieuw is. Nieuwe gebruikers zonder apparaten of bonen krijgen het niet. Het venster komt vóór tips en traguardi.

## Versie 1.6

- **Vestiti op de iPhone**: de vakjes waren vierkant vastgezet; een naam van twee regels maakte ze hoger, en Safari schoof het volgende raster eroverheen. Nu groeien de vakjes mee en blijven drie kolommen binnen het scherm.
- **Piston cowboy**: naam aangepast op verzoek van Arno.
- **Achtergronden per tabblad**: elk een eigen landschap en eigen licht.
  - La Postazione: Toscane in het gouden uur, weg in perspectief met cipressenlaan naar de boerderij.
  - La Dispensa: wijngaarden van de Langhe in roze schemer, dorpje met toren.
  - L'Archivio: Comomeer in het blauwe uur, villa met cipressen, zeilbootje, maan.
  - Bonenpagina (gearchiveerd): Umbrisch heuveldorp met olijfbomen.
- **Stappen uit de handleiding**: bij algemene stappen staat "Haal stappen uit de handleiding". De app geeft een korte vraag met merk, model en typenummer; Claude zoekt alleen de handleiding en geeft per stap knop, lampje/melding, hoeveelheid en wachttijd. Werkt ook voor apparaten uit de bibliotheek. Vindt Claude niets, dan blijven de algemene stappen staan. De link naar de handleiding staat bij Manutenzione. Dezelfde detaileis zit nu ook in de gewone scanvraag.
- **Plusjes op de toonbank**: groot plusje alleen waar machine of bonen ontbreken, anders alleen het tandwiel. Het kleine plusje naast de machine verdwijnt zodra er een melkopschuimer is (molen of extra kan dan via het tandwiel of de grote plus onderin).
- **Lidl fan**: traguardo voor bonen van de Lidl, herkend aan merk/brander/naam (Lidl, Bellarom, Fairglobe) of het nieuwe scanveld "huismerk_van". Beloning: Borsa della spesa (blauwe boodschappentas met geel, in de hand), zonder logo.
- **I marchi** (#/marchi, via Il Barista, Consigli verdi en de bonenpagina): per keurmerk wat het regelt, oordeel van de Keurmerkenwijzer van Milieu Centraal (vernieuwd september 2025), wat onderzoek zegt, en de punten.
- **Keurmerkpunten nieuw**: per zak beste natuurkeurmerk + beste boerenkeurmerk (js/data/marchi.js). Natuur: Bird Friendly 3; biologisch, Demeter, Rainforest Alliance 2; 4C 1. Boer: Fairtrade, Fair for Life, Fair Trade USA 2; Rainforest Alliance 1. Onbekend logo 1. Drempels Certificato daardoor 8/25/60 (was 6/20/50). Al behaalde traguardi blijven staan.
- Scan herkent nu ook Demeter, Fair for Life en Fair Trade USA.
- **"Claude twijfelde over" wegklikken**: kruisje rechts in de melding op de apparaatpagina; blijft weg (d.twijfel_weg).
- **Bonenstapeltje weg** (Arno vond het lelijk): geen stapeltje bonen of gemalen koffie meer naast de zak, op de toonbank en op de bonenpagina.

## Versie 1.7

- **I marchi**: begint met uitleg dat keurmerken verschillen (natuur of boer, echt keurmerk of logo, kies een topkeurmerk). Jouw punten staan lager op de pagina (Arno: de uitleg is belangrijker dan de punten).
- **Reuzeblaadje op de bonenpagina** (versie 1.6): icoontjes hadden geen standaardmaat, dus een los icoon in een tekstlink werd schermbreed. Nu hebben alle icoontjes standaard de tekstgrootte; overal elders bleef de maat gelijk (nagemeten op 12 pagina's).
- **Zes nieuwe cornici** (Arno akkoord), elk met een eigen traguardo voor een grotere mijlpaal:
  - Legno d'ulivo: Il Dispensiere, 25 zakken gescand.
  - Marmo di Carrara: Lo Scultore, 10 keer "Perfetto!".
  - Mosaico: Il Mosaico, bonen uit 10 landen.
  - Alloro: Laureato Verde, alle groene tips die voor jou gelden afgerond (minstens 4). "Alle tips" zou voor de meeste mensen onhaalbaar zijn, want sommige tips gelden alleen voor bepaalde machines.
  - Maiolica: Splendente, 10 keer een reinigings- of ontkalkprogramma tot het eind doorlopen (nieuwe teller tellers.programma; afvinken zonder programma telt niet).
  - Rame: Tutto in Casa, machine, molen en melkopschuimer in je postazione.
  - Il Maestro (Cornice d'oro) vraagt nu ook deze zes.

## Versie 1.8

- **Koffie-icoontjes in Perfeziona** (Arno): bij "Wat zet je?" een klein icoon per soort (espresso, lungo, cappuccino, latte, americano, filter), in dezelfde lijn-plus-vlakstijl. Tekst kleiner (16 px) zodat het rustig blijft.
- **Kopje op de toonbank**: links naast de machine, de soort die je het vaakst kiest in Perfeziona (tellers.dranken; de app houdt geen kopjes bij). Nog niets gekozen: standaard voor je machine. Tik = Perfeziona.
- **Ideale bonen** ook als knop in La Dispensa.
- **Archivio sorteren**: beoordeling, nieuwste, branding (licht naar zeer donker) of land; bij gelijk de best beoordeelde eerst.
- **Opnieuw gekocht**: plusje per zak in L'Archivio (en de knop op de bonenpagina) opent een klein venster met alleen de nieuwe branddatum (of "Weet ik niet"). Geen nieuwe scan; Fedele telt mee.
- **Rustiger** (Arno koos 1, 3, 4):
  - Landschap vol op de vier hoofdtabbladen, op alle andere pagina's vervaagd (opacity 0,32, minder verzadigd).
  - Titels: Italiaans waar het voor iedereen duidelijk is (L'Archivio zonder ondertitel, Prezzo); anders Nederlands (Onderhoud, Instellingen, De boon, Details, Je zakje, Nieuwe bonen, Andere bonen, Toevoegen, Melkopschuimer, Groen). "Achievements" werd "Mijlpalen".
  - Uitlegteksten korter in scannen, instellingen, I marchi.
  - Niet gedaan (Arno): minder knoppen, omtrek-medailles, één knop op Il Barista.
- **Linkvoorbeeld**: ondertitel bij delen is "Perfeziona il tuo caffè" (Arno vroeg "perfeziona la tua cafè"; caffè is mannelijk en met dubbel f).

## Versie 1.9: functionele teksten in gewoon Nederlands

Arno: mensen vonden het Italiaans soms verwarrend. Regel nu: alles wat je moet begrijpen om de app te gebruiken is gewoon Nederlands; Italiaans blijft voor de leuke dingen, met een korte vertaling erbij. Dit vervangt de regel van versie 1.8 ("Italiaans als het voor de hand ligt").

| Was | Wordt |
|---|---|
| La Postazione | Opstelling |
| La Dispensa | Voorraad |
| L'Archivio | Archief |
| Consigli verdi / Consiglio verde | Groene tips / Groene tip |
| I marchi | Keurmerken |
| Impostazioni | Instellingen |
| Perfeziona la mia tazza | Perfeziona, met ondertitel "zet de perfecte kop" (Arno) |
| Pulizia / Decalcificazione / Il manuale | Reinigen / Ontkalken / Handleiding |
| Scansiona la macchina / i chicchi | Apparaat scannen / Bonen scannen |
| La Biblioteca, Che cos'è?, Il chicco ideale | Bibliotheek, Zelf invullen, Ideale bonen |
| Novità, Andiamo! | Wat is er nieuw, Verder |
| Prezzo, in uso | Prijs, in gebruik |

Italiaans blijft (met vertaling waar nodig): Il Barista, Personalizza · je avatar maken, Vestiti · aankleden, Testa/In mano/Sfondo/Cornice, I Traguardi (Mijlpalen), namen van traguardi (met Nederlandse ondertitel), Nuovo traguardo · nieuwe mijlpaal, Lo sapevi? · wist je dat, de dagelijkse groet en quote, de datum, scènenamen, "D'accordo!" en "Fatto!" bij groene tips (Arno vindt die leuk), "Perfetto!" en de deeltekst "Perfeziona il tuo caffè". Dubbele kopjes (Nederlands boven een Nederlandse titel) zijn weggehaald. Oude Novità-regels zijn geschiedenis en blijven zoals ze waren.

### Scannen: Claude antwoordt zonder gegevensblok (1.9)

Een tester plakte een antwoord van Claude in gewone tekst ("Dit is een Jura Impressa C65 …") zonder JSON-blok. De app zag het blok niet en bleef hangen. Waarschijnlijke oorzaak: Claude negeerde het formaat (bijvoorbeeld omdat een foto ontbrak) of zette het blok in een apart document/artifact, dat niet mee-kopieert. Oplossing: de vraag zegt nu expliciet "in je chatbericht, niet in een apart document" en "ook als een foto ontbreekt: geef toch het blok". Lukt het toch niet, dan toont de app een vervolgvraag om te kopiëren en, als er een bekend merk in de tekst staat, een knop naar de bibliotheek met dat merk.

## Versie 1.10: één lijndikte voor icoontjes

Arno: de icoontjes in het plusmenu hadden verschillende lijndiktes (dikke zak en ster, dunne machine en opschuimer). Oorzaak: een tekening van 200 eenheden breed werd klein getoond (dunne lijnen), een icoon van 24 eenheden groot (dikke lijnen). Oplossing: alle icoontjes en kleine tekeningen (lijstjes, tegels) krijgen een vaste lijndikte van 1,5 pixel op het scherm (`vector-effect: non-scaling-stroke`), ongeacht de schaal. In het plusmenu zijn de machine en de opschuimer bovendien strak bijgesneden en zonder grondlijn, zodat ze even groot ogen als de andere icoontjes. De grote tekeningen op de toonbank blijven zoals ze waren.

## Versie 1.11: Perfetto-instelling per zak onthouden

Arno: onthoud per zak bonen de laatste perfecte instelling uit Perfeziona, en zet die meteen klaar als je naar die zak wisselt of dezelfde bonen opnieuw koopt, en laat dat zien.

- Een Perfetto-instelling hoort bij machine + bonen. "Dezelfde bonen" zijn nu ook: een zak via "Opnieuw gekocht" (hele keten) en een zak met dezelfde brander en naam. De meest recente perfecte instelling wint.
- Bij wisselen naar die bonen zet de app de waarden terug en toont een venster "Zet je machine zo" met de knoppen en standen. De app bestuurt je machine niet; jij zet de knoppen.
- Maalgraad van een losse molen gaat nu terug naar de molen (voorheen per ongeluk naar de machine).
- Op de bonenpagina staat de Perfetto-instelling nu bovenaan, met leesbare namen ("Maalgraad 2" in plaats van "maling 2") en de knop "Zet je machine zo".
- Na "Opnieuw gekocht": melding "Je Perfetto-instelling staat klaar." Perfeziona begint dan met die instelling.
- Per machine: een instelling voor een andere machine wordt niet gebruikt, omdat standen per model verschillen.

## Versie 1.12: melkschuim, ristretto en cortado

Arno: melkschuim onder Perfeziona bij melkdranken, alleen bij een stoompijp (niet bij een automatisch systeem), met melksoort, instellingen, instructies met plaatjes en feedback. Plus ristretto en cortado, achievements en Vestiti met het verdiende bovenaan. Impressie: mockups/v12-melkschuim-impressie.png.

- **Wanneer:** cappuccino, latte of cortado, en de actieve machine heeft `melksysteem: stoompijp`. Heb je ook een losse elektrische opschuimer, dan slaan we het over (Arno: automatisch hoeft niet ingesteld). Dan kies je eerst "De koffie" of "Het schuim".
- **Melksoort** (onthouden): volle, halfvolle, magere, haver barista, soja, amandel. Per soort één tip.
- **Bewijs:** koemelk geeft meestal het hoogste en stabielste schuim; eiwit is de belangrijkste stabilisator. Van plantaardig schuimt haver het best, soja wisselend, amandel sterk per merk (Gupta e.a. 2025, *Beverages* 11(1):24, review; Hassan e.a. 2024, *Soft Matter* 20:8215, labstudie met 8 melksoorten). Vet maakt schuimen lastiger; mager schuimt makkelijk maar droog (review in *Int. J. Dairy Technology* 63(4), 2010). De doeltemperatuur (rond 60 °C, plantaardig 55 tot 60 °C) is barista-ervaring, geen gemeten optimum. Tips over schiften van plantaardige melk zijn indicatief.
- **Stappen:** lucht erin (cappuccino 4 tot 6 tellen, latte 2 tot 3, cortado 1 tot 2), laten draaien, stoppen bij de doeltemperatuur, tikken en walsen. Drie eigen lijntekeningen (js/melk.js).
- **Feedback:** grote bellen, te weinig, te veel, te heet, zakt snel in, (plantaardig) schift. Eén advies tegelijk, "Geef een andere tip" loopt de lijst door.
- **Ristretto:** startadvies opbrengst ongeveer 1:1,3 of 20 ml. Een Perfetto-instelling geldt alleen voor dezelfde soort koffie; espresso, cappuccino, latte, cortado en americano delen dezelfde shot.
- **Traguardi** (tests in Perfeziona, geen kopjes bijhouden): Il Vaporista (eerste perfecte schuim, melkkan), Cappuccino Perfetto (koffie én schuim, cappuccino met hartje), Il Menù (5 soorten gekozen, krijtbordje), Poliedrico (4 soorten Perfetto, lijst van messing).
- **Vestiti:** per groep eerst wat je hebt, daarna wat op slot zit.
- **Latte art** (Arno, na de impressie): na een perfect schuim een kaart "Word latte artist" naar #/latteart, daarna ook onder Il Barista. Vier figuurtjes (Cuore, Tulipano, Rosetta, Cigno; moeilijkheid 1 tot 4) met elk drie stappen met plaatjes van bovenaf en één knop "Gelukt!", geen feedbackronde. Uitleg volgt de gangbare barista-aanpak; er is nauwelijks onderzoek naar latte art, dus dit is vakmanschap. Traguardi: Latte Artista (basco), Il Fiorista (achtergrond Tulipani), Maestro della Rosetta (lijst Felce), Il Cigno (achtergrond Il lago dei cigni), La Galleria (alle vier, palet in de hand).
- Het feedbackscherm voor schuim heeft geen losse "Perfect"-keuze naast de Perfetto-knop (Arno: dubbel).

## Versie 1.13: knot en volgorde Il Barista

- Nieuw kapsel "Knot" bij Personalizza: haar kort langs de haarlijn met een rond knotje boven op het hoofd (Arno). Met een pet steekt het knotje er net bovenuit; onder de cowboyhoed valt het weg.
- Onder Il Barista staat Latte art nu onder Keurmerken: Groene tips, Keurmerken, Latte art, Instellingen.

## Versie 1.14

- **Ideale bonen per soort koffie.** In plaats van "Met melk?" kies je nu dezelfde soorten koffie als in Perfeziona, met de icoontjes. Voorkeuze: wat je vroeger koos (melk = cappuccino, zwart = espresso), anders je meest gekozen koffie. De branding werkt als schaal: je smaak bepaalt het startpunt, de soort koffie schuift één stap (lungo, americano en filter lichter; cortado, cappuccino en latte donkerder, minimaal medium tot medium-donker). Volautomaten en filtermethodes gaan nooit verder dan medium-donker (olieachtige bonen). Robusta wordt ook genoemd bij melk met een chocoladesmaak. Vuistregels uit barista-consensus, geen onderzoek per drank.
- **Logische volgorde.** Traguardi staan per onderwerp (opstelling, bonen, Perfeziona, melk en latte art, voor de grap, groen, Il Maestro), binnen een onderwerp van makkelijk naar moeilijk. Groene tips staan per onderwerp (bonen kopen, cupjes en pads, stroom, melk, na het zetten), en de groene traguardi volgen dezelfde volgorde. Commercio Equo en Biologico staan nu bij Groen. Test: tests/volgorde.mjs.
- **Cialda Libera geldt nu ook voor pads** en zegt dat een machine met bonen of gemalen koffie nog beter is: geen verpakking per kopje. Eerlijk erbij: de koffie zelf weegt het zwaarst (Humbert et al. 2009; Marinello et al. 2021, Packaging Technology and Science), dus alleen beter als je niet meer koffie of water gebruikt dan nodig. Riciclo noemt het ook.

## Versie 1.15

- **Geen tussenkopjes meer** bij traguardi en groene tips (Arno: te veel). Ook het oude kopje "Groen" is weg.
- **Traguardi op soort beloning**, in de volgorde van Vestiti: hoofd en gezicht, in de hand, achtergrond, lijst. Binnen elke soort van makkelijk naar moeilijk (mijn inschatting: eenmalige actie of tip eerst, dan aantallen, dan Perfeziona- en latte-art-prestaties). Brons, zilver en goud blijven één regel. Il Maestro staat als laatste. Vastgelegd in VOLGORDE in js/achievements.js.
- **Groene tips** houden de volgorde bonen kopen, cupjes en pads, stroom, melk, na het zetten, zonder kopjes.
- **Groene tips-pagina** heeft geen eigen link naar Keurmerken meer: die staat al in Il Barista (Arno).

## Versie 1.16

- **Vragen en plakken op één pagina** (Arno). Scannen heeft nu drie stappen: foto's, vraag aan Claude en antwoord plakken, controleren. De vraagknop is de hoofdknop tot er iets geplakt is; daarna is Lees in de hoofdknop.
- **De app onthoudt je scan.** Zodra je op de vraagpagina komt, telt de scan als "wacht op Claude". Open je de app daarna opnieuw op de beginpagina, dan gaat hij meteen naar plakken (met een korte "Welkom terug"), of naar controleren als het antwoord al ingelezen was. Na 3 dagen gaat de app ervan uit dat je de scan vergeten bent en opent hij gewoon de beginpagina (mijn keuze). Met "stoppen met deze scan" gooi je hem weg. Een link of snelkoppeling naar een andere pagina wint altijd.

## Versie 1.17: zakicoontje en rustiger bonenscan

Arno: kleur en vorm van de zak werden slecht herkend, en de bonenscan gaf te veel meldingen over info die niet gevonden kon worden.

- **Oorzaak kleur:** de app nam de meest voorkomende kleur in de foto (vaak glans, een etiket of het aanrecht) en mengde die 45% met crème. Een rood-blauwe zak werd zo beige met grijsblauw.
- **Kleuren via Claude:** Claude bekijkt de foto's toch al en geeft nu ook drie kleuren terug: zak, etiket, accent (`zak_kleuren`). Geen extra zoekwerk. Ontbreken ze, dan rekent de app zelf, met achtergrond uit de zijranden, zakkleur langs de rand van de zak en minder gewicht voor grijs, wit en glans.
- **Pastel in OKLCH:** de tint blijft gelijk, alleen helderheid en felheid worden aangepast. Zwart wordt warmgrijs, wit blijft wit.
- **Vorm:** Claude kiest met een duidelijkere omschrijving. Nieuw: zijvouwzak (het gewone supermarktpak). Zonder Claude gokt de app niet meer op het silhouet, behalve bij een brede doos.
- **Bestaande zakken** krijgen eenmalig nieuwe kleuren uit de bewaarde foto; zelf gekozen vorm of kleur blijft staan.
- **Oorzaak meldingen:** de vraag droeg Claude op om alles wat niet op de zak staat in `onzeker_over` te zetten, en de app toonde dat als waarschuwing. Nu alleen echte twijfel over iets wat wel is ingevuld (hooguit 2 gevraagd, 3 getoond). De app filtert "niet vermeld" ook uit antwoorden op de oude vraag.
- **Lege velden** staan samen achter één regel onderaan ("Niet gevonden: ..."). De rode melding over de branddatum is een grijze regel onder het veld; het veld blijft altijd zichtbaar, want de branddatum telt voor versheid.
