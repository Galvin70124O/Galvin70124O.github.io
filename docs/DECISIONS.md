# Decisions

- 2026-12-14: Plain HTML, CSS and JavaScript, no build step, so the site deploys to GitHub Pages as it is.
- 2026-12-14: Fonts are self-hosted (latin subsets, OFL) to keep third-party origins out of the first paint and stop sharing visitors' IPs with Google.

## Restyle (branch `restyle`, 2026-12-15)

- The first build's direction (forest green, lime, the Imbue serif name, the three.js particle hero, Chennai photographs) is dropped. The particle code, three.js import map, Imbue and Albert Sans fonts, the pictures and their credits are deleted.
- New direction: full-bleed black / white / blue chapters with very large light Inter display type, plus terminal panels and mono details. It is merged from two public style write-ups into `DESIGN.md` in the project root (it replaces `docs/DESIGN.md`). No names, logos, fonts or copy from either source.
- The owner's old house rules (square buttons, no gradients, no shadows, no monospace, no eyebrows) no longer apply. The taste-skill lint and inspector style bans are treated as not applicable; only real bugs they find are fixed.
- Fonts: Inter (variable, 300 to 700) and JetBrains Mono, from Google Fonts files, self-hosted.
- One blue (`#0070d1`, glows `#2f8cff`); one amber dot for "available". No green anywhere.
- The terminal is the hero's signature. The boot text lives in the HTML; the typed version is an `aria-hidden` copy, printed instantly under reduced motion. Tab only completes when there is something to complete, so it never traps focus.
- The pinned sideways showcase uses `position: sticky` and a scroll-linked transform in plain JS, not GSAP or Lenis, to keep all JS about 9 KB compressed. It runs only at 1100px and wider, with a fine pointer and motion allowed; everywhere else the cards are a native swipe row.
- Keyboard focus inside the pinned track scrolls the page to that card, instead of letting the browser scroll the clipped box sideways.
- Project screenshots are real captures of the live apps (Playwright, 1400x875), saved as WebP at 1400 and 700 wide.
- Tech tags come from each repository's dependency files. TypeScript, Node, Docker and Tailwind are left off the tags, as the owner asked. Express is listed for FairSplit because the repository uses it.
- Copy says the projects are built with AI coding tools; Galvin decides what to build, tests, fixes and deploys.
- No `og:image`: Open Graph needs an absolute URL, and the GitHub Pages address isn't known yet.
- Stats are only the four real figures: 5 live projects, 7 deployed, year 2, internship from summer 2027 or sooner.

## v2 (branch `v2`, 2026-12-16)

- The restyle's black / white / blue direction gives way to saturated chapters: electric blue (#1f3bff to #0a14b8) for the hero, resume and contact; deep navy (#0a0e2a) for the terminal, projects and footer; off-white (#f4f3ef) for About, Experience and Certificates; lavender (#a98bdc on #14112b) for Skills. Pink (#ff5fa2) and ice (#7cc4ff) are highlights only, never small text on blue (they fail contrast there). No green.
- Fonts: Space Grotesk for display and the name, Inter for text, JetBrains Mono for labels and the terminal, all self-hosted.
- Chapter fields: without JS every chapter paints its own colour. With JS, main.js adds `.fields-on`; fixed layers crossfade by opacity and the text tokens follow `html[data-field]`, so text at a chapter edge matches the colour behind it. Cards, the terminal, the player card and the palette keep their own surfaces.
- Animation is transform and opacity only. Button glows fade a separate layer in rather than animating `box-shadow`.
- `html.lite`, set in the head before first paint, is the lighter set for phones and touch screens, devices with 4 or fewer cores and reduced motion: no spotlight, no floating chips, a still aurora.
- The GitHub avatar is a drawn character, not a photo of the owner, so the hero circle shows a "G" monogram. Swapping in `assets/galvin.jpg` is one line (see README).
- `assets/resume.pdf` is the owner's resume with the phone number left out (0 matches in its text, bytes and links). The hero button, the Resume section button and the terminal's `resume` command download it as `Galvin-G-Godsberry-Resume.pdf`; the command also prints the link in case the browser blocks the download.
- The name in the hero and JSON-LD is now the full name, Galvin G Godsberry. JSON-LD adds the Empower Software Hub internship (June 6 to July 6, 2026) as a past role and the 20 listed skills.
- Styles stay in four files: `styles.css` (tokens, fields, base, top bar, projects, palette, footer), `hero.css`, `sections.css` and `motion.css`. Lighthouse mobile scores 96 with the four small stylesheets, so merging them would buy nothing.
- The four skills the About copy names as "studying now" (Python, C, Java, DSA) are filled chips with a key. That marks what he is studying, not a skill level.
- On a wide screen with a mouse, "View projects" (and the Projects link and palette entry) land on the pinned cards, not the section heading. The heading plus a whole card is taller than a 768px laptop screen; screen readers still start at the heading. With reduced motion the row stays unpinned, its cards get the same height cap, and the jump puts the first card just under the top bar.
- The pinned showcase keeps a 1:1 scroll-to-sideways ratio. A shorter pin would change the length that sets the page height, the card position and every jump to a card.
- The hero chips sit outside the ring and its halo (three in the gap left of the circle, two above it) and are hidden under 1000px wide. `.taste-skill/v2/chips_test.py` checks the geometry from 1000px to 2560px.
- JSON-LD keeps the internship under `worksFor` as an `EmployeeRole` with its `endDate`, which is schema.org's way of stating a past role.
