// Ideale bonen: algemeen advies voor je volgende zak, op basis van je machine en je smaak. Volledig offline.
// Vuistregels uit expert-consensus (SCA, barista-literatuur) en handleidingen van volautomaten
// (geen olieachtige, sterk gekaramelliseerde of gearomatiseerde bonen in de bonenbak).
import { state, save } from '../store.js';
import { esc } from '../ui.js';
import { icon, drawMachine, MACHINE_TYPES } from '../drawings.js';
import { activeMachine, activeGrinder, back } from '../core.js';

const SMAKEN = {
  fruitig: { naam: 'Fruitig en fris', branding: 'licht tot medium', herkomst: 'Ethiopië of Kenia', proces: 'gewassen (helder) of natural (zoet fruit)' },
  zoet: { naam: 'Zoet en rond', branding: 'medium', herkomst: 'Colombia, Guatemala of Costa Rica', proces: 'honey of gewassen' },
  choco: { naam: 'Chocolade en noten', branding: 'medium tot medium-donker', herkomst: 'Brazilië of Peru', proces: 'natural of pulped natural' },
  krachtig: { naam: 'Krachtig en vol', branding: 'donker', herkomst: 'Brazilië, Indonesië (Sumatra) of India, eventueel met wat robusta', proces: 'natural of wet-hulled' },
};
const ESPRESSO = ['volautomaat', 'piston', 'moka'];
const MALING = { piston: 'fijn (espresso)', moka: 'fijn, iets grover dan espresso', filter: 'middel (filter)', pourover: 'middelfijn', aeropress: 'middelfijn', frenchpress: 'grof', coldbrew: 'grof', cezve: 'extra fijn (Turks)' };

export function idealeBonen() {
  const m = activeMachine(), g = activeGrinder();
  const k = state.keuzes.ideaal || (state.keuzes.ideaal = { smaak: null, melk: null });
  const best = state.bonen.filter(b => (b.beoordeling || 0) >= 4).sort((a, b) => b.beoordeling - a.beoordeling)[0];
  const advies = [];
  if (m && k.smaak) {
    const s = SMAKEN[k.smaak];
    let branding = s.branding;
    if (k.melk && ESPRESSO.includes(m.type) && k.smaak !== 'krachtig') branding = 'medium tot medium-donker';
    if (!ESPRESSO.includes(m.type) && k.smaak === 'krachtig') branding = 'medium-donker';
    advies.push(['Branding', branding, k.melk && ESPRESSO.includes(m.type) ? 'Met melk: wat donkerder, dan proef je de koffie nog door de melk heen.' : ESPRESSO.includes(m.type) ? 'Voor espresso zijn medium brandingen het makkelijkst; heel licht wordt snel zuur.' : 'Voor filter en handzetten komen lichte brandingen het best tot hun recht.']);
    if (m.type === 'volautomaat') advies.push(['Maling', 'Hele bonen', 'Je volautomaat maalt zelf. Vermijd glimmende, olieachtige bonen en gearomatiseerde bonen: die kunnen de molen verstoppen.']);
    else if (['capsule', 'pad'].includes(m.type)) advies.push(['Vorm', m.type === 'capsule' ? 'Capsules voor jouw systeem' : 'Pads', m.type === 'capsule' ? 'Of een herbruikbaar cupje met fijngemalen koffie: zuiniger en meer keus.' : 'Kies pads van een brander die de branddatum vermeldt.']);
    else if (g || m.params?.maling) advies.push(['Maling', 'Hele bonen', 'Je hebt een molen: vers gemalen geeft het meeste aroma.']);
    else advies.push(['Maling', `Gemalen, ${MALING[m.type] || 'middel'}`, 'Geen molen? Vraag de brander om te malen voor jouw zetmethode, of overweeg een molen.']);
    advies.push(['Soort', k.smaak === 'krachtig' && ESPRESSO.includes(m.type) ? 'Arabica, of een melange met wat robusta' : '100% arabica', k.smaak === 'krachtig' ? 'Robusta geeft body, crema en meer cafeïne.' : 'Arabica heeft meer zoetheid en zuren.']);
    advies.push(['Herkomst', s.herkomst, `Verwerking: ${s.proces}.`]);
    advies.push(['Versheid', 'Met branddatum', ESPRESSO.includes(m.type) ? 'Voor espresso smaken bonen vaak het best 1 tot 6 weken na het branden.' : 'Voor filter smaken bonen vaak het best 1 tot 4 weken na het branden.']);
    advies.push(['Keurmerk', 'Bird Friendly, biologisch, Fairtrade of Rainforest Alliance', 'Beter voor boer en natuur. Bird Friendly is het strengst.']);
  }
  const chip = (key, val, txt) => `<button class="chip ${k[key] === val ? 'on' : ''}" data-k="${key}" data-v="${val}"><b>${txt}</b></button>`;
  return {
    landscape: 'vigneto',
    html: `<button class="back" data-act="back">${icon('back')} Terug</button>
      <p class="eyebrow">Advies</p><h1 class="title">Il chicco ideale</h1>
      ${m ? `<p class="small muted">Voor ${esc([m.merk, m.model].filter(Boolean).join(' ') || MACHINE_TYPES[m.type]?.naam)}${g ? ' met ' + esc([g.merk, g.model].filter(Boolean).join(' ')) : ''}.</p>` : '<p>Voeg eerst je machine toe, dan past het advies erbij.</p>'}
      ${m ? `<h3>Wat drink je graag?</h3><div class="chips">${Object.entries(SMAKEN).map(([v, s]) => chip('smaak', v, s.naam)).join('')}</div>
      <h3>Met melk?</h3><div class="chips">${chip('melk', true, 'Meestal met melk')}${chip('melk', false, 'Meestal zwart')}</div>` : ''}
      ${best ? `<p class="small muted">Je hoogst gewaardeerde zak: <b>${esc(best.naam || 'bonen')}</b>${best.land ? ' uit ' + esc(best.land) : ''}${best.branding ? ', ' + esc(best.branding) + ' gebrand' : ''}.</p>` : ''}
      ${advies.length ? `<h3>Zoek naar</h3><div class="card">${advies.map(([t, v, w]) => `<div class="param" style="align-items:flex-start"><span class="lbl"><small style="text-transform:uppercase;letter-spacing:.08em">${t}</small><b>${esc(v)}</b><small>${esc(w)}</small></span></div>`).join('')}</div>
      <p class="tiny muted">Algemene vuistregels, geen garantie. Smaak is persoonlijk.</p>` : m ? '<p class="small muted center">Kies een smaak, dan verschijnt het advies.</p>' : ''}
      <div style="height:20px"></div>`,
    mount(root) {
      root.onclick = e => {
        if (e.target.closest('[data-act="back"]')) return back('/dispensa');
        const b = e.target.closest('[data-k]'); if (!b) return;
        let v = b.dataset.v; if (v === 'true') v = true; else if (v === 'false') v = false;
        k[b.dataset.k] = v; save(); window.dispatchEvent(new Event('hashchange'));
      };
    },
  };
}
void drawMachine;
