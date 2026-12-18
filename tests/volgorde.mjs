// Elke zichtbare achievement staat precies één keer in een groep (logische volgorde, v1.14).
import { ACHIEVEMENTS, GROEPEN } from '../js/achievements.js';
import { TIPS } from '../js/tips.js';
const ids = GROEPEN.flatMap(g => g.ids);
const vis = ACHIEVEMENTS.filter(a => !a.hidden).map(a => a.id);
const fail = m => { console.error('FAIL', m); process.exit(1); };
if (new Set(ids).size !== ids.length) fail('dubbele id in GROEPEN');
for (const id of vis) if (!ids.includes(id)) fail('niet in een groep: ' + id);
for (const id of ids) if (!vis.includes(id)) fail('onbekend in GROEPEN: ' + id);
if (ACHIEVEMENTS.filter(a => !a.hidden).map(a => a.id).join() !== ids.join()) fail('volgorde wijkt af');
if (!TIPS.every(t => t.groep)) fail('tip zonder groep');
for (const t of TIPS) if (!ACHIEVEMENTS.find(a => a.id === t.id)) fail('tip zonder achievement: ' + t.id);
console.log('volgorde: ok', vis.length, 'traguardi,', TIPS.length, 'tips');
