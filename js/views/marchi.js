// I marchi: welke koffiekeurmerken het betrouwbaarst zijn, en hoeveel punten ze geven.
import { esc } from '../ui.js';
import { icon } from '../drawings.js';
import { back } from '../core.js';
import { state } from '../store.js';
import { MARCHI, MARCHI_BRONNEN, certPoints, CERT_GOALS } from '../data/marchi.js';

const dots = (n, kleur) => `<span class="mdots" aria-label="${n} punten">${[0, 1, 2].map(i => `<i style="background:${i < n ? kleur : 'var(--hair)'}"></i>`).join('')}</span>`;

export function marchi() {
  const totaal = state.bonen.reduce((t, b) => t + certPoints(b), 0);
  const volgende = CERT_GOALS.find(g => g > totaal);
  return {
    landscape: 'vigneto',
    html: `<button class="back" data-act="back">${icon('back')} Terug</button>
      <p class="eyebrow">Keurmerken</p><h1 class="title">I marchi</h1>
      <div class="card"><p style="margin:0">Je hebt <b>${totaal}</b> keurmerkpunten${volgende ? `. Nog ${volgende - totaal} tot de volgende Certificato.` : '.'}</p>
      <p class="small muted" style="margin:6px 0 0">Per zak: het beste keurmerk voor de <b>natuur</b> plus het beste voor de <b>boer</b>.</p></div>
      ${MARCHI.map(m => `<div class="card marchio">
        <div class="mhead"><b>${esc(m.naam)}</b><span class="mpts">${m.natuur + m.boer} pt</span></div>
        <div class="mrow small"><span>Natuur</span>${dots(m.natuur, 'var(--green)')}<span>Boer</span>${dots(m.boer, 'var(--red)')}</div>
        <p class="small" style="margin:8px 0 4px">${esc(m.wat)}</p>
        <p class="small" style="margin:4px 0"><b>Oordeel:</b> ${esc(m.oordeel)}</p>
        <p class="small muted" style="margin:4px 0 0"><b>Onderzoek:</b> ${esc(m.bewijs)}</p></div>`).join('')}
      <div class="card marchio"><div class="mhead"><b>Ander of onbekend logo</b><span class="mpts">1 pt</span></div><p class="small" style="margin:8px 0 0">Eigen logo's van merken worden vaak niet onafhankelijk gecontroleerd. Kijk op de Keurmerkenwijzer of het een echt keurmerk is.</p></div>
      <h3>Eerlijk gezegd</h3>
      <p class="small">De oordelen komen van de Keurmerkenwijzer van Milieu Centraal. De punten zijn onze eigen inschatting op basis daarvan en van onderzoek, geen wetenschappelijke maat. De effecten van keurmerken verschillen sterk per land en coöperatie. Zekerheid: middel.</p>
      <h3>Bronnen</h3><ul class="small src">${MARCHI_BRONNEN.map(([t, u]) => `<li>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>` : esc(t)}</li>`).join('')}</ul>`,
    mount(root) { root.onclick = e => { if (e.target.closest('[data-act="back"]')) back('/barista'); }; },
  };
}
