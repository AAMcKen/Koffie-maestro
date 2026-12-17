// Avatar in vlakke kleurvlakken (Italiaanse affichestijl) in een boogvenster, met geschilderde Italiaanse achtergrond.
// Het oliefilter (#oil) en de boog (#arch) staan één keer in index.html.

export const FACE_OPTIONS = {
  vorm: { label: 'Gezichtsvorm', opties: { ovaal: 'Ovaal', rond: 'Rond', hoekig: 'Hoekig' } },
  huid: { label: 'Huidskleur', kleur: true, opties: { licht: '#F0C9A6', perzik: '#E8B48C', getint: '#C99572', bruin: '#9E6844', donker: '#7E4E33' } },
  haar: { label: 'Haar', opties: { kaal: 'Kaal', kort: 'Kort', lang: 'Lang', krullen: 'Krullen', knot: 'Knot' } },
  haarkleur: { label: 'Haarkleur', kleur: true, opties: { zwart: '#1E1612', bruin: '#3B2A20', kastanje: '#8A4B2A', rood: '#A9502C', blond: '#C9A25E', grijs: '#A39C93' } },
  baard: { label: 'Gezichtshaar', opties: { geen: 'Geen', stoppels: 'Stoppels', baard: 'Baard' } },
  uitdrukking: { label: 'Uitdrukking', opties: { glimlach: 'Glimlach', tevreden: 'Tevreden', knipoog: 'Knipoog', neutraal: 'Neutraal' } },
  kleding: { label: 'Kleding', kleur: true, opties: { groen: '#3F5A4A', blauw: '#2F5F7A', wit: '#F4EDE1', rood: '#9E2B25', zwart: '#2B2622' } },
};
export const DEFAULT_FACE = { vorm: 'ovaal', huid: 'perzik', haar: 'kort', haarkleur: 'bruin', baard: 'geen', uitdrukking: 'tevreden', kleding: 'groen' };
const SHADE = { licht: '#D8A47F', perzik: '#C98F6B', getint: '#A8734F', bruin: '#7E4E33', donker: '#63391F' };
const APRON = { groen: '#2B2622', blauw: '#F4EDE1', wit: '#6B3E26', rood: '#3F5A4A', zwart: '#3F5A4A' };
const P = (d, f, extra = '') => `<path d="${d}" fill="${f}" ${extra}/>`;
const S = (d, c, w = 2.4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const C = (x, y, r, f, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${extra}/>`;
const E = (x, y, rx, ry, f, extra = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${extra}/>`;

// ── Geschilderde achtergronden ──
const PLANT_ROWS = () => `${P('M0 110 C50 92 110 100 200 90 V250 H0Z', '#A9B67E')}${P('M0 140 C60 124 130 136 200 126 V250 H0Z', '#7E9A56')}${P('M0 178 C70 164 140 176 200 168 V250 H0Z', '#5E7A3A')}${[[20, 124], [52, 118], [84, 122], [120, 116], [156, 112], [186, 110], [30, 160], [70, 156], [110, 160], [150, 152], [188, 150]].map(([x, y]) => E(x, y, 11, 8, '#3F5A2E') + C(x - 3, y + 2, 1.8, '#C8414B') + C(x + 3, y + 3, 1.8, '#C8414B')).join('')}`;
const BASKETS = () => [[40, 204], [96, 210], [150, 202]].map(([x, y]) => P(`M${x - 14} ${y} h28 l-4 16 h-20z`, '#B08A56') + [[-6, -2], [0, -5], [6, -2], [-3, 1], [3, 1]].map(([dx, dy]) => C(x + dx, y + dy, 3, '#C8414B')).join('')).join('');
const SCENES = {
  toscana: () => `<rect width="200" height="250" fill="#EBC793"/><rect width="200" height="90" fill="#F0D6A8"/>${C(140, 70, 16, '#F7E6C2')}${P('M0 120 C40 104 70 110 100 118 S160 100 200 112 V250 H0Z', '#B9A673')}${P('M0 150 C50 132 90 140 130 150 S180 136 200 142 V250 H0Z', '#8E9656')}${P('M0 186 C60 170 110 182 200 172 V250 H0Z', '#C98F4E')}${P('M0 212 C70 204 130 214 200 206 V250 H0Z', '#6F7A40')}${P('M30 150 q5 -44 10 0z M44 152 q4 -32 8 0z M168 140 q5 -48 10 0z M156 144 q4 -30 8 0z', '#3E4A2A')}${P('M118 132 h18 v10 h-18z', '#E8D2AE')}${P('M116 132 l11 -7 l11 7z', '#B5573A')}`,
  roma: () => `<rect width="200" height="250" fill="#E2A458"/><rect width="200" height="96" fill="#F1D3A4"/>${P('M0 250 V120 H200 V250Z', '#C97D3E')}${P('M20 250 V170 a18 18 0 0 1 36 0 V250z M82 250 V170 a18 18 0 0 1 36 0 V250z M144 250 V170 a18 18 0 0 1 36 0 V250z', '#7B4426')}${P('M0 132 H200 V140 H0Z', '#B46B33')}${S('M150 98 V40', '#5B4A32', 4)}${P('M112 44 C120 26 150 20 178 28 C196 32 200 44 188 48 C168 54 130 54 112 44Z', '#4F5A31')}`,
  amalfi: () => `<rect width="200" height="250" fill="#CFE0E3"/><rect width="200" height="80" fill="#E7EEE6"/>${P('M0 118 H200 V250 H0Z', '#3F7C9C')}${P('M0 140 H200 V250 H0Z', '#2E6585')}${P('M110 250 V120 C130 96 160 86 200 84 V250Z', '#9A8A5E')}${P('M122 122 h16 v14 h-16z M142 110 h14 v16 h-14z M160 100 h18 v14 h-18z M132 140 h18 v14 h-18z M156 128 h16 v18 h-16z M176 118 h20 v16 h-20z', '#F1E3C8')}${P('M142 110 h14 v6 h-14z M160 100 h18 v5 h-18z M156 128 h16 v6 h-16z', '#D98B5F')}${P('M122 122 h16 v5 h-16z M176 118 h20 v5 h-20z M132 140 h18 v5 h-18z', '#E7B04F')}${P('M0 210 C40 196 70 204 110 214 V250 H0Z', '#5E7A3A')}${C(22, 206, 6, '#F2C641')}${C(40, 198, 5, '#F2C641')}${C(58, 208, 6, '#E9B832')}`,
  venezia: () => `<rect width="200" height="250" fill="#E9C3B4"/><rect width="200" height="70" fill="#D7B5C4"/>${C(56, 78, 14, '#F6D7B0')}${P('M0 170 V96 h26 v-10 h10 v10 h20 v74z', '#B9776A')}${P('M120 170 V80 c0 -14 18 -14 18 0 v-6 h28 v10 h34 v86z', '#A86455')}${P('M60 170 V112 h50 v58z', '#C88F74')}${P('M66 126 a5 5 0 0 1 10 0 v10 h-10z M82 126 a5 5 0 0 1 10 0 v10 h-10z M98 126 a5 5 0 0 1 10 0 v10 h-10z M130 104 a5 5 0 0 1 10 0 v12 h-10z M150 104 a5 5 0 0 1 10 0 v12 h-10z M172 104 a5 5 0 0 1 10 0 v12 h-10z', '#5E3A36')}${P('M0 170 H200 V250 H0Z', '#4E8C8A')}${P('M0 196 H200 V250 H0Z', '#3B7473')}${S('M20 186 h60 M110 208 h70 M40 226 h50', '#8CC0B5', 3)}${S('M20 250 V150', '#2B2622', 3)}${P('M18 156 h4 v8 h-4z M18 176 h4 v8 h-4z M18 196 h4 v8 h-4z', '#C8414B')}`,
  verde: () => `<rect width="200" height="250" fill="#DCE8C8"/><rect width="200" height="90" fill="#EEF2DC"/>${C(50, 64, 14, '#F7F1D6')}${P('M0 118 C50 100 90 112 130 116 S180 100 200 108 V250 H0Z', '#A9C27E')}${P('M0 150 C60 132 110 146 200 136 V250 H0Z', '#7FA35A')}${P('M0 190 C60 176 120 190 200 180 V250 H0Z', '#5E8A44')}${P('M24 140 q5 -40 10 0z M150 128 q5 -44 10 0z M164 132 q4 -30 8 0z', '#34502A')}`,
  sole: () => `<rect width="200" height="250" fill="#F2B880"/><rect width="200" height="80" fill="#E99A7A"/>${C(100, 128, 34, '#F7D58C')}${P('M0 140 H200 V250 H0Z', '#C46E5A')}${P('M0 160 H200 V250 H0Z', '#9A5148')}${S('M30 172 h50 M110 190 h60 M50 212 h40', '#F2B880', 3)}`,
  mappa: () => `<rect width="200" height="250" fill="#EADCBC"/>${P('M20 60 C40 40 80 50 84 70 S60 110 40 104 S10 80 20 60Z', '#C9B68A')}${P('M120 50 C150 40 190 56 186 80 S150 110 130 96 S100 64 120 50Z', '#C9B68A')}${P('M40 150 C60 136 90 146 88 170 S60 210 46 196 S26 164 40 150Z', '#C9B68A')}${P('M130 150 C160 140 186 160 176 186 S140 206 130 190 S112 160 130 150Z', '#C9B68A')}${S('M60 80 C100 60 130 80 150 70', '#9C3B2E', 1.6).replace('/>', ' stroke-dasharray="3 5"/>')}${C(150, 70, 4, '#9C3B2E')}`,
  scaffale: () => `<rect width="200" height="250" fill="#D9C2A0"/>${P('M0 0 H200 V30 H0Z', '#C4A57C')}${P('M10 80 H190 V86 H10Z M10 140 H190 V146 H10Z', '#7B5A3A')}${[20, 44, 70, 120, 146, 170].map((x, i) => `<rect x="${x}" y="${50 + (i % 2) * 6}" width="16" height="${30 - (i % 2) * 6}" rx="3" fill="${['#B5573A', '#3F7C9C', '#E7B04F', '#5E7A3A', '#9E2B25', '#F1E3C8'][i]}"/>`).join('')}${[24, 60, 132, 166].map((x, i) => `<rect x="${x}" y="112" width="18" height="28" rx="4" fill="${['#F1E3C8', '#6B3E26', '#E7B04F', '#3F5A4A'][i]}"/>`).join('')}${P('M0 200 H200 V250 H0Z', '#7B5A3A')}`,
  tulipani: () => `<rect width="200" height="250" fill="#BFD3E0"/><rect width="200" height="90" fill="#DCE7EE"/>${C(150, 58, 13, '#F7F1D6')}${P('M0 120 C50 104 100 116 140 108 S190 100 200 106 V250 H0Z', '#A9C27E')}${P('M60 112 q4 -36 8 0z M76 110 q4 -28 8 0z', '#34502A')}${[['#C8414B', 140, 16], ['#E8B83A', 166, 22], ['#E98AA0', 196, 30], ['#C8414B', 232, 40]].map(([c, y, h]) => P(`M0 ${y} C60 ${y - 6} 140 ${y - 6} 200 ${y} V${y + h} C140 ${y + h - 6} 60 ${y + h - 6} 0 ${y + h}Z`, c)).join('')}${[150, 184, 222].map(y => P(`M0 ${y} C60 ${y - 6} 140 ${y - 6} 200 ${y} V${y + 5} C140 ${y - 1} 60 ${y - 1} 0 ${y + 5}Z`, '#6F8F45')).join('')}`,
  cigni: () => `<rect width="200" height="250" fill="#E8D7C6"/><rect width="200" height="80" fill="#F1E3D3"/>${P('M0 120 L40 76 L74 108 L110 64 L150 104 L176 84 L200 102 V140 H0Z', '#A9B4B8')}${P('M0 128 C60 120 140 124 200 118 V250 H0Z', '#9DBDC3')}${S('M30 170 h40 M120 190 h50 M50 220 h60', '#CFE0E3', 3)}${[[26, 150, 1, 1], [176, 168, -1, .85]].map(([x, y, d, k]) => `<g transform="translate(${x} ${y}) scale(${d * k} ${k})">${P('M-6 4 C-2 14 24 16 30 4 C33 -2 28 -8 20 -6 C14 -4 8 0 -6 4Z', '#FBF7EF')}${S('M-2 4 C-10 -2 -9 -14 -3 -18 C2 -22 0 -28 -5 -29', '#FBF7EF', 3.4)}${C(-6, -29, 3.2, '#FBF7EF')}${P('M-9 -30 L-15 -28 L-9 -27Z', '#E8A23A')}${S('M10 6 C16 5 20 2 24 -2', '#CFD8DA', 1.2)}</g>`).join('')}`,
  cuori: () => `<rect width="200" height="250" fill="#F1CFCB"/><rect width="200" height="100" fill="#F6DDD6"/>${[[34, 60], [160, 50], [26, 160], [176, 150], [70, 30], [130, 96]].map(([x, y]) => P(`M${x} ${y + 8}l-10 -10c-5 -5 0 -13 6 -10l4 3 4 -3c6 -3 11 5 6 10z`, '#D9827C')).join('')}${P('M0 200 C60 190 140 204 200 196 V250 H0Z', '#E3AAA3')}`,
  bolle: () => `<rect width="200" height="250" fill="#CFE3EA"/><rect width="200" height="100" fill="#E3EEF1"/>${[[34, 60, 12], [160, 50, 16], [26, 160, 10], [176, 150, 12], [70, 30, 7], [130, 96, 8]].map(([x, y, r]) => C(x, y, r, '#F4FAFB', 'opacity=".85"')).join('')}${P('M0 204 C60 194 140 210 200 200 V250 H0Z', '#9FC3CE')}`,
  molen: () => `<rect width="200" height="250" fill="#CFDDE6"/><rect width="200" height="90" fill="#E4ECF0"/>${P('M0 150 H200 V250 H0Z', '#8FB06A')}${P('M0 176 H200 V250 H0Z', '#6E9450')}${S('M0 196 H200 M0 220 H200', '#5C8AA0', 3)}${P('M30 150 l6 -50 h12 l6 50z', '#7B4426')}${S('M42 100 L14 72 M42 100 L70 72 M42 100 L14 128 M42 100 L70 128', '#F4EDE1', 4)}${C(42, 100, 3, '#2B2622')}`,
  piantagione: () => `<rect width="200" height="250" fill="#E4E6C8"/><rect width="200" height="80" fill="#EFEBD2"/>${C(150, 60, 14, '#F7EBC8')}${PLANT_ROWS()}`,
  piantagione2: () => `<rect width="200" height="250" fill="#E4E6C8"/><rect width="200" height="80" fill="#EFEBD2"/>${C(150, 60, 14, '#F7EBC8')}${PLANT_ROWS()}${BASKETS()}`,
  piantagione3: () => `<rect width="200" height="250" fill="#F2CF8E"/><rect width="200" height="96" fill="#F6E0AE"/>${C(100, 92, 26, '#FAEBC2')}${PLANT_ROWS()}${BASKETS()}`,
  dispensa: () => `<rect width="200" height="250" fill="#E3CFAE"/>${P('M10 30 H190 V250 H10Z', '#8A5E3C')}${P('M18 38 H182 V250 H18Z', '#C9A47A')}${P('M18 100 H182 V106 H18Z M18 166 H182 V172 H18Z', '#7B5A3A')}${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(i => { const x = 26 + i * 32, y = 52 + r * 66; return `<rect x="${x}" y="${y}" width="24" height="44" rx="5" fill="#E8EEF0" fill-opacity=".75"/><rect x="${x - 1}" y="${y - 6}" width="26" height="8" rx="2" fill="${['#B5573A', '#5E7A3A', '#D9A54A', '#3F7C9C', '#9E2B25'][(i + r) % 5]}"/><rect x="${x + 3}" y="${y + 14}" width="18" height="28" rx="3" fill="${['#6B3E26', '#4A2C1C', '#8A5A30'][(i + r) % 3]}"/>`; }).join('')).join('')}`,
  foglie: () => `<rect width="200" height="250" fill="#E3EBD3"/>${[[30, 50, 30], [170, 60, -30], [24, 160, 50], [176, 140, -10], [80, 24, 80], [130, 30, -60], [100, 230, 10]].map(([x, y, a]) => E(x, y, 20, 8, '#8FAE72', `transform="rotate(${a} ${x} ${y})"`)).join('')}`,
};
export const SCENE_NAMES = { toscana: 'Il Classico', roma: 'Il Romano', amalfi: 'La Costiera', venezia: 'Il Veneziano' };

// ── Items ──
export const ITEMS = {
  // standaard achtergrond (vanaf het begin)
  toscana: { naam: 'Toscana', slot: 'achtergrond', gratis: true },
  // geschilderde Italiaanse achtergronden: te verdienen met traguardi
  roma: { naam: 'Roma', slot: 'achtergrond' },
  amalfi: { naam: 'Amalfi', slot: 'achtergrond' },
  venezia: { naam: 'Venezia', slot: 'achtergrond' },
  // verdiende achtergronden
  sole: { naam: 'Tramonto', slot: 'achtergrond' },
  verde: { naam: 'Valle verde', slot: 'achtergrond' },
  mappa: { naam: 'Il mondo', slot: 'achtergrond' },
  scaffale: { naam: 'Scaffale', slot: 'achtergrond' },
  cuori: { naam: 'Cuori', slot: 'achtergrond' },
  tulipani: { naam: 'Tulipani', slot: 'achtergrond' },
  cigni: { naam: 'Il lago dei cigni', slot: 'achtergrond' },
  bolle: { naam: 'Bolle', slot: 'achtergrond' },
  molen: { naam: 'Mulino', slot: 'achtergrond' },
  foglie: { naam: 'Foglie', slot: 'achtergrond' },
  piantagione: { naam: 'Piantagione', slot: 'achtergrond' },
  piantagione2: { naam: 'Raccolto', slot: 'achtergrond' },
  piantagione3: { naam: "Alba d'oro", slot: 'achtergrond' },
  dispensa: { naam: 'La credenza', slot: 'achtergrond' },
  // lijst om het boogvenster
  cornice: { naam: "Cornice d'oro", slot: 'cornice' },
  ulivo: { naam: "Legno d'ulivo", slot: 'cornice' },
  marmo: { naam: 'Marmo di Carrara', slot: 'cornice' },
  mosaico: { naam: 'Mosaico', slot: 'cornice' },
  alloro: { naam: 'Alloro', slot: 'cornice' },
  maiolica: { naam: 'Maiolica', slot: 'cornice' },
  rame: { naam: 'Rame', slot: 'cornice' },
  ottone: { naam: 'Ottone', slot: 'cornice' },
  felce: { naam: 'Felce', slot: 'cornice' },
  // hoofd en gezicht
  snor: { naam: 'Baffi', slot: 'gezicht', d: (f) => P('M100 145 C95 141 86 141 82 146 C80 149 76 149 74 146 C76 153 87 153 100 148 C113 153 124 153 126 146 C124 149 120 149 118 146 C114 141 105 141 100 145Z', FACE_OPTIONS.haarkleur.opties[f?.haarkleur] || '#3B2A20') },
  monocle: { naam: 'Monocolo', slot: 'gezicht', d: () => `<circle cx="112" cy="129" r="9" fill="#F4FAFB" fill-opacity=".35" stroke="#D9A54A" stroke-width="2.4"/>${S('M121 132 C128 146 128 166 122 178', '#D9A54A', 1.4)}` },
  zonnebril: { naam: 'Occhiali da sole', slot: 'gezicht', d: () => `<rect x="77" y="122" width="20" height="13" rx="5" fill="#2B2622"/><rect x="103" y="122" width="20" height="13" rx="5" fill="#2B2622"/>${S('M97 126 h6 M77 126 l-9 -3 M123 126 l9 -3', '#2B2622', 2)}${S('M81 125 l5 0', '#FFFFFF', 1.5)}` },
  cape: { naam: 'Mantello', slot: 'gezicht', d: () => `${P('M18 250 C22 214 44 196 74 190 L64 250Z M182 250 C178 214 156 196 126 190 L136 250Z', '#B8352D')}${C(80, 198, 4.5, '#D9A54A')}${C(120, 198, 4.5, '#D9A54A')}${S('M84 198 Q100 206 116 198', '#D9A54A', 1.6)}` },
  corna: { naam: 'Cornetti', slot: 'hoofd', d: () => P('M74 96 C66 84 66 72 72 64 C74 76 80 84 88 88Z M126 96 C134 84 134 72 128 64 C126 76 120 84 112 88Z', '#C8414B') },
  kroon: { naam: 'Corona d\'alloro', slot: 'hoofd', d: () => [[66, 104, -60], [72, 92, -40], [84, 84, -20], [100, 81, 0], [116, 84, 20], [128, 92, 40], [134, 104, 60]].map(([x, y, a]) => E(x, y, 9, 4.5, a % 40 ? '#6F8F45' : '#86A85A', `transform="rotate(${a} ${x} ${y})"`)).join('') },
  kroon2: { naam: 'Corona piena', slot: 'hoofd', d: () => [[62, 112, -70], [64, 100, -55], [70, 90, -40], [80, 82, -25], [92, 78, -10], [108, 78, 10], [120, 82, 25], [130, 90, 40], [136, 100, 55], [138, 112, 70]].map(([x, y, a], i) => E(x, y, 9, 4.5, i % 2 ? '#6F8F45' : '#86A85A', `transform="rotate(${a} ${x} ${y})"`)).join('') + C(76, 86, 2.4, '#C8414B') + C(124, 86, 2.4, '#C8414B') + C(100, 76, 2.4, '#C8414B') },
  kroon3: { naam: "Corona d'oro", slot: 'hoofd', d: () => [[62, 112, -70], [64, 100, -55], [70, 90, -40], [80, 82, -25], [92, 78, -10], [108, 78, 10], [120, 82, 25], [130, 90, 40], [136, 100, 55], [138, 112, 70]].map(([x, y, a], i) => E(x, y, 9.5, 4.8, i % 2 ? '#D9A54A' : '#E8C26A', `transform="rotate(${a} ${x} ${y})"`)).join('') + C(100, 75, 3.5, '#F4E3A1') },
  maglia: { naam: 'Maglia rosa', slot: 'gezicht', kleding: '#E8879F', d: () => P('M30 250 C34 210 62 192 100 192 C138 192 166 210 170 250Z', '#E8879F') + P('M87 192 L100 210 L113 192Z', '#F4EDE1') + S('M40 228 H62 M138 228 H160', '#F4EDE1', 3) },
  braccia: { naam: 'Braccia forti', slot: 'gezicht', d: (f) => { const skin = FACE_OPTIONS.huid.opties[f?.huid] || '#E8B48C', shade = SHADE[f?.huid] || '#C98F6B'; return P('M20 250 C24 236 30 226 40 222 L58 226 C52 236 48 244 48 250Z', (f?.shirt || FACE_OPTIONS.kleding.opties[f?.kleding] || '#3F5A4A')) + P('M40 224 C36 210 38 196 46 186 C52 180 62 182 64 190 C60 200 58 212 58 226Z', skin) + P('M48 200 C52 194 58 192 62 196 C58 200 54 204 50 210Z', shade) + E(56, 180, 10, 9, skin) + S('M50 176 h12 M50 181 h12', shade, 1.4); } },
  uccellino: { naam: 'Uccellino', slot: 'gezicht', d: () => `<g transform="translate(40 186)">${E(14, 14, 13, 10, '#3F7C9C')}${C(24, 6, 7, '#3F7C9C')}${P('M30 6 l8 2 l-8 3z', '#E7B04F')}${C(26, 5, 1.6, '#2B2622')}${P('M2 12 C-8 8 -10 18 -2 20Z', '#2F5F7A')}${E(12, 16, 7, 5, '#F2C641')}${S('M10 24 v5 M16 24 v5', '#2B2622', 1.4)}</g>` },
  cowboy: { naam: 'Cappello', slot: 'hoofd', schaduw: true, d: () => `<g transform="rotate(-7 100 96)">${P('M72 98 C72 68 82 60 100 66 C118 60 128 68 128 98Z', '#A06B3B')}${P('M72 88 H128 V97 H72Z', '#3B2A20')}${E(100, 99, 54, 10, '#8A5A30')}${P('M92 66 q8 8 16 0', '#7E5229')}</g>` },
  basco: { naam: 'Basco', slot: 'hoofd', schaduw: true, d: () => P('M58 102 C56 82 82 70 106 72 C130 74 146 86 142 100 C118 92 84 92 58 102Z', '#2B2622') + S('M102 72 v-7', '#2B2622', 3.4) },
  coppola: { naam: 'Coppola', slot: 'hoofd', schaduw: true, d: () => P('M64 108 C62 84 80 74 102 74 C124 74 140 86 138 104 C116 98 88 98 64 108Z', '#7A6A55') + P('M64 108 C56 108 48 112 46 116 C58 118 70 114 78 108Z', '#5E5242') },
  bandana: { naam: 'Bandana', slot: 'hoofd', schaduw: true, d: () => P('M66 106 C88 94 112 94 134 106 L134 114 C112 104 88 104 66 114Z', '#C8414B') + P('M134 108 l14 -6 l-2 12z M136 112 l10 14 l-12 -4z', '#C8414B') + C(84, 106, 1.6, '#F4EDE1') + C(100, 102, 1.6, '#F4EDE1') + C(116, 104, 1.6, '#F4EDE1') },
  slaapmuts: { naam: 'Berretto', slot: 'hoofd', schaduw: true, d: () => P('M64 108 C66 76 86 64 108 68 C128 72 142 90 150 118 C152 112 148 104 142 100 L136 108 C110 100 88 100 64 108Z', '#4E6E8E') + P('M62 106 C88 96 114 96 138 106 L138 114 C114 104 88 104 62 114Z', '#F4EDE1') + C(152, 120, 7, '#F4EDE1') },
  // naast je (over de rand)
  espresso: { naam: 'Tazzina', slot: 'naast', box: [22, 42], gratis: true, d: () => `<g transform="translate(150 206)">${E(22, 36, 24, 6, '#F4EDE1')}${P('M6 12 H38 V20 a14 14 0 0 1 -14 14 h-4 a14 14 0 0 1 -14 -14Z', '#F4EDE1')}${S('M38 16 a6 6 0 0 1 0 12', '#F4EDE1', 4)}${E(22, 12, 16, 3, '#6B3E26')}${S('M16 4 q-3 -5 0 -10 M26 4 q-3 -5 0 -10', '#F4EDE1', 1.8)}</g>` },
  mokapot: { naam: 'Moka', slot: 'naast', box: [29, 64], d: () => `<g transform="translate(152 186)">${P('M10 64 L14 36 H34 L38 64Z', '#A8AEB3')}${P('M14 36 L10 10 H38 L34 36Z', '#C6CBCF')}${S('M8 36 H40', '#5F6468', 3)}${P('M20 4 h8 v6 h-8z', '#2B2622')}${S('M38 14 q12 2 10 20 l-6 2', '#2B2622', 5)}</g>` },
  pianta: { naam: 'Piantina', slot: 'naast', box: [24, 64], d: () => `<g transform="translate(152 186)">${P('M8 40 H40 L36 64 H12Z', '#B5573A')}${S('M24 40 V6', '#4F5A31', 2.4)}${E(16, 24, 9, 4.5, '#5E7A3A', 'transform="rotate(-30 16 24)"')}${E(32, 18, 9, 4.5, '#6F8F45', 'transform="rotate(30 32 18)"')}${E(18, 10, 8, 4, '#6F8F45', 'transform="rotate(-30 18 10)"')}${C(30, 30, 3, '#C8414B')}${C(34, 34, 3, '#C8414B')}</g>` },
  rosa: { naam: 'Rosa', slot: 'naast', box: [21, 72], d: () => `<g transform="translate(156 180)">${S('M18 70 V20', '#4F5A31', 3)}${E(26, 48, 9, 4, '#5E7A3A', 'transform="rotate(-30 26 48)"')}${C(18, 16, 11, '#C8414B')}${S('M12 14 q6 -6 12 0 q-6 6 -10 2', '#8E2A2A', 1.6)}</g>` },
  fungo: { naam: 'Fungo', slot: 'naast', box: [24, 54], d: () => `<g transform="translate(152 196)">${P('M16 30 H32 V54 H16Z', '#F4EDE1')}${P('M2 32 C2 12 14 4 24 4 S46 12 46 32Z', '#C8414B')}${C(14, 20, 3.5, '#F4EDE1')}${C(28, 14, 3, '#F4EDE1')}${C(36, 24, 3, '#F4EDE1')}</g>` },
  voorraad: { naam: 'Barattolo', slot: 'naast', box: [24, 58], d: () => `<g transform="translate(152 190)"><rect x="6" y="12" width="36" height="46" rx="8" fill="#CFE0E3" fill-opacity=".85"/><rect x="4" y="4" width="40" height="10" rx="3" fill="#7B4426"/>${[[16, 30], [28, 36], [20, 46], [32, 50], [14, 52]].map(([x, y]) => E(x, y, 4, 5.5, '#6B3E26', `transform="rotate(25 ${x} ${y})"`)).join('')}</g>` },
  tazzina: { naam: 'Tazza del cuore', slot: 'naast', box: [22, 42], d: () => `<g transform="translate(150 206)">${E(22, 36, 24, 6, '#F4EDE1')}${P('M6 12 H38 V20 a14 14 0 0 1 -14 14 h-4 a14 14 0 0 1 -14 -14Z', '#F4EDE1')}${S('M38 16 a6 6 0 0 1 0 12', '#F4EDE1', 4)}${P('M22 30 l-6 -6 c-3 -3 0 -8 4 -6 l2 2 2 -2 c4 -2 7 3 4 6z', '#C8414B')}</g>` },
  trofeo: { naam: 'Coppa d\'oro', slot: 'naast', box: [24, 62], d: () => `<g transform="translate(152 186)">${P('M6 8 H42 V22 a18 18 0 0 1 -36 0Z', '#D9A54A')}${S('M6 12 h-4 a6 6 0 0 0 6 10 M42 12 h4 a6 6 0 0 1 -6 10', '#D9A54A', 3)}${P('M20 40 H28 V54 H20Z', '#C4923C')}${P('M10 54 H38 V62 H10Z', '#B07F30')}</g>` },
  tazzaverde: { naam: 'Tazza verde', slot: 'naast', box: [22, 42], d: () => `<g transform="translate(150 206)">${E(22, 36, 24, 6, '#F4EDE1')}${P('M6 12 H38 V20 a14 14 0 0 1 -14 14 h-4 a14 14 0 0 1 -14 -14Z', '#7FA36F')}${S('M38 16 a6 6 0 0 1 0 12', '#7FA36F', 4)}${P('M22 30 c-7 -3 -8 -10 -2 -15 c4 6 5 10 2 15z', '#F4EDE1')}</g>` },
  spesa: { naam: 'Borsa della spesa', slot: 'naast', box: [26, 62], d: () => `<g transform="translate(150 186)">${S('M14 18 q12 -20 24 0', '#2F5DA8', 3.4)}${P('M4 18 H48 L44 62 H8Z', '#2F5DA8')}${P('M5 28 H47 L46.2 36 H5.8Z', '#F2C230')}${P('M12 18 l6 -16 h8 l-2 16z', '#D9A86A')}${P('M30 18 v-12 h12 v12z', '#C8414B')}${E(36, 11, 3.2, 2.2, '#F4EDE1')}</g>` },
  bricco: { naam: 'Il bricco', slot: 'naast', box: [24, 54], d: () => `<g transform="translate(150 192)">${P('M10 10 H38 L42 54 H6Z', '#C6CBCF')}${P('M10 10 H38 L38.6 16 H9.4Z', '#F4EDE1')}${P('M10 10 L2 5 L4 12Z', '#A8AEB3')}${S('M40 18 q12 2 8 22 l-6 2', '#8A9096', 4)}${S('M12 26 V48', '#E4E7EA', 2)}</g>` },
  cappuccuore: { naam: 'Cappuccino col cuore', slot: 'naast', box: [22, 42], d: () => `<g transform="translate(150 206)">${E(22, 36, 24, 6, '#F4EDE1')}${P('M6 12 H38 V20 a14 14 0 0 1 -14 14 h-4 a14 14 0 0 1 -14 -14Z', '#F4EDE1')}${S('M38 16 a6 6 0 0 1 0 12', '#F4EDE1', 4)}${E(22, 12, 16, 3.4, '#B07A4A')}${P('M22 14.6 l-4.4 -3.4 c-1.6 -1.4 .4 -3.6 2.4 -2.4 l2 1.4 2 -1.4 c2 -1.2 4 1 2.4 2.4z', '#FBF7EF')}</g>` },
  lavagna: { naam: 'La lavagna', slot: 'naast', box: [26, 60], d: () => `<g transform="translate(150 188)">${S('M8 60 L16 4 M44 60 L36 4', '#8A5A36', 3)}<rect x="4" y="6" width="44" height="34" rx="2" fill="#2F3A33" stroke="#8A5A36" stroke-width="3"/>${S('M11 15 h18 M11 22 h26 M11 29 h14', '#F4EDE1', 1.6)}${C(38, 15, 2.2, '#F4EDE1')}</g>` },
  tavolozza: { naam: 'Tavolozza', slot: 'naast', box: [26, 48], d: () => `<g transform="translate(148 200)">${P('M26 2 C44 2 52 14 50 24 C48 32 38 30 36 36 C34 44 24 46 16 42 C4 36 2 20 10 10 C14 5 20 2 26 2Z', '#D9B48A')}${C(18, 14, 4, '#C8414B')}${C(30, 10, 4, '#E8B83A')}${C(40, 18, 4, '#3d8b57')}${C(14, 28, 4, '#FBF7EF')}${C(26, 32, 4.4, '#E9E3D6')}</g>` },
  cupje: { naam: 'Capsula', slot: 'naast', box: [24, 46], d: () => `<g transform="translate(152 200)">${P('M8 14 H40 L34 46 H14Z', '#C6CBCF')}<rect x="4" y="6" width="40" height="9" rx="3" fill="#A8AEB3"/>${S('M16 28 H32', '#8A9096', 2)}</g>` },
  dripper: { naam: 'Filtro', slot: 'naast', box: [24, 52], d: () => `<g transform="translate(152 196)">${P('M4 6 H44 L32 34 H16Z', '#F4EDE1')}${P('M4 6 H44 L42 11 H6Z', '#D9D2C4')}${P('M12 34 H36 V39 H12Z', '#B5573A')}${P('M10 40 H38 L36 52 H12Z', '#6B3E26')}</g>` },
  spina: { naam: 'Spina eco', slot: 'naast', box: [24, 48], d: () => `<g transform="translate(152 200)">${C(24, 24, 22, '#86A85A')}${S('M24 12 V24', '#F4EDE1', 4)}${S('M15 17 a12 12 0 1 0 18 0', '#F4EDE1', 4)}</g>` },
  riciclo: { naam: 'Capsula riciclata', slot: 'naast', box: [24, 48], d: () => `<g transform="translate(152 200)">${P('M8 14 H40 L33 44 H15Z', '#C6CBCF')}<rect x="4" y="8" width="40" height="8" rx="3" fill="#A8AEB3"/>${S('M17 30 a7 7 0 0 1 12 -4 M31 30 a7 7 0 0 1 -12 4', '#5E7A3A', 2.4)}</g>` },
  lattiera: { naam: 'Lattiera', slot: 'naast', box: [24, 56], d: () => `<g transform="translate(152 190)">${P('M8 8 L2 2 H40 V56 H8Z', '#C6CBCF')}${P('M8 8 H40 V14 H8Z', '#F4EDE1')}${S('M40 18 q12 4 0 26', '#8A9096', 4)}${P('M12 30 H36 V50 H12Z', '#A8AEB3', 'opacity=".5"')}</g>` },
  pianta2: { naam: 'Cespuglio', slot: 'naast', box: [26, 70], d: () => `<g transform="translate(150 178)">${P('M8 52 H44 L40 72 H12Z', '#B5573A')}${S('M26 52 V12 M26 36 L12 24 M26 30 L42 18', '#4F5A31', 2.6)}${[[10, 22, -30], [16, 12, 20], [28, 6, -10], [40, 14, 30], [44, 26, -20], [8, 34, 40], [34, 30, 10], [20, 40, -40]].map(([x, y, a], i) => E(x, y, 9, 4.5, i % 2 ? '#6F8F45' : '#5E7A3A', `transform="rotate(${a} ${x} ${y})"`)).join('')}${C(30, 40, 2.6, '#C8414B')}${C(22, 26, 2.6, '#C8414B')}</g>` },
  pianta3: { naam: 'Albero di caffè', slot: 'naast', box: [28, 84], d: () => `<g transform="translate(148 164)">${P('M10 68 H46 L42 84 H14Z', '#B5573A')}${S('M28 68 V24', '#6B4A2E', 4)}${E(28, 22, 26, 20, '#4F6E36')}${E(16, 30, 14, 10, '#5E7A3A')}${E(40, 30, 14, 10, '#5E7A3A')}${E(28, 10, 16, 10, '#6F8F45')}${[[12, 28], [18, 34], [36, 26], [42, 34], [24, 16], [32, 12], [28, 34]].map(([x, y]) => C(x, y, 2.8, '#C8414B') + C(x + 3, y + 1, 2.4, '#9E2B25')).join('')}</g>` },
  cucchiaio: { naam: 'Cucchiaio da assaggio', slot: 'naast', box: [24, 66], d: () => `<g transform="translate(152 184)">${S('M24 66 V22', '#A8AEB3', 4)}${E(24, 12, 11, 13, '#C6CBCF')}${E(24, 11, 7, 8, '#6B3E26')}</g>` },
  nonna: { naam: 'Nonna scioccata', slot: 'naast', box: [26, 60], d: () => `<g transform="translate(150 190)">${P('M4 60 C6 40 16 34 26 34 C36 34 46 40 48 60Z', '#3F3A4A')}${C(26, 22, 14, '#F0C9A6')}${C(26, 6, 7, '#C9C2B8')}${P('M12 18 C12 6 40 6 40 18 C36 12 16 12 12 18Z', '#C9C2B8')}${E(26, 29, 3.5, 4.5, '#5E2A22')}${C(21, 20, 2.2, '#2B2622')}${C(31, 20, 2.2, '#2B2622')}${S('M18 14 l5 2 M34 14 l-5 2', '#2B2622', 1.4)}${E(11, 27, 5, 7, '#F0C9A6')}${E(41, 27, 5, 7, '#F0C9A6')}</g>` },
  lacrima: { naam: 'Lacrima', slot: 'gezicht', d: () => P('M114 136 C110 143 111 148 115 148 C119 148 120 143 114 136Z', '#7FB7D6', 'opacity=".9"') + P('M114 141 c-1 2 -1 4 1 4', '#FFFFFF', 'opacity=".7"') },
  pennello: { naam: 'Pennello', slot: 'naast', box: [24, 66], d: () => `<g transform="translate(152 184)">${S('M24 66 V28', '#8A5A30', 5)}${P('M18 28 H30 V20 H18Z', '#A8AEB3')}${P('M17 20 C14 8 18 0 24 0 C30 0 34 8 31 20Z', '#D9C2A0')}${S('M20 4 v14 M24 2 v16 M28 4 v14', '#B8A07C', 1)}</g>` },
  fuliggine: { naam: 'Fuliggine', slot: 'gezicht', d: () => P('M95 137 C97 132 106 132 107 137 C109 142 102 145 98 143 C94 142 93 140 95 137Z', '#2B2622', 'opacity=".55"') + P('M118 146 c3 -3 9 -2 10 1 c1 3 -4 5 -7 4 c-3 -1 -4 -3 -3 -5Z', '#2B2622', 'opacity=".35"') },
  anelli: { naam: 'Tre anelli', slot: 'naast', box: [24, 44], d: () => `<g transform="translate(152 200)">${[[14, 30], [26, 22], [36, 32]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#D9A54A" stroke-width="4"/>${C(x, y - 10, 3, '#F4FAFB')}`).join('')}</g>` },
  plantmelk: { naam: 'Latte vegetale', slot: 'naast', box: [24, 66], d: () => `<g transform="translate(152 184)">${P('M6 66 V20 L14 8 H34 L42 20 V66Z', '#F4EDE1')}${P('M14 8 H34 L30 0 H18Z', '#5E7A3A')}${P('M6 20 H42', '#D9D2C4')}${E(24, 42, 9, 5, '#86A85A', 'transform="rotate(-35 24 42)"')}</g>` },
};
export function freeItems() { return Object.keys(ITEMS).filter(k => ITEMS[k].gratis); }

// Baard: buitenrand = precies de rand van het gezicht (iets erbuiten), zodat hij echt aan het hoofd vastzit.
// Bovenaan lopen bakkebaarden door tot onder het haar; de mond en wangen blijven vrij.
const F = n => Math.round(n * 10) / 10;
function beardPath(vorm, top = 114) {
  const out = [];
  if (vorm === 'hoekig') {
    const L = 64.5, R = 135.5, B = 173.5, r = 25;
    out.push(`M${L} ${top}`, `L${L} ${B - r}`, `Q${L} ${B} ${L + r} ${B}`, `L${R - r} ${B}`, `Q${R} ${B} ${R} ${B - r}`, `L${R} ${top}`);
  } else {
    const [cx, cy, rx, ry] = vorm === 'rond' ? [100, 134, 37.5, 38.5] : [100, 132, 33.5, 41.5];
    const a0 = Math.asin((top - cy) / ry); // negatief: boven het midden
    const n = 28;
    for (let i = 0; i <= n; i++) {
      const t = Math.PI - a0 - (i / n) * (Math.PI - 2 * a0); // van links-boven via de kin naar rechts-boven
      out.push(`${i ? 'L' : 'M'}${F(cx + rx * Math.cos(t))} ${F(cy + ry * Math.sin(t))}`);
    }
  }
  // binnenrand: bakkebaard 8 breed, dan een zachte boog onder de mond langs
  const xR = vorm === 'hoekig' ? 135.5 : vorm === 'rond' ? 100 + 37.5 * Math.cos(Math.asin((top - 134) / 38.5)) : 100 + 33.5 * Math.cos(Math.asin((top - 132) / 41.5));
  const xL = 200 - xR;
  out.push(`L${F(xR - 8)} ${top + 2}`, `L${F(xR - 9)} 140`, `C${F(xR - 14)} 154 112 159 100 159`, `C88 159 ${F(xL + 14)} 154 ${F(xL + 9)} 140`, `L${F(xL + 8)} ${top + 2}`, 'Z');
  return out.join(' ');
}
const BEARD = { ovaal: beardPath('ovaal'), rond: beardPath('rond'), hoekig: beardPath('hoekig') };
const BEARD_BALD = { ovaal: beardPath('ovaal', 124), rond: beardPath('rond', 124), hoekig: beardPath('hoekig', 124) };
function body(f, shirtOverride) {
  const skin = FACE_OPTIONS.huid.opties[f.huid] || FACE_OPTIONS.huid.opties.perzik;
  const shade = SHADE[f.huid] || SHADE.perzik;
  const hair = FACE_OPTIONS.haarkleur.opties[f.haarkleur] || '#3B2A20';
  const shirt = shirtOverride || FACE_OPTIONS.kleding.opties[f.kleding] || '#3F5A4A';
  const apron = APRON[f.kleding] || '#2B2622';
  let s = '';
  if (f.haar === 'lang') s += P('M58 132 C54 86 82 78 100 78 C120 78 148 88 142 132 L150 198 C130 206 70 206 50 198Z', hair);
  // Knot: een rond knotje boven op het hoofd, achter de haarlijn.
  if (f.haar === 'knot') s += C(100, 72, 15, hair) + P('M90 66 q10 -6 20 0', '#FFFFFF', 'opacity=".18"');
  if (f.haar === 'krullen') s += C(62, 120, 14, hair) + C(138, 120, 14, hair) + C(60, 146, 12, hair) + C(140, 146, 12, hair);
  s += P('M88 158 h24 v36 q-12 8 -24 0Z', shade);
  s += P('M30 250 C34 210 62 192 100 192 C138 192 166 210 170 250Z', shirt);
  s += P('M87 192 L100 214 L113 192Z', '#F4EDE1');
  s += P('M72 222 H128 L134 250 H66Z', apron) + S('M72 222 L80 196 M128 222 L120 196', apron, 4);
  s += E(67, 136, 6, 9, shade) + E(133, 136, 6, 9, shade);
  if (f.vorm === 'hoekig') s += `<rect x="66" y="94" width="68" height="78" rx="24" fill="${skin}"/>`;
  else if (f.vorm === 'rond') s += E(100, 134, 36, 37, skin);
  else s += E(100, 132, 32, 40, skin);
  if (f.baard === 'stoppels') s += P((f.haar === 'kaal' ? BEARD_BALD : BEARD)[f.vorm] || BEARD.ovaal, '#1F1712', 'opacity=".22"');
  s += C(80, 146, 6, '#E07A5F', 'opacity=".28"') + C(120, 146, 6, '#E07A5F', 'opacity=".28"');
  const closed = (x) => S(`M${x - 6} 129 q6 4 12 0`, '#2B2622');
  const open = (x) => C(x, 129, 3, '#2B2622');
  if (f.uitdrukking === 'tevreden') s += closed(88) + closed(112);
  else if (f.uitdrukking === 'knipoog') s += open(88) + closed(112);
  else s += open(88) + open(112);
  s += S('M84 119 h9 M107 119 h9', f.haar === 'kaal' ? shade : hair, 2.6);
  s += S('M100 132 q-4 9 2 11', shade, 2);
  if (f.baard === 'baard') s += P((f.haar === 'kaal' ? BEARD_BALD : BEARD)[f.vorm] || BEARD.ovaal, hair);
  if (f.uitdrukking === 'neutraal') s += S('M93 153 h14', '#8C3B2E', 2.2);
  else if (f.uitdrukking === 'knipoog') s += S('M93 153 q9 3 15 -3', '#8C3B2E', 2.2);
  else s += S('M92 152 q8 6 16 0', '#8C3B2E', 2.2);
  if (f.haar === 'kort' || f.haar === 'lang' || f.haar === 'knot') s += P('M64 128 C60 90 82 82 102 82 C124 82 142 94 136 128 C132 110 118 100 100 102 C84 104 70 112 64 128Z', hair);
  if (f.haar === 'krullen') s += C(70, 104, 14, hair) + C(86, 92, 15, hair) + C(104, 88, 15, hair) + C(122, 94, 14, hair) + C(134, 108, 12, hair) + C(64, 124, 9, hair);
  if (f.haar === 'kaal') s += P('M84 100 q10 -6 22 -2', '#FFFFFF', 'opacity=".25"');
  return s;
}

const ARCH = 'M6 250 V100 A94 94 0 0 1 194 100 V250';
// Gouden lijst om het boogvenster (Il Maestro)
const GOLD = `<path d="${ARCH}" fill="none" stroke="#B8862E" stroke-width="9"/><path d="${ARCH}" fill="none" stroke="#E8C26A" stroke-width="5"/><path d="M10 250 V100 A90 90 0 0 1 190 100 V250" fill="none" stroke="#F6E3A8" stroke-width="1.2" opacity=".8"/>${[[100, 6], [16, 80], [184, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#E8C26A" stroke="#B8862E" stroke-width="1.5"/>`).join('')}`;
// Lijsten (cornici) rond de boog. Punten langs de boog voor tegeltjes en blaadjes.
const archPts = (n, f) => Array.from({ length: n }, (_, i) => {
  const L = 150, R = Math.PI * 94, d = (i / (n - 1)) * (2 * L + R); let x, y;
  if (d < L) { x = 6; y = 250 - d; } else if (d < L + R) { const a = Math.PI - (d - L) / 94; x = 100 + 94 * Math.cos(a); y = 100 - 94 * Math.sin(a); } else { x = 194; y = 100 + (d - L - R); }
  return f(x, y, i);
}).join('');
const band = (...l) => l.map(([c, w, extra = '']) => `<path d="${ARCH}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/>`).join('');
const CORNICI = {
  cornice: GOLD,
  ulivo: band(['#6B4A2E', 10], ['#9A6E45', 6], ['#C49A6C', 1.4, 'stroke-dasharray="14 6 4 9" opacity=".8"']),
  marmo: band(['#CFCBC4', 11], ['#F3F0EA', 7], ['#9E9A94', 1, 'stroke-dasharray="3 22 9 30" opacity=".9"']),
  mosaico: band(['#2B2622', 10]) + archPts(46, (x, y, i) => `<rect x="${(x - 3.6).toFixed(1)}" y="${(y - 3.6).toFixed(1)}" width="7.2" height="7.2" rx="1" fill="${['#C8414B', '#E8C26A', '#3F7C9C', '#5E7A3A', '#F4EDE1'][i % 5]}"/>`),
  alloro: band(['#4F5A31', 2]) + archPts(40, (x, y, i) => `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="2.6" fill="${i % 2 ? '#6F8F45' : '#5E7A3A'}" transform="rotate(${i % 2 ? 40 : -40} ${x.toFixed(1)} ${y.toFixed(1)})"/>`),
  maiolica: band(['#2F5DA8', 12], ['#F7F2E8', 9]) + archPts(40, (x, y, i) => `<rect x="${(x - 2.6).toFixed(1)}" y="${(y - 2.6).toFixed(1)}" width="5.2" height="5.2" fill="${i % 2 ? '#2F5DA8' : '#E8B83A'}" transform="rotate(45 ${x.toFixed(1)} ${y.toFixed(1)})"/>`),
  felce: band(['#5E7A3A', 3]) + archPts(34, (x, y, i) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><ellipse cx="-3" cy="0" rx="5" ry="1.8" fill="#8FB060" transform="rotate(-35)"/><ellipse cx="3" cy="0" rx="5" ry="1.8" fill="#7FA35A" transform="rotate(35)"/></g>`),
  ottone: band(['#7A5E22', 10], ['#C2A04C', 6], ['#EBD58E', 1.4, 'stroke-dasharray="2 7" opacity=".9"']) + archPts(14, (x, y) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.6" fill="#EBD58E" stroke="#7A5E22" stroke-width="1"/>`),
  rame: band(['#8C4A2A', 10], ['#C97A4A', 6], ['#F0B48A', 1.2, 'opacity=".8"']) + [[100, 6], [16, 80], [184, 80], [6, 240], [194, 240]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#F0B48A" stroke="#8C4A2A" stroke-width="1"/>`).join(''),
};
// Item in de hand: onderarm met mouw, het item erin, vingers ervóór zodat het echt vastgehouden wordt.
function held(key, f, shirtOverride) {
  const it = ITEMS[key]; if (!it?.d) return '';
  const skin = FACE_OPTIONS.huid.opties[f.huid] || FACE_OPTIONS.huid.opties.perzik;
  const shade = SHADE[f.huid] || SHADE.perzik;
  const shirt = shirtOverride || FACE_OPTIONS.kleding.opties[f.kleding] || '#3F5A4A';
  const [xc, yb] = it.box || [24, 60];
  const hx = 146, hy = 228, sc = 0.78;
  return P('M182 250 C176 236 166 230 156 228 L140 236 C150 240 158 246 160 250Z', shirt) // onderarm met mouw
    + P('M140 236 L156 228 L159 233 L144 241Z', 'rgba(0,0,0,.18)') // mouwrand
    + E(hx + 2, hy + 4, 14, 9, shade) // handpalm (schaduwkant)
    + `<g transform="translate(${hx} ${hy}) scale(${sc}) translate(${-xc} ${-yb})">${it.d().replace(/^<g transform="translate\([^)]*\)">/, '<g>')}</g>`
    + E(hx - 10, hy - 2, 4.5, 6, skin, `transform="rotate(-20 ${hx - 10} ${hy - 2})"`) // duim
    + P(`M${hx - 8} ${hy + 2} q10 -4 22 0 q2 5 -2 9 q-10 3 -20 0 q-3 -4 0 -9Z`, skin) // vingers
    + S(`M${hx - 1} ${hy + 3} v6 M${hx + 6} ${hy + 3} v6`, shade, 1.2);
}
export function drawAvatar(f = DEFAULT_FACE, dressed = {}) {
  const face = { ...DEFAULT_FACE, ...(f || {}) };
  const bg = SCENES[dressed.achtergrond] ? dressed.achtergrond : 'toscana';
  const head = (dressed.hoofd || []);
  const shade = SHADE[face.huid] || SHADE.perzik;
  const cape = head.includes('cape') ? ITEMS.cape.d() : '';
  const hatShadow = head.some(k => ITEMS[k]?.schaduw) ? P('M66 112 C86 100 114 100 134 112 L134 120 C114 110 86 110 66 120Z', shade, 'opacity=".55"') : '';
  const rest = head.filter(k => k !== 'cape' && !ITEMS[k]?.kleding).map(k => ITEMS[k]?.d?.({ ...face, shirt: head.map(h => ITEMS[h]?.kleding).find(Boolean) }) || '').join('');
  const shirt = head.map(k => ITEMS[k]?.kleding).find(Boolean);
  const side = dressed.naast ? held(dressed.naast, face, shirt) : '';
  const frame = CORNICI[dressed.cornice] || '';
  return `<svg viewBox="0 0 200 250" role="img" aria-label="Jouw barista-avatar"><g clip-path="url(#arch)"><g filter="url(#oil)">${SCENES[bg]()}</g><g filter="url(#paint)">${head.includes('cape') ? P('M8 250 C14 196 52 176 100 176 C148 176 186 196 192 250Z', '#9E2B25') : ''}${body(face, shirt)}${cape}${hatShadow}${rest}${side}</g></g><path d="${ARCH}" fill="none" stroke="#2B2622" stroke-width="1.2" opacity=".5"/>${frame}</svg>`;
}
export function drawScene(key) {
  return `<svg viewBox="0 0 200 250" aria-hidden="true"><g clip-path="url(#arch)"><g filter="url(#oil)">${(SCENES[key] || SCENES.toscana)()}</g></g><path d="${ARCH}" fill="none" stroke="#2B2622" stroke-width="1.2" opacity=".5"/></svg>`;
}
export function drawItem(key) {
  const it = ITEMS[key]; if (!it) return '';
  if (it.slot === 'achtergrond') return drawScene(key);
  if (it.slot === 'cornice') return drawScene('toscana').replace('</svg>', `${CORNICI[key] || ''}</svg>`);
  // Op een neutraal hoofdje laten zien zodat hoed/bril/snor herkenbaar zijn
  if (it.slot === 'naast') return `<svg viewBox="0 0 200 250" aria-hidden="true" data-fit>${it.d()}</svg>`;
  const ghost = E(100, 132, 32, 40, '#E6DDCF') + P('M30 250 C34 210 62 192 100 192 C138 192 166 210 170 250Z', '#E6DDCF');
  const torso = ['cape', 'maglia', 'braccia'].includes(key);
  return `<svg viewBox="${torso ? '10 150 180 100' : '40 50 120 140'}" aria-hidden="true">${torso ? P('M30 250 C34 210 62 192 100 192 C138 192 166 210 170 250Z', '#E6DDCF') : ghost}${it.d()}</svg>`;
}
