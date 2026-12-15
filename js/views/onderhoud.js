// Reinigen of ontkalken, stap voor stap. Stappen uit de handleiding (via de scan), anders algemene stappen.
import { esc, toast } from '../ui.js';
import { icon, drawMachine } from '../drawings.js';
import { getDevice, label, go, commit } from '../core.js';
import { state } from '../store.js';
import { STAPPEN } from '../data/schoonmaak.js';

export function stepsFor(d, taak) {
  const eigen = d.onderhoud?.[`${taak}_stappen`];
  if (eigen?.length) return { stappen: eigen, bron: 'handleiding' };
  const alg = (STAPPEN[d.type] || STAPPEN[d.categorie])?.[taak];
  return alg?.length ? { stappen: alg, bron: 'algemeen' } : null;
}

export function onderhoudFlow(id, taak, params) {
  const d = getDevice(id);
  const st = d && stepsFor(d, taak);
  if (!st) return { html: `<p class="empty">Geen stappen bekend.</p><a class="btn" href="#/apparaat/${id}">Terug</a>` };
  const n = Math.max(0, Math.min(st.stappen.length - 1, Number(params.get('stap') || 0)));
  const last = n === st.stappen.length - 1;
  const naam = taak === 'reinigen' ? 'Pulizia' : 'Decalcificazione';
  return {
    html: `<button class="back" data-act="stop">${icon('back')} Stoppen</button>
      <p class="eyebrow center">${esc(label(d))}</p><h1 class="title center">${naam}</h1>
      <div class="steps">${st.stappen.map((_, i) => `<i class="${i <= n ? 'on' : ''}"></i>`).join('')}</div>
      <div class="big-ill" style="max-width:180px;margin:10px auto">${drawMachine(d.type, d.look)}</div>
      <p class="eyebrow center">Stap ${n + 1} van ${st.stappen.length}</p>
      <p class="advice" style="font-size:22px">${esc(st.stappen[n])}</p>
      <div class="btnrow">${n ? '<button class="btn ghost" data-act="prev">Vorige</button>' : ''}<button class="btn primary" data-act="${last ? 'klaar' : 'next'}">${last ? icon('check') + ' Klaar' : 'Volgende'}</button></div>
      <p class="tiny muted center" style="margin-top:18px">${st.bron === 'handleiding' ? 'Stappen uit de handleiding van dit model.' : 'Algemene stappen. Wijkt je handleiding af, volg dan de handleiding.'}</p>`,
    mount(root) {
      root.onclick = e => {
        const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
        if (a === 'stop') go('/apparaat/' + id);
        if (a === 'prev') go(`/onderhoud/${id}/${taak}?stap=${n - 1}`);
        if (a === 'next') go(`/onderhoud/${id}/${taak}?stap=${n + 1}`);
        if (a === 'klaar') {
          (d.onderhoud ||= {})[taak === 'reinigen' ? 'laatst_gereinigd' : 'laatst_ontkalkt'] = new Date().toISOString();
          state.tellers.onderhoud++; commit({ rerender: false }); go('/apparaat/' + id); toast('Bravo! Afgevinkt.');
        }
      };
    },
  };
}
