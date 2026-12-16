// The terminal chapter: a short typed boot, then real commands. The boot text is already in the HTML, so a reader
// without script (or a screen reader) gets the same facts; the typing is a visual copy hidden from assistive tech.
(() => {
  'use strict';

  const body = document.getElementById('term-body');
  const boot = document.getElementById('term-boot');
  const log = document.getElementById('term-log');
  const form = document.getElementById('term-form');
  const input = document.getElementById('term-input');
  const term = body?.closest('.term');
  if (!body || !boot || !log || !form || !input || !term) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PROMPT = 'galvin@portfolio ~ %';
  const EMAIL = 'galvin.g.godsberry@gmail.com';
  const RESUME_PDF = 'assets/resume.pdf';
  const RESUME_FILE = 'Galvin-G-Godsberry-Resume.pdf';
  const GITHUB = 'https://github.com/Galvin70124O';
  const LINKEDIN = 'https://www.linkedin.com/in/galvin-g-53778b3a1/';
  const TYPE_MS = 70;
  const LINE_MS = 140;
  const HIRE_SCROLL_MS = 1100;

  // Facts come from the page itself (project cards, timeline, certificate, skill chips), so the terminal can never
  // drift from what the sections say.
  const text = (root, selector) => root.querySelector(selector)?.textContent.trim() || '';
  const projects = [...document.querySelectorAll('.card[data-slug]')].map((card) => ({
    slug: card.dataset.slug,
    id: card.id,
    live: card.dataset.live,
    name: text(card, '.card__name'),
  }));
  const roles = [...document.querySelectorAll('.xp')].map((xp) => ({
    role: text(xp, '.xp__role'),
    org: text(xp, '.xp__org'),
    when: text(xp, '.xp__when').replace(/\s+/g, ' '),
    what: text(xp, '.xp__text'),
  }));
  const certificates = [...document.querySelectorAll('.cert')].map((cert) => ({
    title: text(cert, '.cert__title'),
    issuer: text(cert, '.cert__issuer'),
    meta: text(cert, '.cert__meta'),
  }));
  const skills = [...document.querySelectorAll('.skills__list li')].map((li) => li.textContent.trim());

  const HELP = [
    ['help', 'list these commands'],
    ['about', 'who I am'],
    ['projects', 'my five live projects'],
    ['experience', 'internship and training'],
    ['certificates', 'what I have completed'],
    ['skills', 'what I work with'],
    ['resume', 'download my resume (PDF)'],
    ['contact', 'how to reach me'],
    ['open <name>', 'open a project live, e.g. open fairsplit'],
    ['github', 'open my GitHub'],
    ['linkedin', 'open my LinkedIn'],
    ['theme', 'switch the terminal accent between ice and pink'],
    ['clear', 'clear the screen'],
  ];
  const NAMES = ['help', 'about', 'projects', 'experience', 'certificates', 'skills', 'resume', 'contact', 'open ', 'github',
    'linkedin', 'theme', 'clear', 'sudo hire galvin'];

  // ---------- output ----------
  // A part is a string, or { text, href } for a link, or { text, b: true } for bold. Always textContent, never HTML.
  function print(parts, className) {
    const line = document.createElement('p');
    line.className = className ? `term__line ${className}` : 'term__line';
    for (const part of [].concat(parts)) {
      if (typeof part === 'string') {
        line.append(part);
      } else if (part.href) {
        const a = document.createElement('a');
        a.href = part.href;
        a.textContent = part.text;
        if (part.download) a.download = part.download;
        if (/^https?:/.test(part.href)) { // mailto: and #section links stay in this tab
          a.target = '_blank';
          a.rel = 'noopener';
        }
        line.append(a);
      } else {
        const b = document.createElement('b');
        b.textContent = part.text;
        line.append(b);
      }
    }
    log.append(line);
    body.scrollTop = body.scrollHeight;
  }

  function echo(command) {
    const line = document.createElement('p');
    line.className = 'term__line';
    const ps = document.createElement('span');
    ps.className = 'term__ps';
    ps.textContent = PROMPT;
    const cmd = document.createElement('span');
    cmd.className = 'term__cmd';
    cmd.textContent = ` ${command}`;
    line.append(ps, cmd);
    log.append(line);
  }

  const goTo = (id) => (window.siteGoTo ? window.siteGoTo(id) : document.getElementById(id)?.scrollIntoView());
  const openTab = (url) => window.open(url, '_blank', 'noopener');

  // ---------- commands ----------
  const commands = {
    help() {
      const width = Math.max(...HELP.map(([name]) => name.length)) + 3;
      HELP.forEach(([name, what]) => print([{ text: name.padEnd(width), b: true }, what]));
      print('Tip: Ctrl+K (or Cmd+K) jumps anywhere on the page.', 'term__muted');
    },
    about() {
      print([{ text: 'Galvin G Godsberry', b: true }, '. CSE, 2nd year, Meenakshi Sundararajan Engineering College, Chennai.']);
      print('Graduating 2029.');
      print('I decide what to build, then test, fix and deploy it.');
      print('Studying Python, C, Java and DSA.');
      print('Looking for a software internship, now or summer 2027.');
      print([{ text: 'Read the player card', href: '#about' }]);
    },
    projects() {
      const width = Math.max(...projects.map((p) => p.slug.length)) + 3;
      projects.forEach((p) => print([{ text: p.slug.padEnd(width), b: true }, { text: p.name, href: `#${p.id}` }]));
      print('Run open <name> to launch one. Free hosting: the first load can take up to a minute.', 'term__muted');
    },
    experience() {
      roles.forEach((r) => {
        print([{ text: r.role, b: true }, `, ${r.org}`]);
        print(r.when, 'term__muted');
        print(r.what);
      });
      print([{ text: 'See the timeline', href: '#experience' }]);
    },
    certificates() {
      certificates.forEach((c) => {
        print({ text: c.title, b: true });
        print(`${c.issuer}. ${c.meta}.`, 'term__muted');
      });
      print([{ text: 'See the certificate', href: '#certificates' }]);
    },
    skills() {
      print(skills.map((s) => s.replace(/ /g, ' ')).join('  ')); // no-break space keeps "VS Code" on one line
      print([{ text: 'See them all', href: '#skills' }]);
    },
    resume() {
      print(['Downloading ', { text: RESUME_FILE, href: RESUME_PDF, download: RESUME_FILE }, '. If it does not start, click the name.']);
      log.lastElementChild.querySelector('a').click(); // runs from a key press or chip tap, so the browser allows it
      print([{ text: 'Go to the Resume section', href: '#resume' }]);
    },
    contact() {
      print(['email     ', { text: EMAIL, href: `mailto:${EMAIL}` }]);
      print(['linkedin  ', { text: 'in/galvin-g-53778b3a1', href: LINKEDIN }]);
      print(['github    ', { text: 'Galvin70124O', href: GITHUB }]);
    },
    open(arg) {
      const query = arg.toLowerCase();
      if (!query) {
        print(['Usage: open <name>. Try ', { text: 'open fairsplit', b: true }, '.'], 'term__muted');
        return;
      }
      const match = projects.find((p) => p.slug.startsWith(query) || p.name.toLowerCase().startsWith(query));
      if (!match) {
        print(`No project called "${arg}". Names: ${projects.map((p) => p.slug).join(', ')}.`, 'term__err');
        return;
      }
      openTab(match.live);
      print([`Opening ${match.name} in a new tab. If nothing opened: `, { text: match.live, href: match.live }], 'term__ok');
    },
    github() {
      openTab(GITHUB);
      print(['Opening GitHub. ', { text: GITHUB, href: GITHUB }], 'term__ok');
    },
    linkedin() {
      openTab(LINKEDIN);
      print(['Opening LinkedIn. ', { text: LINKEDIN, href: LINKEDIN }], 'term__ok');
    },
    theme() {
      // The terminal's own accent (prompt, caret, links, chips): ice by default, pink after theme. See .term[data-accent].
      const next = term.dataset.accent === 'pink' ? 'ice' : 'pink';
      term.dataset.accent = next;
      print(`Accent set to ${next}. Run theme again to switch back.`, 'term__ok');
    },
    clear() {
      log.textContent = '';
      boot.hidden = true;
      document.querySelector('.term__type')?.remove();
    },
  };
  const aliases = { whoami: 'about', ls: 'projects', '?': 'help' };

  function sudo(rest) {
    if (rest.toLowerCase().replace(/\s+/g, ' ') !== 'hire galvin') {
      print('recruiter is not in the sudoers file. This incident will be reported.', 'term__err');
      print('(There is exactly one sudo command worth running here.)', 'term__muted');
      return;
    }
    print('[sudo] password for recruiter: ********');
    print('Permission granted. Galvin G added to your shortlist.', 'term__ok');
    print('Opening a direct line...', 'term__muted');
    setTimeout(() => goTo('contact'), reduceMotion ? 0 : HIRE_SCROLL_MS);
  }

  // Edit distance, for "did you mean": catches typos like hlep or porjects.
  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = row;
    }
    return prev[b.length];
  }

  function suggest(word) {
    const MAX_TYPOS = 2;
    const names = NAMES.map((name) => name.trim()).filter((name) => !name.includes(' '));
    const best = names.map((name) => [name, distance(word, name)]).sort((x, y) => x[1] - y[1])[0];
    return best && best[1] <= MAX_TYPOS ? `Did you mean ${best[0]}? ` : '';
  }

  function run(raw) {
    finishBoot();
    const line = raw.trim();
    echo(line);
    if (!line) return;
    const [word, ...restWords] = line.split(/\s+/);
    const name = aliases[word.toLowerCase()] || word.toLowerCase();
    const rest = restWords.join(' ');
    if (name === 'sudo') sudo(rest);
    else if (Object.hasOwn(commands, name)) commands[name](rest);
    else print([`command not found: ${word}. ${suggest(name.toLowerCase())}Type `, { text: 'help', b: true }, ' for the list.'], 'term__err');
    body.scrollTop = body.scrollHeight;
  }

  // ---------- input: history and Tab completion ----------
  const pastCommands = [];
  let historyAt = 0;
  let lastTabValue = null;

  function complete(value) {
    const lower = value.toLowerCase();
    const pool = lower.startsWith('open ') ? projects.map((p) => `open ${p.slug}`) : NAMES;
    const matches = pool.filter((name) => name.startsWith(lower) && name !== lower);
    if (matches.length === 0) return null;
    let common = matches[0];
    for (const m of matches) {
      while (!m.startsWith(common)) common = common.slice(0, -1);
    }
    return { common, matches };
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value;
    if (value.trim()) pastCommands.push(value.trim());
    historyAt = pastCommands.length;
    input.value = '';
    lastTabValue = null;
    run(value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp' && pastCommands.length) {
      event.preventDefault();
      historyAt = Math.max(0, historyAt - 1);
      input.value = pastCommands[historyAt];
    } else if (event.key === 'ArrowDown' && pastCommands.length) {
      event.preventDefault();
      historyAt = Math.min(pastCommands.length, historyAt + 1);
      input.value = pastCommands[historyAt] || '';
    } else if (event.key === 'Tab' && !event.shiftKey && input.value.trim()) {
      // Only take Tab when there is something to complete; otherwise it moves focus as usual (no keyboard trap).
      const value = input.value;
      const found = complete(value);
      if (!found || value === lastTabValue) return;
      event.preventDefault();
      if (found.common.length > value.length) {
        input.value = found.common;
      } else {
        print(found.matches.map((m) => m.trim()).join('   '), 'term__muted');
      }
      lastTabValue = input.value;
    }
  });

  // ---------- chips and clicks ----------
  document.querySelectorAll('[data-cmd]').forEach((chip) => {
    chip.hidden = false;
    chip.addEventListener('click', (event) => {
      event.preventDefault();
      run(chip.dataset.cmd);
    });
  });
  // A mouse click on the terminal focuses the prompt. Taps do not, so phones never open the keyboard unasked.
  body.addEventListener('pointerup', (event) => {
    if (event.pointerType !== 'mouse' || event.target.closest('a') || window.getSelection().toString()) return;
    input.focus({ preventScroll: true });
  });

  // ---------- boot ----------
  let visual = null;
  let booted = false;

  function finishBoot() {
    if (booted) return;
    booted = true;
    form.hidden = false;
    if (visual) {
      visual.querySelectorAll('.term__line').forEach((line) => { line.style.visibility = ''; });
      visual.querySelector('.is-caret')?.classList.remove('is-caret');
      visual.querySelector('[data-typing]')?.replaceChildren(' whoami');
    }
  }

  function startBoot() {
    if (reduceMotion) {
      finishBoot();
      return;
    }
    visual = boot.cloneNode(true);
    visual.removeAttribute('id');
    visual.classList.add('term__type');
    visual.setAttribute('aria-hidden', 'true');
    boot.classList.add('sr-only');
    boot.after(visual);

    const lines = [...visual.querySelectorAll('.term__line')];
    lines.forEach((line, i) => { if (i > 0) line.style.visibility = 'hidden'; });
    const first = lines[0];
    const typed = document.createElement('span');
    typed.dataset.typing = '';
    first.lastChild.remove(); // the " whoami" text node after the prompt
    first.append(typed);
    first.classList.add('is-caret');

    const word = ' whoami';
    let at = 0;
    const typeNext = () => {
      if (booted) return;
      typed.textContent = word.slice(0, ++at);
      if (at < word.length) setTimeout(typeNext, TYPE_MS);
      else setTimeout(() => showLine(1), LINE_MS * 2);
    };
    const showLine = (i) => {
      if (booted) return;
      lines[i - 1].classList.remove('is-caret');
      lines[i].style.visibility = '';
      lines[i].classList.add('is-caret');
      if (i + 1 < lines.length) setTimeout(() => showLine(i + 1), LINE_MS);
      else setTimeout(finishBoot, LINE_MS * 3);
    };
    setTimeout(typeNext, 450);
  }

  startBoot();
})();
