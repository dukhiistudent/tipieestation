// Built from the birthday site by tools/build_station.py. Edit the site, then rebuild.
// ---------- Stickers: assets/stickers/<name>.webp (or .png), falls back to an emoji die-cut ----------
function STK(name, fb, cls = '') {
  return `<span class="stk ${cls}" data-stk="${name}"><img src="assets/stickers/${name}.webp" alt="" draggable="false" onerror="if(!this.dataset.t){this.dataset.t=1;this.src=this.src.replace(/\.webp$/,'.png')}else{this.parentNode.classList.add('fb');this.remove()}"><em>${fb}</em></span>`;
}

function POSTER() { return ''; }
// ---------- Helpers ----------
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function burst(x, y, items = ['💛', '💙', '✨', '🐈‍⬛'], n = 14) {
  const fx = $('#fx');
  for (let i = 0; i < n; i++) {
    const p = el('span', 'p', items[i % items.length]);
    const a = Math.random() * Math.PI * 2, r = 80 + Math.random() * 140;
    p.style.left = x + 'px'; p.style.top = y + 'px';
    p.style.setProperty('--dx', Math.cos(a) * r + 'px');
    p.style.setProperty('--dy', Math.sin(a) * r - 60 + 'px');
    p.style.setProperty('--r', (Math.random() * 360 - 180) + 'deg');
    fx.appendChild(p); setTimeout(() => p.remove(), 1700);
  }
}
const centerOf = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };


// ---------- Sound effects (synthesised, no files) ----------
let AC = null, sfxBus = null;
function audioCtx() {
  if (!AC) {
    try { AC = new (window.AudioContext || window.webkitAudioContext)(); sfxBus = AC.createGain(); sfxBus.gain.value = .55; sfxBus.connect(AC.destination); }
    catch (e) { AC = null; }
  }
  if (AC && AC.state === 'suspended') AC.resume();
  return AC;
}
function tone(f, dur, type = 'sine', vol = .2, to = null, delay = 0) {
  if (!audioCtx()) return;
  const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(sfxBus); o.start(t); o.stop(t + dur + .05);
}
function noise(dur, vol = .2, freq = 1200, q = .8, delay = 0, to = null) {
  if (!audioCtx()) return;
  const t = AC.currentTime + delay, n = Math.floor(AC.sampleRate * dur), buf = AC.createBuffer(1, n, AC.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  const src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain();
  src.buffer = buf; f.type = 'bandpass'; f.Q.value = q; f.frequency.setValueAtTime(freq, t);
  if (to) f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(sfxBus); src.start(t); src.stop(t + dur + .05);
}
const SFX = {
  pop: () => tone(520, .09, 'triangle', .16, 900),
  tap: () => tone(760, .05, 'sine', .08, 520),
  plop: () => tone(320, .13, 'sine', .25, 110),
  boing: () => tone(170, .32, 'sine', .25, 560),
  sparkle: () => [0, 7, 12, 19, 24].forEach((st, i) => tone(880 * 2 ** (st / 12), .28, 'triangle', .06, null, i * .055)),
  chime: () => [0, 4, 7, 12].forEach((st, i) => tone(660 * 2 ** (st / 12), .5, 'sine', .1, null, i * .08)),
  whoosh: () => noise(.32, .22, 380, .7, 0, 2600),
  paper: () => noise(.16, .14, 3200, .5),
  blow: () => noise(.55, .32, 1100, .35, 0, 260),
  flip: () => { noise(.12, .16, 1900, .6); tone(420, .1, 'sine', .07, 720, .05); },
  shutter: () => { noise(.045, .35, 4200, .6); noise(.07, .3, 2400, .6, .08); },
  purr: () => { for (let i = 0; i < 7; i++) noise(.08, .16, 110, 1.4, i * .1); },
  tick: () => tone(1250, .03, 'square', .025),
  tada: () => { [0, 4, 7, 12, 16].forEach((st, i) => tone(523 * 2 ** (st / 12), .38, 'triangle', .12, null, i * .07)); noise(.7, .08, 5200, .3, .35); },
};


function duckBgm() {}   // no background song on this page
const TRACKS = [
  { src: 'assets/voice/track1.m4a', title: '10:10 AM', sub: 'Dec 6, 2026', cover: 'assets/wrapped/red-sq.jpg', tint: '#f2b84b', plays: '∞ plays' },
  { src: 'assets/voice/track2.m4a', title: 'Poetry, Vol. 1', sub: 'Aug 4, 2025', cover: 'assets/wrapped/purple-sq.jpg', tint: '#8fb8dc', plays: '147 plays' },
  { src: 'assets/voice/track4.m4a', title: 'Fit Check', sub: 'Feb 13, 2026', cover: 'assets/wrapped/fit-sq.jpg', tint: '#f7a8a0', plays: '89 plays' },
  { src: 'assets/voice/track3.m4a', title: 'Night Before Maths', sub: 'Feb 16, 2026', cover: 'assets/wrapped/white-sq.jpg', tint: '#9ac7a5', plays: '64 plays' },
  { src: 'assets/voice/track5.m4a', title: 'Aien??', sub: 'May 10, 2026', cover: 'assets/wrapped/hills-sq.jpg', tint: '#c9b8f0', plays: '41 plays' },
];
const ARTIST = 'Tripti';
const ARTIST_PHOTO = 'assets/wrapped/artist.jpg';

// Drop photos into assets/photos/ with these names. Missing ones show a placeholder.
const PHOTOS = [
  { src: 'assets/photos/1.jpg', cap: '', back: 'the hand-on-cheek smile. instant favourite 🫠' },
  { src: 'assets/photos/2.jpg', cap: '', back: 'white collar, side eye, unbothered. NGA behaviour, certified' },
  { src: 'assets/photos/7.jpg', cap: '', back: 'eyes closed, still serving. how 😭' },
  { src: 'assets/photos/8.jpg', cap: '', back: 'saree era. the purple one. say less 💜' },
  { src: 'assets/photos/9.jpg', cap: '', back: 'white saree, soft vibes, zero effort (lie)' },
  { src: 'assets/photos/10.jpg', cap: '', back: 'the "hmm let me think" pose. classic NGA 🤭' },
];

// ---------- Audio: one element per song (voice notes + Guzarish) ----------
const SRC = {};                                      // key -> file
TRACKS.forEach((t, i) => SRC['t' + i] = t.src);
SRC.guz = 'assets/guzarish.mp3';
const AUDIO = {};                                    // key -> Audio
let nowKey = null, nowIdx = -1;
const curEl = () => nowKey ? AUDIO[nowKey] : null;
// small facade so wrapped.js can ask "is something playing?" / pause it
const player = { get paused() { const a = curEl(); return !a || a.paused; }, pause() { const a = curEl(); if (a) a.pause(); } };
function audioFor(key, preload = 'metadata') {
  let a = AUDIO[key];
  if (!a) {
    a = new Audio(); a.preload = preload; a.src = SRC[key]; AUDIO[key] = a;
    const nodes = sel => document.querySelectorAll(`${sel}[data-audio="${key}"]`);
    a.addEventListener('play', () => { syncAudioUI(); duckBgm(true); });
    ['pause', 'ended'].forEach(ev => a.addEventListener(ev, () => { syncAudioUI(); nodes('').forEach(n => n.classList.remove('buffering')); if (!Object.values(AUDIO).some(x => !x.paused)) duckBgm(false); }));
    a.addEventListener('ended', () => { nodes('').forEach(n => n.querySelectorAll('.ring').forEach(r => r.style.strokeDashoffset = 100)); });
    a.addEventListener('waiting', () => nodes('').forEach(n => n.classList.add('buffering')));
    a.addEventListener('playing', () => nodes('').forEach(n => n.classList.remove('buffering')));
    a.addEventListener('timeupdate', () => {
      const p = a.duration ? a.currentTime / a.duration : 0;
      document.querySelectorAll(`[data-audio="${key}"] .ring`).forEach(r => r.style.strokeDashoffset = 100 - p * 100);
      nodes('.ptime').forEach(t => t.textContent = `${fmt(a.currentTime)} / ${fmt(a.duration)}`);
    });
    a.addEventListener('error', () => nodes('.ptime').forEach(t => t.textContent = 'file missing 😔'));
  } else if (preload === 'auto' && a.preload !== 'auto') { a.preload = 'auto'; }
  return a;
}
const ICON_PLAY = '<path d="M18 14.5 L34 24 L18 33.5Z"/>';
const ICON_PAUSE = '<rect x="16" y="14" width="5.5" height="20" rx="2"/><rect x="26.5" y="14" width="5.5" height="20" rx="2"/>';
// big round button with a progress ring
const PBTN = (key, cls = '') => `<span class="pbtn ${cls}" data-audio="${key}" role="button" aria-label="Play">
  <svg viewBox="0 0 48 48"><circle class="ring-bg" cx="24" cy="24" r="22"/><circle class="ring" cx="24" cy="24" r="22" pathLength="100"/>
  <g class="ic-play">${ICON_PLAY}</g><g class="ic-pause">${ICON_PAUSE}</g></svg></span>`;
// animated waveform
const WAVE = (key, n = 28) => `<span class="wave" data-audio="${key}">${Array.from({ length: n }, (_, i) =>
  `<i style="--h:${(25 + Math.abs(Math.sin(i * 1.7) * 60) + (i % 3) * 5).toFixed(0)}%;animation-delay:${(-i * 0.07).toFixed(2)}s"></i>`).join('')}</span>`;
const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00';

function playKey(key) {
  const a = audioFor(key);
  if (nowKey === key && !a.paused) { a.pause(); return; }
  if (nowKey && nowKey !== key) AUDIO[nowKey].pause();
  nowKey = key; nowIdx = key[0] === 't' ? +key.slice(1) : -1;
  if (a.readyState < 3) document.querySelectorAll(`[data-audio="${key}"]`).forEach(n => n.classList.add('buffering'));
  a.play().catch(() => {});
  syncAudioUI();
}
const playTrack = i => playKey('t' + i);
function syncAudioUI() {
  document.querySelectorAll('[data-audio]').forEach(n => {
    const a = AUDIO[n.dataset.audio];
    const on = !!a && !a.paused;
    n.classList.toggle('playing', on);
    n.classList.toggle('loaded', n.dataset.audio === nowKey);
  });
}
// any element with data-audio (except passive displays) toggles play
document.addEventListener('click', e => {
  const b = e.target.closest('.pbtn,[data-audio-toggle]'); if (!b) return;
  e.stopPropagation(); playKey(b.dataset.audio || b.dataset.audioToggle);
}, true);

// page tracklist
TRACKS.forEach((t, i) => {
  const r = el('div', 'track', `<span class="tr-n">${i + 1}</span>
    <span class="tr-art" style="--tint:${t.tint}"><img src="${t.cover}" alt=""></span>
    <span class="tr-t"><b>${esc(t.title)}</b><small>${esc(ARTIST)} · ${esc(t.sub)}</small>${WAVE('t' + i, 22)}</span>
    ${PBTN('t' + i)}<span class="ptime" data-audio="t${i}"></span>`);
  r.dataset.audio = 't' + i;
  r.setAttribute('data-audio-toggle', 't' + i);
  $('#tracklist').appendChild(r);
});


document.addEventListener('visibilitychange', () => { if (document.hidden && !player.paused) player.pause(); });
document.addEventListener('pointerdown', () => audioCtx(), { once: true });