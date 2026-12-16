// Galvin G portfolio: everything here is an enhancement. Without this file every section, project and link
// is still in the HTML and reachable; the projects become a plain swipe row.
(() => {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  // The sideways pin needs room and a mouse wheel or trackpad; phones and tablets keep the swipe row.
  const pinQuery = window.matchMedia('(min-width: 1100px) and (min-height: 640px) and (hover: hover) and (pointer: fine)');
  const COUNT_MS = 1400;
  const CARD_TOP = 72; // px from the top of the screen to an unpinned card after a jump: clears the fixed top bar
  const lite = root.classList.contains('lite'); // set in the head: phones, touch, 4 or fewer cores, reduced motion
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const scrollBehavior = () => (reduceMotion.matches ? 'auto' : 'smooth');

  // ---------- reveal each marked element the first time it enters the viewport ----------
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
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    items.forEach((el) => io.observe(el));
  }

  // ---------- count the stats up from data-from (default 0); the final value is already in the HTML ----------
  function initCountUp() {
    const items = document.querySelectorAll('[data-count]');
    if (reduceMotion.matches || !('IntersectionObserver' in window)) return;
    const run = (el) => {
      const to = Number(el.dataset.count);
      const from = Number(el.dataset.from || 0);
      const start = performance.now();
      const step = (now) => {
        const t = clamp((now - start) / COUNT_MS, 0, 1);
        el.textContent = String(Math.round(from + (to - from) * (1 - (1 - t) ** 3)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    // Start as the number enters, so its final value is not on screen first and then reset.
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        run(entry.target);
        io.unobserve(entry.target);
      }
    }, { threshold: 0 });
    items.forEach((el) => io.observe(el));
  }

  // ---------- the pinned sideways project showcase ----------
  const showcase = {
    el: document.getElementById('showcase'),
    track: document.getElementById('track'),
    pinned: false,
    top: 0,
    maxX: 0,
    x: 0,
  };

  function measureShowcase() {
    const { el, track } = showcase;
    if (!el || !track) return;
    const shouldPin = pinQuery.matches && !reduceMotion.matches;
    el.classList.toggle('is-pinned', shouldPin);
    showcase.pinned = shouldPin;
    track.style.transform = '';
    showcase.x = 0;
    if (!shouldPin) {
      el.style.height = '';
      return;
    }
    const cards = track.querySelectorAll('.card');
    const last = cards[cards.length - 1];
    if (!last) {
      el.classList.remove('is-pinned');
      showcase.pinned = false;
      return;
    }
    const gutter = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    showcase.maxX = Math.max(0, last.getBoundingClientRect().right + gutter - root.clientWidth);
    el.style.height = `${window.innerHeight + showcase.maxX}px`;
    showcase.top = el.getBoundingClientRect().top + window.scrollY;
    paintShowcase();
  }

  function paintShowcase() {
    if (!showcase.pinned || showcase.maxX === 0) return;
    const progress = clamp((window.scrollY - showcase.top) / showcase.maxX, 0, 1);
    showcase.x = progress * showcase.maxX;
    showcase.track.style.transform = `translate3d(${-showcase.x}px, 0, 0)`;
  }

  // The page scroll position that brings a card into view inside the pinned track.
  function scrollTopForCard(card) {
    const gutter = parseFloat(getComputedStyle(showcase.track).paddingLeft) || 0;
    const left = card.getBoundingClientRect().left + showcase.x - gutter;
    return showcase.top + clamp(left, 0, showcase.maxX);
  }

  function initShowcase() {
    if (!showcase.el) return;
    measureShowcase();
    window.addEventListener('resize', measureShowcase);
    window.addEventListener('load', measureShowcase); // card heights settle once fonts and images are in
    pinQuery.addEventListener('change', measureShowcase);
    reduceMotion.addEventListener('change', measureShowcase);
    // Tab into a card that is off to the side: scroll the page to it rather than letting the browser
    // scroll the clipped pin box sideways.
    showcase.el.addEventListener('focusin', (event) => {
      if (!showcase.pinned) return;
      const pin = showcase.el.querySelector('.showcase__pin');
      pin.scrollLeft = 0;
      requestAnimationFrame(() => { pin.scrollLeft = 0; });
      const card = event.target.closest('.card');
      // 'instant', not 'auto': 'auto' follows the page's CSS smooth scrolling and loses to the focus scroll.
      if (card) window.scrollTo({ top: scrollTopForCard(card), behavior: 'instant' });
    });
  }

  // ---------- go to a section or project: shared by in-page links, the palette and the terminal ----------
  function focusTarget(el) {
    const target = el.matches('section') ? el.querySelector('h1, h2') : (el.querySelector('h3') || el);
    if (!target) return;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
  }

  function goTo(id) {
    const el = document.getElementById(id);
    if (!el) return;
    if (showcase.pinned && el.classList.contains('card')) {
      window.scrollTo({ top: scrollTopForCard(el), behavior: scrollBehavior() });
    } else if (el.classList.contains('card')) {
      el.scrollIntoView({ behavior: scrollBehavior(), block: 'center', inline: 'start' });
    } else if (pinQuery.matches && el.contains(showcase.el)) {
      // Heading plus a whole card is taller than a laptop screen, so land on the cards (read fresh: the terminal grows).
      // Pinned, the panel centres the card below the top bar; unpinned (reduced motion), the first card goes just under it.
      const first = showcase.pinned ? showcase.el : showcase.track.querySelector('.card') || showcase.el;
      const offset = showcase.pinned ? 0 : CARD_TOP;
      window.scrollTo({ top: first.getBoundingClientRect().top + window.scrollY - offset, behavior: scrollBehavior() });
    } else {
      el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    }
    focusTarget(el);
    if (window.location.hash !== `#${id}`) window.history.pushState(null, '', `#${id}`);
  }
  window.siteGoTo = goTo;

  function initInPageLinks() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
      const id = link.getAttribute('href').slice(1);
      if (!id || !document.getElementById(id)) return;
      event.preventDefault();
      goTo(id);
    });
  }

  // ---------- pointer effects: card tilt and edge glow, magnetic buttons, spotlight (mouse only, motion allowed) ----------
  // withEdge: a glow blob (.card__edge i, masked to the border ring in motion.css) follows the pointer by transform.
  function initTilt(withEdge) {
    if (withEdge) root.classList.add('edge-on');
    document.querySelectorAll('.card').forEach((card) => {
      const glow = withEdge ? card.querySelector('.card__edge i') : null;
      card.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        // Reads before writes. The rect is the tilted outline, so the fractions are close enough for the glow.
        const rect = card.getBoundingClientRect();
        const width = card.offsetWidth;
        const height = card.offsetHeight;
        const px = clamp((event.clientX - rect.left) / rect.width, 0, 1);
        const py = clamp((event.clientY - rect.top) / rect.height, 0, 1);
        card.classList.add('is-tilting');
        card.style.setProperty('--ry', `${((px - 0.5) * 7).toFixed(2)}deg`);
        card.style.setProperty('--rx', `${((0.5 - py) * 5).toFixed(2)}deg`);
        if (glow) glow.style.transform = `translate3d(${(px * width).toFixed(1)}px, ${(py * height).toFixed(1)}px, 0)`;
      });
      card.addEventListener('pointerleave', () => {
        card.classList.remove('is-tilting');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  function initMagnetic() {
    const PULL = 0.28;
    const MAX = 10;
    document.querySelectorAll('[data-magnetic]').forEach((button) => {
      button.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = button.getBoundingClientRect();
        const dx = clamp((event.clientX - rect.left - rect.width / 2) * PULL, -MAX, MAX);
        const dy = clamp((event.clientY - rect.top - rect.height / 2) * PULL, -MAX, MAX);
        button.style.setProperty('--mx', `${dx.toFixed(1)}px`);
        button.style.setProperty('--my', `${dy.toFixed(1)}px`);
      });
      button.addEventListener('pointerleave', () => {
        button.style.setProperty('--mx', '0px');
        button.style.setProperty('--my', '0px');
      });
    });
  }

  function initSpotlight() {
    const light = document.createElement('div');
    light.className = 'spotlight';
    light.setAttribute('aria-hidden', 'true');
    document.body.append(light);
    let x = 0;
    let y = 0;
    let frame = 0;
    const paint = () => {
      frame = 0;
      light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    window.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      x = event.clientX;
      y = event.clientY;
      light.classList.add('is-on');
      if (!frame) frame = requestAnimationFrame(paint);
    }, { passive: true });
    root.addEventListener('pointerleave', () => light.classList.remove('is-on'));
  }

  // ---------- chapter fields: one fixed field behind the page, set by the chapter at the switch line ----------
  // A chapter takes over once its top passes the middle of the screen. Over the last half screen of scroll the line
  // slides down to the bottom edge, so a footer too short to reach the middle still takes over before the page ends.
  const chapters = [...document.querySelectorAll('main > [data-field], body > footer[data-field]')];

  function activeField(vh, scrollLeft) {
    const line = vh - Math.min(scrollLeft, vh / 2);
    let field = chapters[0].dataset.field;
    for (const chapter of chapters) {
      if (chapter.getBoundingClientRect().top > line) break; // chapters are in page order
      field = chapter.dataset.field;
    }
    return field;
  }

  // ---------- footer wordmark: rises out of its own bottom edge (clipped in motion.css) as it comes in ----------
  const mark = document.querySelector('.footer__mark');
  const markWord = mark && mark.firstElementChild;
  const MARK_START = 110; // % of its own height below the clip edge, so no letter top shows before it starts

  // 0 while the wordmark's bottom edge is below the screen; 1 once it has risen 3/4 of its height, or the page ends.
  function markTransform(box, vh, scrollLeft) {
    const risen = vh - box.bottom;
    const span = Math.min(box.height * 0.75, risen + scrollLeft);
    const t = span > 0 ? clamp(risen / span, 0, 1) : 1;
    return `translate3d(0, ${(MARK_START * (1 - t) ** 2).toFixed(1)}%, 0)`;
  }

  // ---------- scroll: progress bar, field, wordmark and the pinned track share one frame ----------
  function initScroll() {
    const bar = document.querySelector('.progress span');
    let frame = 0;
    let markLast = '';
    const paint = () => {
      frame = 0;
      // All reads first, then the writes, so the frame never forces a second layout.
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      const scrollLeft = Math.max(0, max - window.scrollY);
      const field = chapters.length ? activeField(vh, scrollLeft) : '';
      const rise = markWord && !reduceMotion.matches ? markTransform(mark.getBoundingClientRect(), vh, scrollLeft) : '';

      if (bar) bar.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max, 0, 1) : 0})`;
      if (field && root.dataset.field !== field) root.dataset.field = field;
      // The field is set before .fields shows its layers, so the first field appears at once instead of fading in.
      if (field && !root.classList.contains('fields-on')) root.classList.add('fields-on');
      if (markWord && rise !== markLast) {
        markWord.style.transform = rise;
        markLast = rise;
      }
      paintShowcase();
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    window.addEventListener('load', request); // the showcase height and images settle at load
    frame = requestAnimationFrame(paint); // first paint in a frame, so it does not force a layout during startup
  }

  // ---------- copy the email address ----------
  function initCopyEmail() {
    const button = document.getElementById('copy-email');
    const link = document.getElementById('email');
    const status = document.getElementById('copy-status');
    if (!button || !link || !status) return;
    button.hidden = false;
    let timer = 0;
    const say = (text) => {
      status.textContent = text;
      clearTimeout(timer);
      timer = setTimeout(() => { status.textContent = ''; }, 2600);
    };
    button.addEventListener('click', async () => {
      const address = link.textContent.trim();
      try {
        await navigator.clipboard.writeText(address);
        say('Copied');
      } catch (error) {
        // No clipboard access (an insecure page, or permission refused): select it so Ctrl+C works.
        console.warn('Clipboard write failed; selecting the address instead.', error);
        const range = document.createRange();
        range.selectNodeContents(link);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        say('Selected. Press Ctrl+C to copy.');
      }
    });
  }

  // ---------- command palette: Ctrl+K / Cmd+K, a native modal dialog (Esc, focus containment and return built in) ----------
  function paletteItems() {
    const sections = [['top', 'Top'], ['terminal', 'Terminal'], ['projects', 'Projects'], ['about', 'About'], ['experience', 'Experience'],
      ['certificates', 'Certificates'], ['skills', 'Skills'], ['resume', 'Resume'], ['contact', 'Contact']]
      .map(([id, label]) => ({ label, kind: 'Section', run: () => goTo(id) }));
    const projects = [...document.querySelectorAll('.card')].map((card) => ({
      label: card.querySelector('.card__name').textContent.trim(),
      kind: 'Project',
      run: () => goTo(card.id),
    }));
    const links = [
      ['GitHub', 'https://github.com/Galvin70124O'],
      ['LinkedIn', 'https://www.linkedin.com/in/galvin-g-53778b3a1/'],
    ].map(([label, url]) => ({ label, kind: 'Link', run: () => window.open(url, '_blank', 'noopener') }));
    return [...sections, ...projects, ...links];
  }

  function initPalette() {
    const dialog = document.getElementById('palette');
    const input = document.getElementById('palette-input');
    const list = document.getElementById('palette-list');
    const openers = document.querySelectorAll('[data-palette-open]');
    if (!dialog || !input || !list || typeof dialog.showModal !== 'function') return;

    const items = paletteItems();
    let shown = items;
    let active = 0;
    const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
    document.querySelectorAll('[data-mod]').forEach((kbd) => { kbd.textContent = isMac ? '⌘' : 'Ctrl'; });

    const render = () => {
      list.replaceChildren(...shown.map((item, i) => {
        const li = document.createElement('li');
        li.id = `palette-option-${i}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', String(i === active));
        const label = document.createElement('span');
        label.textContent = item.label;
        const kind = document.createElement('small');
        kind.textContent = item.kind;
        li.append(label, kind);
        li.addEventListener('click', () => choose(i));
        li.addEventListener('pointermove', () => { if (active !== i) { active = i; render(); } });
        return li;
      }));
      if (shown.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'palette__empty';
        empty.textContent = 'Nothing matches. Try "projects" or a project name.';
        list.append(empty);
        input.removeAttribute('aria-activedescendant');
        return;
      }
      input.setAttribute('aria-activedescendant', `palette-option-${active}`);
      list.children[active]?.scrollIntoView({ block: 'nearest' });
    };

    const filter = () => {
      const q = input.value.trim().toLowerCase();
      shown = q ? items.filter((item) => `${item.label} ${item.kind}`.toLowerCase().includes(q)) : items;
      active = 0;
      render();
    };

    function choose(i) {
      const item = shown[i];
      if (!item) return;
      dialog.close();
      item.run();
    }

    const open = () => {
      if (dialog.open) return;
      input.value = '';
      filter();
      dialog.showModal();
      input.focus();
    };

    input.addEventListener('input', filter);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (shown.length === 0) return;
        active = (active + (event.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length;
        render();
      } else if (event.key === 'Enter') {
        event.preventDefault();
        choose(active);
      }
    });
    // A click on the backdrop (the dialog element itself, outside its form) closes it.
    dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    openers.forEach((button) => {
      button.hidden = false;
      button.addEventListener('click', open);
    });
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.open) dialog.close();
        else open();
      }
    });
  }

  initReveals();
  initCountUp();
  initPalette();
  initShowcase();
  initInPageLinks();
  initScroll();
  initCopyEmail();
  if (finePointer.matches && !reduceMotion.matches) {
    initTilt(!lite);
    initMagnetic();
    if (!lite) initSpotlight();
  }
})();
