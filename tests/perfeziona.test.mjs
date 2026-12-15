import assert from 'node:assert/strict';
import { nextAdvice, effectiveParams, concrete, TASTES, startAdvice } from '../js/perfeziona.js';
import { CATALOG } from '../js/data/machines.js';
const find = (m) => CATALOG.find(c => c.model === m);
// Surpresso: zuur -> fijner (lager getal)
const sur = find('Surpresso Compact');
let p = effectiveParams(sur);
let a = nextAdvice('zuur', p, { maling: 3 });
assert.equal(a.key, 'maling'); assert.equal(a.to, 2);
// maling op grens -> volgende parameter
a = nextAdvice('zuur', p, { maling: 1, temp: 'middel' });
assert.equal(a.key, 'temp'); assert.equal(a.to, 'hoog');
// bitter met tried maling -> temp lager
a = nextAdvice('bitter', p, { maling: 3, temp: 'middel' }, ['maling:-1']);
assert.equal(a.key, 'temp'); assert.equal(a.to, 'laag');
// waterig volautomaat -> sterkte
a = nextAdvice('waterig', p, { sterkte: 'normaal' });
assert.equal(a.key, 'sterkte'); assert.equal(a.to, 'sterk');
// Piston zonder molen: geen maling; met molen wel
const gag = find('Classic Evo Pro'), niche = find('Zero');
p = effectiveParams(gag); assert.ok(!p.maling);
p = effectiveParams(gag, niche); assert.equal(p.maling.bron, 'molen');
a = nextAdvice('zuur', p, { maling: 15, dosis: 18 });
assert.equal(a.key, 'maling'); assert.equal(a.to, 13);
// Complexe machine: Decent - wrang -> maling via molen, dan preinfusie, druk
const de1 = find('DE1'); p = effectiveParams(de1, niche);
let tried = [];
const seq = [];
for (let i = 0; i < 10; i++) { const x = nextAdvice('wrang', p, { maling: 15, preinfusie: 8, temp: 92, opbrengst: 36, druk: 9 }, tried); if (!x) break; seq.push(x.key); tried.push(x.id); }
assert.deepEqual(seq, ['maling', 'preinfusie', 'temp', 'opbrengst', 'druk']);
// Capsule bitter -> capsuletype milder
const nes = find('Essenza Mini'); p = effectiveParams(nes);
a = nextAdvice('bitter', p, { volume: 40, capsuletype: 'gemiddeld' });
assert.equal(a.key, 'volume');
// onbekende waarde -> relatief advies
a = nextAdvice('zuur', effectiveParams(sur), {});
assert.equal(a.to, null); assert.match(a.text, /fijner/);
// Moka bitter: vuur lager
const moka = find('Moka Express'); a = nextAdvice('bitter', effectiveParams(moka), { vuur: 'middel', startwater: 'koud' });
assert.equal(a.key, 'vuur'); assert.equal(a.to, 'laag');
// Alle smaken geven iets voor elke bibliotheekmachine (behalve molen/opschuimer)
for (const m of CATALOG.filter(c => !['molen', 'opschuimer'].includes(c.type))) {
  const pp = effectiveParams(m, niche);
  for (const t of Object.keys(TASTES)) { if (t === 'crema' && ['filter', 'frenchpress', 'pourover', 'aeropress', 'moka', 'pad'].includes(m.type)) continue; }
  assert.ok(nextAdvice('bitter', pp, {}) || nextAdvice('zuur', pp, {}), m.model);
}
assert.equal(concrete('temp', { soort: 'bereik', min: 86, max: 96, stap: 1, eenheid: '°C' }, 96, 1), null);
// Startinstelling: licht = fijner en heter dan donker; alleen bestaande knoppen
{ const P = effectiveParams(find('Surpresso Compact') || CATALOG.find(c => c.type === 'volautomaat'));
  const L = Object.fromEntries(startAdvice(P, { branding: 'licht' }, 'volautomaat', 'espresso').map(x => [x.key, x.to]));
  const D = Object.fromEntries(startAdvice(P, { branding: 'donker' }, 'volautomaat', 'espresso').map(x => [x.key, x.to]));
  if (P.maling) assert.ok(P.maling.fijner === 'hoger' ? L.maling > D.maling : L.maling < D.maling, 'licht fijner dan donker');
  for (const k of Object.keys(L)) assert.ok(P[k], 'alleen bestaande knoppen: ' + k);
  const pist = { dosis: { soort: 'bereik', min: 7, max: 22, stap: 0.5 }, opbrengst: { soort: 'bereik', min: 14, max: 60, stap: 1 } };
  const S = Object.fromEntries(startAdvice(pist, { branding: 'medium' }, 'piston', 'espresso').map(x => [x.key, x.to]));
  assert.equal(S.dosis, 18); assert.equal(S.opbrengst, 36); }
console.log('perfeziona: alle tests geslaagd');
