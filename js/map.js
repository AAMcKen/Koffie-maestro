// Kaartje van het land van herkomst, getekend uit de meegeleverde wereldkaart.
let data = null;
const ALIAS = { 'ethiopia': 'Ethiopië', 'brazil': 'Brazilië', 'kenya': 'Kenia', 'uganda': 'Oeganda', 'indonesia': 'Indonesië', 'yemen': 'Jemen', 'papua new guinea': 'Papoea-Nieuw-Guinea', 'png': 'Papoea-Nieuw-Guinea', 'dr congo': 'Congo', 'democratische republiek congo': 'Congo', 'drc': 'Congo', 'dominican republic': 'Dominicaanse Republiek', 'philippines': 'Filipijnen', 'cameroon': 'Kameroen', "côte d'ivoire": 'Ivoorkust', 'ivory coast': 'Ivoorkust', 'east timor': 'Oost-Timor', 'timor-leste': 'Oost-Timor', 'hawaii': 'Verenigde Staten', 'usa': 'Verenigde Staten', 'australia': 'Australië', 'ethiopie': 'Ethiopië', 'brazilie': 'Brazilië', 'indonesie': 'Indonesië', 'madagascar': 'Madagaskar', 'haiti': 'Haïti', 'saudi arabia': 'Saoedi-Arabië', 'jemen (yemen)': 'Jemen', 'sumatra': 'Indonesië', 'java': 'Indonesië', 'sulawesi': 'Indonesië', 'bali': 'Indonesië', 'flores': 'Indonesië' };
const norm = s => String(s || '').trim().toLowerCase();
export function countryKey(land) {
  if (!data || !land) return null;
  const first = String(land).split(/[,/&]| en /)[0].trim();
  if (data.LANDEN[first]) return first;
  const n = norm(first);
  const hit = Object.keys(data.LANDEN).find(k => norm(k) === n);
  return hit || ALIAS[n] || null;
}
export async function loadMap() { if (!data) data = await import('./data/map.js'); return data; }

// Geeft een SVG (of '' als het land onbekend is). Breedte 340, hoogte 200.
export function originMap(land, { kleur = '#E9C9A8' } = {}) {
  const key = countryKey(land); if (!key) return '';
  const polys = data.LANDEN[key];
  // Grootste ring bepaalt het middelpunt; kaartje van ongeveer 70 bij 40 graden eromheen.
  let best = null, bestN = 0;
  for (const p of polys) if (p[0].length > bestN) { best = p[0]; bestN = p[0].length; }
  let minX = 180, maxX = -180, minY = 90, maxY = -90, sx = 0, sy = 0;
  for (let i = 0; i < best.length; i += 2) { const x = best[i], y = best[i + 1]; minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); sx += x; sy += y; }
  const cx = sx / (best.length / 2), cy = sy / (best.length / 2);
  const W = 340, H = 200;
  let spanX = Math.max(70, (maxX - minX) * 2.2), spanY = spanX * H / W;
  if ((maxY - minY) * 2.2 > spanY) { spanY = (maxY - minY) * 2.2; spanX = spanY * W / H; }
  const L0 = (minX + maxX) / 2 - spanX / 2, T0 = (minY + maxY) / 2 + spanY / 2;
  const px = (x, y) => `${((x - L0) / spanX * W).toFixed(1)} ${((T0 - y) / spanY * H).toFixed(1)}`;
  const midX = L0 + spanX / 2;
  // Ringen over de datumgrens eerst 'uitvouwen', dan als geheel naar het midden van het kaartje schuiven.
  const unwrap = r => {
    const out = [r[0], r[1]]; let off = 0;
    for (let i = 2; i < r.length; i += 2) { const d = r[i] - r[i - 2]; if (d > 180) off -= 360; else if (d < -180) off += 360; out.push(r[i] + off, r[i + 1]); }
    let sx = 0; for (let i = 0; i < out.length; i += 2) sx += out[i];
    const k = Math.round((midX - sx / (out.length / 2)) / 360) * 360;
    if (k) for (let i = 0; i < out.length; i += 2) out[i] += k;
    return out;
  };
  const ring = r0 => { const r = unwrap(r0); let d = ''; for (let i = 0; i < r.length; i += 2) d += (i ? 'L' : 'M') + px(r[i], r[i + 1]); return d + 'Z'; };
  const inView = r0 => { const r = unwrap(r0); for (let i = 0; i < r.length; i += 2) { const x = r[i], y = r[i + 1]; if (x > L0 - 40 && x < L0 + spanX + 40 && y < T0 + 30 && y > T0 - spanY - 30) return true; } return false; };
  const path = ps => ps.map(p => p.filter(inView).map(ring).join('')).join('');
  const [dx, dy] = px(cx, cy).split(' ');
  return `<svg viewBox="0 0 ${W} ${H}" class="map" role="img" aria-label="Kaart van ${key}"><rect width="${W}" height="${H}" fill="#DDE5E2"/><path d="${path(data.LAND)}" fill="#faf7f1" stroke="#26221e" stroke-width="1" stroke-linejoin="round"/><path d="${path(polys)}" fill="${kleur}" stroke="#26221e" stroke-width="1.2" stroke-linejoin="round"/><circle cx="${dx}" cy="${dy}" r="4" fill="#26221e"/><circle cx="${dx}" cy="${dy}" r="8" fill="none" stroke="#26221e"/></svg>`;
}
