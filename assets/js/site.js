// Loader: hides once the fonts and the top photo are ready, so text and layout never shift in view.
// It also covers the page as you leave, so moving between pages feels continuous.
const loader = document.querySelector('.loader');
const wait = ms => new Promise(r => setTimeout(r, ms));
let firstVisit = true;
try { firstVisit = !sessionStorage.getItem('seen'); sessionStorage.setItem('seen', '1'); } catch { /* storage blocked */ }
const topPhoto = document.querySelector('.hero .photo img, .page-top .photo img');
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

// Service filter on the homepage
document.querySelectorAll('.filters').forEach(box => {
  const cards = [...box.parentElement.querySelectorAll('[data-kind]')];
  box.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    cards.forEach(c => { c.hidden = b.dataset.show !== 'all' && c.dataset.kind !== b.dataset.show; });
  });
});

// Team row: scrolls natively, the arrows move it by one person
document.querySelectorAll('[data-slide]').forEach(box => {
  const track = box.querySelector('[data-track]'), arrows = box.querySelector('.arrows'), [prev, next] = arrows.children;
  const step = () => track.children[1].offsetLeft - track.children[0].offsetLeft;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mark = () => {
    const end = track.scrollWidth - track.clientWidth;
    arrows.hidden = end < 4;
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > end - 4;
  };
  arrows.addEventListener('click', e => { const b = e.target.closest('button'); if (b) track.scrollBy({ left: b.dataset.dir * step(), behavior: calm ? 'auto' : 'smooth' }); });
  track.addEventListener('scroll', mark, { passive: true });
  new ResizeObserver(mark).observe(track);
});

// Patient reviews, one at a time
document.querySelectorAll('[data-quotes]').forEach(box => {
  const all = [...box.querySelectorAll('.quote')], arrows = box.querySelector('.arrows');
  let at = 0;
  arrows.hidden = all.length < 2;
  arrows.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    at = (at + +b.dataset.dir + all.length) % all.length;
    all.forEach((q, i) => { q.hidden = i !== at; });
  });
});

// Videos play inside their own frame, with the site's controls. Nothing loads until someone presses play.
// A file from the Media Library plays directly. Without one, the clinic's YouTube video plays in the same frame.
const loadYouTube = () => new Promise(done => {
  if (window.YT?.Player) return done();
  const before = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => { before?.(); done(); };
  if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api';
    document.head.append(s);
  }
});
const filePlayer = (btn, slot, changed) => new Promise(done => {
  const v = document.createElement('video');
  v.src = btn.dataset.file; v.playsInline = true; v.title = btn.dataset.title;
  v.addEventListener('playing', () => changed('playing'));
  v.addEventListener('pause', () => changed('paused'));
  v.addEventListener('ended', () => changed('ended'));
  slot.replaceWith(v);
  done({ play: () => v.play(), pause: () => v.pause(), seek: t => { v.currentTime = t; }, mute: on => { v.muted = on; }, time: () => v.currentTime, length: () => v.duration || 0 });
});
const youTubePlayer = async (btn, slot, changed) => {
  await loadYouTube();
  return new Promise(done => {
    const p = new YT.Player(slot, {
      host: 'https://www.youtube-nocookie.com', videoId: btn.dataset.video,
      playerVars: { controls: 0, disablekb: 1, fs: 0, rel: 0, playsinline: 1, iv_load_policy: 3, origin: location.origin },
      events: {
        onReady: () => {
          p.getIframe().title = btn.dataset.title;
          p.getIframe().tabIndex = -1;
          done({ play: () => p.playVideo(), pause: () => p.pauseVideo(), seek: t => p.seekTo(t, true), mute: on => (on ? p.mute() : p.unMute()), time: () => p.getCurrentTime() || 0, length: () => p.getDuration() || 0, captions: on => { try { on ? p.loadModule('captions') : p.unloadModule('captions'); } catch { /* captions stay as YouTube set them */ } } });
        },
        onStateChange: e => { const now = { 0: 'ended', 1: 'playing', 2: 'paused', 3: 'buffering' }[e.data]; if (now) changed(now); }
      }
    });
  });
};
const PL = { play: 'M8 5.500v13l11-6.500z', pause: 'M7 5h3.500v14H7zM13.500 5H17v14h-3.500z', sound: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a7.700 7.700 0 0 1 0 11', muted: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5' };
const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
document.querySelectorAll('.player').forEach(box => {
  const btn = box.querySelector('.video');
  let api, bar, rest, wait, over = false, muted = false, clear = !!btn.dataset.file, state = '';
  // The controls step aside while someone watches, and come back when they move or press a key
  const wake = () => { box.classList.remove('idle'); clearTimeout(rest); rest = setTimeout(() => box.classList.add('idle'), 3000); };
  ['pointermove', 'pointerdown', 'keydown', 'focusin'].forEach(e => box.addEventListener(e, wake));
  // The frame crops the edges of the picture, so captions show in full screen
  document.addEventListener('fullscreenchange', () => api?.captions?.(document.fullscreenElement === box));
  const icon = (b, name, label) => { b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PL[name]}"/></svg>`; b.className = 'pl-' + name; b.setAttribute('aria-label', label); };
  const changed = now => {
    state = now;
    if (now === 'buffering' || (now === 'paused' && over)) return;
    // YouTube shows its own title and pause mark for the first seconds, so the photo stays on top until they fade
    clearTimeout(wait);
    if (now === 'playing' && !clear) { wait = setTimeout(() => { clear = true; changed(state); }, 3600); return; }
    if (now === 'ended') clear = !!btn.dataset.file;
    over = now === 'ended';
    box.classList.remove('loading');
    box.classList.toggle('on', now === 'playing');
    box.classList.toggle('held', now === 'paused');
    btn.inert = now === 'playing' || (now === 'paused' && !!btn.dataset.file);
    icon(bar.play, now === 'playing' ? 'pause' : 'play', now === 'playing' ? 'Pause' : 'Play');
    if (now === 'playing') { api.captions?.(!!document.fullscreenElement); wake(); }
    if (now === 'ended') { api.seek(0); api.pause(); box.classList.remove('held', 'started'); btn.inert = false; }
  };
  const setMute = on => { muted = on; api.mute(on); icon(bar.mute, on ? 'muted' : 'sound', on ? 'Turn sound on' : 'Turn sound off'); };
  const build = () => {
    const screen = document.createElement('div');
    screen.className = 'pl-screen';
    const slot = document.createElement('div');
    screen.append(slot);
    const hit = document.createElement('div');
    hit.className = 'pl-hit';
    hit.addEventListener('click', () => (state === 'playing' ? api.pause() : api.play()));
    const el = document.createElement('div');
    el.className = 'pl-bar';
    const [play, mute, full] = [0, 0, 0].map(() => { const b = document.createElement('button'); b.type = 'button'; return b; });
    const seek = Object.assign(document.createElement('input'), { type: 'range', min: 0, max: 1000, value: 0 });
    seek.setAttribute('aria-label', 'Position in the video');
    const time = document.createElement('span');
    icon(play, 'pause', 'Pause'); icon(mute, 'sound', 'Turn sound off'); icon(full, 'full', 'Full screen');
    play.addEventListener('click', () => (state === 'playing' ? api.pause() : api.play()));
    mute.addEventListener('click', () => setMute(!muted));
    seek.addEventListener('input', () => { api.seek(seek.value / 1000 * api.length()); });
    full.addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen()));
    full.hidden = !document.fullscreenEnabled;
    el.append(play, seek, time, mute, full);
    box.append(screen, hit, el);
    bar = { play, mute, seek, time };
    setInterval(() => {
      if (state !== 'playing' || !api.length()) return;
      seek.value = api.time() / api.length() * 1000;
      seek.style.setProperty('--at', `${api.time() / api.length() * 100}%`);
      time.textContent = `${mmss(api.time())} / ${mmss(api.length())}`;
    }, 250);
    return slot;
  };
  btn.addEventListener('click', async () => {
    document.querySelectorAll('.player.on').forEach(p => { if (p !== box) p.querySelector('.pl-pause')?.click(); });
    box.classList.add('loading', 'started');
    if (!bar) {
      const slot = build();
      api = await (btn.dataset.file ? filePlayer : youTubePlayer)(btn, slot, changed);
    }
    if (!api) return;
    api.play();
    // Some phones only start a video with the sound off
    setTimeout(() => { if (!state) { setMute(true); api.play(); } }, 3500);
    bar.play.focus({ preventScroll: true });
  });
});

// Services page: the tab for the part on screen stays marked
const tabs = [...document.querySelectorAll('.sv-tabs a')];
if (tabs.length) {
  const parts = tabs.map(t => document.querySelector(t.hash));
  const strip = document.querySelector('.sv-tabs ul');
  let was;
  const mark = () => {
    let i = parts.findLastIndex(p => p.getBoundingClientRect().top < innerHeight * .4);
    if (i < 0) i = 0;
    if (i === was) return;
    was = i;
    tabs.forEach((t, n) => (n === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
    strip.scrollTo({ left: tabs[i].offsetLeft - strip.offsetLeft - 20 });
  };
  addEventListener('scroll', mark, { passive: true });
  mark();
}

// The mockup form is not connected to anything
document.querySelectorAll('form[data-mockup]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const out = form.querySelector('[role="status"]');
  out.textContent = 'This is a preview, so nothing was sent. To book now, call 403-938-6684.';
  out.classList.add('shown');
}));
