import { state, save } from '../store.js';
import { esc, toast, confetti } from '../ui.js';
import { icon, drawMachine } from '../drawings.js';
import { PARAMS } from '../data/machines.js';
import { TASTES, TIPS, GENERAL_TIPS, nextAdvice, effectiveParams, startAdvice } from '../perfeziona.js';
import { activeMachine, activeBean, activeGrinder, go, commit, label, fmtN, paramLabel, recipeFor } from '../core.js';

// Kleine icoontjes per soort koffie (lijntje + vlakke kleuren, zoals de rest van de app).
const K = '#2B2622', KOF = '#6B3E26', CREMA = '#C89A6A', MELK = '#F4EDE1';
const ln = (d, w = 1.8) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const fl = (d, f) => `<path d="${d}" fill="${f}"/>`;
const DRINK_ICON = {
  espresso: fl('M15 26h16l-1.5 7a4 4 0 0 1-4 3h-5a4 4 0 0 1-4-3z', KOF) + fl('M15 26h16l-.4 2H15.4z', CREMA) + ln('M14 24h18l-2 9a5 5 0 0 1-5 4h-4a5 5 0 0 1-5-4z') + ln('M31.6 27a3 3 0 1 1-.8 5') + ln('M10 39h26'),
  lungo: fl('M14 20h18l-1.6 13a5 5 0 0 1-5 4.4h-4.8a5 5 0 0 1-5-4.4z', KOF) + fl('M14 20h18l-.3 2.4H14.3z', CREMA) + ln('M13 17h20l-2 16a6 6 0 0 1-6 5h-4a6 6 0 0 1-6-5z') + ln('M32.6 21a3.6 3.6 0 1 1-1 6.6') + ln('M9 40h28'),
  cappuccino: fl('M10.6 22h24.8l-1.9 10a7 7 0 0 1-6.9 6h-8.2a7 7 0 0 1-6.9-6z', KOF) + fl('M10.6 22h24.8l-1.2 7H11.8z', MELK) + fl('M10.4 22.6c1.6-6.4 23.6-6.4 25.2 0z', MELK) + fl('M20 19.8a1.1 1.1 0 1 0 0 .1zM23 18.4a1.1 1.1 0 1 0 0 .1zM26 19.8a1.1 1.1 0 1 0 0 .1z', CREMA) + ln('M10 22l2 10a7 7 0 0 0 7 6h8a7 7 0 0 0 7-6l2-10') + ln('M10 22.6c1.6-6.6 24.4-6.6 26 0') + ln('M35.4 25a3.4 3.4 0 1 1-1 6.4') + ln('M7 41h32'),
  latte: fl('M16.4 28h13.2l-1 10H17.4z', KOF) + fl('M15.6 18h14.8l-.8 10H16.4z', MELK) + ln('M15 13h16l-2.4 26h-11.2z') + ln('M15.6 18h14.8') + ln('M16.4 28h13.2', 1.2),
  americano: fl('M13 19h20v13a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6z', '#4A2C1B') + ln('M12 16h22v16a7 7 0 0 1-7 7h-8a7 7 0 0 1-7-7z') + ln('M34 20h2.4a3.6 3.6 0 0 1 0 7.2H34') + ln('M18 9c-2 2 2 3 0 5M24 8c-2 2 2 3 0 5', 1.4),
  filter: fl('M16 33h14v5H16z', KOF) + ln('M12 12h22l-7 11h-8z') + ln('M23 23v4', 1.4) + ln('M15 28h16v10a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z') + ln('M8 42h30'),
};
export const drinkIcon = k => `<svg viewBox="5 6 36 37" aria-hidden="true">${DRINK_ICON[k] || ''}</svg>`;
const DRINKS = { espresso: 'Espresso', lungo: 'Lungo / koffie', cappuccino: 'Cappuccino', latte: 'Latte / flat white', americano: 'Americano', filter: 'Filterkoffie' };
// Meest gekozen soort in Perfeziona (de app houdt geen kopjes bij), anders de standaard voor de machine.
export function favoriteDrink(m) { const t = state.tellers.dranken || {}; const best = Object.keys(t).sort((a, b) => t[b] - t[a])[0]; return best || DEFAULT_DRINK[m?.type] || 'espresso'; }
const DEFAULT_DRINK = { volautomaat: 'espresso', piston: 'espresso', capsule: 'espresso', pad: 'lungo', filter: 'filter', moka: 'espresso', frenchpress: 'filter', pourover: 'filter', coldbrew: 'filter', cezve: 'espresso', aeropress: 'lungo' };
let sess = null;

export function perfeziona(params) {
  const m = activeMachine();
  if (!m) return { html: `<button class="back" onclick="history.back()">${icon('back')} Terug</button><p class="eyebrow">Zet de perfecte kop</p><h1 class="title">Perfeziona</h1><p>Voeg eerst je machine toe in je opstelling.</p><a class="btn primary" href="#/scan/apparaat">Machine toevoegen</a>` };
  const g = activeGrinder();
  const b = activeBean();
  const P = effectiveParams(m, g, b);
  const values = { ...(P.maling?.bron === 'molen' ? { maling: g.waarden?.maling } : {}), ...m.waarden };
  if (P.maling?.bron === 'molen') values.maling = g.waarden?.maling;
  if (!sess || sess.machine !== m.id || params.get('nieuw') === '1') sess = { machine: m.id, stap: 'drank', drank: null, taste: null, tried: [], last: null, rounds: 0 };
  const s = sess;
  const comboKey = `${m.id}|${b?.id || 'geen'}`;
  const stepIdx = { drank: 0, start: 1, smaak: 1, advies: 2, proef: 3, klaar: 4, op: 4 }[s.stap];
  const dots = `<div class="steps">${[1, 2, 3, 4].map(i => `<i class="${i <= stepIdx ? 'on' : ''}"></i>`).join('')}</div>`;
  const head = `<button class="back" data-act="exit">${icon('back')} Opstelling</button><p class="eyebrow center">Perfeziona · zet de perfecte kop</p>${dots}`;
  let body = '';

  if (s.stap === 'drank') {
    body = `<div class="big-ill">${drawMachine(m.type, m.look)}</div><p class="center muted small">${esc(label(m))}${b ? ' met ' + esc(b.naam || 'je bonen') : ''}</p>
      <h1 class="title center">Wat zet je?</h1>
      <div class="chips drinks">${Object.entries(DRINKS).map(([k, v]) => `<button class="chip" data-act="drank" data-k="${k}">${drinkIcon(k)}<b>${v}</b></button>`).join('')}</div>
      ${!Object.keys(P).length ? `<div class="banner warn"><span>${icon('info')}</span><div class="grow small">Er zijn voor deze machine geen instellingen bekend. <a href="#/apparaat/${m.id}">Vul in welke knoppen je machine heeft</a>.</div></div>` : ''}
      ${!b ? `<p class="small muted center">Kies eerst je bonen in je voorraad.</p>` : ''}`;
  } else if (s.stap === 'start') {
    const rec = recipeFor(m, b);
    const adv = rec ? Object.entries(rec.waarden).filter(([k]) => P[k]).map(([k, to]) => ({ key: k, to, bron: P[k].bron })) : startAdvice(P, b, m.type, s.drank);
    s.start = adv;
    const show = (k, v) => P[k]?.soort === 'bereik' ? fmtN(v) + (P[k].eenheid ? ' ' + P[k].eenheid : '') : v;
    body = `<h1 class="title center">${rec ? 'Je Perfetto-instelling' : 'Begin hiermee'}</h1>
      <p class="center muted small">${rec ? (rec.eigen ? 'Zo was hij perfect voor deze bonen.' : 'Zo was hij perfect voor je vorige zak van deze bonen.') : `Startinstelling voor ${esc(b ? b.naam || 'deze bonen' : 'je bonen')}${b?.branding ? ' (' + esc(b.branding) + ' gebrand)' : ''} op ${esc(label(m))}.`}</p>
      ${adv.length ? `<div class="card">${adv.map(x => `<div class="param"><span style="width:26px;flex:none">${icon(PARAMS[x.key]?.icon || 'info')}</span><span class="lbl"><b>${esc(paramLabel(x.key, P[x.key]))}</b>${x.why ? `<small>${esc(x.why)}</small>` : ''}</span><span style="white-space:nowrap">${esc(show(x.key, x.to))}</span></div>`).join('')}</div>
      <div class="btnrow"><button class="btn primary block" data-act="apply-start">${icon('check')} Zo ingesteld</button></div>` : '<p class="center small muted">Voor dit apparaat is er geen startinstelling; begin gewoon met proeven.</p><div class="btnrow"><button class="btn primary block" data-act="skip-start">Verder</button></div>'}
      ${adv.length ? '<p class="center"><button class="linkbtn" data-act="skip-start">Overslaan, ik houd mijn instelling</button></p>' : ''}
      ${!rec && !b?.branding ? '<p class="tiny muted center">Branding van de bonen onbekend: uitgegaan van middelmatig.</p>' : ''}`;
  } else if (s.stap === 'smaak') {
    body = `<h1 class="title center">${s.rounds ? 'Hoe is hij nu?' : 'Zet een kopje en proef'}</h1><p class="center muted">${s.rounds ? 'Wat valt nog het meest op?' : 'Wat valt het meest op? Kies er één.'}</p>
      <div class="chips">${Object.entries(TASTES).map(([k, t]) => `<button class="chip" data-act="taste" data-k="${k}"><b>${t.label}</b><small>${t.sub}</small></button>`).join('')}</div>
      <button class="btn primary block serif" data-act="perfetto">${icon('star')} Perfetto! Zo is hij goed</button>`;
  } else if (s.stap === 'advies') {
    const adv = nextAdvice(s.taste, P, values, s.tried);
    s.current = adv;
    if (!adv) { s.stap = 'op'; return perfeziona(new URLSearchParams()); }
    body = `<p class="center muted small">Tegen <b>${esc(TASTES[s.taste].label.toLowerCase())}</b>:</p>
      <div class="big-ill" style="color:var(--ink)">${icon(adv.icon).replace('class="ic ', 'style="width:110px;height:110px" stroke-width="1.1" class="ic ')}</div>
      <p class="advice">${esc(adv.text)}</p>
      <p class="why">${esc(adv.why)}</p>
      ${adv.uitleg ? `<div class="banner"><span>${icon('info')}</span><div class="grow small">${adv.bron === 'molen' ? `Op je molen (${esc(label(activeGrinder()))}): ` : ''}${esc(adv.uitleg)}</div></div>` : (adv.bron === 'molen' ? `<p class="center small muted">Dit stel je in op je molen: ${esc(label(activeGrinder()))}</p>` : '')}
      <div class="btnrow"><button class="btn primary block" data-act="done">${icon('check')} Aangepast</button></div>
      <p class="center"><button class="linkbtn" data-act="skip">Dit kan ik niet aanpassen, geef iets anders</button></p>`;
  } else if (s.stap === 'proef') {
    body = `<div class="big-ill">${icon('cup').replace('class="ic ', 'style="width:110px;height:110px" stroke-width="1.1" class="ic ')}</div>
      <h1 class="title center">Zet een nieuw kopje en proef</h1><p class="center muted">Vergeleken met het vorige kopje is hij…</p>
      <div class="chips" style="grid-template-columns:1fr 1fr 1fr"><button class="chip" data-act="fb" data-k="beter"><b>Beter</b></button><button class="chip" data-act="fb" data-k="zelfde"><b>Zelfde</b></button><button class="chip" data-act="fb" data-k="slechter"><b>Slechter</b></button></div>`;
  } else if (s.stap === 'op') {
    body = `<h1 class="title center">Meer kan deze machine niet</h1>
      <p class="center muted">Voor “${esc(TASTES[s.taste].label.toLowerCase())}” zijn alle instellingen van ${esc(label(m))} geprobeerd. Wat nog kan helpen:</p>
      <div class="card"><ul class="small" style="padding-left:18px;margin:0">${[TIPS[s.taste], ...GENERAL_TIPS].filter(Boolean).map(t => `<li style="margin:6px 0">${esc(t)}</li>`).join('')}</ul></div>
      <div class="btnrow"><button class="btn ghost" data-act="again">Andere smaak kiezen</button><button class="btn primary" data-act="perfetto">Zo is hij goed genoeg</button></div>`;
  } else if (s.stap === 'klaar') {
    const rec = state.recepten[comboKey];
    body = `<div class="perfetto center"><h1 class="hello">Perfetto!</h1><p class="quote">“Il caffè perfetto esiste.”</p>
      <div class="card" style="text-align:left;margin-top:22px"><p class="eyebrow">Bewaard voor ${esc(label(m))}${b ? ' + ' + esc(b.naam || 'bonen') : ''}</p>
      ${Object.entries(rec?.waarden || {}).map(([k, v]) => `<div class="param"><span style="width:26px">${icon(PARAMS[k]?.icon || 'check')}</span><span class="lbl"><b>${esc(paramLabel(k, P[k]))}</b></span><span>${esc(P[k]?.soort === 'bereik' ? fmtN(v) + (P[k].eenheid ? ' ' + P[k].eenheid : '') : v)}</span></div>`).join('') || '<p class="small muted">Geen instellingen.</p>'}
      </div>
      <a class="btn primary" href="#/">Terug naar je opstelling</a></div>`;
  }

  return {
    html: head + body,
    mount(root) {
      root.onclick = e => {
        const t = e.target.closest('[data-act]'); if (!t) return;
        const a = t.dataset.act;
        const rerender = () => window.dispatchEvent(new Event('hashchange'));
        if (a === 'exit') { sess = null; go('/'); return; }
        if (a === 'drank') { s.drank = t.dataset.k; (state.tellers.dranken ||= {})[s.drank] = (state.tellers.dranken[s.drank] || 0) + 1; save(); s.stap = Object.keys(P).length ? 'start' : 'smaak'; rerender(); }
        if (a === 'skip-start') { s.stap = 'smaak'; rerender(); }
        if (a === 'apply-start') {
          for (const x of s.start || []) { const owner = x.bron === 'molen' ? activeGrinder() : m; owner.waarden = owner.waarden || {}; owner.waarden[x.key] = x.to; }
          save(); s.stap = 'smaak'; toast('Ingesteld. Zet een kopje en proef.'); rerender();
        }
        if (a === 'taste') { s.taste = t.dataset.k; s.tried = []; s.stap = 'advies'; rerender(); }
        if (a === 'skip') { s.tried.push(s.current.id); rerender(); }
        if (a === 'again') { s.stap = 'smaak'; rerender(); }
        if (a === 'done') {
          const adv = s.current; const owner = adv.bron === 'molen' ? activeGrinder() : m;
          owner.waarden = owner.waarden || {};
          s.last = { key: adv.key, from: owner.waarden[adv.key], owner: owner.id, id: adv.id, to: adv.to };
          if (adv.to !== null && adv.to !== undefined) owner.waarden[adv.key] = adv.to;
          s.tried.push(adv.id); save(); s.stap = 'proef'; rerender();
        }
        if (a === 'fb') {
          s.rounds++; state.tests[comboKey] = (state.tests[comboKey] || 0) + 1;
          const k = t.dataset.k;
          if (k === 'slechter' && s.last) {
            const owner = state.apparaten.find(x => x.id === s.last.owner);
            if (owner && s.last.from !== undefined) { owner.waarden[s.last.key] = s.last.from; toast(`Teruggezet: ${paramLabel(s.last.key, P[s.last.key]).toLowerCase()} weer op ${s.last.from ?? 'de oude stand'}.`, 3600); }
            else toast('Zet de vorige stand terug.');
          }
          s.stap = k === 'beter' ? 'smaak' : 'advies';
          commit({ rerender: false }); rerender();
        }
        if (a === 'perfetto') {
          const snap = {};
          for (const k of Object.keys(P)) { const v = P[k].bron === 'molen' ? activeGrinder()?.waarden?.[k] : m.waarden?.[k]; if (v !== undefined && v !== null) snap[k] = v; }
          state.recepten[comboKey] = { waarden: snap, datum: new Date().toISOString(), drank: s.drank };
          state.tellers.perfetto++;
          if (s.drank === 'cappuccino' && new Date().getHours() >= 12) state.tellers.sacrilegio++;
          s.stap = 'klaar'; confetti(); commit({ rerender: false }); rerender();
        }
      };
    },
  };
}
