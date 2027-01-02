const root = document.documentElement;
root.classList.add('js');
const $ = (s, el = document) => el.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Menu on small screens
const top = $('.top'), menu = $('.menu');
const setMenu = (open) => { top.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
menu.addEventListener('click', () => setMenu(!top.classList.contains('open')));
$('#nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && top.classList.contains('open')) { setMenu(false); menu.focus(); } });

// The torch follows the pointer, a keyboard focus, or scrolling on touch screens
const names = $('.names');
let pointing = false;
if (names) {
  const aim = (x, y) => { names.style.setProperty('--x', x + 'px'); names.style.setProperty('--y', y + 'px'); };
  const at = (e) => { const r = names.getBoundingClientRect(); aim(e.clientX - r.left, e.clientY - r.top); };
  names.addEventListener('pointermove', (e) => { pointing = true; at(e); });
  names.addEventListener('pointerdown', at);
  names.addEventListener('focusin', (e) => {
    if (!e.target.matches(':focus-visible')) return;
    const r = names.getBoundingClientRect(), a = e.target.getBoundingClientRect();
    pointing = true; aim(a.left + a.width / 2 - r.left, a.top + a.height / 2 - r.top);
  });
  names.followScroll = () => {
    const r = names.getBoundingClientRect();
    if (pointing || r.bottom < 0 || r.top > innerHeight) return;
    const t = Math.min(1, Math.max(0, (innerHeight * .8 - r.top) / (r.height + innerHeight * .3)));
    aim(r.width * (.5 + .38 * Math.sin(t * 9)), r.height * t);
  };
}

// Scrolling moves the light and the two big rows
const record = $('.record');
let waiting = false;
function onScroll() {
  waiting = false;
  names?.followScroll();
  if (still) return;
  const t = scrollY / Math.max(1, root.scrollHeight - innerHeight);
  root.style.setProperty('--lx', 50 + 32 * Math.cos(t * 7) + '%');
  root.style.setProperty('--ly', 35 - 25 * Math.cos(t * 11) + '%');
  if (record) {
    const r = record.getBoundingClientRect();
    record.style.setProperty('--s', Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + 400))).toFixed(3));
  }
}
addEventListener('scroll', () => { if (!waiting) { waiting = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

// Copy the email address
for (const b of document.querySelectorAll('[data-copy]')) b.addEventListener('click', async () => {
  const label = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; } catch { b.textContent = 'Select the address to copy'; }
  setTimeout(() => { b.textContent = label; }, 2000);
});

// Hidden flags, checked against SHA-256 hashes
const hashes = ['cfb062a34d9a4ef6a5d64c525385d13ecc8a291ce9ed710a01b09612a89b1863', '0bab938379ee682e05f376499c23b65d8ad01e751e4fda3b4213b8edf89fa72e', '343ec28f6f94565882c3d11a10e79ae06e2e43034752b13c980321a60fd76d1e'];
const form = $('#flagform');
if (form) {
  let found = [];
  try { found = JSON.parse(localStorage.getItem('flags') || '[]').filter((h) => hashes.includes(h)); } catch {}
  const hints = [...document.querySelectorAll('.hints li')], msg = $('#flagmsg');
  const show = () => hints.forEach((li, i) => li.classList.toggle('found', found.includes(hashes[i])));
  show();
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode($('#flag').value.trim()));
    const h = [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
    if (!hashes.includes(h)) { msg.textContent = 'That isn’t one of the flags. Open a hint if you’re stuck.'; return; }
    const again = found.includes(h);
    if (!again) found.push(h);
    try { localStorage.setItem('flags', JSON.stringify(found)); } catch {}
    show(); form.reset();
    msg.textContent = found.length === 3 ? 'You found all three. Send me an email and tell me how long it took.' : again ? 'You already found that one.' : `Correct. ${3 - found.length} left.`;
  });
}
