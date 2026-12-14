// Avatar: zwart-witte lijntekening, genderneutraal. Gezicht + max 2 hoofd/gezicht-items, 1 item ernaast, 1 achtergrond.
const A = 'fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const P = (d, f) => `<path d="${d}"${f ? ` fill="${f}"` : ''}/>`;
const C = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}"${f ? ` fill="${f}"` : ''}/>`;

export const FACE_OPTIONS = {
  vorm: { label: 'Gezichtsvorm', opties: { rond: 'Rond', ovaal: 'Ovaal', hoekig: 'Hoekig' } },
  haar: { label: 'Haar', opties: { kaal: 'Kaal', kort: 'Kort', lang: 'Lang', krullen: 'Krullen' } },
  baard: { label: 'Gezichtshaar', opties: { geen: 'Geen', stoppels: 'Stoppels', baard: 'Baard' } },
  uitdrukking: { label: 'Uitdrukking', opties: { glimlach: 'Glimlach', neutraal: 'Neutraal', knipoog: 'Knipoog' } },
};
export const DEFAULT_FACE = { vorm: 'ovaal', haar: 'kort', baard: 'geen', uitdrukking: 'glimlach' };

function face(f) {
  let s = '';
  if (f.haar === 'lang') s += P('M60 96c-6 30-4 58 4 74M140 96c6 30 4 58-4 74');
  if (f.vorm === 'rond') s += C(100, 100, 42);
  else if (f.vorm === 'hoekig') s += `<rect x="61" y="56" width="78" height="88" rx="20"/>`;
  else s += `<ellipse cx="100" cy="100" rx="37" ry="46"/>`;
  s += P('M62 98c-7-2-9 12-1 14M138 98c7-2 9 12 1 14');
  // haar
  if (f.haar === 'kort') s += P('M63 88c0-26 16-38 37-38s37 12 37 38c-6-12-18-20-37-20-16 0-28 6-37 20z');
  if (f.haar === 'lang') s += P('M62 96c-2-32 14-48 38-48s40 16 38 48c-8-18-22-26-38-26s-30 8-38 26z');
  if (f.haar === 'krullen') s += [[70, 70], [80, 58], [94, 52], [108, 52], [122, 58], [132, 70], [138, 84], [62, 84]].map(([x, y]) => C(x, y, 9)).join('');
  if (f.haar === 'kaal') s += P('M84 62c8-4 20-4 28 0');
  // ogen + wenkbrauwen
  s += P('M80 86c4-3 9-3 13 0M107 86c4-3 9-3 13 0');
  s += C(87, 96, 2.8, 'currentColor');
  s += f.uitdrukking === 'knipoog' ? P('M108 97c3-3 8-3 11 0') : C(113, 96, 2.8, 'currentColor');
  s += P('M100 100c-2 6-4 9-1 11h4');
  if (f.uitdrukking === 'neutraal') s += P('M90 124h20');
  else if (f.uitdrukking === 'knipoog') s += P('M88 121c6 6 16 6 24-2');
  else s += P('M88 120c6 7 18 7 24 0');
  if (f.baard === 'stoppels') s += [[84, 132], [92, 136], [100, 138], [108, 136], [116, 132], [96, 130], [104, 130], [88, 128], [112, 128]].map(([x, y]) => C(x, y, 1, 'currentColor')).join('');
  if (f.baard === 'baard') s += P('M64 108c2 26 16 42 36 42s34-16 36-42c-6 8-12 10-18 10-4 6-30 6-36 0-6 0-12-2-18-10z');
  return s;
}
const shoulders = P('M44 220c4-30 26-48 56-48s52 18 56 48') + P('M88 144v28M112 144v28');

// Items. slot: hoofd (hoeden e.d.), gezicht (snor, bril), naast, achtergrond. hoofd+gezicht samen max 2.
export const ITEMS = {
  snor: { naam: 'Krulsnor', slot: 'gezicht', d: P('M100 113c-6-3-14-3-18 1-3 3-1 8 3 6M100 113c6-3 14-3 18 1 3 3 1 8-3 6') },
  monocle: { naam: 'Monocle', slot: 'gezicht', d: C(113, 96, 11) + P('M124 98c6 10 6 24 2 36') },
  zonnebril: { naam: 'Zonnebril', slot: 'gezicht', d: `<rect x="74" y="88" width="24" height="15" rx="6" fill="currentColor"/><rect x="102" y="88" width="24" height="15" rx="6" fill="currentColor"/>` + P('M98 93h4M74 92l-10-3M126 92l10-3') },
  corna: { naam: 'Duivelshoorntjes', slot: 'hoofd', d: P('M76 66c-6-10-6-20 0-26 0 10 6 16 12 20M124 66c6-10 6-20 0-26 0 10-6 16-12 20') },
  kroon: { naam: 'Bladerkrans', slot: 'hoofd', d: P('M64 76c10-14 62-14 72 0') + [[68, 70, -40], [80, 63, -25], [92, 59, -10], [108, 59, 10], [120, 63, 25], [132, 70, 40]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.6" transform="rotate(${a} ${x} ${y})" fill="#cfe0c4"/>`).join('') },
  cowboy: { naam: 'Cowboyhoed', slot: 'hoofd', d: P('M46 70c18 10 90 10 108 0-6 10-20 14-54 14S52 80 46 70z') + P('M70 74c0-18 4-34 14-34 6 0 10 6 16 6s10-6 16-6c10 0 14 16 14 34') + P('M72 66c18 4 38 4 56 0') },
  coppola: { naam: 'Coppola (pet)', slot: 'hoofd', d: P('M62 76c0-18 16-28 40-28 22 0 36 10 38 24-22-2-48-2-78 4z') + P('M62 76c-6 0-14 2-16 6 10 2 22 0 32-4') },
  bandana: { naam: 'Bandana', slot: 'hoofd', d: P('M62 80c22-8 54-8 76 0v10c-22-6-54-6-76 0z') + P('M138 84l12-6-2 12z') + P('M138 88l10 12') },
  slaapmuts: { naam: 'Slaapmuts', slot: 'hoofd', d: P('M62 76c4-26 22-40 46-36 18 4 28 20 34 44 4-4 8-4 10 0') + P('M60 74c22-6 58-6 80 2') + C(154, 86, 6) },
  cape: { naam: 'Superheldencape', slot: 'gezicht', d: P('M86 170L40 220M114 170l46 50') + P('M86 170c6 6 22 6 28 0') + P('M94 172l-4 8 10-4 10 4-4-8') },
  pianta: { naam: 'Koffieplantje', slot: 'naast', d: P('M164 218l-4-22h28l-4 22z') + P('M174 196v-30') + `<ellipse cx="166" cy="180" rx="8" ry="4" transform="rotate(-30 166 180)"/><ellipse cx="182" cy="174" rx="8" ry="4" transform="rotate(30 182 174)"/><ellipse cx="168" cy="166" rx="7" ry="3.5" transform="rotate(-30 168 166)"/>` + C(180, 186, 2.5, '#c9443f') + C(184, 190, 2.5, '#c9443f') },
  rosa: { naam: 'Roos', slot: 'naast', d: P('M176 218v-44') + C(176, 166, 8) + P('M172 166c2-4 8-4 8 0s-6 4-6 0') + `<ellipse cx="184" cy="194" rx="7" ry="3" transform="rotate(-30 184 194)"/>` },
  mokapot: { naam: 'Mokapot', slot: 'naast', d: P('M162 218l4-22h18l4 22z') + P('M166 196l-2-4h24l-2 4M164 192l4-20h14l4 20') + P('M186 180c8 0 8 12 2 14') + C(175, 168, 2) },
  fungo: { naam: 'Paddenstoel', slot: 'naast', d: P('M158 196c0-14 10-22 18-22s18 8 18 22z') + P('M170 196v20h12v-20') + C(170, 186, 2.5, 'currentColor') + C(182, 184, 2, 'currentColor') },
  voorraad: { naam: 'Voorraadpot', slot: 'naast', d: `<rect x="160" y="186" width="30" height="32" rx="5"/><rect x="158" y="180" width="34" height="6" rx="2"/>` + P('M170 200c4 0 6 3 6 5s-2 5-6 5-6-3-6-5 2-5 6-5z') },
  tazzina: { naam: 'Kopje met hartje', slot: 'naast', d: P('M160 200h24v8a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z') + P('M184 202h3a4 4 0 0 1 0 8h-3') + P('M172 194c-4-4-8 0-4 4l4 4 4-4c4-4 0-8-4-4') },
  trofeo: { naam: 'Gouden kopje', slot: 'naast', d: P('M162 172h26v12a13 13 0 0 1-26 0z', '#ecd9a7') + P('M175 197v12M166 218h18M168 210h14') + P('M162 176h-5a5 5 0 0 0 5 8M188 176h5a5 5 0 0 1-5 8') },
  cupje: { naam: 'Herbruikbaar cupje', slot: 'naast', d: P('M162 196h28l-4 22h-20z') + `<rect x="160" y="190" width="32" height="6" rx="2"/>` + P('M170 206h12') },
  plantmelk: { naam: 'Plantaardige melk', slot: 'naast', d: P('M164 218v-30l6-8h14l6 8v30z') + P('M164 188h26') + P('M172 206c0-6 4-10 10-10 0 6-4 10-10 10z') },
  // achtergronden
  colline: { naam: 'Toscaanse heuvels', slot: 'achtergrond', bg: '<path d="M8 160c30-16 60-8 92-16s62-4 92 6v70H8z" fill="#d8dcc0" stroke="none"/><path d="M8 186c40-10 80 0 120-8s50 0 64 4v38H8z" fill="#c8cfa6" stroke="none" opacity=".7"/><path d="M40 150c-4-8-3-16 0-22 3 6 4 14 0 22z" fill="#8a9a74" stroke="none"/>' },
  verde: { naam: 'Groene vallei', slot: 'achtergrond', bg: '<rect x="8" y="8" width="184" height="212" fill="#e3ecd8" stroke="none"/><path d="M8 150c40-20 80-10 120-20s60 0 64 4v86H8z" fill="#c6d9b0" stroke="none"/>' },
  foglie: { naam: 'Bladeren', slot: 'achtergrond', bg: [[30, 40, 20], [168, 52, -30], [26, 150, 50], [176, 140, -10], [60, 24, 80], [146, 24, -60]].map(([x, y, a]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="6" transform="rotate(${a} ${x} ${y})" fill="#d7e6c8" stroke="#8aa577" stroke-width="1.4"/>`).join('') },
  mappa: { naam: 'Wereldkaart', slot: 'achtergrond', bg: '<g stroke="#b8ab95" stroke-width="1.4" fill="#efe6d4"><path d="M20 50c10-10 30-8 36 2s-4 24-14 26-26-14-22-28z"/><path d="M150 40c14-6 32 2 34 14s-12 22-24 18-16-26-10-32z"/><path d="M30 140c8-8 22-4 24 6s-6 26-14 24-14-22-10-30z"/><path d="M160 150c10-4 20 4 20 14s-10 14-18 10-8-20-2-24z"/></g><path d="M46 70C80 30 120 30 160 60" stroke="#b8ab95" stroke-dasharray="3 5" stroke-width="1.4"/>' },
  scaffale: { naam: 'Schappen vol', slot: 'achtergrond', bg: '<g stroke="#b8ab95" stroke-width="1.6"><path d="M14 60h40M146 60h40M14 120h40M146 120h40"/><rect x="18" y="38" width="10" height="22"/><rect x="32" y="44" width="10" height="16"/><rect x="152" y="40" width="12" height="20"/><rect x="168" y="46" width="10" height="14"/><rect x="20" y="100" width="12" height="20"/><rect x="160" y="98" width="12" height="22"/></g>' },
  cuori: { naam: 'Hartjes', slot: 'achtergrond', bg: [[30, 40], [170, 50], [24, 120], [178, 128], [52, 20], [150, 22]].map(([x, y]) => `<path d="M${x} ${y + 6}l-8-8c-4-4 0-10 4-8l4 3 4-3c4-2 8 4 4 8z" fill="#f0d2cf" stroke="#d08f8a" stroke-width="1.4"/>`).join('') },
  bolle: { naam: 'Zeepbellen', slot: 'achtergrond', bg: [[30, 50, 10], [170, 40, 14], [24, 130, 8], [176, 120, 10], [50, 24, 6], [150, 150, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" stroke="#9fb8c4" stroke-width="1.4" fill="#e6f0f3"/>`).join('') },
  molen: { naam: 'Hollandse molen', slot: 'achtergrond', bg: '<g stroke="#a69a86" stroke-width="1.6" fill="none"><path d="M28 170l6-50h12l6 50z"/><path d="M40 120l-24-24M40 120l24-24M40 120l-24 24M40 120l24 24"/><path d="M8 176h184"/></g>' },
  sole: { naam: 'Italiaanse zon', slot: 'achtergrond', bg: '<circle cx="160" cy="44" r="16" fill="#f3dfae" stroke="#d8b46a" stroke-width="1.4"/>' + Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M${160 + Math.cos(a) * 22} ${44 + Math.sin(a) * 22}L${160 + Math.cos(a) * 30} ${44 + Math.sin(a) * 30}" stroke="#d8b46a" stroke-width="1.4"/>`; }).join('') },
};

export function drawAvatar(f = DEFAULT_FACE, dressed = {}) {
  const face_ = { ...DEFAULT_FACE, ...f };
  const bgKey = dressed.achtergrond || 'colline';
  const bg = ITEMS[bgKey]?.bg || ITEMS.colline.bg;
  const capeFirst = (dressed.hoofd || []).includes('cape') ? ITEMS.cape.d : '';
  const head = (dressed.hoofd || []).filter(k => k !== 'cape').map(k => ITEMS[k]?.d || '').join('');
  const side = dressed.naast ? ITEMS[dressed.naast]?.d || '' : '';
  return `<svg viewBox="0 0 200 228" ${A} role="img" aria-label="Jouw barista-avatar"><defs><clipPath id="avc"><rect x="8" y="8" width="184" height="212" rx="26"/></clipPath></defs><g clip-path="url(#avc)">${bg}</g><rect x="8" y="8" width="184" height="212" rx="26" stroke="#d8cfc0" stroke-width="1.4"/>${capeFirst}${shoulders}<g fill="#faf7f1">${face(face_)}</g>${head}${side}</svg>`;
}
export function drawItem(key) {
  const it = ITEMS[key]; if (!it) return '';
  if (it.bg) return `<svg viewBox="0 0 200 228" ${A} aria-hidden="true"><defs><clipPath id="c${key}"><rect x="8" y="8" width="184" height="212" rx="26"/></clipPath></defs><g clip-path="url(#c${key})">${it.bg}</g><rect x="8" y="8" width="184" height="212" rx="26" stroke="#d8cfc0" stroke-width="1.4"/></svg>`;
  const vb = it.slot === 'naast' ? '150 150 50 75' : it.slot === 'gezicht' && key === 'cape' ? '30 140 140 85' : '40 20 120 120';
  return `<svg viewBox="${vb}" ${A} aria-hidden="true" data-fit>${it.d}</svg>`;
}
