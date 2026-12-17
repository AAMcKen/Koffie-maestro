// Latte art: vier figuurtjes met korte uitleg en één knop "Gelukt!". Geen feedbackronde (Arno: gewoon info).
// Uitleg volgt de gangbare barista-aanpak (mengen hoog en dun, dan laag en sneller, dan doortrekken); vakmanschap, geen onderzoek.
import { state } from '../store.js';
import { esc, toast, confetti } from '../ui.js';
import { icon } from '../drawings.js';
import { commit, go } from '../core.js';

const K = '#2B2622', CREMA = '#B07A4A', DARK = '#7A4A2A', W = '#FBF7EF';
const p = (d, f = W) => `<path d="${d}" fill="${f}"/>`;
const arr = d => `<path d="${d}" fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 4"/>`;
export const cup = (inner = '', extra = '') => `<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#F4EDE1" stroke="${K}" stroke-width="1.6"/><circle cx="50" cy="50" r="38" fill="${CREMA}"/><circle cx="50" cy="50" r="38" fill="none" stroke="${DARK}" stroke-width="2" opacity=".35"/>${inner}${extra}</svg>`;
const heart = p('M50 72 C30 58 26 44 34 37 C41 31 48 35 50 42 C52 35 59 31 66 37 C74 44 70 58 50 72Z');
const blob = (y, s) => p(`M50 ${y + 18 * s} C${50 - 12 * s} ${y + 12 * s} ${50 - 14 * s} ${y + 4 * s} ${50 - 8 * s} ${y} C${50 - 4 * s} ${y - 2 * s} 50 ${y + 1 * s} 50 ${y + 4 * s} C50 ${y + 1 * s} ${50 + 4 * s} ${y - 2 * s} ${50 + 8 * s} ${y} C${50 + 14 * s} ${y + 4 * s} ${50 + 12 * s} ${y + 12 * s} 50 ${y + 18 * s}Z`);
const tulip = blob(56, 1) + blob(41, .9) + blob(28, .75);
const leaves = (x, y0, n, w0, dw) => [...Array(n)].map((_, i) => { const y = y0 + i * 7.2, w = w0 - i * dw; return p(`M${x - w} ${y + 5} C${x - w} ${y - 2} ${x + w} ${y - 2} ${x + w} ${y + 5} C${x + w * .6} ${y + 2} ${x - w * .6} ${y + 2} ${x - w} ${y + 5}Z`); }).join('');
const rosetta = leaves(50, 24, 7, 22, 2.2) + `<path d="M50 20 V76" stroke="${W}" stroke-width="2.4"/>`;
// Zwaan: lijf met vleugellijnen (een kleine rosetta), S-hals, kopje met snavel.
const swanBody = p('M30 66 C34 76 66 78 76 64 C80 56 74 46 64 50 C56 54 48 60 30 66Z') + `<path d="M48 64 C56 62 62 58 68 52 M52 69 C60 68 68 63 72 57" fill="none" stroke="${CREMA}" stroke-width="1.6" stroke-linecap="round"/>`;
const swan = swanBody + `<path d="M36 64 C26 58 28 46 36 40 C42 35 40 28 34 26" fill="none" stroke="${W}" stroke-width="4.5" stroke-linecap="round"/>` + `<circle cx="33" cy="26" r="4.6" fill="${W}"/>` + p('M29 25 L21 28 L29 29Z');
const dot = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${W}"/>`;

const MIX = { ill: cup('', arr('M50 20 V50')), t: 'Mengen', s: 'Kopje iets schuin. Giet dun van zo\'n 10 cm hoog in het midden, tot het kopje half vol is.' };
export const FIGS = {
  cuore: { naam: 'Cuore', nl: 'hartje', lvl: 1, art: heart, stappen: [MIX,
    { ill: cup(dot(50, 54, 15)), t: 'Wit laten bloeien', s: 'Tuit laag bij het oppervlak en giet iets sneller. Een witte cirkel groeit vanzelf.' },
    { ill: cup(heart, arr('M50 26 V78')), t: 'Doortrekken', s: 'Kopje bijna vol: til de kan op en trek een dunne straal recht door de cirkel.' }] },
  tulipano: { naam: 'Tulipano', nl: 'tulp', lvl: 2, art: tulip, stappen: [MIX,
    { ill: cup(blob(56, 1)), t: 'Klodder, stop, klodder', s: 'Tuit laag: giet een klein rondje wit en stop. Giet het volgende rondje er net achter, zodat het het eerste naar voren duwt.' },
    { ill: cup(tulip, arr('M50 24 V78')), t: 'Derde laag en doortrekken', s: 'Een derde, kleinere klodder bovenop. Til de kan op en trek een dunne straal door alle lagen.' }] },
  rosetta: { naam: 'Rosetta', nl: 'varenblad', lvl: 3, art: rosetta, stappen: [MIX,
    { ill: cup(leaves(50, 46, 4, 22, 1), arr('M34 74 L66 74')), t: 'Wiebelen', s: 'Tuit laag in het midden. Wiebel de kan zachtjes heen en weer: er verschijnen golfjes.' },
    { ill: cup(rosetta, arr('M50 20 V78')), t: 'Achteruit en doortrekken', s: 'Blijf wiebelen en schuif langzaam naar achteren. Aan de rand: kan omhoog en in één lijn doortrekken.' }] },
  cigno: { naam: 'Cigno', nl: 'zwaan', lvl: 4, art: swan, stappen: [MIX,
    { ill: cup(swanBody), t: 'Lijf en vleugel', s: 'Giet een kleine rosetta aan de rechterkant van het kopje, zonder door te trekken.' },
    { ill: cup(swan), t: 'Hals en kop', s: 'Trek een dunne straal in een S-bocht van de onderkant omhoog en eindig met een klein stipje: de kop.' }] },
};
export const dots = n => `<span aria-label="moeilijkheid ${n} van 4">${'●'.repeat(n)}<span style="opacity:.25">${'●'.repeat(4 - n)}</span></span>`;
const done = () => state.tellers.latteart || {};

export function latteArt(id) {
  const f = id && FIGS[id];
  if (!f) return {
    html: `<button class="back" onclick="history.back()">${icon('back')} Terug</button><p class="eyebrow">Latte art</p><h1 class="title">Figuurtjes</h1>
      <p class="muted small">Begin bij het hartje. Elk figuurtje bouwt voort op het vorige.</p>
      <div class="la">${Object.entries(FIGS).map(([k, x]) => `<a class="lt" href="#/latteart/${k}">${done()[k] ? `<span class="ok">${icon('check')} gelukt</span>` : ''}${cup(x.art)}<b>${esc(x.naam)}</b><small>${esc(x.nl)} · ${dots(x.lvl)}</small></a>`).join('')}</div>`,
  };
  return {
    html: `<button class="back" onclick="history.back()">${icon('back')} Figuurtjes</button><p class="eyebrow">Latte art · ${dots(f.lvl)}</p><h1 class="title">${esc(f.naam)} · ${esc(f.nl)}</h1>
      <div class="card" style="padding:4px 14px">${f.stappen.map((x, i) => `<div class="st">${x.ill}<div><b><span class="n">${i + 1}</span>${esc(x.t)}</b><p>${esc(x.s)}</p></div></div>`).join('')}</div>
      <p class="small muted">Tip: oefen met water en een druppel afwasmiddel, dan verspil je geen melk.</p>
      <div class="btnrow">${done()[id] ? `<span class="btn ghost block">${icon('check')} Gelukt</span>` : `<button class="btn primary block serif" data-act="gelukt">${icon('star')} Gelukt!</button>`}</div>`,
    mount(root) {
      root.onclick = e => {
        if (!e.target.closest('[data-act="gelukt"]')) return;
        (state.tellers.latteart ||= {})[id] = new Date().toISOString();
        confetti(); toast(`${f.naam} gelukt. Bravo!`); commit({ rerender: false }); go('/latteart');
      };
    },
  };
}
