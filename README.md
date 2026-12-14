# Koffie Maestro ☕

Een web-app (PWA) voor thuiskoffie: registreer je koffiemachine en bonen, en vind stap voor stap de perfecte kop.

- **La Postazione**: je machine, molen en opschuimer, met instellingen en onderhoudsherinneringen (ook in je agenda).
- **La Dispensa** en **L'Archivio**: je bonen in huis, en de bonen die op zijn met je oordeel.
- **Perfeziona la mia tazza**: proef, tik de smaak aan, krijg één advies, proef opnieuw. Werkt offline.
- **Il Barista**: avatar, achievements (traguardi), Vestiti en groene tips (Consigli verdi).

Apparaten en bonen herkennen gaat via je eigen Claude: de app maakt de vraag, jij plakt het antwoord terug. Geen account, geen server: alles staat op je eigen telefoon (met back-up-bestand).

## Gebruiken
Open de app in Safari (iPhone) of Chrome (Android) en zet hem op je beginscherm.

## Ontwikkelen
Geen build-stap: gewone HTML, CSS en JavaScript-modules.

```
python3 -m http.server 8765     # en open http://localhost:8765
node tests/perfeziona.test.mjs  # regels van Perfeziona
node tests/prompts.test.mjs     # inlezen van Claude-antwoorden
```

Zie [docs/keuzes.md](docs/keuzes.md) voor de ontwerpkeuzes.
