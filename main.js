// Galvin G portfolio: section reveals, the project names that open their details, and the desktop cursor.
// Everything here is an enhancement: without this file the page shows every project's details as a plain list.
(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  // Reveal each marked element once, the first time it enters the viewport.
  function initReveals() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    items.forEach((el) => io.observe(el));
  }

  // The names in the work paragraph stay real links to their details (the no-script fallback).
  // With script they open one details panel at a time: on hover with a mouse, on click, tap or Enter.
  function initProjects() {
    const panels = document.querySelector('.panels');
    const names = [...document.querySelectorAll('.names .name')];
    if (!panels || names.length === 0) return;

    const panelFor = (name) => document.getElementById(name.getAttribute('href').slice(1));
    if (names.some((name) => !panelFor(name))) {
      console.error('Project names and detail panels are out of step; leaving the plain list in place.');
      return;
    }

    panels.classList.add('is-live');
    names.forEach((name) => {
      const panel = panelFor(name);
      name.setAttribute('aria-controls', panel.id);
      name.setAttribute('aria-expanded', 'false');
      panel.tabIndex = -1;
    });

    const open = (target) => {
      names.forEach((name) => {
        const isTarget = name === target;
        name.setAttribute('aria-expanded', String(isTarget));
        panelFor(name).classList.toggle('is-open', isTarget);
      });
    };
    open(names[0]);

    names.forEach((name) => {
      name.addEventListener('pointerenter', (event) => {
        if (event.pointerType === 'mouse') open(name);
      });
      name.addEventListener('click', (event) => {
        event.preventDefault();
        open(name);
        const panel = panelFor(name);
        // A click with detail 0 came from the keyboard: move focus into the details so Tab reaches its links.
        // A tap or click only scrolls when the details are off screen (on phones they sit below the names).
        if (event.detail === 0) {
          panel.focus();
        } else {
          panel.scrollIntoView({ block: 'nearest', behavior: reduceMotion.matches ? 'auto' : 'smooth' });
        }
      });
    });

    panels.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const current = names.find((name) => name.getAttribute('aria-expanded') === 'true');
      if (current) current.focus();
    });
  }

  // A lime square that follows the mouse. Desktop only, and never when reduced motion is asked for.
  function initCursor() {
    if (!finePointer.matches || reduceMotion.matches) return;
    const root = document.documentElement;
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.append(document.createElement('span'));
    document.body.append(cursor);

    let x = 0;
    let y = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    window.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      root.classList.add('has-cursor');
      const overControl = event.target instanceof Element && event.target.closest('a, button');
      cursor.classList.toggle('is-over', Boolean(overControl));
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });
    window.addEventListener('pointerdown', () => cursor.classList.add('is-down'));
    window.addEventListener('pointerup', () => cursor.classList.remove('is-down'));
    root.addEventListener('pointerleave', () => root.classList.remove('has-cursor'));
  }

  // The particle name in the hero. It loads after the page, and only where it can run well;
  // everywhere else (no WebGL, a low-powered or data-saving device, an old browser) the SVG name stays.
  function initHeroParticles() {
    const memoryGb = navigator.deviceMemory || 8;
    const cores = navigator.hardwareConcurrency || 8;
    const saveData = Boolean(navigator.connection && navigator.connection.saveData);
    if (memoryGb < 4 || cores < 4 || saveData) return;
    if (!(HTMLScriptElement.supports && HTMLScriptElement.supports('importmap'))) return;

    // Probed after the page has loaded: creating a GL context costs main-thread time a first paint should not wait on.
    const load = () => {
      // Software-only WebGL counts as low-powered: skip the download the renderer would refuse anyway.
      const probe = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true });
      if (!probe) return;
      const lose = probe.getExtension('WEBGL_lose_context');
      if (lose) lose.loseContext();
      import('./hero-particles.js').catch((error) => {
        console.error('The particle name could not load; the SVG name stays.', error);
      });
    };
    const whenIdle = () => (window.requestIdleCallback ? requestIdleCallback(load, { timeout: 1500 }) : setTimeout(load, 200));
    if (document.readyState === 'complete') whenIdle();
    else window.addEventListener('load', whenIdle, { once: true });
  }

  initReveals();
  initProjects();
  initCursor();
  initHeroParticles();
})();
