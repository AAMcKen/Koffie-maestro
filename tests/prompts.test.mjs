import assert from 'node:assert/strict';
import { parseClaudeAnswer, normalizeMachine, normalizeBean, beanPrompt, machinePrompt } from '../js/prompts.js';
const ans = `Dit is een Siemens Surpresso Compact.\n\n\`\`\`json\n{ “soort”: “apparaat”, "merk": "Siemens", "model": "Surpresso Compact", "type": "volautomaat",\n "instelbaar": [{"sleutel":"maling","soort":"bereik","min":1,"max":5,"stap":1,"fijner":"lager","standaard":3},{"sleutel":"onzin","soort":"bereik","min":1,"max":2},{"sleutel":"temp","soort":"keuze","opties":["laag","middel","hoog"],"standaard":"middel"},],\n "melksysteem":"stoompijp", "bronnen":[{"titel":"Siemens","url":"https://siemens-home.bsh-group.com","soort":"fabrikant"},{"titel":"x","url":"javascript:alert(1)"}] }\n\`\`\`\nSucces!`;
const j = parseClaudeAnswer(ans);
const m = normalizeMachine(j);
assert.equal(m.merk, 'Siemens'); assert.deepEqual(Object.keys(m.params), ['maling', 'temp']);
assert.equal(m.bronnen[1].url, ''); assert.equal(m.look.melk, 'stoompijp');
const b = normalizeBean(parseClaudeAnswer('{"soort":"bonen","naam":"Yirgacheffe","brand_datum":null,"arabica_procent":80,"fairtrade":"true"}'));
assert.equal(b.brand_datum, ''); assert.equal(b.robusta, true); assert.equal(b.fairtrade, true);
assert.throws(() => parseClaudeAnswer('hallo'), /gegevensblok/);
assert.throws(() => parseClaudeAnswer('```json\n{"a": 1\n```'), /niet compleet/);
// Versie 1.4: alleen 'Kopieer dit' + JSON, en de prijs
assert.match(beanPrompt(), /Kopieer dit naar Koffie Maestro:/); assert.match(machinePrompt(), /Kopieer dit naar Koffie Maestro:/);
assert.match(beanPrompt(), /hooguit 3 bronnen/i);
const pb = normalizeBean(parseClaudeAnswer('Kopieer dit naar Koffie Maestro:\n```json\n{"soort":"bonen","naam":"X","prijs_eur":"12,5","prijs_gewicht_g":250,"prijs_bron":"schatting"}\n```'));
assert.equal(pb.prijs, 12.5); assert.equal(pb.prijs_gewicht_g, 250); assert.equal(pb.prijs_bron, 'schatting');
const pn = normalizeBean({ naam: 'Y' }); assert.equal(pn.prijs, null);
console.log('prompts: alle tests geslaagd');
// Versie 1.17: ontbrekende info is geen twijfel; zakkleuren van Claude
import { echteTwijfel } from '../js/prompts.js';
import { bagColors, pastelHex, rgbToLab } from '../js/colors.js';
assert.deepEqual(echteTwijfel(['Branddatum niet op de zak vermeld', 'Geen prijs gevonden', 'Variëteit onbekend', 'boerderij ontbreekt']), []);
assert.deepEqual(echteTwijfel(['Arabica niet vermeld, 100% aangenomen', 'THT-datum half leesbaar']).length, 2);
const zk = normalizeBean({ naam: 'Z', verpakking: 'zijvouw', zak_kleuren: ['#1F4AA0', 'rood', '#C8202A'], onzeker_over: ['regio niet gevonden'] });
assert.equal(zk.verpakking, 'zijvouw'); assert.deepEqual(zk.zak_kleuren, ['#1f4aa0', '#c8202a']); assert.deepEqual(zk.onzeker_over, []);
assert.deepEqual(normalizeBean({ naam: 'Z' }).zak_kleuren, []);
const lab = h => rgbToLab([1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
const tint = h => { const l = lab(h); return Math.atan2(l[2], l[1]); };
for (const h of ['#1f4aa0', '#c8202a', '#157e93', '#d8812c', '#2e7d32']) { const d = Math.abs(tint(h) - tint(pastelHex(h))); assert.ok(Math.min(d, 2 * Math.PI - d) < 0.25, 'tint blijft gelijk: ' + h); }
for (const set of [['#000000'], ['#ffffff', '#ffffff', '#ffffff'], ['#1f4aa0', '#1f4aa0', '#1f4aa0'], ['#111111', '#c8a050', '#ffffff']]) {
  const [z, e, a] = bagColors(set).map(lab); const d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
  assert.ok(d(z, e) > 0.05 && e[0] - a[0] > 0.25, 'zak, etiket en boontje blijven te onderscheiden: ' + set);
}
assert.equal(bagColors([]), null);
console.log('zakje en twijfel: alle tests geslaagd');
