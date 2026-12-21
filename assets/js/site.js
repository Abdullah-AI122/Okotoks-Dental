// Loader: hides once the fonts and the top photo are ready, so text and layout never shift in view.
// It also covers the page as you leave, so moving between pages feels continuous.
const loader = document.querySelector('.loader');
const wait = ms => new Promise(r => setTimeout(r, ms));
let firstVisit = true;
try { firstVisit = !sessionStorage.getItem('seen'); sessionStorage.setItem('seen', '1'); } catch { /* storage blocked */ }
const topPhoto = document.querySelector('.hero-top .photo img, .page-top .photo img');
const ready = Promise.all([document.fonts.ready, topPhoto ? topPhoto.decode().catch(() => {}) : null]);
Promise.all([Promise.race([ready, wait(3000)]), wait(firstVisit ? 900 : 350)]).then(() => loader.classList.add('done'));
addEventListener('pageshow', e => { if (e.persisted) loader.classList.add('done'); });
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
  if (a.protocol !== location.protocol || a.host !== location.host || a.pathname === location.pathname) return;
  loader.style.animation = 'none';
  loader.classList.remove('done');
  setTimeout(() => loader.classList.add('done'), 4000); // in case the next page never opens
});

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
const setMenu = open => {
  menuBtn.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
};
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

// Regular hours in Okotoks time (minutes after midnight). Holidays are not covered.
const HOURS = { Mon: [420, 990], Tue: [420, 1140], Wed: [420, 1140], Thu: [420, 990], Fri: [480, 900] };
const clock = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m < 720 ? 'am' : 'pm'}`;
const parts = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Edmonton', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
}).formatToParts(new Date());
const local = Object.fromEntries(parts.map(x => [x.type, x.value]));
const now = +local.hour * 60 + +local.minute;
const today = HOURS[local.weekday];
let status = 'Open Monday to Friday, Saturdays by appointment';
if (today && now < today[0]) status = `Open today from ${clock(today[0])} to ${clock(today[1])}`;
else if (today && now < today[1]) status = `Open today until ${clock(today[1])}`;
document.querySelectorAll('[data-open-status]').forEach(el => { el.textContent = status; });
document.querySelectorAll(`[data-day~="${local.weekday}"]`).forEach(el => el.classList.add('today'));

// Photo strip: the photo under the pointer or focus opens, the others narrow. It resets on leaving.
document.querySelectorAll('.strip').forEach(strip => {
  const photos = [...strip.children], first = strip.querySelector('.wide');
  const open = photo => photos.forEach(p => p.classList.toggle('wide', p === photo));
  photos.forEach(p => { p.addEventListener('mouseenter', () => open(p)); p.addEventListener('focus', () => open(p)); });
  strip.addEventListener('mouseleave', () => open(first));
  strip.addEventListener('focusout', e => { if (!strip.contains(e.relatedTarget)) open(first); });
});

// Review slider. It scrolls natively, so touch and trackpads just work; arrows and dots move a page at a time.
// It moves on by itself every 7 seconds, but waits while someone is reading, using it, or can't see it.
document.querySelectorAll('.slider').forEach(box => {
  const list = box.querySelector('.rv-list'), nav = box.querySelector('.sl-nav'), dots = box.querySelector('.sl-dots');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pages = 1, busy = false, seen = false;
  const step = () => (list.children[1].offsetLeft - list.children[0].offsetLeft) * Math.max(1, Math.round(list.clientWidth / list.children[0].offsetWidth));
  const end = () => list.scrollWidth - list.clientWidth;
  const at = () => (list.scrollLeft >= end() - 4 ? pages - 1 : Math.round(list.scrollLeft / step()));
  const go = n => list.scrollTo({ left: Math.min(((n + pages) % pages) * step(), end()), behavior: calm ? 'auto' : 'smooth' });
  const mark = () => [...dots.children].forEach((d, i) => (i === at() ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
  const setup = () => {
    pages = Math.ceil((end() - 4) / step()) + 1;
    nav.hidden = pages < 2;
    dots.replaceChildren(...Array.from({ length: pages }, (_, i) => {
      const d = document.createElement('button');
      d.type = 'button'; d.className = 'sl-dot'; d.setAttribute('aria-label', `Reviews, part ${i + 1} of ${pages}`);
      d.addEventListener('click', () => go(i));
      return d;
    }));
    mark();
  };
  box.querySelectorAll('.sl-btn').forEach(b => b.addEventListener('click', () => go(at() + +b.dataset.dir)));
  list.addEventListener('scroll', mark, { passive: true });
  box.addEventListener('mouseenter', () => { busy = true; });
  box.addEventListener('mouseleave', () => { busy = false; });
  box.addEventListener('touchstart', () => { busy = true; }, { passive: true });
  box.addEventListener('focusin', e => { busy = e.target.matches(':focus-visible'); });
  box.addEventListener('focusout', () => { busy = box.matches(':hover'); });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.5 }).observe(box);
  new ResizeObserver(setup).observe(list);
  if (!calm) setInterval(() => { if (seen && !busy && !document.hidden) go(at() + 1); }, 7000);
});

// YouTube loads only after a click
document.querySelectorAll('[data-video]').forEach(btn => btn.addEventListener('click', () => {
  const f = document.createElement('iframe');
  f.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.video}?autoplay=1&rel=0`;
  f.title = btn.dataset.title || 'Okotoks Dental video';
  f.allow = 'autoplay; encrypted-media; picture-in-picture';
  f.allowFullscreen = true;
  f.referrerPolicy = 'strict-origin-when-cross-origin';
  f.className = 'video-frame';
  btn.closest('.video-band')?.classList.add('playing');
  btn.replaceWith(f);
  f.focus();
}));

// The mockup form is not connected to anything
document.querySelectorAll('form[data-mockup]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const out = form.querySelector('[role="status"]');
  out.textContent = 'This is a preview, so nothing was sent. To book now, call 403-938-6684.';
  out.classList.add('shown');
}));
