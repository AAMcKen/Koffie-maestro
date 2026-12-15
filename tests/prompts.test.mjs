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
