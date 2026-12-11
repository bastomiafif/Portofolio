(() => {
  'use strict';
  const previews = [...document.querySelectorAll('.preview')];
  const visible = new Set();
  const motion = document.querySelector('#motion');
  const dialog = document.querySelector('#video-dialog');
  const full = document.querySelector('#full-video');
  const err = document.querySelector('#dialog-error');
  const fallback = document.querySelector('#dialog-fallback');
  const closeButton = document.querySelector('#close-dialog');
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let stopped = preference.matches;
  let dialogSource = null;
  let backdropPressed = false;
  const frame = v => v.closest('.media');
  function load(v) {
    if (!v.hasAttribute('src')) v.src = v.dataset.src;
  }
  function play(v) {
    if (stopped || document.hidden || dialog.open || !visible.has(v)) return;
    load(v);
    v.muted = true;
    if (v.paused) v.play().catch(() => {});
  }
  function sync() {
    motion.textContent = stopped ? 'Resume previews' : 'Pause previews';
    motion.setAttribute('aria-pressed', String(stopped));
    for (const v of previews) {
      if (stopped || document.hidden || dialog.open || !visible.has(v)) v.pause();
      else play(v);
    }
  }
  const observer = new IntersectionObserver(entries => {
    for (const e of entries) {
      const v = e.target;
      if (e.isIntersecting && e.intersectionRatio >= .4) { visible.add(v); play(v); }
      else { visible.delete(v); v.pause(); }
    }
  }, {threshold:[0,.4,.8]});
  for (const v of previews) {
    const media = frame(v);
    const unavailable = media.querySelector('.unavailable');
    v.addEventListener('play', () => { unavailable.hidden = true; });
    v.addEventListener('error', () => { unavailable.hidden = false; });
    media.querySelector('.video-trigger').addEventListener('click', () => openVideo(v));
    observer.observe(v);
  }
  function openVideo(v) {
    if (dialog.open) return;
    dialogSource = v;
    const media = frame(v);
    document.querySelector('#dialog-title').textContent = media.dataset.title;
    document.querySelector('.dialog-kicker').textContent = media.dataset.title === 'Professional Showreel' ? 'PROFESSIONAL SHOWREEL' : 'PROJECT VIDEO';
    fallback.href = media.dataset.sourceUrl;
    err.hidden = true;
    full.poster = v.poster;
    full.src = v.dataset.src;
    full.muted = true;
    dialog.showModal();
    sync();
    closeButton.focus({preventScroll:true});
    full.play().catch(() => {});
  }
  full.addEventListener('error', () => { if (dialog.open && full.hasAttribute('src')) err.hidden = false; });
  full.addEventListener('loadeddata', () => { err.hidden = true; });
  closeButton.addEventListener('click', () => dialog.close());
  function outside(e) {
    const r = dialog.getBoundingClientRect();
    return e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
  }
  dialog.addEventListener('pointerdown', e => { backdropPressed = outside(e); });
  dialog.addEventListener('click', e => { if (backdropPressed && outside(e)) dialog.close(); backdropPressed = false; });
  // Native dialog cancel handles Escape and keeps keyboard focus inside the player.
  dialog.addEventListener('close', () => {
    full.pause();
    full.removeAttribute('src');
    full.removeAttribute('poster');
    full.load();
    err.hidden = true;
    backdropPressed = false;
    const previous = dialogSource;
    dialogSource = null;
    sync();
    if (previous) frame(previous).querySelector('.video-trigger').focus({preventScroll:true});
  });
  motion.addEventListener('click', () => { stopped = !stopped; sync(); });
  preference.addEventListener('change', e => { stopped = e.matches; sync(); });
  document.addEventListener('visibilitychange', sync);
  sync();
})();
