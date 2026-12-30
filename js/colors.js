// Kleuren en vorm van een koffiezak. Claude noemt de kleuren in zijn antwoord; zonder Claude (of als hij ze weglaat)
// haalt de app ze zelf uit de foto, op het toestel (er gaat niets naar internet).
// Alles rekent in OKLCH (helderheid, felheid, tint): zo blijft de tint herkenbaar als een kleur pastel wordt.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const toLin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
const toSrgb = v => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.max(0, v) ** (1 / 2.4) - 0.055);
export function rgbToLab([r, g, b]) {
  r = toLin(r); g = toLin(g); b = toLin(b);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b), m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b), s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
}
function labToRgb([L, a, b]) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s].map(toSrgb);
}
const hex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const unhex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const hexLab = h => rgbToLab(unhex(h));
const labHex = lab => hex(labToRgb(lab));
const chroma = lab => Math.hypot(lab[1], lab[2]);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const withC = (lab, L, C) => { const c = chroma(lab) || 1; return [L, lab[1] / c * C, lab[2] / c * C]; };
const GRIJS = 0.035; // daaronder: zwart, wit, grijs of kraft; geen echte tint

function pastelLab(lab) {
  const c = chroma(lab);
  if (c < GRIJS) return withC(lab, 0.56 + 0.4 * lab[0], c * 0.7);
  return withC(lab, 0.72 + 0.16 * lab[0], clamp(c * 0.45, 0.045, 0.08));
}
export const pastelHex = h => labHex(pastelLab(hexLab(h)));

// Keuzekleuren zonder bijna-dubbele.
export const uniekeKleuren = l => l.reduce((r, h) => r.some(x => dist(hexLab(x), hexLab(h)) < 0.035) ? r : [...r, h], []);

export const isHex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v.trim());

// [zak, etiket, accent] in echte kleuren -> drie pastelkleuren die op het icoontje van elkaar te onderscheiden zijn.
export function bagColors(sterk) {
  const s = sterk.filter(isHex).map(h => hexLab(h.trim()));
  if (!s.length) return null;
  const zak = pastelLab(s[0]);
  let etiket = s[1] ? pastelLab(s[1]) : [0.95, 0.002, 0.012];
  if (dist(etiket, zak) < 0.07) etiket = zak[0] > 0.88 ? withC(zak, zak[0] - 0.12, chroma(zak)) : withC(zak, 0.95, 0.015);
  // Het boontje is donkerder, in de accentkleur, zodat het altijd leesbaar op het etiket staat.
  const a = s[2] || s[0], ca = chroma(a);
  const accent = withC(a, clamp(etiket[0] - 0.34, 0.36, 0.56), ca < GRIJS ? ca : clamp(ca * 0.8, 0.05, 0.12));
  return [zak, etiket, accent].map(labHex);
}

function loadPixels(dataUrl, w = 72, h = 96) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);
      const d = ctx.getImageData(0, 0, w, h).data, lab = [];
      for (let i = 0; i < d.length; i += 4) lab.push(rgbToLab([d[i], d[i + 1], d[i + 2]]));
      res({ lab, w, h, ratio: img.width / img.height });
    };
    img.onerror = () => rej(new Error('foto'));
    img.src = dataUrl;
  });
}

function kmeans(pts, k, rounds = 10) {
  // Startpunten ver uit elkaar, zodat een kleiner maar fel vlak niet in een grijs gemiddelde verdwijnt.
  let cents = [pts[Math.floor(pts.length / 2)]];
  while (cents.length < k) { let best = pts[0], bd = -1; for (const p of pts) { const d = Math.min(...cents.map(c => dist(p, c))); if (d > bd) { bd = d; best = p; } } cents.push(best); }
  let idx = [];
  for (let r = 0; r < rounds; r++) {
    idx = pts.map(p => { let bi = 0, bd = 1e9; cents.forEach((c, i) => { const d = dist(p, c); if (d < bd) { bd = d; bi = i; } }); return bi; });
    cents = cents.map((c, i) => { const s = [0, 0, 0]; let n = 0; pts.forEach((p, j) => { if (idx[j] === i) { n++; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; } }); return n ? s.map(v => v / n) : c; });
  }
  return { cents, idx };
}

// Achtergrond = de kleuren langs de linker- en rechterrand (een zak vult vaak wel de hoogte, zelden de breedte).
function foreground({ lab, w, h }) {
  const rand = [];
  for (let y = 0; y < h; y++) for (const x of [0, 1, w - 2, w - 1]) rand.push(lab[y * w + x]);
  const { cents, idx } = kmeans(rand, 4);
  const bg = cents.filter((_, i) => idx.filter(j => j === i).length > rand.length * 0.12);
  // Helderheid telt half mee: schaduw op het aanrecht is geen zak.
  const away = p => Math.min(...bg.map(c => Math.hypot((p[0] - c[0]) * 0.5, p[1] - c[1], p[2] - c[2])));
  const mask = lab.map(p => away(p) > 0.055 ? 1 : 0);
  return mask;
}

export async function extractPalette(dataUrl) {
  const im = await loadPixels(dataUrl);
  const { w, h, lab } = im;
  let mask = foreground(im);
  if (mask.reduce((s, v) => s + v, 0) < w * h * 0.1) mask = mask.map(() => 1); // zak vult het beeld of lijkt op de achtergrond
  const pts = [], rand = [];
  for (let y = 0; y < h; y++) {
    let a = -1, b = -1;
    for (let x = 0; x < w; x++) if (mask[y * w + x] && x > w * 0.06 && x < w * 0.94) { if (a < 0) a = x; b = x; }
    if (a < 0) continue;
    const band = (b - a) * 0.13;
    for (let x = a; x <= b; x++) if (mask[y * w + x]) { pts.push(lab[y * w + x]); rand.push(x - a < band || b - x < band || y < h * 0.12 || y > h * 0.88); }
  }
  const { cents, idx } = kmeans(pts, 7);
  const g = cents.map(c => ({ c, n: 0, r: 0 }));
  idx.forEach((i, j) => { g[i].n++; if (rand[j]) g[i].r++; });
  // Gelijke tinten samenvoegen (lichte en schaduwkant van dezelfde zak).
  const uniek = [];
  for (const x of g.filter(x => x.n).sort((p, q) => q.n - p.n)) {
    const zelfde = uniek.find(u => { const cu = chroma(u.c), cx = chroma(x.c); if (cu < GRIJS || cx < GRIJS) return dist(u.c, x.c) < 0.12; return (u.c[1] * x.c[1] + u.c[2] * x.c[2]) / (cu * cx) > 0.95; });
    if (zelfde) { zelfde.n += x.n; zelfde.r += x.r; if (chroma(x.c) > chroma(zelfde.c) && x.n > pts.length * 0.06) zelfde.c = x.c; } else uniek.push({ ...x });
  }
  // Een echte tint weegt zwaarder dan grijs, wit en glans. De zakkleur is die langs de rand van de zak, het etiket het grootste andere vlak.
  const kleur = x => 0.45 + Math.min(1, chroma(x.c) / 0.1);
  const pak = f => { uniek.sort((p, q) => f(q) - f(p)); return uniek.shift(); };
  const eis = pts.length * 0.03;
  const keus = [pak(x => (x.r * 2 + x.n * 0.5) * kleur(x))];
  while (keus.length < 3 && uniek.length) { const k = pak(x => x.n * kleur(x)); if (k.n >= eis) keus.push(k); }
  return { sterk: keus.map(k => labHex(k.c)) };
}

// Vorm schatten uit het silhouet, alleen als Claude hem niet noemde. Zakken lijken in silhouet te veel op elkaar
// (en een foto van dichtbij vertekent), dus alleen een duidelijk brede doos wordt herkend; anders niet gokken (null).
export async function guessShape(dataUrl) {
  const im = await loadPixels(dataUrl), { w, h } = im;
  const mask = foreground(im);
  const rows = [];
  for (let y = 0; y < h; y++) { let n = 0; for (let x = 0; x < w; x++) n += mask[y * w + x]; if (n > w * 0.15) rows.push([y, n]); }
  if (rows.length < h * 0.25) return null;
  const mid = rows.map(r => r[1]).sort((a, b) => a - b)[Math.floor(rows.length / 2)];
  if (mid > w * 0.94) return null;
  const aspect = (mid / w * im.ratio) / ((rows[rows.length - 1][0] - rows[0][0] + 1) / h);
  return aspect > 1.05 ? 'capsuledoos' : null;
}
