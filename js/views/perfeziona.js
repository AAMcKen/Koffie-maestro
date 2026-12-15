import { state, save } from '../store.js';
import { esc, toast, confetti } from '../ui.js';
import { icon, drawMachine } from '../drawings.js';
import { PARAMS } from '../data/machines.js';
import { TASTES, TIPS, GENERAL_TIPS, nextAdvice, effectiveParams, startAdvice } from '../perfeziona.js';
import { activeMachine, activeBean, activeGrinder, go, commit, label, fmtN, paramLabel } from '../core.js';

const DRINKS = { espresso: 'Espresso', lungo: 'Lungo / koffie', cappuccino: 'Cappuccino', latte: 'Latte / flat white', americano: 'Americano', filter: 'Filterkoffie' };
const DEFAULT_DRINK = { volautomaat: 'espresso', piston: 'espresso', capsule: 'espresso', pad: 'lungo', filter: 'filter', moka: 'espresso', frenchpress: 'filter', pourover: 'filter', coldbrew: 'filter', cezve: 'espresso', aeropress: 'lungo' };
let sess = null;

export function perfeziona(params) {
  const m = activeMachine();
  if (!m) return { html: `<button class="back" onclick="history.back()">${icon('back')} Terug</button><h1 class="title">Perfeziona</h1><p>Voeg eerst je machine toe in La Postazione.</p><a class="btn primary" href="#/scan/apparaat">Machine toevoegen</a>` };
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
  const head = `<button class="back" data-act="exit">${icon('back')} La Postazione</button><p class="eyebrow center">Perfeziona la mia tazza</p>${dots}`;
  let body = '';

  if (s.stap === 'drank') {
    body = `<div class="big-ill">${drawMachine(m.type, m.look)}</div><p class="center muted small">${esc(label(m))}${b ? ' met ' + esc(b.naam || 'je bonen') : ''}</p>
      <h1 class="title center">Wat zet je?</h1>
      <div class="chips">${Object.entries(DRINKS).map(([k, v]) => `<button class="chip ${k === (DEFAULT_DRINK[m.type]) ? '' : ''}" data-act="drank" data-k="${k}"><b>${v}</b></button>`).join('')}</div>
      ${!Object.keys(P).length ? `<div class="banner warn"><span>${icon('info')}</span><div class="grow small">Er zijn voor deze machine geen instellingen bekend. <a href="#/apparaat/${m.id}">Vul in welke knoppen je machine heeft</a>.</div></div>` : ''}
      ${!b ? `<p class="small muted center">Kies eerst je bonen in La Dispensa.</p>` : ''}`;
  } else if (s.stap === 'start') {
    const rec = state.recepten[comboKey];
    const adv = rec ? Object.entries(rec.waarden).filter(([k]) => P[k]).map(([k, to]) => ({ key: k, to, bron: P[k].bron })) : startAdvice(P, b, m.type, s.drank);
    s.start = adv;
    const show = (k, v) => P[k]?.soort === 'bereik' ? fmtN(v) + (P[k].eenheid ? ' ' + P[k].eenheid : '') : v;
    body = `<h1 class="title center">${rec ? 'Je Perfetto-instelling' : 'Begin hiermee'}</h1>
      <p class="center muted small">${rec ? 'Zo was hij perfect voor deze bonen.' : `Startinstelling voor ${esc(b ? b.naam || 'deze bonen' : 'je bonen')}${b?.branding ? ' (' + esc(b.branding) + ' gebrand)' : ''} op ${esc(label(m))}.`}</p>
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
      <a class="btn primary" href="#/">Terug naar La Postazione</a></div>`;
  }

  return {
    html: head + body,
    mount(root) {
      root.onclick = e => {
        const t = e.target.closest('[data-act]'); if (!t) return;
        const a = t.dataset.act;
        const rerender = () => window.dispatchEvent(new Event('hashchange'));
        if (a === 'exit') { sess = null; go('/'); return; }
        if (a === 'drank') { s.drank = t.dataset.k; s.stap = Object.keys(P).length ? 'start' : 'smaak'; rerender(); }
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
