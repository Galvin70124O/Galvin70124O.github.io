# Review of the restyle (branch `restyle`, 2026-12-15)

Reality check and AI code audit of the `restyle` branch. Last full run: after the skills marquee became a mix of skills and project names. Test scripts and screenshots are in `.taste-skill/restyle/`, which git ignores.

## Evidence

| Check | Command | Result |
|---|---|---|
| Interactions | `python .taste-skill/restyle/interact.py` | 33/33 pass: every terminal command, history, Tab completion, Tab leaves an empty prompt, chips, `sudo hire galvin` scrolls to and focuses contact, Ctrl+K palette with arrows, Enter and Esc, copy email, focus inside the pinned track stays on screen, no console errors |
| Journeys | `python .taste-skill/restyle/journeys.py` | 6/6 pass: phone chip taps without opening the keyboard, terminal link to a card, palette from the top bar, Back to top, white accent |
| Keyboard walk | `python .taste-skill/restyle/tabwalk.py` | 34 stops at 1440, 768 and 390; none off screen once entrances settle. At 390 the marquee's focus ring starts up to 28px below the screen edge while it slides in, under a second |
| Screenshots | `python .taste-skill/restyle/shots.py` | 1440, 768, 390: normal, reduced motion and JS off; 0px horizontal overflow in all nine |
| Lighthouse mobile (5 runs) | `npx lighthouse@12` | Performance median 97 (90 to 99), accessibility 100, best practices 100, SEO 100; LCP 2.1 to 2.2 s, CLS 0 |
| Lighthouse desktop | `npx lighthouse@12 --preset=desktop` | 100 / 100 / 100 / 100 |
| Links in the shipped files | curl, following redirects | 12 return 200. FORAGE returns 303 (a Streamlit redirect) and loads in a real browser. LinkedIn returns 999, its block on scripts, so it is unverified |
| Leftovers | grep, plus `git log --all -S` with the phone number (the number itself is never written into the repo) | No phone number in the tree or the history; no three.js, lime or old fonts |
| Taste-skill lint and inspector | `lint.mjs`, `inspect.mjs` | Every FAIL is a style ban this direction lifts (gradient, mono, shadow, hairline, outlined box, numbering, eyebrow, gradient text, glass) or a deliberate layout (swipe row past the edge). Real bugs fixed: 100vh on the pin, 11px badge and palette text |

Local numbers come from `python -m http.server`, which sends no compression or cache headers, so GitHub Pages should score at least as well.

## Issues found and fixed during the check

- A sideways overflow under reduced motion: cards lost their transform, so the `.sr-only` labels escaped the scroll row. Fixed with `position: relative` on cards.
- JS-only controls (palette button, help chip, Copy email, prompt) showed with JS off, because `display` rules overrode `hidden`. Fixed with a global `[hidden]` rule.
- The phone-size "Jump to" button had no accessible name. Fixed with `aria-label`.
- Tab into a card in the pinned track did not bring it on screen. Fixed by scrolling with `behavior: 'instant'`.
- `content-visibility` on below-fold sections made the jump to Contact land 284px off. Reverted.
- The hero name started at opacity 0 until script ran, which delayed the largest paint. It now rises with a CSS transform only.
- The first version of this record quoted the phone-number search command, which put the number into an unpushed commit. That commit was amended, and no branch contains the number.

## AI code audit

| Severity | Where | Issue | Status |
|---|---|---|---|
| Low | `terminal.js` | `const history` shadowed `window.history` | Renamed to `pastCommands` |
| Low | `main.js` `measureShowcase` | Would throw if the track had no cards | Guarded |
| Low | `main.js` palette | Re-renders the list when the hovered item changes | Left; five sections and seven items |

There are no dependencies and no secrets. No `innerHTML`, `eval` or storage is used. User input is only ever written with `textContent`. Every `target="_blank"` link has `rel="noopener"`.

## Verdict

**NEEDS WORK, owner checks only.** About 95% of the brief is done and verified; rating B+. What is left can't be checked from here:

1. A real phone (iOS Safari and Android Chrome): the swipe row, the chips, and that the keyboard stays closed.
2. The live GitHub Pages URL: rerun Lighthouse there.
3. LinkedIn: click the link by hand.
4. Wording: resolved. CarbonTrack now matches the summary sentence on its live page; the Smart Irrigation Controller line is the owner's wording; Express stays on FairSplit (`server/package.json` lists `express`, and `server/src/app.ts` imports it and calls `express()`).
5. Add an `og:image` once the Pages URL is known.
