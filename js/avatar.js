// Avatar in vlakke kleurvlakken (Italiaanse affichestijl) in een boogvenster, met geschilderde Italiaanse achtergrond.
// Het oliefilter (#oil) en de boog (#arch) staan één keer in index.html.

export const FACE_OPTIONS = {
  vorm: { label: 'Gezichtsvorm', opties: { ovaal: 'Ovaal', rond: 'Rond', hoekig: 'Hoekig' } },
  huid: { label: 'Huidskleur', kleur: true, opties: { licht: '#F0C9A6', perzik: '#E8B48C', getint: '#C99572', bruin: '#9E6844', donker: '#7E4E33' } },
  haar: { label: 'Haar', opties: { kaal: 'Kaal', kort: 'Kort', lang: 'Lang', krullen: 'Krullen' } },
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
const SCENES = {
  toscana: () => `<rect width="200" height="250" fill="#EBC793"/><rect width="200" height="90" fill="#F0D6A8"/>${C(140, 70, 16, '#F7E6C2')}${P('M0 120 C40 104 70 110 100 118 S160 100 200 112 V250 H0Z', '#B9A673')}${P('M0 150 C50 132 90 140 130 150 S180 136 200 142 V250 H0Z', '#8E9656')}${P('M0 186 C60 170 110 182 200 172 V250 H0Z', '#C98F4E')}${P('M0 212 C70 204 130 214 200 206 V250 H0Z', '#6F7A40')}${P('M30 150 q5 -44 10 0z M44 152 q4 -32 8 0z M168 140 q5 -48 10 0z M156 144 q4 -30 8 0z', '#3E4A2A')}${P('M118 132 h18 v10 h-18z', '#E8D2AE')}${P('M116 132 l11 -7 l11 7z', '#B5573A')}`,
  roma: () => `<rect width="200" height="250" fill="#E2A458"/><rect width="200" height="96" fill="#F1D3A4"/>${P('M0 250 V120 H200 V250Z', '#C97D3E')}${P('M20 250 V170 a18 18 0 0 1 36 0 V250z M82 250 V170 a18 18 0 0 1 36 0 V250z M144 250 V170 a18 18 0 0 1 36 0 V250z', '#7B4426')}${P('M0 132 H200 V140 H0Z', '#B46B33')}${S('M150 98 V40', '#5B4A32', 4)}${P('M112 44 C120 26 150 20 178 28 C196 32 200 44 188 48 C168 54 130 54 112 44Z', '#4F5A31')}`,
  amalfi: () => `<rect width="200" height="250" fill="#CFE0E3"/><rect width="200" height="80" fill="#E7EEE6"/>${P('M0 118 H200 V250 H0Z', '#3F7C9C')}${P('M0 140 H200 V250 H0Z', '#2E6585')}${P('M110 250 V120 C130 96 160 86 200 84 V250Z', '#9A8A5E')}${P('M122 122 h16 v14 h-16z M142 110 h14 v16 h-14z M160 100 h18 v14 h-18z M132 140 h18 v14 h-18z M156 128 h16 v18 h-16z M176 118 h20 v16 h-20z', '#F1E3C8')}${P('M142 110 h14 v6 h-14z M160 100 h18 v5 h-18z M156 128 h16 v6 h-16z', '#D98B5F')}${P('M122 122 h16 v5 h-16z M176 118 h20 v5 h-20z M132 140 h18 v5 h-18z', '#E7B04F')}${P('M0 210 C40 196 70 204 110 214 V250 H0Z', '#5E7A3A')}${C(22, 206, 6, '#F2C641')}${C(40, 198, 5, '#F2C641')}${C(58, 208, 6, '#E9B832')}`,
  venezia: () => `<rect width="200" height="250" fill="#E9C3B4"/><rect width="200" height="70" fill="#D7B5C4"/>${C(56, 78, 14, '#F6D7B0')}${P('M0 170 V96 h26 v-10 h10 v10 h20 v74z', '#B9776A')}${P('M120 170 V80 c0 -14 18 -14 18 0 v-6 h28 v10 h34 v86z', '#A86455')}${P('M60 170 V112 h50 v58z', '#C88F74')}${P('M66 126 a5 5 0 0 1 10 0 v10 h-10z M82 126 a5 5 0 0 1 10 0 v10 h-10z M98 126 a5 5 0 0 1 10 0 v10 h-10z M130 104 a5 5 0 0 1 10 0 v12 h-10z M150 104 a5 5 0 0 1 10 0 v12 h-10z M172 104 a5 5 0 0 1 10 0 v12 h-10z', '#5E3A36')}${P('M0 170 H200 V250 H0Z', '#4E8C8A')}${P('M0 196 H200 V250 H0Z', '#3B7473')}${S('M20 186 h60 M110 208 h70 M40 226 h50', '#8CC0B5', 3)}${S('M20 250 V150', '#2B2622', 3)}${P('M18 156 h4 v8 h-4z M18 176 h4 v8 h-4z M18 196 h4 v8 h-4z', '#C8414B')}`,
  verde: () => `<rect width="200" height="250" fill="#DCE8C8"/><rect width="200" height="90" fill="#EEF2DC"/>${C(50, 64, 14, '#F7F1D6')}${P('M0 118 C50 100 90 112 130 116 S180 100 200 108 V250 H0Z', '#A9C27E')}${P('M0 150 C60 132 110 146 200 136 V250 H0Z', '#7FA35A')}${P('M0 190 C60 176 120 190 200 180 V250 H0Z', '#5E8A44')}${P('M24 140 q5 -40 10 0z M150 128 q5 -44 10 0z M164 132 q4 -30 8 0z', '#34502A')}`,
  sole: () => `<rect width="200" height="250" fill="#F2B880"/><rect width="200" height="80" fill="#E99A7A"/>${C(100, 128, 34, '#F7D58C')}${P('M0 140 H200 V250 H0Z', '#C46E5A')}${P('M0 160 H200 V250 H0Z', '#9A5148')}${S('M30 172 h50 M110 190 h60 M50 212 h40', '#F2B880', 3)}`,
  mappa: () => `<rect width="200" height="250" fill="#EADCBC"/>${P('M20 60 C40 40 80 50 84 70 S60 110 40 104 S10 80 20 60Z', '#C9B68A')}${P('M120 50 C150 40 190 56 186 80 S150 110 130 96 S100 64 120 50Z', '#C9B68A')}${P('M40 150 C60 136 90 146 88 170 S60 210 46 196 S26 164 40 150Z', '#C9B68A')}${P('M130 150 C160 140 186 160 176 186 S140 206 130 190 S112 160 130 150Z', '#C9B68A')}${S('M60 80 C100 60 130 80 150 70', '#9C3B2E', 1.6).replace('/>', ' stroke-dasharray="3 5"/>')}${C(150, 70, 4, '#9C3B2E')}`,
  scaffale: () => `<rect width="200" height="250" fill="#D9C2A0"/>${P('M0 0 H200 V30 H0Z', '#C4A57C')}${P('M10 80 H190 V86 H10Z M10 140 H190 V146 H10Z', '#7B5A3A')}${[20, 44, 70, 120, 146, 170].map((x, i) => `<rect x="${x}" y="${50 + (i % 2) * 6}" width="16" height="${30 - (i % 2) * 6}" rx="3" fill="${['#B5573A', '#3F7C9C', '#E7B04F', '#5E7A3A', '#9E2B25', '#F1E3C8'][i]}"/>`).join('')}${[24, 60, 132, 166].map((x, i) => `<rect x="${x}" y="112" width="18" height="28" rx="4" fill="${['#F1E3C8', '#6B3E26', '#E7B04F', '#3F5A4A'][i]}"/>`).join('')}${P('M0 200 H200 V250 H0Z', '#7B5A3A')}`,
  cuori: () => `<rect width="200" height="250" fill="#F1CFCB"/><rect width="200" height="100" fill="#F6DDD6"/>${[[34, 60], [160, 50], [26, 160], [176, 150], [70, 30], [130, 96]].map(([x, y]) => P(`M${x} ${y + 8}l-10 -10c-5 -5 0 -13 6 -10l4 3 4 -3c6 -3 11 5 6 10z`, '#D9827C')).join('')}${P('M0 200 C60 190 140 204 200 196 V250 H0Z', '#E3AAA3')}`,
  bolle: () => `<rect width="200" height="250" fill="#CFE3EA"/><rect width="200" height="100" fill="#E3EEF1"/>${[[34, 60, 12], [160, 50, 16], [26, 160, 10], [176, 150, 12], [70, 30, 7], [130, 96, 8]].map(([x, y, r]) => C(x, y, r, '#F4FAFB', 'opacity=".85"')).join('')}${P('M0 204 C60 194 140 210 200 200 V250 H0Z', '#9FC3CE')}`,
  molen: () => `<rect width="200" height="250" fill="#CFDDE6"/><rect width="200" height="90" fill="#E4ECF0"/>${P('M0 150 H200 V250 H0Z', '#8FB06A')}${P('M0 176 H200 V250 H0Z', '#6E9450')}${S('M0 196 H200 M0 220 H200', '#5C8AA0', 3)}${P('M30 150 l6 -50 h12 l6 50z', '#7B4426')}${S('M42 100 L14 72 M42 100 L70 72 M42 100 L14 128 M42 100 L70 128', '#F4EDE1', 4)}${C(42, 100, 3, '#2B2622')}`,
  piantagione: () => `<rect width="200" height="250" fill="#E4E6C8"/><rect width="200" height="80" fill="#EFEBD2"/>${C(150, 60, 14, '#F7EBC8')}${P('M0 110 C50 92 110 100 200 90 V250 H0Z', '#A9B67E')}${P('M0 140 C60 124 130 136 200 126 V250 H0Z', '#7E9A56')}${P('M0 178 C70 164 140 176 200 168 V250 H0Z', '#5E7A3A')}${[[20, 124], [52, 118], [84, 122], [120, 116], [156, 112], [186, 110], [30, 160], [70, 156], [110, 160], [150, 152], [188, 150]].map(([x, y]) => E(x, y, 11, 8, '#3F5A2E') + C(x - 3, y + 2, 1.8, '#C8414B') + C(x + 3, y + 3, 1.8, '#C8414B')).join('')}`,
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
  bolle: { naam: 'Bolle', slot: 'achtergrond' },
  molen: { naam: 'Mulino', slot: 'achtergrond' },
  foglie: { naam: 'Foglie', slot: 'achtergrond' },
  piantagione: { naam: 'Piantagione', slot: 'achtergrond' },
  // hoofd en gezicht
  snor: { naam: 'Baffi', slot: 'gezicht', d: (f) => P('M100 145 C95 141 86 141 82 146 C80 149 76 149 74 146 C76 153 87 153 100 148 C113 153 124 153 126 146 C124 149 120 149 118 146 C114 141 105 141 100 145Z', FACE_OPTIONS.haarkleur.opties[f?.haarkleur] || '#3B2A20') },
  monocle: { naam: 'Monocolo', slot: 'gezicht', d: () => `<circle cx="112" cy="129" r="9" fill="#F4FAFB" fill-opacity=".35" stroke="#D9A54A" stroke-width="2.4"/>${S('M121 132 C128 146 128 166 122 178', '#D9A54A', 1.4)}` },
  zonnebril: { naam: 'Occhiali da sole', slot: 'gezicht', d: () => `<rect x="77" y="122" width="20" height="13" rx="5" fill="#2B2622"/><rect x="103" y="122" width="20" height="13" rx="5" fill="#2B2622"/>${S('M97 126 h6 M77 126 l-9 -3 M123 126 l9 -3', '#2B2622', 2)}${S('M81 125 l5 0', '#FFFFFF', 1.5)}` },
  cape: { naam: 'Mantello', slot: 'gezicht', d: () => `${P('M18 250 C22 214 44 196 74 190 L64 250Z M182 250 C178 214 156 196 126 190 L136 250Z', '#B8352D')}${C(80, 198, 4.5, '#D9A54A')}${C(120, 198, 4.5, '#D9A54A')}${S('M84 198 Q100 206 116 198', '#D9A54A', 1.6)}` },
  corna: { naam: 'Cornetti', slot: 'hoofd', d: () => P('M74 96 C66 84 66 72 72 64 C74 76 80 84 88 88Z M126 96 C134 84 134 72 128 64 C126 76 120 84 112 88Z', '#C8414B') },
  kroon: { naam: 'Corona d\'alloro', slot: 'hoofd', d: () => [[66, 104, -60], [72, 92, -40], [84, 84, -20], [100, 81, 0], [116, 84, 20], [128, 92, 40], [134, 104, 60]].map(([x, y, a]) => E(x, y, 9, 4.5, a % 40 ? '#6F8F45' : '#86A85A', `transform="rotate(${a} ${x} ${y})"`)).join('') },
  cowboy: { naam: 'Cappello', slot: 'hoofd', schaduw: true, d: () => `<g transform="rotate(-7 100 96)">${P('M72 98 C72 68 82 60 100 66 C118 60 128 68 128 98Z', '#A06B3B')}${P('M72 88 H128 V97 H72Z', '#3B2A20')}${E(100, 99, 54, 10, '#8A5A30')}${P('M92 66 q8 8 16 0', '#7E5229')}</g>` },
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
  cupje: { naam: 'Capsula', slot: 'naast', box: [24, 46], d: () => `<g transform="translate(152 200)">${P('M8 14 H40 L34 46 H14Z', '#C6CBCF')}<rect x="4" y="6" width="40" height="9" rx="3" fill="#A8AEB3"/>${S('M16 28 H32', '#8A9096', 2)}</g>` },
  dripper: { naam: 'Filtro', slot: 'naast', box: [24, 52], d: () => `<g transform="translate(152 196)">${P('M4 6 H44 L32 34 H16Z', '#F4EDE1')}${P('M4 6 H44 L42 11 H6Z', '#D9D2C4')}${P('M12 34 H36 V39 H12Z', '#B5573A')}${P('M10 40 H38 L36 52 H12Z', '#6B3E26')}</g>` },
  spina: { naam: 'Spina eco', slot: 'naast', box: [24, 48], d: () => `<g transform="translate(152 200)">${C(24, 24, 22, '#86A85A')}${S('M24 12 V24', '#F4EDE1', 4)}${S('M15 17 a12 12 0 1 0 18 0', '#F4EDE1', 4)}</g>` },
  riciclo: { naam: 'Capsula riciclata', slot: 'naast', box: [24, 48], d: () => `<g transform="translate(152 200)">${P('M8 14 H40 L33 44 H15Z', '#C6CBCF')}<rect x="4" y="8" width="40" height="8" rx="3" fill="#A8AEB3"/>${S('M17 30 a7 7 0 0 1 12 -4 M31 30 a7 7 0 0 1 -12 4', '#5E7A3A', 2.4)}</g>` },
  lattiera: { naam: 'Lattiera', slot: 'naast', box: [24, 56], d: () => `<g transform="translate(152 190)">${P('M8 8 L2 2 H40 V56 H8Z', '#C6CBCF')}${P('M8 8 H40 V14 H8Z', '#F4EDE1')}${S('M40 18 q12 4 0 26', '#8A9096', 4)}${P('M12 30 H36 V50 H12Z', '#A8AEB3', 'opacity=".5"')}</g>` },
  plantmelk: { naam: 'Latte vegetale', slot: 'naast', box: [24, 66], d: () => `<g transform="translate(152 184)">${P('M6 66 V20 L14 8 H34 L42 20 V66Z', '#F4EDE1')}${P('M14 8 H34 L30 0 H18Z', '#5E7A3A')}${P('M6 20 H42', '#D9D2C4')}${E(24, 42, 9, 5, '#86A85A', 'transform="rotate(-35 24 42)"')}</g>` },
};
export function freeItems() { return Object.keys(ITEMS).filter(k => ITEMS[k].gratis); }

// Baard volgt per gezichtsvorm de rand van het gezicht en loopt via de bakkebaarden door tot in het haar.
const BEARD = {
  ovaal: 'M69 112 L74 112 L75 140 C80 152 90 157 100 157 C110 157 120 152 125 140 L126 112 L131 112 C134 128 134 150 128 162 C121 176 110 179 100 179 C90 179 79 176 72 162 C66 150 66 128 69 112Z',
  rond: 'M65 116 L70 116 L72 142 C78 154 89 158 100 158 C111 158 122 154 128 142 L130 116 L135 116 C138 134 137 152 130 162 C122 172 111 174 100 174 C89 174 78 172 70 162 C63 152 62 134 65 116Z',
  hoekig: 'M66 112 L72 112 L73 142 C78 153 89 157 100 157 C111 157 122 153 127 142 L128 112 L134 112 L134 154 C134 168 124 176 110 176 L90 176 C76 176 66 168 66 154Z',
};
function body(f) {
  const skin = FACE_OPTIONS.huid.opties[f.huid] || FACE_OPTIONS.huid.opties.perzik;
  const shade = SHADE[f.huid] || SHADE.perzik;
  const hair = FACE_OPTIONS.haarkleur.opties[f.haarkleur] || '#3B2A20';
  const shirt = FACE_OPTIONS.kleding.opties[f.kleding] || '#3F5A4A';
  const apron = APRON[f.kleding] || '#2B2622';
  let s = '';
  if (f.haar === 'lang') s += P('M58 132 C54 86 82 78 100 78 C120 78 148 88 142 132 L150 198 C130 206 70 206 50 198Z', hair);
  if (f.haar === 'krullen') s += C(62, 120, 14, hair) + C(138, 120, 14, hair) + C(60, 146, 12, hair) + C(140, 146, 12, hair);
  s += P('M88 158 h24 v36 q-12 8 -24 0Z', shade);
  s += P('M30 250 C34 210 62 192 100 192 C138 192 166 210 170 250Z', shirt);
  s += P('M87 192 L100 214 L113 192Z', '#F4EDE1');
  s += P('M72 222 H128 L134 250 H66Z', apron) + S('M72 222 L80 196 M128 222 L120 196', apron, 4);
  s += E(67, 136, 6, 9, shade) + E(133, 136, 6, 9, shade);
  if (f.vorm === 'hoekig') s += `<rect x="66" y="94" width="68" height="78" rx="24" fill="${skin}"/>`;
  else if (f.vorm === 'rond') s += E(100, 134, 36, 37, skin);
  else s += E(100, 132, 32, 40, skin);
  if (f.baard === 'stoppels') s += P('M70 142 C72 166 86 174 100 174 C114 174 128 166 130 142 C124 156 114 160 100 160 C86 160 76 156 70 142Z', '#1F1712', 'opacity=".28"');
  s += C(80, 146, 6, '#E07A5F', 'opacity=".28"') + C(120, 146, 6, '#E07A5F', 'opacity=".28"');
  const closed = (x) => S(`M${x - 6} 129 q6 4 12 0`, '#2B2622');
  const open = (x) => C(x, 129, 3, '#2B2622');
  if (f.uitdrukking === 'tevreden') s += closed(88) + closed(112);
  else if (f.uitdrukking === 'knipoog') s += open(88) + closed(112);
  else s += open(88) + open(112);
  s += S('M84 119 h9 M107 119 h9', f.haar === 'kaal' ? shade : hair, 2.6);
  s += S('M100 132 q-4 9 2 11', shade, 2);
  if (f.baard === 'baard') s += P(BEARD[f.vorm] || BEARD.ovaal, hair);
  if (f.uitdrukking === 'neutraal') s += S('M93 153 h14', '#8C3B2E', 2.2);
  else if (f.uitdrukking === 'knipoog') s += S('M93 153 q9 3 15 -3', '#8C3B2E', 2.2);
  else s += S('M92 152 q8 6 16 0', '#8C3B2E', 2.2);
  if (f.haar === 'kort' || f.haar === 'lang') s += P('M64 128 C60 90 82 82 102 82 C124 82 142 94 136 128 C132 110 118 100 100 102 C84 104 70 112 64 128Z', hair);
  if (f.haar === 'krullen') s += C(70, 104, 14, hair) + C(86, 92, 15, hair) + C(104, 88, 15, hair) + C(122, 94, 14, hair) + C(134, 108, 12, hair) + C(64, 124, 9, hair);
  if (f.haar === 'kaal') s += P('M84 100 q10 -6 22 -2', '#FFFFFF', 'opacity=".25"');
  return s;
}

const ARCH = 'M6 250 V100 A94 94 0 0 1 194 100 V250';
// Item in de hand: onderarm met mouw, het item erin, vingers ervóór zodat het echt vastgehouden wordt.
function held(key, f) {
  const it = ITEMS[key]; if (!it?.d) return '';
  const skin = FACE_OPTIONS.huid.opties[f.huid] || FACE_OPTIONS.huid.opties.perzik;
  const shade = SHADE[f.huid] || SHADE.perzik;
  const shirt = FACE_OPTIONS.kleding.opties[f.kleding] || '#3F5A4A';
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
  const rest = head.filter(k => k !== 'cape').map(k => ITEMS[k]?.d?.(face) || '').join('');
  const side = dressed.naast ? held(dressed.naast, face) : '';
  return `<svg viewBox="0 0 200 250" role="img" aria-label="Jouw barista-avatar"><g clip-path="url(#arch)"><g filter="url(#oil)">${SCENES[bg]()}</g><g filter="url(#paint)">${head.includes('cape') ? P('M8 250 C14 196 52 176 100 176 C148 176 186 196 192 250Z', '#9E2B25') : ''}${body(face)}${cape}${hatShadow}${rest}${side}</g></g><path d="${ARCH}" fill="none" stroke="#2B2622" stroke-width="1.2" opacity=".5"/></svg>`;
}
export function drawScene(key) {
  return `<svg viewBox="0 0 200 250" aria-hidden="true"><g clip-path="url(#arch)"><g filter="url(#oil)">${(SCENES[key] || SCENES.toscana)()}</g></g><path d="${ARCH}" fill="none" stroke="#2B2622" stroke-width="1.2" opacity=".5"/></svg>`;
}
export function drawItem(key) {
  const it = ITEMS[key]; if (!it) return '';
  if (it.slot === 'achtergrond') return drawScene(key);
  // Op een neutraal hoofdje laten zien zodat hoed/bril/snor herkenbaar zijn
  if (it.slot === 'naast') return `<svg viewBox="0 0 200 250" aria-hidden="true" data-fit>${it.d()}</svg>`;
  const ghost = E(100, 132, 32, 40, '#E6DDCF') + P('M30 250 C34 210 62 192 100 192 C138 192 166 210 170 250Z', '#E6DDCF');
  return `<svg viewBox="${key === 'cape' ? '10 150 180 100' : '40 50 120 140'}" aria-hidden="true">${key === 'cape' ? P('M30 250 C34 210 62 192 100 192 C138 192 166 210 170 250Z', '#E6DDCF') : ghost}${it.d()}</svg>`;
}
