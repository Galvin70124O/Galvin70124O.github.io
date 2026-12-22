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

## v3 (branch `v3`, 2026-12-16)

- v2's blue gradient, glass bar, chips, pills, glowing terminal and mono labels read as generic AI-made design. v3 is flat: coral, cream and wine fields with hard edges, one display face, the system face for text. `DESIGN.md` is rewritten as the v3 source of truth.
- Direction from the design-taste-frontend draw with `--keep palette,type` (seed 274023962, sector personal-portfolio): **name as monument**. It fits "five live apps you can click" because the name does the introducing in one huge line, which leaves every other part of the page free to show the apps big. The three directions dealt first (split stage, contact sheet, quiet instrument) did not fit the fixed five-part page.
- Section redraws: projects use the "loose scatter" blueprint (each app a big screenshot at its own width and side); Experience uses "statement table pushed right"; About uses "side facts, wide paragraph", with the heading in its left column because every section needs one. Contact uses "email as display type" plus the heading, links and button the brief asks for.
- The direction's signature move was a clip-path shutter reveal. The brief allows only transform and opacity, so entrances rise and fade instead. The skill's extra "live thing" and scroll scenes are not built: the brief lists everything in scope, and the five live apps are the thing to try.
- The palette is the owner's. The inspector's "cream with terracotta" rule is allowed for this site only.
- Wine on coral is 4.34:1, under 4.5, so every line of text on coral is 24px or larger (large text needs 3:1). The bar has its own wine strip so its 18px links pass; that is why the bar is wine and not coral.
- Bricolage Grotesque is self-hosted as one latin woff2 with weight and optical-size axes (78 KB, OFL). Space Grotesk, Inter, JetBrains Mono and their licences are deleted.
- Project screenshots sit on flat coral plates. On cream their light pages had no visible edge, and a plate gives one without a rule or a shadow.
- The GitHub picture downloaded fine (460x460 JPEG, 47 KB, alt "Galvin G Godsberry"). It is a drawn character, not a photo; it is used as the brief asks, and the report says so.
- Deleted: `terminal.js`, `hero.js`, `hero.css`, `sections.css`, `motion.css`, along with the command palette, chapter crossfade, stats, certificate card, skill chips, showcase pin, spotlight and marquee. The brief's page has five parts, so the stats strip, certificate card and separate resume section are gone; the resume is a button in the hero and in Contact. `main.js` is 23 lines.
- Copy: the Projects note keeps the v2 sentences about AI coding tools and free hosting. It is not in the brief's list, but it keeps the page honest about how the code is written. Each project's "decision" line comes from that project's README. FairSplit keeps "Express" because its `server/package.json` lists it.
- JSON-LD lists both internships under `worksFor`. The eDiY Labs / PCI training has no dates on record, so none are given.
- Reduced motion sets `transition: none`, not a 1ms duration. A duration turns on transitions for every property, and the name's vw-based size then animated from zero whenever the viewport changed.
- `viewport-fit=cover` is gone: this is a scrolling document, and without the matching safe-area padding it would have put text under a phone's notch in landscape.

## v6 (branch `v6-manga`, 2026-12-22)

- v3's coral is replaced by a manga spread: ink, paper and one orange taken from the profile picture. `DESIGN.md` is rewritten.
- The apps sleep on free hosting, so a visitor could leave before seeing one work. `demos.js` puts a small working version of each on the page, and using one sends a single request that wakes the real app.
- The small versions reuse the apps' own data and rules: CareerPilot's skill weights, FairSplit's greedy settle-up, FinSight's keyword rules, the Weather app's 15-day-window normals (1991 to 2020), FORAGE's shelf lives and 3-day rule. Each says what it leaves out.
- Weather readings come from Open-Meteo in the visitor's browser, with no key. If the request fails, the chart shows the normal and says so. The footer carries the credit.
- Nothing animates on load, as the owner asked.
- CareerPilot, FinSight and Weather screenshots now show the apps in use instead of home and log-in pages.
- When the keyboard moves into a pinned page that is covered, `main.js` scrolls that page back into view.

## v7 (branch `v7`, 2026-12-22)

- The owner liked v6 and its playable apps but found the manga styling too comical, and said the colours need not follow the profile picture. The styling is replaced; the small versions and their logic are unchanged.
- Colour now comes from the five apps, one field each. The profile picture is shown in grey so it can be swapped for any photo.
- The hero's five doors replace the speed lines as the opening moment and link straight to each project.
