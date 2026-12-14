// node tests/barcode.test.mjs
import assert from 'node:assert/strict';
globalThis.window = {};
const { validBarcode, offToBean, knownSummary } = await import('../js/barcode.js');
assert.equal(validBarcode('8711000526538'), true);
assert.equal(validBarcode('8711000526539'), false);
assert.equal(validBarcode('96385074'), true);
assert.equal(validBarcode('abc'), false);
const b = offToBean({ product_name: 'Ethiopia Yirgacheffe', brands: 'Brander X, Merk Y', origins_tags: ['en:ethiopia'], labels_tags: ['en:organic', 'en:fair-trade', 'en:eu-organic'], categories_tags: ['en:coffees', 'en:coffee-beans'], quantity: '0,25 kg' }, '8711000526538');
assert.equal(b.naam, 'Ethiopia Yirgacheffe'); assert.equal(b.brander, 'Brander X'); assert.equal(b.land, 'Ethiopië');
assert.equal(b.gewicht_g, 250); assert.equal(b.biologisch, true); assert.equal(b.fairtrade, true); assert.equal(b.keurmerk, true);
assert.equal(b.single_origin, true); assert.equal(b.gemalen, false); assert.equal(b.rainforest, false);
const g = offToBean({ product_name: 'Snelfilter', brands: 'Merk', categories_tags: ['en:ground-coffees', 'en:decaffeinated-coffees'], quantity: '500 g', labels_tags: ['en:rainforest-alliance'] });
assert.equal(g.gemalen, true); assert.equal(g.cafeinevrij, true); assert.equal(g.rainforest, true); assert.equal(g.gewicht_g, 500); assert.equal(g.land, '');
assert.match(knownSummary(b), /naam: Ethiopia Yirgacheffe; brander: Brander X; herkomst: Ethiopië/);
assert.equal(knownSummary(null), '');
console.log('barcode: alle tests geslaagd');
