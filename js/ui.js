// Kleine UI-hulpjes: escapen, toasts, sheets, downloads, kopiëren.
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
export function toast(msg, ms = 2600) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), ms);
}
let sheetQueue = [];
export function sheet(html, { onMount, dialog = false, onClose } = {}) {
  const open = () => {
    const scrim = document.createElement('div');
    scrim.className = 'scrim' + (dialog ? ' dialog' : '');
    scrim.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${dialog ? '' : '<div class="grab"></div>'}${html}</div>`;
    const close = () => { scrim.remove(); onClose?.(); const n = sheetQueue.shift(); if (n) setTimeout(n, 120); };
    scrim.addEventListener('click', e => { if (e.target === scrim || e.target.closest('[data-close]')) close(); });
    document.body.appendChild(scrim);
    onMount?.(scrim.querySelector('.sheet'), close);
    scrim.querySelector('button, a, input')?.focus({ preventScroll: true });
  };
  if (document.querySelector('.scrim')) sheetQueue.push(open); else open();
}
export const sheetOpen = () => !!document.querySelector('.scrim');
export function confirmDialog(text, yes = 'Ja', no = 'Annuleer') {
  return new Promise(res => sheet(`<p style="font-size:17px;margin:8px 0 18px">${esc(text)}</p><div class="btnrow"><button class="btn ghost" data-no>${esc(no)}</button><button class="btn primary" data-yes>${esc(yes)}</button></div>`, {
    dialog: true, onMount: (el, close) => { el.querySelector('[data-yes]').onclick = () => { res(true); close(); }; el.querySelector('[data-no]').onclick = () => { res(false); close(); }; }, onClose: () => res(false),
  }));
}
export function download(blob, name) {
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
}
export async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch {} ta.remove(); return ok;
  }
}
export function confetti() {
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#3d8b57', '#ffffff', '#c9443f', '#26221e'];
  for (let i = 0; i < 46; i++) { const c = document.createElement('i'); c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % 4]; c.style.animationDelay = Math.random() * 0.6 + 's'; c.style.border = '1px solid #ddd'; box.appendChild(c); }
  document.body.appendChild(box); setTimeout(() => box.remove(), 3400);
}
export const fmtDate = (iso) => iso ? new Date(iso).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }) : '';
export const daysSince = (iso) => iso ? Math.floor((Date.now() - new Date(iso).getTime()) / 864e5) : null;
export const isoDay = (d = new Date()) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 6e4); return z.toISOString().slice(0, 10); };

// Agenda-bestand (.ics) met herhaling, zodat de telefoon-agenda herinnert.
export function icsFile({ title, start, weeks, description }) {
  const d = start.replace(/-/g, '');
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const escI = s => String(s).replace(/[\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Koffie Maestro//NL', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:${Date.now()}-${Math.random().toString(36).slice(2)}@koffie-maestro`, `DTSTAMP:${now}`, `DTSTART;VALUE=DATE:${d}`, `SUMMARY:${escI(title)}`,
    `DESCRIPTION:${escI(description || '')}`, weeks ? `RRULE:FREQ=WEEKLY;INTERVAL=${weeks}` : '', 'BEGIN:VALARM', 'TRIGGER:PT9H', 'ACTION:DISPLAY', `DESCRIPTION:${escI(title)}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].filter(Boolean);
  return new Blob([lines.join('\r\n')], { type: 'text/calendar' });
}
