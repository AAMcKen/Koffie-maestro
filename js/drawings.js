// Lijntekeningen: machines, bonen, landschap, iconen. Alles als SVG-tekst.
const S = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
export const svg = (vb, inner, extra = '') => `<svg viewBox="${vb}" ${S} aria-hidden="true" ${extra}>${inner}</svg>`;
const r = (x, y, w, h, rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
const c = (x, y, rr, fill) => `<circle cx="${x}" cy="${y}" r="${rr}"${fill ? ' fill="currentColor"' : ''}/>`;
const l = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}"/>`;
const p = (d, fill) => `<path d="${d}"${fill ? ` fill="${fill}"` : ''}/>`;

function cup(cx, y, w = 30) {
  const h = w * 0.55, x = cx - w / 2;
  return p(`M${x} ${y}h${w}v${h * 0.55}a${w / 2} ${h * 0.6} 0 0 1 -${w} 0z`) +
    p(`M${x + w} ${y + 4}a7 6 0 0 1 0 12`);
}
function controls(kind, x, y, w) {
  if (kind === 'scherm') return r(x, y - 9, w * 0.5, 18, 3) + c(x + w * 0.5 + 14, y, 4) + c(x + w * 0.5 + 26, y, 4);
  if (kind === 'knoppen') return [0, 1, 2, 3].map(i => c(x + 6 + i * 14, y, 4)).join('');
  if (kind === 'draaiknop') return c(x + 4, y, 3) + c(x + w - 14, y, 11) + l(x + w - 14, y, x + w - 8, y - 6);
  if (kind === 'touch') return r(x, y - 12, w * 0.62, 24, 4) + l(x + 8, y, x + w * 0.3, y);
  return c(x + 4, y, 3);
}

function volautomaat(o) {
  const w = { smal: 96, compact: 112, breed: 140 }[o.vorm] || 118;
  const h = o.vorm === 'compact' ? 120 : 140;
  const shift = o.melk === 'karaf' ? 12 : 0;
  const x = 100 - w / 2 + shift, top = 176 - h, cx = x + w / 2;
  let s = r(x, top, w, h, 10);
  s += r(x + 6, top - 8, w * 0.62, 8, 2) + l(x + 14, top - 16, x + 26, top - 16) + l(x + 34, top - 16, x + 46, top - 16);
  s += controls(o.bediening || 'draaiknop', x + 12, top + 24, w - 22);
  const sy = top + h * 0.45;
  s += r(cx - 24, sy, 48, 10, 2) + r(cx - 10, sy + 10, 20, 7, 1) + l(cx - 5, sy + 22, cx - 5, sy + 27) + l(cx + 5, sy + 22, cx + 5, sy + 27);
  s += cup(cx, top + h * 0.72, 30);
  s += l(x + 14, top + h - 14, x + w - 14, top + h - 14);
  s += p(`M${x + w} ${top + 22}h7v${h * 0.55}l-7 10`);
  if (o.melk === 'karaf') s += p(`M${x - 34} ${top + h - 10}v-36q0-8 6-10h16q6 2 6 10v36z`) + l(x - 32, top + h - 36, x - 8, top + h - 36) + p(`M${cx - 24} ${sy + 6}C${x - 10} ${sy + 4} ${x - 18} ${sy + 14} ${x - 22} ${top + h - 56}`);
  if (o.melk === 'stoompijp') s += p(`M${x + w} ${top + 40}h10v40l-4 12`) + c(x + w + 10, top + 34, 4);
  if (o.melk === 'automatisch') s += r(cx + 26, sy - 2, 10, 22, 3);
  return s;
}
function piston(o) {
  const w = o.vorm === 'breed' ? 150 : o.vorm === 'smal' ? 96 : 124;
  const h = o.vorm === 'compact' ? 104 : 118;
  const x = 100 - w / 2 - (o.melk === 'stoompijp' ? 8 : 0), top = 176 - h, cx = x + w / 2;
  let s = '';
  if (o.bonenbak) { s += p(`M${x + 10} ${top}l-6 -34h40l-6 34`) + l(x + 4, top - 34, x + 44, top - 34); }
  s += r(x, top, w, h, 8);
  s += l(x + (o.bonenbak ? 50 : 10), top - 6, x + w - 10, top - 6) + l(x + (o.bonenbak ? 50 : 10), top - 6, x + (o.bonenbak ? 50 : 10), top);
  if (o.manometer !== false) s += c(x + w - 24, top + 22, 11) + l(x + w - 24, top + 22, x + w - 18, top + 16);
  s += controls(o.bediening === 'scherm' ? 'scherm' : 'knoppen', x + 10, top + 22, (w - 40));
  const gy = top + 40;
  s += r(cx - 20, gy, 40, 12, 3) + r(cx - 24, gy + 12, 48, 9, 2) + p(`M${cx + 24} ${gy + 16}l34 6`) + c(cx + 60, gy + 22.5, 3);
  s += l(cx - 6, gy + 25, cx - 6, gy + 31) + l(cx + 6, gy + 25, cx + 6, gy + 31);
  s += cup(cx, gy + 38, 28);
  s += r(x + 10, top + h - 14, w - 20, 8, 2);
  if (o.melk === 'stoompijp' || o.melk === undefined) s += p(`M${x + w} ${top + 34}h8l4 46`) + c(x + w + 6, top + 26, 4);
  if (o.melk === 'karaf') s += p(`M${x + w + 4} ${top + h}v-30q0-6 5-8h14q5 2 5 8v30z`);
  return s;
}
function capsule(o) {
  const w = o.vorm === 'breed' ? 92 : 72, h = 128;
  const x = 100 - w / 2, top = 176 - h, cx = x + w / 2;
  let s = '';
  if (o.vorm === 'vertuo') s += p(`M${x} ${top + 30}a${w / 2} 30 0 0 1 ${w} 0v${h - 30}h-${w}z`) + l(x + 14, top + 18, x + w - 14, top + 18);
  else s += r(x, top, w, h, 10) + p(`M${x + 8} ${top}q${w / 2 - 8} -16 ${w - 16} 0`);
  s += controls(o.bediening || 'knoppen', x + 10, top + 34, w - 20);
  s += r(cx - 12, top + 50, 24, 10, 3) + l(cx, top + 64, cx, top + 70);
  s += cup(cx, top + 84, 26);
  s += l(x + 10, top + h - 12, x + w - 10, top + h - 12);
  s += p(`M${x + w} ${top + 20}h12v${h - 40}h-12`);
  return s;
}
function pad(o) {
  let s = p('M58 176c-6-60 4-104 26-118 18-12 52-10 62 6 6 10 4 22-6 26h-22v20h-60');
  s += p('M58 176h90') + p('M84 58c0-8 30-12 46-6');
  s += r(100, 90, 40, 10, 4) + l(108, 104, 108, 110) + l(132, 104, 132, 110);
  s += cup(108, 132, 22) + cup(134, 132, 22) + c(80, 120, 5);
  return s;
}
function filter(o) {
  if (o.stijl === 'toren') {
    return r(54, 30, 32, 120, 4) + p('M86 50h40v16h-40') + p('M100 66l8 28h14l8-28') + l(104, 74, 126, 74) +
      p('M98 112h40v6q0 26-6 40h-28q-6-14-6-40z') + p('M138 120a10 12 0 0 1 0 24') + r(48, 160, 104, 16, 3) + c(70, 140, 4);
  }
  return r(58, 34, 90, 30, 8) + p('M58 64v112h90v-112') + p('M74 64l8 26h44l8-26') +
    p('M82 116h46v8q0 26-6 42h-34q-6-16-6-42z') + p('M128 124a10 12 0 0 1 0 24') + l(66, 166, 142, 166) + c(70, 48, 4) + l(84, 48, 132, 48);
}
function moka() {
  return p('M74 176l10-54h32l10 54z') + p('M82 122l-4-6h44l-4 6') + p('M80 116l8-54h24l8 54') +
    p('M86 62h28l-4-10h-20z') + c(100, 48, 4) + p('M112 62l12-8') + p('M120 80c22 0 22 30 6 40') + l(80, 140, 120, 140);
}
function frenchpress() {
  return r(70, 64, 56, 112, 6) + l(70, 80, 126, 80) + l(70, 160, 126, 160) + p('M126 84c24 0 24 56 0 60') +
    r(66, 54, 64, 10, 4) + l(98, 54, 98, 26) + c(98, 22, 5) + l(76, 120, 120, 120) + p('M126 70l8-4');
}
function pourover(o) {
  if (o.stijl === 'chemex') return p('M74 30h52l-18 64 18 82h-52l18-82z') + p('M88 94h24l2 14h-28z') + l(98, 94, 102, 108);
  return p('M66 54h68l-20 44h-28z') + l(80, 62, 90, 92) + l(120, 62, 110, 92) + l(100, 60, 100, 94) + r(80, 98, 40, 6, 2) + p('M134 60c14 0 14 22 -6 26') +
    p('M76 112h48l-4 64h-40z') + p('M124 122a12 14 0 0 1 0 28') + l(78, 136, 122, 136);
}
function aeropress() {
  return r(80, 20, 40, 18, 3) + r(76, 38, 48, 90, 4) + l(76, 56, 124, 56) + l(84, 74, 116, 74) + l(84, 92, 116, 92) +
    p('M66 128h68') + p('M74 134h52v8q0 30-8 34h-36q-8-4-8-34z') + p('M126 142a12 12 0 0 1 0 22');
}
function coldbrew() {
  return r(70, 40, 60, 136, 10) + r(76, 26, 48, 14, 4) + r(88, 46, 24, 96, 6) + l(88, 70, 112, 70) + l(88, 94, 112, 94) + l(88, 118, 112, 118) + l(70, 150, 130, 150) + p('M130 60c18 0 18 40 0 44');
}
function cezve() {
  return p('M76 112h48l-6 64h-36z') + p('M74 112q26 -8 52 0') + p('M124 120l52 -34') + p('M128 126l52 -34') + l(80, 140, 120, 140);
}
function molen(o) {
  if (o.stijl === 'hand') return r(80, 60, 40, 110, 8) + l(80, 120, 120, 120) + l(100, 60, 100, 40) + l(100, 40, 140, 30) + c(142, 30, 6) + c(100, 40, 4) + l(86, 76, 86, 104);
  return p('M76 22h48l-8 42h-32z') + l(78, 34, 122, 34) + r(68, 64, 64, 96, 8) + c(100, 90, 12) + l(100, 90, 106, 82) +
    r(84, 122, 32, 10, 2) + p('M86 132v20h28v-20') + l(64, 176, 136, 176) + l(68, 160, 68, 176) + l(132, 160, 132, 176);
}
function opschuimer(o) {
  if (o.stijl === 'garde') return r(92, 30, 16, 60, 6) + l(100, 90, 100, 150) + c(100, 156, 8) + c(100, 44, 3);
  if (o.stijl === 'hand') return r(84, 100, 32, 70, 6) + l(100, 100, 100, 40) + c(100, 36, 5) + p('M90 112h20') + l(100, 112, 100, 160) + c(100, 162, 7);
  if (o.stijl === 'kan') return p('M70 70h54l-4 106h-46z') + p('M70 70l-8-8') + p('M124 90c16 0 16 40 -2 44') + l(72, 100, 122, 100);
  return p('M72 64h56v90q0 22-28 22t-28-22z') + r(70, 54, 60, 10, 5) + c(100, 48, 4) + p('M128 84c18 0 18 40 0 44') + l(72, 166, 128, 166) + c(90, 100, 3);
}

export const MACHINE_TYPES = {
  volautomaat: { naam: 'Volautomaat', draw: volautomaat, categorie: 'machine' },
  piston: { naam: 'Pistonmachine', draw: piston, categorie: 'machine' },
  capsule: { naam: 'Capsulemachine', draw: capsule, categorie: 'machine' },
  pad: { naam: 'Padmachine', draw: pad, categorie: 'machine' },
  filter: { naam: 'Filterkoffiezetter', draw: filter, categorie: 'machine' },
  moka: { naam: 'Mokapot', draw: moka, categorie: 'machine' },
  frenchpress: { naam: 'French press', draw: frenchpress, categorie: 'machine' },
  pourover: { naam: 'Pour-over', draw: pourover, categorie: 'machine' },
  aeropress: { naam: 'AeroPress', draw: aeropress, categorie: 'machine' },
  coldbrew: { naam: 'Cold brew', draw: coldbrew, categorie: 'machine' },
  cezve: { naam: 'Cezve (Turkse koffie)', draw: cezve, categorie: 'machine' },
  molen: { naam: 'Koffiemolen', draw: molen, categorie: 'molen' },
  opschuimer: { naam: 'Melkopschuimer', draw: opschuimer, categorie: 'opschuimer' },
};
export function drawMachine(type, look = {}, opts = {}) {
  const t = MACHINE_TYPES[type] || MACHINE_TYPES.volautomaat;
  // Op het aanrecht: geen eigen grondlijn, en onderkant precies op de rand.
  if (opts.aanrecht) return svg('0 0 200 180', t.draw(look || {}), `class="draw" preserveAspectRatio="xMidYMax meet"`);
  return svg('0 0 200 200', t.draw(look || {}) + l(36, 184, 164, 184), `class="draw"`);
}

// Koffiezak-icoon in 2-3 pastelkleuren (uit de foto), in de vorm van de verpakking.
export const BAG_SHAPES = { stazak: 'Stazakje', zijvouw: 'Zijvouwzak', blokbodem: 'Blokbodemzak', papier: 'Papieren zak met ventiel', blik: 'Blik', capsuledoos: 'Capsuledoos' };
const DEFAULT_BAG = ['#D8CDB8', '#F4EDE1', '#8A7F6E'];
function hashStr(str = '') { let h = 0; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); }
export function bagShape(bean = {}) {
  const v = bean.zakje?.vorm || bean.verpakking;
  return BAG_SHAPES[v] ? v : 'stazak';
}
export function drawBag(bean = {}, opts = {}) {
  if (opts.aanrecht) return drawBag(bean, { ...opts, aanrecht: false }).replace('viewBox="0 0 100 120"', 'viewBox="0 0 100 113" preserveAspectRatio="xMidYMax meet"').replace(/<ellipse cx="50" cy="114"[^>]*\/>/, '');
  const shape = opts.vorm || bagShape(bean);
  const [m, l, d] = opts.kleuren || bean.zakje?.kleuren || DEFAULT_BAG;
  const mark = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="5" ry="7" transform="rotate(25)" fill="${d}"/><path d="M-2 -5 q4 5 0 10" transform="rotate(25)" stroke="#F7F3EA" stroke-width="1.2" fill="none"/></g>`;
  let s = `<ellipse cx="50" cy="114" rx="34" ry="4" fill="#2B2622" opacity="0.08"/>`;
  if (shape === 'blokbodem') s += `<path d="M26 30 H74 V112 H26Z" fill="${m}"/><path d="M26 30 L30 12 H70 L74 30Z" fill="${l}"/><path d="M22 22 H78 V26 H22Z" fill="${d}"/><path d="M26 62 H74 V88 H26Z" fill="${l}"/>${mark(50, 75)}`;
  else if (shape === 'zijvouw') s += `<path d="M31 8 H69 V17 L75 28 V106 Q75 112 69 112 H31 Q25 112 25 106 V28 L31 17Z" fill="${m}"/><path d="M31 8 H69 V17 H31Z" fill="${d}" opacity="0.55"/><path d="M31 17 L25 28 V106 Q25 112 31 112 L33 104 V30Z M69 17 L75 28 V106 Q75 112 69 112 L67 104 V30Z" fill="${d}" opacity="0.16"/><path d="M33 48 H67 V84 H33Z" fill="${l}"/>${mark(50, 66)}`;
  else if (shape === 'papier') s += `<path d="M26 22 H74 L76 112 H24Z" fill="${m}"/><path d="M26 22 L30 8 H70 L74 22Z" fill="${l}"/><path d="M30 22 L50 30 L70 22" fill="none" stroke="${d}" stroke-width="1.6"/><circle cx="50" cy="44" r="6" fill="${l}"/><circle cx="50" cy="44" r="2.4" fill="${d}"/><path d="M24 70 H76 V96 H24Z" fill="${l}"/>${mark(50, 83)}`;
  else if (shape === 'blik') s += `<path d="M26 24 V104 a24 8 0 0 0 48 0 V24Z" fill="${m}"/><ellipse cx="50" cy="24" rx="24" ry="8" fill="${l}"/><path d="M26 56 H74 V82 H26Z" fill="${l}"/><ellipse cx="50" cy="24" rx="16" ry="4.5" fill="${d}" opacity="0.5"/>${mark(50, 69)}`;
  else if (shape === 'capsuledoos') s += `<path d="M18 46 L50 34 L82 46 V96 L50 110 L18 96Z" fill="${m}"/><path d="M18 46 L50 34 L82 46 L50 58Z" fill="${l}"/><path d="M50 58 V110 L82 96 V46Z" fill="${d}" opacity="0.35"/><circle cx="34" cy="70" r="5" fill="${l}"/><circle cx="34" cy="86" r="5" fill="${l}"/>${mark(66, 80)}`;
  else s += `<path d="M24 16 H76 L80 100 C80 108 74 112 66 112 H34 C26 112 20 108 20 100Z" fill="${m}"/><path d="M24 16 H76 V26 H24Z" fill="${l}"/><path d="M30 52 H70 V80 H30Z" fill="${l}"/>${mark(50, 66)}`;
  return `<svg viewBox="0 0 100 120" aria-hidden="true" class="bag">${s}</svg>`;
}

// Stapeltje naast de zak: hele bonen of een hoopje gemalen koffie, zwart-wit.
const PILE_BEANS = [[10, 33, 70], [22, 34, -20], [34, 34, 40], [46, 33, -60], [16, 24, -35], [28, 24, 15], [40, 25, -80], [23, 15, 55], [35, 16, -10]];
export function drawPile(gemalen = false) {
  if (gemalen) return `<svg viewBox="0 0 60 40" aria-hidden="true" class="pile"><path d="M4 39.2 C10 24 20 12 30 12 C40 12 50 24 56 39.2Z" fill="#faf7f1" stroke="#26221e" stroke-width="1.4"/>${[[20, 30], [30, 22], [38, 32], [26, 36], [44, 36], [34, 28], [16, 36], [30, 17], [24, 26], [40, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2" fill="#26221e"/>`).join('')}</svg>`;
  return `<svg viewBox="0 0 60 40" aria-hidden="true" class="pile">${PILE_BEANS.map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="6" ry="8.4" fill="#faf7f1" stroke="#26221e" stroke-width="1.4"/><path d="M-1.4 -6 q4.2 6 0 12" stroke="#26221e" stroke-width="1.3" fill="none"/></g>`).join('')}</svg>`;
}

// Kleine iconen
const ICONS = {
  postazione: r(5, 4, 14, 16, 2) + r(8, 7, 8, 3) + l(10, 13, 10, 16) + l(14, 13, 14, 16),
  dispensa: r(4, 4, 16, 16, 1.5) + l(12, 4, 12, 20) + l(4, 12, 20, 12) + l(7, 16, 9, 16) + l(15, 16, 17, 16) + l(7, 8, 9, 8),
  archivio: r(3, 4, 18, 5, 1) + p('M5 9v11h14V9') + l(10, 13, 14, 13),
  barista: c(12, 8, 4) + p('M4 21c1-5 4-8 8-8s7 3 8 8'),
  plus: l(12, 4, 12, 20) + l(4, 12, 20, 12),
  chev: p('M9 5l7 7-7 7'),
  back: p('M15 5l-7 7 7 7'),
  camera: p('M4 8h3l2-3h6l2 3h3v11H4z') + c(12, 13, 3.5),
  book: p('M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z M20 5.5C20 4.7 19.3 4 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z'),
  copy: r(8, 8, 12, 12, 2) + p('M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3'),
  share: p('M12 3v12') + p('M7 8l5-5 5 5') + p('M5 13v7h14v-7'),
  check: p('M5 12l5 5 9-10'),
  cal: r(4, 5, 16, 15, 2) + l(4, 10, 20, 10) + l(8, 3, 8, 7) + l(16, 3, 16, 7),
  cup: p('M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z') + p('M16 10h1.5a2.5 2.5 0 0 1 0 5H16') + p('M9 3c-1 2 1 3 0 5') + p('M12 3c-1 2 1 3 0 5'),
  trash: p('M5 7h14') + p('M9 7V4h6v3') + p('M7 7l1 13h8l1-13'),
  edit: p('M4 20h4L19 9l-4-4L4 16z'),
  star: p('M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z'),
  lock: r(6, 11, 12, 9, 2) + p('M8 11V8a4 4 0 0 1 8 0v3'),
  leaf: p('M5 19C5 9 11 5 20 4c0 9-4 15-14 15z') + p('M5 19c4-5 7-8 11-11'),
  info: c(12, 12, 9) + l(12, 11, 12, 16) + c(12, 8, .6, true),
  download: p('M12 4v11') + p('M7 10l5 5 5-5') + p('M5 20h14'),
  upload: p('M12 15V4') + p('M7 9l5-5 5 5') + p('M5 20h14'),
  gear: c(12, 12, 3) + p('M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1'),
  sparkle: p('M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z'),
  bell: p('M6 16V11a6 6 0 0 1 12 0v5l2 2H4z') + p('M10 20a2 2 0 0 0 4 0'),
  home: p('M4 11l8-7 8 7v9H4z'),
  scan: p('M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4') + l(7, 12, 17, 12),
  hanger: p('M12 6a2 2 0 1 1 2 2c-1 0-2 1-2 2l9 6H3l9-6'),
  medal: c(12, 15, 5) + p('M8 3l4 7 4-7'),
  face: c(12, 12, 9) + c(9, 10, .8, true) + c(15, 10, .8, true) + p('M8.5 14.5c2 2 5 2 7 0'),
  x: l(6, 6, 18, 18) + l(18, 6, 6, 18),
  phone: r(7, 2, 10, 20, 2) + l(11, 18, 13, 18),
  bag: p('M6 20l1-14h10l1 14z') + r(5, 3, 14, 3, 1),
  // instelparameters
  maling: c(12, 12, 8) + c(12, 12, 3) + l(12, 4, 12, 7) + l(18, 8, 16, 9.5) + l(6, 8, 8, 9.5),
  temp: p('M10 14V5a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z') + l(12, 9, 12, 16),
  dosis: r(4, 15, 16, 5, 1) + p('M7 15c0-4 2-7 5-7s5 3 5 7'),
  opbrengst: p('M6 10h10v4a5 5 0 0 1-10 0z') + p('M11 3v4'),
  volume: p('M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z'),
  sterkte: p('M8 5c4 0 6 3 6 6s-2 7-6 7-6-3-6-7 2-6 6-6z') + p('M16 7c3 0 5 2 5 5s-2 6-5 6'),
  preinfusie: p('M8 4c2 3 3 5 3 6a3 3 0 0 1-6 0c0-1 1-3 3-6z') + p('M16 10c2 3 3 5 3 6a3 3 0 0 1-6 0c0-1 1-3 3-6z'),
  druk: p('M4 16a8 8 0 1 1 16 0') + l(12, 16, 16, 10) + l(4, 16, 20, 16),
  zettijd: c(12, 13, 8) + l(12, 13, 12, 8) + l(12, 13, 15, 15) + l(10, 3, 14, 3),
  bloei: p('M12 20v-8') + p('M12 12c-4 0-6-3-6-6 4 0 6 2 6 6z') + p('M12 12c4 0 6-3 6-6-4 0-6 2-6 6z'),
  capsuletype: p('M6 9h12l-2 10H8z') + r(5, 6, 14, 3, 1),
  melk: p('M8 3h8v3l2 4v11H6V10l2-4z') + l(6, 13, 18, 13),
};
export function icon(name, cls = '') { return svg('0 0 24 24', ICONS[name] || ICONS.info, `class="ic ${cls}" stroke-width="1.7"`); }

// Geschilderd Italiaans landschap (zelfde olieverfstijl als de avatar-achtergronden); per tab een andere variant.
// Zachte, lichte kleuren zodat tekst erboven goed leesbaar blijft.
// Achtergrondlandschappen per tabblad. Elk een eigen Italiaans landschap en eigen licht, in dezelfde eenvoudige olieverfstijl.
const SKIES = {
  colline: ['#F6D9B8', '#EFC39A', '#F7E3C2', 690, 150, 34], // Toscane, gouden uur
  vigneto: ['#F3D3CF', '#E9B7B4', '#F6DCCB', 210, 132, 26], // Langhe, roze schemer
  lago: ['#D9DDEA', '#C6CBE0', '#F1DCCB', 640, 104, 20], // Comomeer, blauw uur met maan
  borgo: ['#F4D6C4', '#E8BFA4', '#F5E0C6', 250, 120, 30], // Umbrisch heuveldorp, avondzon
  costa: ['#DCE7E8', '#F0D9BE', '#F6E6CB', 700, 120, 28],
};
export function landscape(kind = 'colline') {
  const P = (d, f, o = 1) => `<path d="${d}" fill="${f}"${o < 1 ? ` opacity="${o}"` : ''}/>`;
  const cypress = (x, y, h = 34, c = '#66734A') => P(`M${x} ${y}c-7-${h * 0.35} -4-${h * 0.8} 0-${h}c4 ${h * 0.2} 7 ${h * 0.65} 0 ${h}z`, c);
  const pine = (x, y, c = '#7A8752') => P(`M${x - 1.5} ${y}h3v-30h-3z`, '#6B5A44') + P(`M${x - 26} ${y - 30}c6-12 40-14 52 0c-12 6-40 6-52 0z`, c);
  const house = (x, y, wall = '#F1E1C6', roof = '#C98466') => P(`M${x} ${y}h30v-16h-30z`, wall) + P(`M${x - 3} ${y - 16}l18-9 18 9z`, roof) + P(`M${x + 6} ${y - 10}h5v6h-5z M${x + 19} ${y - 10}h5v6h-5z`, '#8E6A4E');
  const [top, midc, low, sx, sy, sr] = SKIES[kind] || SKIES.colline;
  const sun = kind === 'lago' ? `<circle cx="${sx}" cy="${sy}" r="${sr}" fill="#FBF3E4" opacity=".9"/><circle cx="${sx + 8}" cy="${sy - 4}" r="${sr}" fill="${midc}" opacity=".95"/>`
    : `<circle cx="${sx}" cy="${sy}" r="${sr * 1.9}" fill="#FBE9CC" opacity=".35"/><circle cx="${sx}" cy="${sy}" r="${sr}" fill="#FBEBCB" opacity=".9"/>`;
  const clouds = `<path d="M${sx - 220} ${sy + 30}c40-10 90-8 140 0c-40 8-100 8-140 0z M${sx + 60} ${sy + 44}c30-8 80-8 120 0c-36 7-86 7-120 0z" fill="#FFF6EA" opacity=".55"/>`;
  const sky = `<rect width="900" height="400" fill="url(#lsky)"/>${sun}${clouds}`;
  let far, mid, near, front, extra;
  if (kind === 'vigneto') {
    // Langhe: glooiende wijngaarden in rijen, dorpje met toren op de heuveltop, roze lucht
    far = P('M0 158 C140 120 260 150 380 128 S600 112 720 140 S860 126 900 134 V400 H0Z', '#E4C9C0');
    mid = P('M0 200 C120 170 250 186 380 166 S640 172 900 186 V400 H0Z', '#C9C49A');
    near = P('M0 262 C200 236 380 268 560 246 S800 236 900 252 V400 H0Z', '#B9BE88');
    front = P('M0 318 C240 300 520 330 900 308 V400 H0Z', '#D9C6A0');
    extra = Array.from({ length: 9 }, (_, i) => `<path d="M${-40 + i * 110} 400 C${60 + i * 96} 320 ${200 + i * 70} 250 ${300 + i * 50} 196" stroke="#8F9A62" stroke-width="4" fill="none" opacity=".55"/>`).join('')
      + P('M360 166h22v-30h-22z M386 166h40v-18h-40z M430 166h26v-22h-26z', '#EAD3BC') + P('M360 136l11-8 11 8z M384 148l22-10 22 10z M428 144l15-9 15 9z', '#C47F6A')
      + P('M366 136h10v-26h-10z', '#E2C6A9') + P('M364 110l7-10 7 10z', '#B9705C') + cypress(470, 168, 30) + cypress(482, 170, 24) + pine(700, 182, '#8A8F5A');
  } else if (kind === 'lago') {
    // Comomeer: blauwe bergen, stil water met weerspiegeling, villa met cipressen, bootje
    far = P('M0 170 L90 110 L170 150 L260 84 L360 140 L450 96 L560 150 L650 92 L760 140 L840 104 L900 130 V400 H0Z', '#B9BCD3');
    mid = P('M0 196 C80 160 170 176 250 150 S420 168 520 160 S760 150 900 172 V400 H0Z', '#9FAFB4');
    near = P('M0 214 H900 V400 H0Z', '#BFD0D6') + `<path d="M60 240h160 M330 262h200 M600 236h130 M140 290h140 M520 300h180" stroke="#E6EEF0" stroke-width="3.5" opacity=".8"/>`
      + `<path d="M${640 - 6} 220 v60" stroke="#FBF3E4" stroke-width="8" opacity=".35"/>`;
    front = P('M0 330 C160 312 280 322 400 336 S700 322 900 314 V400 H0Z', '#C8C79E');
    extra = P('M270 214 C300 186 380 174 480 182 L510 214Z', '#B0B58A') + P('M330 196h64v-22h-64z', '#F3E3D3') + P('M326 174l36-14 36 14z', '#C98466') + P('M338 190h8v-9h-8z M356 190h8v-9h-8z M374 190h8v-9h-8z', '#9C7B66')
      + cypress(310, 210, 40, '#5E6E52') + cypress(412, 206, 46, '#5E6E52') + cypress(426, 208, 34, '#5E6E52')
      + P('M500 262c20 8 60 8 80 0l-8 8h-64z', '#7E5E48') + `<path d="M540 262v-24" stroke="#7E5E48" stroke-width="2"/>` + P('M542 240l18 18h-18z', '#F4EBDC')
      + pine(820, 330, '#7E8A58') + cypress(60, 334, 36, '#66734A');
    return wrap(sky + far + mid + near + extra + front);
  } else if (kind === 'borgo') {
    // Umbrisch heuveldorp op een heuvel, met muren en een toren, olijfbomen ervoor
    far = P('M0 160 C120 130 260 150 380 136 S620 122 900 146 V400 H0Z', '#E6CDB6');
    mid = P('M0 220 C120 200 200 160 330 150 S520 160 600 196 S800 214 900 206 V400 H0Z', '#C7C08F');
    near = P('M0 270 C200 252 360 276 540 258 S800 248 900 262 V400 H0Z', '#D3B27E');
    front = P('M0 318 C220 304 560 330 900 308 V400 H0Z', '#BFC795');
    extra = P('M290 160h34v-30l16-12 16 12v30h22v-56h14v56h44v-24l20-14 20 14v24h34v24H290z', '#EBD3B4') + P('M286 184h250v8H286z', '#D3B48F')
      + P('M362 104h14v-8h-14z M470 122l20-14 20 14z M324 130l16-12 16 12z', '#C98466') + cypress(270, 186, 42) + cypress(256, 190, 32) + cypress(560, 196, 36)
      + [120, 210, 640, 730, 820].map((x, i) => P(`M${x - 2} ${292 - i % 2 * 6}h4v-14h-4z`, '#6B5A44') + P(`M${x - 22} ${280 - i % 2 * 6}c6-14 38-14 44 0c-10 8-34 8-44 0z`, '#9BA27A')).join('');
  } else if (kind === 'costa') {
    far = P('M0 150 C110 118 230 140 340 124 S560 100 700 126 S860 116 900 126 V400 H0Z', '#E3D3B3');
    mid = P('M0 200 H900 V400 H0Z', '#B5CDD0');
    near = P('M0 236 H900 V400 H0Z', '#9DBDC3') + `<path d="M80 262h120 M420 284h160 M680 256h110" stroke="#D8E6E4" stroke-width="4" opacity=".8"/>`;
    front = P('M0 320 C200 304 360 326 520 312 S780 300 900 316 V400 H0Z', '#E6D4AE');
    extra = P('M470 200 C520 150 640 116 900 110 V200Z', '#D7C49B') + house(540, 182) + house(590, 160) + house(640, 146) + house(700, 136) + cypress(510, 198, 30) + pine(360, 196);
  } else {
    // Toscane: gouden uur, slingerweg met cipressenlaan naar een boerderij
    far = P('M0 150 C110 118 230 140 340 124 S560 100 700 126 S860 116 900 126 V400 H0Z', '#EBD0AE');
    mid = P('M0 196 C150 166 270 192 430 172 S710 150 900 182 V400 H0Z', '#C9C68E');
    near = P('M0 250 C190 222 330 256 510 236 S770 218 900 244 V400 H0Z', '#DDB57A');
    front = P('M0 300 C220 284 560 312 900 292 V400 H0Z', '#BFC795');
    // Weg in perspectief: breed vooraan, rustige S-bocht, smal bij de boerderij op de heuvel
    const pt = t => { const u = 1 - t; const y = 177 + (404 - 177) * (u * u * 0.45 + u * 0.55); const x = 489 + Math.sin(t * Math.PI * 1.4) * 80 * u; return [x, y, u]; };
    const ts = Array.from({ length: 25 }, (_, i) => i / 24);
    const L = ts.map(t => { const [x, y, u] = pt(t); return [x - (3 + 44 * u), y]; }), R = ts.map(t => { const [x, y, u] = pt(t); return [x + (3 + 44 * u), y]; }).reverse();
    const road = P('M' + [...L, ...R].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(' L') + 'Z', '#EEDCB8', .92);
    const side = [[0.04, -1], [0.1, 1], [0.2, -1], [0.28, 1], [0.38, -1], [0.46, 1], [0.56, -1], [0.64, 1], [0.74, -1], [0.82, 1]];
    const laan = side.map(([t, sd]) => { const [x, y, u] = pt(t); return cypress(x + sd * (9 + 62 * u), y, 14 + 42 * u, '#5F6C45'); }).join('');
    extra = road + house(474, 176) + laan + cypress(140, 182, 40) + cypress(154, 186, 30) + pine(260, 176) + cypress(720, 166, 40) + cypress(734, 170, 30) + house(780, 160, '#EFDCC0');
    return wrap(sky + far + mid + near + front + extra);
  }
  return wrap(sky + far + mid + extra + near + front);
  function wrap(inner) {
    return `<svg viewBox="0 0 900 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>
    <linearGradient id="lsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}" stop-opacity="0"/><stop offset=".45" stop-color="${midc}" stop-opacity=".65"/><stop offset="1" stop-color="${low}"/></linearGradient>
    <linearGradient id="lfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity="1"/></linearGradient>
    <mask id="lmask"><rect width="900" height="400" fill="url(#lfade)"/></mask>
    <filter id="oilL" x="-5%" y="-5%" width="110%" height="110%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.05" numOctaves="3" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="16" xChannelSelector="R" yChannelSelector="G" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.03 0.08" numOctaves="3" seed="9" result="b"/><feDiffuseLighting in="b" surfaceScale="1.4" lighting-color="#FFFFFF" result="l"><feDistantLight azimuth="235" elevation="60"/></feDiffuseLighting><feComposite in="d" in2="l" operator="arithmetic" k1="0.45" k2="0.6" k3="0" k4="0" result="p"/><feComposite in="p" in2="d" operator="in"/></filter>
  </defs><g mask="url(#lmask)" opacity=".88"><g filter="url(#oilL)">${inner}</g></g></svg>`;
  }
}
