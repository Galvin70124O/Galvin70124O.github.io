// Hero enhancements: the IST clock and the photo circle's tilt. The hero reads fully without this file.
(() => {
  'use strict';

  // ---------- live IST clock (no aria-live: a changing time would be noise for screen readers) ----------
  const clock = document.getElementById('ist-clock');
  if (clock) {
    const format = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
    const MINUTE = 60000;
    const tick = () => {
      clock.textContent = format.format(new Date());
      setTimeout(tick, MINUTE - (Date.now() % MINUTE) + 50); // IST is a whole-minute offset from UTC
    };
    tick();
    clock.hidden = false;
  }

  // ---------- photo tilt: mouse only, not in lite, not under reduced motion ----------
  const root = document.documentElement;
  const hero = document.querySelector('.hero');
  const tilt = document.querySelector('.avatar__tilt');
  if (!hero || !tilt || root.classList.contains('lite') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const MAX_DEG = 14;
  const clamp = (value) => Math.max(-1, Math.min(1, value));
  let x = 0;
  let y = 0;
  let frame = 0;
  const paint = () => {
    frame = 0;
    const rect = tilt.getBoundingClientRect();
    const dx = clamp((x - (rect.left + rect.width / 2)) / (window.innerWidth / 2));
    const dy = clamp((y - (rect.top + rect.height / 2)) / (window.innerHeight / 2));
    tilt.style.setProperty('--ry', `${(dx * MAX_DEG).toFixed(2)}deg`);
    tilt.style.setProperty('--rx', `${(-dy * MAX_DEG).toFixed(2)}deg`);
  };
  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    x = event.clientX;
    y = event.clientY;
    if (!frame) frame = requestAnimationFrame(paint);
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    cancelAnimationFrame(frame);
    frame = 0;
    tilt.style.setProperty('--rx', '0deg');
    tilt.style.setProperty('--ry', '0deg');
  });
})();
