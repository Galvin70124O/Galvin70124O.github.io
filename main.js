// Page stacking, scroll-tied motion, waking the live apps, copy email.
// Nothing plays on load. Without this file the page is a plain, complete column.
(() => {
  'use strict';
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  // Pages stack. A page taller than the screen pins when its end arrives, so all of it can be read.
  const pages = [...document.querySelectorAll('.pg')];
  const marks = pages.map((p) => p.previousElementSibling);
  const measure = () => pages.forEach((p) => p.style.setProperty('--top', `${Math.min(0, innerHeight - p.offsetHeight)}px`));
  const watch = new ResizeObserver(measure);
  pages.forEach((p) => watch.observe(p));
  addEventListener('resize', measure);
  measure();

  if (!calm) {
    // Tied to the scroll, both ways: a page's parts rise into place as it arrives, the page under it sinks back,
    // and the screenshots drift inside their frames.
    const stack = pages.map((page) => ({ page, grid: page.firstElementChild, parts: [...page.querySelectorAll('.pn')], img: page.querySelector('.pn--shot img') }));
    let queued = false;
    const frame = () => {
      queued = false;
      const vh = innerHeight, tops = pages.map((p) => p.getBoundingClientRect().top);
      stack.forEach(({ grid, parts, img }, i) => {
        if (tops[i] > vh * 1.2) return;
        const p = clamp((vh - tops[i]) / (vh * 0.8), 0, 1);
        parts.forEach((el, k) => {
          const left = (1 - clamp((p - k * 0.07) / 0.75, 0, 1)) ** 2;
          el.style.transform = left ? `translateY(${left * (90 + k * 50)}px)` : '';
        });
        const under = i + 1 < tops.length ? clamp((vh - tops[i + 1]) / vh, 0, 1) : 0;
        grid.style.transform = under ? `scale(${1 - under * 0.08})` : '';
        grid.style.opacity = under ? 1 - under * 0.6 : '';
        img.style.setProperty('--drift', `${(1 - p) * 60 - under * 40}px`);
      });
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(frame); } }, { passive: true });
    addEventListener('resize', frame);
    frame();

    // A pinned page can be under the next one: when the keyboard moves into it, bring it back up.
    pages.forEach((p, i) => p.addEventListener('focusin', (e) => {
      const next = pages[i + 1];
      if (!next || !e.target.matches(':focus-visible')) return;
      const el = e.target.getBoundingClientRect();
      if (next.getBoundingClientRect().top > el.bottom && el.top >= 0) return;
      const inside = el.top - p.getBoundingClientRect().top;
      scrollTo({ top: marks[i].getBoundingClientRect().top + scrollY + Math.max(0, inside - innerHeight * 0.4), behavior: 'instant' });
    }));
  }

  // Free hosting sleeps. When someone plays with a small version, knock on the real app so it is ready sooner.
  document.querySelectorAll('[data-wake]').forEach((note) => {
    const page = note.closest('.pg');
    page.addEventListener('demo-used', () => {
      fetch(note.dataset.wake, { mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer' }).catch(() => {});
      note.textContent = 'Waking the real app now. It can take a minute the first time.';
    }, { once: true });
  });

  const copy = document.querySelector('[data-copy]');
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    copy.setAttribute('aria-live', 'polite');
    copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(copy.dataset.copy); copy.textContent = 'Copied'; }
      catch { copy.textContent = 'Copy blocked, use the link'; }
      setTimeout(() => { copy.textContent = 'Copy email'; }, 2000);
    });
  }
})();
