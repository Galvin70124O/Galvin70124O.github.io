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
