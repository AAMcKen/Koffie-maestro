// Barcode lezen uit een foto (op het toestel zelf) en opzoeken in Open Food Facts.
// Doel: minder vragen aan Claude. Wat Open Food Facts al weet, hoeft Claude niet op te zoeken.

const FORMATS = ['ean_13', 'ean_8', 'upc_a', 'upc_e'];

// Controleert het controlecijfer van een EAN-8/EAN-13/UPC-A, zodat een half gelezen code niet telt.
export function validBarcode(code) {
  const s = String(code || '').replace(/\D/g, '');
  if (![8, 12, 13].includes(s.length)) return false;
  const d = s.split('').map(Number), check = d.pop();
  const sum = d.reverse().reduce((t, n, i) => t + n * (i % 2 === 0 ? 3 : 1), 0);
  return (10 - (sum % 10)) % 10 === check;
}

let zxing = null;
async function zxingRead(blob) {
  if (!zxing) {
    zxing = await import('./vendor/zxing/es/reader/index.js');
    const wasm = new URL('./vendor/zxing/zxing_reader.wasm', import.meta.url).href;
    zxing.prepareZXingModule({ overrides: { locateFile: (p, prefix) => (p.endsWith('.wasm') ? wasm : prefix + p) } });
  }
  const res = await zxing.readBarcodes(blob, { formats: ['EAN13', 'EAN8', 'UPCA', 'UPCE'], tryHarder: true, maxNumberOfSymbols: 1 });
  return res.find(r => r.isValid)?.text || '';
}

// Zoekt een productbarcode in een foto. Geeft '' als er geen is. Gebruikt de ingebouwde
// BarcodeDetector (Android/Chrome) en anders een meegeleverde lezer (iPhone/Safari).
export async function findBarcode(file) {
  try {
    let code = '';
    if ('BarcodeDetector' in window) {
      const ok = (await BarcodeDetector.getSupportedFormats()).filter(f => FORMATS.includes(f));
      if (ok.length) {
        const bmp = await createImageBitmap(file);
        const found = await new BarcodeDetector({ formats: ok }).detect(bmp);
        bmp.close?.();
        code = found[0]?.rawValue || '';
      }
    }
    if (!code) code = await zxingRead(file);
    if (code.length === 12) code = '0' + code; // UPC-A als EAN-13
    return validBarcode(code) ? code : '';
  } catch { return ''; }
}

const FIELDS = 'product_name,product_name_nl,brands,origins,origins_tags,labels_tags,categories_tags,quantity,packaging_tags';

// Haalt een product op bij Open Food Facts (vrije database, ODbL). null als onbekend, offline of te traag.
export async function lookupOFF(code) {
  if (!validBarcode(code)) return null;
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), 7000);
  try {
    const r = await fetch(`https://world.openfoodfacts.org/api/v2/product/${code}.json?fields=${FIELDS}`, { signal: ctl.signal });
    if (!r.ok) return null;
    const j = await r.json();
    if (j.status !== 1 || !j.product) return null;
    return offToBean(j.product, code);
  } catch { return null; } finally { clearTimeout(t); }
}

const has = (tags, ...keys) => (tags || []).some(t => keys.some(k => t === k || t.endsWith(':' + k)));
const COUNTRY = { brazil: 'Brazilië', colombia: 'Colombia', ethiopia: 'Ethiopië', kenya: 'Kenia', guatemala: 'Guatemala', honduras: 'Honduras', peru: 'Peru', 'costa-rica': 'Costa Rica', nicaragua: 'Nicaragua', 'el-salvador': 'El Salvador', mexico: 'Mexico', rwanda: 'Rwanda', burundi: 'Burundi', uganda: 'Oeganda', tanzania: 'Tanzania', indonesia: 'Indonesië', vietnam: 'Vietnam', india: 'India', 'papua-new-guinea': 'Papoea-Nieuw-Guinea', yemen: 'Jemen', bolivia: 'Bolivia', panama: 'Panama', 'democratic-republic-of-the-congo': 'Congo' };

// Zet een Open Food Facts-product om naar de velden van de app. Alleen wat er echt staat; de rest blijft leeg.
export function offToBean(p, code = '') {
  const L = p.labels_tags || [], C = p.categories_tags || [];
  const lands = (p.origins_tags || []).map(t => COUNTRY[t.split(':').pop()]).filter(Boolean);
  const g = String(p.quantity || '').match(/(\d+(?:[.,]\d+)?)\s*(kg|g)\b/i);
  const gewicht = g ? Math.round(parseFloat(g[1].replace(',', '.')) * (g[2].toLowerCase() === 'kg' ? 1000 : 1)) : null;
  const out = {
    barcode: code,
    naam: (p.product_name_nl || p.product_name || '').trim(),
    brander: String(p.brands || '').split(',')[0].trim(),
    land: lands.length === 1 ? lands[0] : '',
    single_origin: lands.length === 1,
    gewicht_g: gewicht,
    fairtrade: has(L, 'fair-trade', 'fairtrade-international', 'max-havelaar'),
    biologisch: has(L, 'organic', 'eu-organic', 'bio'),
    rainforest: has(L, 'rainforest-alliance', 'utz-certified'),
    bird_friendly: has(L, 'smithsonian-bird-friendly', 'bird-friendly'),
    vierc: has(L, '4c', '4c-association'),
    cafeinevrij: has(C, 'decaffeinated-coffees'),
    oploskoffie: has(C, 'instant-coffees'),
    gemalen: has(C, 'ground-coffees'),
    verpakking: has(C, 'coffee-capsules', 'coffee-pods') ? 'capsuledoos' : '',
    bronnen: code ? [{ titel: 'Open Food Facts', url: `https://world.openfoodfacts.org/product/${code}`, soort: 'database' }] : [],
  };
  if (lands.length > 1 && has(C, 'coffee-beans', 'ground-coffees')) out.single_origin = false;
  out.keurmerk = out.fairtrade || out.biologisch || out.rainforest || out.bird_friendly || out.vierc;
  return out;
}

// Korte samenvatting van wat al bekend is, voor in de vraag aan Claude.
export function knownSummary(k) {
  if (!k) return '';
  const parts = [];
  if (k.barcode) parts.push(`barcode ${k.barcode}`);
  for (const [key, l] of [['naam', 'naam'], ['brander', 'brander'], ['land', 'herkomst'], ['gewicht_g', 'gewicht (g)']]) if (k[key]) parts.push(`${l}: ${k[key]}`);
  const labels = [['fairtrade', 'Fairtrade'], ['biologisch', 'biologisch'], ['rainforest', 'Rainforest Alliance'], ['bird_friendly', 'Bird Friendly'], ['vierc', '4C']].filter(([x]) => k[x]).map(([, l]) => l);
  if (labels.length) parts.push(`keurmerken: ${labels.join(', ')}`);
  if (k.gemalen) parts.push('gemalen koffie');
  return parts.join('; ');
}
