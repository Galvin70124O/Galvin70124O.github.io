// Entrances for the parts of each section, once, as they scroll in. Only parts that start below the first
// screen are hidden, and only by this file, so if it never runs every part is simply visible.
(() => {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const parts = [...document.querySelectorAll('[data-reveal]')]
    .filter((el) => el.getBoundingClientRect().top > innerHeight);

  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });

  for (const el of parts) {
    el.classList.add('rv');
    io.observe(el);
  }
})();
