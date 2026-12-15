// Reinigen of ontkalken, stap voor stap. Stappen uit de handleiding (via de scan), anders algemene stappen.
import { esc, toast, copy } from '../ui.js';
import { handleidingPrompt, normalizeHandleiding, parseClaudeAnswer } from '../prompts.js';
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
      ${st.bron === 'handleiding'
        ? `<p class="tiny muted center" style="margin-top:18px">Uit de handleiding${d.onderhoud?.handleiding?.url ? ` · <a href="${esc(d.onderhoud.handleiding.url)}" target="_blank" rel="noopener">${esc(d.onderhoud.handleiding.titel)}</a>` : ''}</p>`
        : `<p class="tiny muted center" style="margin-top:18px">Algemene stappen.</p><a class="btn block ghost" href="#/handleiding/${id}?taak=${taak}">${icon('book')} Haal stappen uit de handleiding</a>`}`,
    mount(root) {
      root.onclick = e => {
        const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
        if (a === 'stop') go('/apparaat/' + id);
        if (a === 'prev') go(`/onderhoud/${id}/${taak}?stap=${n - 1}`);
        if (a === 'next') go(`/onderhoud/${id}/${taak}?stap=${n + 1}`);
        if (a === 'klaar') {
          (d.onderhoud ||= {})[taak === 'reinigen' ? 'laatst_gereinigd' : 'laatst_ontkalkt'] = new Date().toISOString();
          state.tellers.onderhoud++; state.tellers.programma = (state.tellers.programma || 0) + 1; commit({ rerender: false }); go('/apparaat/' + id); toast('Bravo! Afgevinkt.');
        }
      };
    },
  };
}

// Alleen de stappen uit de handleiding ophalen via de eigen Claude van de gebruiker (ook voor apparaten uit de bibliotheek).
export function handleidingPage(id, params) {
  const d = getDevice(id);
  if (!d) return { html: '<p class="empty">Apparaat niet gevonden.</p>' };
  const taak = params.get('taak') === 'ontkalken' ? 'ontkalken' : 'reinigen';
  return {
    html: `<button class="back" data-act="back">${icon('back')} Terug</button>
      <p class="eyebrow center">${esc(label(d))}</p><h1 class="title center">Il manuale</h1>
      <ol class="small" style="padding-left:18px"><li>Kopieer de vraag en plak hem in Claude.</li><li>Kopieer het antwoord van Claude.</li><li>Plak het hieronder.</li></ol>
      <button class="btn block primary" data-act="copy">${icon('copy')} Kopieer vraag</button>
      <textarea data-answer placeholder="Plak hier het antwoord…" aria-label="Antwoord van Claude" style="margin-top:14px"></textarea>
      <button class="btn block" data-act="save" style="margin-top:10px">${icon('check')} Opslaan</button>`,
    mount(root) {
      root.onclick = async e => {
        const a = e.target.closest('[data-act]')?.dataset.act; if (!a) return;
        if (a === 'back') go(`/onderhoud/${id}/${taak}`);
        if (a === 'copy') (await copy(handleidingPrompt(d))) ? toast('Vraag gekopieerd. Plak hem in Claude.') : toast('Kopiëren lukte niet.');
        if (a === 'save') {
          let h;
          try { h = normalizeHandleiding(parseClaudeAnswer(root.querySelector('[data-answer]').value)); } catch (err) { toast(err.message, 4000); return; }
          if (!h.gevonden) { toast('Claude vond de handleiding niet. De algemene stappen blijven staan.', 4500); return; }
          const o = (d.onderhoud ||= {});
          if (h.reinigen_stappen.length) o.reinigen_stappen = h.reinigen_stappen;
          if (h.ontkalken_stappen.length) o.ontkalken_stappen = h.ontkalken_stappen;
          if (h.handleiding) o.handleiding = h.handleiding;
          commit({ rerender: false }); toast('Stappen uit de handleiding opgeslagen.');
          go(`/onderhoud/${id}/${o[taak + '_stappen']?.length ? taak : (taak === 'reinigen' ? 'ontkalken' : 'reinigen')}`);
        }
      };
    },
  };
}
