/* Daniels Montessori — site behaviour (kept small on purpose, see DESIGN.md §13) */
const SITE = {
  whatsapp: "94770000000",               // EDIT: WhatsApp number with country code, no "+"
  email: "hello@danielsmontessori.lk"   // EDIT
};

document.querySelectorAll('[data-year-now]').forEach(e => { e.textContent = new Date().getFullYear(); });

/* Mobile menu */
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');
if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus(); } });
}

/* One gentle entrance for content further down the page (content is visible without JS) */
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealItems = document.querySelectorAll('[data-reveal]');
if (revealItems.length && !reduce && 'IntersectionObserver' in window) {
  const below = [...revealItems].filter(el => el.getBoundingClientRect().top > window.innerHeight * 0.9);
  if (below.length) {
    document.documentElement.classList.add('js');
    revealItems.forEach(el => { if (!below.includes(el)) el.classList.add('in'); });
    const io = new IntersectionObserver(entries => entries.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    below.forEach(el => io.observe(el));
  }
}

/* Photo viewer: links with data-lb inside a [data-gallery] group */
const lb = document.querySelector('.lightbox');
if (lb) {
  const img = lb.querySelector('img'), cap = lb.querySelector('p');
  let group = [], i = 0, opener = null;
  const show = n => {
    i = (n + group.length) % group.length;
    const a = group[i];
    img.src = a.getAttribute('href'); img.alt = a.dataset.cap || ''; cap.textContent = a.dataset.cap || '';
  };
  const close = () => { lb.classList.remove('open'); img.removeAttribute('src'); if (opener) opener.focus(); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-lb]'); if (!a) return;
    e.preventDefault();
    opener = a;
    group = [...a.closest('[data-gallery]').querySelectorAll('a[data-lb]')].filter(x => !x.hidden);
    show(group.indexOf(a)); lb.classList.add('open'); lb.querySelector('.lb-close').focus();
  });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(i - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(i + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
}

/* Gallery filter */
const filters = document.querySelector('.filters');
if (filters) filters.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filters.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.photo-grid a').forEach(a => { a.hidden = b.dataset.f !== 'all' && a.dataset.c !== b.dataset.f; });
});

/* Year plan: term tabs, opening on the current term */
const tabs = document.querySelector('.tabs');
if (tabs) {
  const pick = id => {
    tabs.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === id));
    document.querySelectorAll('.term').forEach(t => t.classList.toggle('on', t.id === id));
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.t); });
  const m = new Date().getMonth();
  const now = document.querySelector('.month[data-m="' + m + '"]');
  if (now) { now.classList.add('now'); now.querySelector('h3').insertAdjacentHTML('beforeend', '<small>This month</small>'); }
  pick(m < 4 ? 'term1' : m < 8 ? 'term2' : 'term3');
}

/* Forms: compose a WhatsApp message or an e-mail the parent can review before sending */
document.querySelectorAll('form[data-send]').forEach(f => f.addEventListener('submit', e => {
  e.preventDefault();
  if (!f.reportValidity()) return;
  const lines = [f.dataset.title];
  f.querySelectorAll('input,select,textarea').forEach(el => { if (el.value.trim()) lines.push(`${el.dataset.label || el.name}: ${el.value.trim()}`); });
  const text = lines.join('\n');
  const href = f.dataset.send === 'email'
    ? `mailto:${SITE.email}?subject=${encodeURIComponent(f.dataset.title)}&body=${encodeURIComponent(text)}`
    : `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
  const a = Object.assign(document.createElement('a'), { href, target: '_blank', rel: 'noopener' });
  document.body.appendChild(a); a.click(); a.remove();
}));

/* Parents: gently rotate family photos */
document.querySelectorAll('[data-fader]').forEach(box => {
  const slides = [...box.querySelectorAll('.fade')], dots = box.querySelector('.fader-dots');
  slides.forEach(() => dots.appendChild(document.createElement('i')));
  let i = 0;
  const show = n => { i = n; slides.forEach((s, k) => s.classList.toggle('on', k === n)); [...dots.children].forEach((d, k) => d.classList.toggle('on', k === n)); };
  show(0);
  if (slides.length < 2 || reduce) return;
  let paused = false;
  box.addEventListener('mouseenter', () => { paused = true; }); box.addEventListener('mouseleave', () => { paused = false; });
  setInterval(() => { if (!paused && !document.hidden) show((i + 1) % slides.length); }, 4000);
});

/* Filmstrip: pause while a finger is on it */
document.querySelectorAll('.filmstrip').forEach(f => {
  f.addEventListener('touchstart', () => f.classList.add('paused'), { passive: true });
  f.addEventListener('touchend', () => setTimeout(() => f.classList.remove('paused'), 2500), { passive: true });
});

/* Phone: swipe rows get progress dots; programme details start collapsed */
const phone = window.matchMedia('(max-width: 760px)');
function setupPhone() {
  if (!phone.matches) return;
  document.querySelectorAll('.programmes,.principles,.areas,.research,.doc-cards,.founders').forEach(row => {
    if (row.dataset.dots) return;
    const items = [...row.children].filter(c => c.offsetParent !== null || c.tagName);
    if (items.length < 2) return;
    row.dataset.dots = '1';
    const dots = document.createElement('div'); dots.className = 'swipe-dots'; dots.setAttribute('aria-hidden', 'true');
    items.forEach(() => dots.appendChild(document.createElement('i')));
    row.after(dots);
    const update = () => {
      const i = Math.round(row.scrollLeft / (items[0].getBoundingClientRect().width + 14));
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === Math.min(i, items.length - 1)));
    };
    row.addEventListener('scroll', update, { passive: true }); update();
  });
  document.querySelectorAll('.m-acc').forEach(d => d.removeAttribute('open'));
}
setupPhone();
document.querySelectorAll('.m-acc summary').forEach(s => s.addEventListener('click', e => { if (!phone.matches) e.preventDefault(); }));
