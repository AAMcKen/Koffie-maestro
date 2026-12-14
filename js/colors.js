// Kleuren en vorm van een koffiezak uit de foto halen, op het toestel zelf (er gaat niets naar internet).
const CREAM = [247, 243, 234];
const hex = (c) => '#' + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const unhex = (h) => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const pastel = (c, t = 0.45) => c.map((v, i) => v + (CREAM[i] - v) * t);
const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

function loadPixels(dataUrl, w = 60, h = 75) {
  return new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const ctx = cv.getContext('2d', { willReadFrequently: true });
      // vul het hele beeld; vorm-schatting gebruikt alles, kleur alleen het midden
      ctx.drawImage(img, 0, 0, w, h);
      res({ data: ctx.getImageData(0, 0, w, h).data, w, h, ratio: img.width / img.height });
    };
    img.onerror = () => rej(new Error('foto'));
    img.src = dataUrl;
  });
}

// Achtergrond = gemiddelde kleur van de rand. Voorgrond = pixels die daar duidelijk van afwijken.
function foreground({ data, w, h }) {
  const border = [];
  for (let x = 0; x < w; x++) { border.push(px(data, w, x, 0), px(data, w, x, h - 1)); }
  for (let y = 0; y < h; y++) { border.push(px(data, w, 0, y), px(data, w, w - 1, y)); }
  const bg = [0, 1, 2].map(i => border.reduce((s, c) => s + c[i], 0) / border.length);
  const spread = border.reduce((s, c) => s + dist(c, bg), 0) / border.length;
  const thr = Math.max(38, spread * 1.6);
  const mask = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) mask[y * w + x] = dist(px(data, w, x, y), bg) > thr ? 1 : 0;
  return { mask, bg };
}
const px = (d, w, x, y) => { const i = (y * w + x) * 4; return [d[i], d[i + 1], d[i + 2]]; };

export async function extractPalette(dataUrl) {
  const im = await loadPixels(dataUrl);
  const { mask } = foreground(im);
  const pts = [];
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) {
    const inCenter = x > im.w * 0.15 && x < im.w * 0.85 && y > im.h * 0.1 && y < im.h * 0.9;
    if (inCenter && (mask[y * im.w + x] || !mask.some(Boolean))) pts.push(px(im.data, im.w, x, y));
  }
  if (pts.length < 20) for (let i = 0; i < im.data.length; i += 4) pts.push([im.data[i], im.data[i + 1], im.data[i + 2]]);
  // k-means met 6 groepen
  let cents = Array.from({ length: 6 }, (_, i) => pts[Math.floor((i + 0.5) * pts.length / 6)]);
  let groups;
  for (let it = 0; it < 8; it++) {
    groups = cents.map(() => []);
    for (const p of pts) { let bi = 0, bd = 1e9; cents.forEach((c, i) => { const d = dist(p, c); if (d < bd) { bd = d; bi = i; } }); groups[bi].push(p); }
    cents = groups.map((g, i) => g.length ? [0, 1, 2].map(k => g.reduce((s, p) => s + p[k], 0) / g.length) : cents[i]);
  }
  const ranked = cents.map((c, i) => ({ c, n: groups[i].length })).sort((a, b) => b.n - a.n);
  const pick = [];
  for (const r of ranked) if (r.n && pick.every(p => dist(p, r.c) > 48)) pick.push(r.c);
  while (pick.length < 3) pick.push(pick.length ? pastel(pick[0], 0.6) : [216, 205, 184]);
  const strong = pick.slice(0, 3);
  return { sterk: strong.map(hex), kleuren: assign(strong.map(c => pastel(c))) };
}
// hoofdkleur = meest voorkomend; daarna de lichtste voor het etiket en de donkerste voor het boontje
export function assign(cols) {
  const c = cols.map(x => typeof x === 'string' ? unhex(x) : x);
  const [main, ...rest] = c;
  rest.sort((a, b) => lum(b) - lum(a));
  let light = rest[0], dark = rest[rest.length - 1];
  if (lum(light) < lum(main) + 10) light = pastel(light, 0.6);
  if (lum(dark) > lum(main) - 10) dark = dark.map(v => v * 0.7);
  return [hex(main), hex(light), hex(dark)];
}
export const pastelHex = (h) => hex(pastel(unhex(h)));

// Vorm schatten uit het silhouet: breedte boven vs onder, en verhouding breedte/hoogte.
export async function guessShape(dataUrl) {
  const im = await loadPixels(dataUrl, 60, 75);
  const { mask } = foreground(im);
  const rowW = (y) => { let a = -1, b = -1; for (let x = 0; x < im.w; x++) if (mask[y * im.w + x]) { if (a < 0) a = x; b = x; } return a < 0 ? 0 : b - a + 1; };
  let top = -1, bot = -1, minX = im.w, maxX = 0;
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (mask[y * im.w + x]) { if (top < 0) top = y; bot = y; minX = Math.min(minX, x); maxX = Math.max(maxX, x); }
  const filled = mask.reduce((s, v) => s + v, 0) / mask.length;
  if (top < 0 || filled < 0.08 || filled > 0.92) return null; // geen duidelijk silhouet: niet gokken
  const wid = maxX - minX + 1;
  const wTop = rowW(Math.round(top + (bot - top) * 0.2)), wBot = rowW(Math.round(top + (bot - top) * 0.85));
  const realAspect = (wid / im.w * im.ratio) / ((bot - top + 1) / im.h);
  if (realAspect > 0.95) return 'capsuledoos';
  if (wBot > wTop * 1.12) return 'stazak';
  if (realAspect > 0.62 && Math.abs(wBot - wTop) <= 2) return 'blik';
  return 'blokbodem';
}
