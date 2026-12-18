// Elke zichtbare achievement staat precies één keer in VOLGORDE (per soort beloning, makkelijk naar moeilijk).
import { ACHIEVEMENTS, VOLGORDE } from '../js/achievements.js';
import { TIPS } from '../js/tips.js';
const ids = VOLGORDE;
const vis = ACHIEVEMENTS.filter(a => !a.hidden).map(a => a.id);
const fail = m => { console.error('FAIL', m); process.exit(1); };
if (new Set(ids).size !== ids.length) fail('dubbele id in VOLGORDE');
for (const id of vis) if (!ids.includes(id)) fail('niet in VOLGORDE: ' + id);
for (const id of ids) if (!vis.includes(id)) fail('onbekend in VOLGORDE: ' + id);
if (ACHIEVEMENTS.filter(a => !a.hidden).map(a => a.id).join() !== ids.join()) fail('volgorde wijkt af');
for (const t of TIPS) if (!ACHIEVEMENTS.find(a => a.id === t.id)) fail('tip zonder achievement: ' + t.id);
console.log('volgorde: ok', vis.length, 'traguardi,', TIPS.length, 'tips');
