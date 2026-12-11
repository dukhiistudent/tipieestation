// =====================================================================
// "My 2026 Wrapped": full-screen story in the site's own look.
// Follows the Wrapped 2026 flow: intro, minutes, top songs card, list,
// playlist collage, #1 song, listening place, card pack, top artist, summary.
// Uses TRACKS, ARTIST, ARTIST_PHOTO, player, playKey, PBTN, WAVE, STK from script.js
// =====================================================================
(() => {
  const MINUTES = 2026;
  const W = (t, d = 0) => `<span class="wl"><span style="animation-delay:${d}s">${t}</span></span>`;
  const aur = (pos, hue = '') => `<div class="aur ${pos} ${hue}"></div>`;
  const heat = n => Array.from({ length: n }, (_, i) => `<div class="heat h${i + 1}"></div>`).join('');
  const sparkles = n => Array.from({ length: n }, () =>
    `<i class="spk" style="left:${5 + Math.random() * 90}%;top:${8 + Math.random() * 84}%;animation-delay:${(Math.random() * 2).toFixed(2)}s;font-size:${(10 + Math.random() * 14).toFixed(0)}px">✦</i>`).join('');
  const floatStk = (name, fb, pos, d = .5, size = 'md') =>
    `<span class="float popin" style="${pos};animation-delay:${d}s">${STK(name, fb, size)}</span>`;

  const SLIDES = [
    { cls: 'w-buckle', dur: 3800, html: `${aur('top')}${aur('bot')}
      ${floatStk('cat-wave', '🐈‍⬛', 'left:10%;top:26%', .6)}${floatStk('sparkle', '✨', 'right:12%;bottom:27%', .8, 'sm')}
      <h3>${W('Buckle up,')}${W('<em>NGA</em>', .25)}</h3>` },

    { cls: 'w-orb', dur: 5500, html: `${aur('top', 'cool')}${aur('bot', 'cool')}
      <div class="orb"><div class="orb-in">
        <div class="num words">${W('Almost', .2)}${W('whole year', .4)}</div>
        <div class="small">that's how long I spent thinking about you this year</div>
        <div class="tiny">#1 thing I did all year</div>
      </div></div>` },

    { cls: 'w-heat', dur: 4200, html: `${heat(3)}
      ${floatStk('headphones', '🎧', 'right:10%;top:20%', .4)}
      <h3 class="sm">${W(`${TRACKS.length} voice notes`)}${W('<em>kept me company</em>', .2)}</h3>
      <p class="sub fade" style="animation-delay:.7s">On repeat. At 2 AM. Before exams. After bad days.</p>` },

    { cls: 'w-tscard', dur: 4200, html: `<div class="tsc">
        <div class="tsc-top"><span class="tsc-dot"></span><b>My Top<br>Songs</b></div>
        ${STK('music', '🎵', 'md')}
        <div class="tsc-holo"></div><div class="tsc-year">2026</div>
      </div>` },

    { cls: 'w-list', dur: 16000, waits: true, html: `${aur('top', 'warm')}
      <div class="list">
        <div class="list-h fade">My top songs</div>
        ${TRACKS.map((t, i) => `<div class="lrow" data-audio="t${i}" data-audio-toggle="t${i}" style="animation-delay:${.3 + i * .13}s">
          <span class="ln">${i + 1}</span><span class="lart" style="--tint:${t.tint}"><img src="${t.cover}" alt=""></span>
          <span class="lt"><b>${esc(t.title)}</b><small>${esc(ARTIST)} · ${esc(t.plays)}</small>${WAVE('t' + i, 18)}</span>${PBTN('t' + i)}</div>`).join('')}
        <div class="list-hint fade" style="animation-delay:1.3s">tap a song to play it</div>
      </div>` },

    { cls: 'w-collage', dur: 6000, html: `${aur('bot', 'cool')}
      <div class="collage">
        <div class="cp c1"><img src="assets/wrapped/purple.jpg" alt=""></div>
        <div class="cp c2"><img src="assets/wrapped/red.jpg" alt=""></div>
        <div class="cp c3"><img src="assets/wrapped/hills.jpg" alt=""></div>
        <div class="cp c4"><img src="assets/wrapped/white.jpg" alt=""></div>
        <div class="note">this playlist has 13 different personalities</div>
        ${STK('cat-love', '😻', 'md')}
      </div>
      <div class="pl-k fade" style="animation-delay:.9s">MY TOP PLAYLIST</div>
      <div class="pl-name fade" style="animation-delay:1s">Tripti, on repeat</div>` },

    { cls: 'w-album', dur: 7000, waits: true, html: `${heat(2)}
      <div class="album" data-audio="t0"><div class="disc"></div><div class="cover"><img src="${TRACKS[0].cover}" alt=""></div></div>
      <div class="al-k fade" style="animation-delay:.7s">MY #1 SONG</div>
      <div class="al-t fade" style="animation-delay:.85s">${esc(TRACKS[0].title)}</div>
      <div class="al-a fade" style="animation-delay:1s">${esc(ARTIST)} · played more than I'll admit</div>
      <div class="bigplayer fade" data-audio-toggle="t0" style="animation-delay:1.2s">${PBTN('t0', 'xl')}${WAVE('t0', 22)}<span class="ptime loaded" data-audio="t0">0:00</span></div>` },

    { cls: 'w-ticket', dur: 5500, html: `<div class="capsule"><div class="capsule-in">
        ${STK('ticket', '🎟️', 'md popin')}
        <h3 class="sm">${W('I booked a one way ticket to my', .3)}${W('<em>listening place</em>', .5)}</h3>
        <p class="hand fade" style="animation-delay:1.1s">your voice notes, 2 AM</p>
      </div></div>` },

    { cls: 'w-pack', dur: 9000, html: `<div class="glow-bg"></div>${sparkles(14)}
      <div class="pack"><div class="pack-strip"></div>
        <div class="pack-body"><b>My Top<br>Artist</b><span>TRADING CARD PACK</span><em>WRAPPED 2026 ✦</em></div>
      </div>
      <div class="tc-wrap"><div class="tcard">
        <div class="tc-back"><div class="tc-back-in"><b>Rare</b><span>1 of 1</span><em>Not for trade. Not even for a Kinder Joy.</em></div></div>
        <div class="tc-front">
          <div class="tc-side">WRAPPED 2026 ✦ WRAPPED 2026 ✦</div>
          <div class="tc-rank">#1</div>
          <div class="tc-ph"><img src="${ARTIST_PHOTO}" alt=""></div>
          <div class="tc-name">${esc(ARTIST)}</div>
          <div class="tc-stats"><div><small>Top listener</small><b>0.001%</b><small>(it's me)</small></div>
            <div><small>Time spent thinking</small><b>Almost whole year</b></div></div>
          ${STK('kinderjoy', '🥚', 'sm')}
          <div class="tc-gloss"></div>
        </div>
      </div></div>
      <div class="tc-hint fade">tap the card to flip it ✦</div>` },

    { cls: 'w-topartist', dur: 6500, html: `<div class="glow-bg"></div>${sparkles(10)}
      <div class="ta-ph"><img src="${ARTIST_PHOTO}" alt=""></div>
      <div class="ta-k fade" style="animation-delay:.4s">My top artist</div>
      <h3 class="sm">${W('I listened to Tripti more than anyone this year,', .5)}${W('which makes me her', .7)}${W('<em>#1 fan.</em>', .9)}</h3>
      <p class="hand fade" style="animation-delay:1.5s">top 0.001% of her listeners. population: 1.</p>` },

    { cls: 'w-sum', dur: 8000, stay: true, html: `${aur('top', 'cool')}
      <div class="sum">${STK('cat-party', '🥳', 'md')}<div class="sum-holo"><div class="sum-ph"><img src="${ARTIST_PHOTO}" alt=""></div></div>
        <div class="sum-grid">
          <div><small>Top Artist</small><ol><li>${esc(ARTIST)}</li></ol></div>
          <div><small>Top Songs</small><ol>${TRACKS.map(t => `<li>${esc(t.title)}</li>`).join('')}</ol></div>
          <div><small>Thinking time</small><b>Almost whole year</b></div>
          <div><small>Top Genre</small><b>Classical + chaos</b></div>
        </div>
        <div class="sum-foot">happy 17th, NGA · from Soilesh-The baddie</div>
      </div>
      <div class="sum-btns fade" style="animation-delay:.9s"><button data-act="replay" class="ghost">↺ Replay</button><button data-act="close">Back to the site</button></div>` },
  ];

  // ---------- build ----------
  const view = $('#storyView'), box = $('#slides'), bars = $('#bars');
  box.innerHTML = ''; bars.innerHTML = '';
  SLIDES.forEach(s => { box.appendChild(el('div', 'slide ' + s.cls, s.html)); bars.appendChild(el('span', '', '<i></i>')); });
  const slideEls = [...box.children], barEls = [...bars.querySelectorAll('i')];
  syncAudioUI();

  // trading card: flip on tap once it's out, tilt with finger
  const tc = box.querySelector('.tcard');
  let readyT = 0;
  tc.addEventListener('click', e => { e.stopPropagation(); if (tc.classList.contains('ready')) { tc.classList.toggle('flipped'); SFX.flip(); } });
  box.querySelector('.tc-wrap').addEventListener('pointermove', e => {
    const r = tc.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    tc.style.setProperty('--rx', (-y * 18).toFixed(1) + 'deg'); tc.style.setProperty('--ry', (x * 22).toFixed(1) + 'deg');
    tc.style.setProperty('--gx', (50 + x * 80).toFixed(0) + '%');
  });

  // ---------- engine ----------
  let cur = 0, elapsed = 0, last = 0, raf = 0, downAt = 0;
  window.__wrapHeld = false;
  const INTERACTIVE = 'button,.tcard,.pbtn,[data-audio-toggle]';
  function countUp(node) {
    const to = +node.dataset.count, t0 = performance.now(), ms = 1800;
    const step = t => { const p = Math.min(1, (t - t0) / ms); node.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString('en-IN'); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  function show(i) {
    if (i < 0) i = 0;
    if (i >= SLIDES.length) return close();
    if (!player.paused && i !== cur) player.pause();
    if (i !== cur || view.hidden) SFX.tick();
    cur = i; elapsed = 0;
    slideEls.forEach(s => s.classList.remove('on'));
    tc.classList.remove('flipped', 'ready'); clearTimeout(readyT);
    if (SLIDES[i].cls === 'w-pack') readyT = setTimeout(() => { tc.classList.add('ready'); SFX.sparkle(); }, 3650);
    void box.offsetWidth;
    slideEls[i].classList.add('on');
    barEls.forEach((b, k) => b.style.width = k < i ? '100%' : '0%');
    slideEls[i].querySelectorAll('[data-count]').forEach(countUp);
    if (SLIDES[i].cls === 'w-sum') setTimeout(SFX.tada, 400);
  }
  function tick(t) {
    const dt = last ? Math.min(t - last, 100) : 0; last = t;
    const s = SLIDES[cur];
    const listening = s.waits && !player.paused;
    if (!window.__wrapHeld && !listening) elapsed += dt;
    barEls[cur].style.width = Math.min(100, elapsed / s.dur * 100) + '%';
    if (elapsed >= s.dur && !s.stay) show(cur + 1);
    if (!view.hidden) raf = requestAnimationFrame(tick);
  }
  function open(at = 0) {
    view.hidden = false; document.body.classList.add('locked');
    last = 0; show(at); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function close() {
    view.hidden = true; document.body.classList.remove('locked');
    cancelAnimationFrame(raf); slideEls.forEach(s => s.classList.remove('on'));
    if (!player.paused) player.pause();
  }

  view.addEventListener('pointerdown', e => { if (e.target.closest(INTERACTIVE)) return; window.__wrapHeld = true; downAt = performance.now(); });
  view.addEventListener('pointerup', e => {
    if (e.target.closest(INTERACTIVE)) return;
    window.__wrapHeld = false;
    if (performance.now() - downAt < 250) show(e.clientX < innerWidth * .3 ? cur - 1 : cur + 1);
  });
  view.addEventListener('pointercancel', () => { window.__wrapHeld = false; });
  view.addEventListener('click', e => {
    const a = e.target.closest('[data-act]'); if (!a) return;
    e.stopPropagation(); a.dataset.act === 'replay' ? show(0) : close();
  });
  $('#storyX').addEventListener('click', e => { e.stopPropagation(); close(); });
  document.addEventListener('keydown', e => {
    if (view.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') show(cur + 1);
    if (e.key === 'ArrowLeft') show(cur - 1);
  });
  $('#wrapPlay').addEventListener('click', () => open(0));

  // test hooks: ?wrapped=N(&hold) opens slide N; ?nogate skips the gate
  const qs = new URLSearchParams(location.search);
  if (qs.has('wrapped')) { $('#gate').classList.add('gone'); open(+qs.get('wrapped') || 0); if (qs.has('hold')) window.__wrapHeld = true; }
  if (qs.has('nogate')) { $('#gate').classList.add('gone'); document.body.classList.remove('locked'); document.querySelectorAll('.reveal').forEach(r => r.classList.add('in')); }
})();
