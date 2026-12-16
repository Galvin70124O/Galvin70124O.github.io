# Review of v3 (branch `v3`, 2026-12-16)

Reality check, AI code audit and an independent review of the `v3` branch. Test scripts and screenshots are in `.taste-skill/v3/`, which git ignores. The local server is `python -m http.server 8770 --bind 127.0.0.1`.

## Evidence

| Check | Command | Result |
|---|---|---|
| Screenshots | `python .taste-skill/v3/shots.py d 1440,768,390 normal,reduced,nojs full` | 1440, 768 and 390 in normal, reduced motion and JS off: 0px horizontal overflow and no console errors in all nine; every part visible in all three modes |
| Layout measurements | `python .taste-skill/v3/measure.py` | Name 230px (16vw) at 1440, 19vw under 800px; both name lines fit at 320px. No h2 or h3 over two lines at 1440, 1024, 768, 390 or 320. The email is one line from 1440 down to 390 |
| Keyboard walk | `python .taste-skill/v3/tabwalk.py` | 24 stops at 1440, 768 and 390, in reading order, each on screen with a focus outline |
| Names, rings, headings | `python .taste-skill/v3/a11y.py normal\|reduced\|nojs` | 24 controls, all with an accessible name and a focus outline; one h1; every section has a heading; no `[data-reveal]` part left hidden after scrolling, in all three modes |
| Design lint | `node <skill>/scripts/lint.mjs` | 0 FAIL. 2 WARN: "Empower" read as a stock phrase; it is the company's name |
| Design inspector | `node <skill>/scripts/inspect.mjs --allow palette-claude` | 0 FAIL at 1440, 768 and 390. 1 WARN: no video; there is no honest clip for this page |
| Worst cases | `python .taste-skill/v3/breakui.py` | Missing photo: a wine square of the same size, with the browser's broken-image icon in its corner. Missing screenshots: the coral plates keep their size and show the alt text. Display font blocked: no overflow (the hero and footer clip the wider fallback). A 60-character project name wraps to three lines; the real names fit in one |
| Mobile | mobile-native checklist | Hover only with a precise pointer; `:active` press states; no tap highlight; `touch-action: manipulation` on links; `user-select: none` on buttons; `100svh` hero; no inputs; `viewport-fit=cover` removed |
| Lighthouse mobile | `npx lighthouse@12` | 97 / 100 / 100 / 100 (final run; 98 earlier); LCP 2.4 s, TBT 90 ms, CLS 0 |
| Lighthouse desktop | `npx lighthouse@12 --preset=desktop` | 100 / 100 / 100 / 100; LCP 0.5 s, TBT 0 ms, CLS 0 |
| Links | `python .taste-skill/v3/links.py`, then a real browser | 13 return 200. FORAGE returns 303 to scripts (Streamlit sends cookie-less clients round a login redirect) and 200 in a browser. LinkedIn returns 999, its block on scripts, so it is unverified |
| Resume PDF | `pypdfium2` | Final file: 1 page, renders, 110 KB. Phone number: 0 matches in its text, a digits-only copy of its text and its raw bytes |
| Phone number | count of matches only, with the number split across two shell variables | 0 in the tree, 0 in `git log --all -p`, 0 in every staged diff |
| Cleanup | `git ls-files` against every reference | Every asset is referenced; nothing references a deleted file; no CSS class without a use |
| JavaScript size | `wc -c main.js` | 23 lines |
| Share image | PIL | `assets/og.png` is 1200x630 and 19,506 bytes |
| 404 page | screenshot with the live font URL served locally | Renders in Bricolage at 1440 and 390 with no overflow. Until v3 is deployed, its font URL on the live site returns 404 and it falls back to the system face |

Local numbers come from `python -m http.server`, which sends no compression or cache headers, so GitHub Pages should score at least as well.

## Issues found and fixed during the build

- Reduced motion set `transition-duration: 1ms` on every element. That turned on transitions for every property, so when the viewport changed, the name's vw-based size animated from zero and full-page captures showed the hero without its name. Now `transition: none`.
- With the display font blocked, the footer name ran 83px past the right edge. The footer now clips sideways, like the hero.
- The email wrapped onto two lines at 1024 and below, because Bricolage's optical sizing makes it wider at small sizes (12.8em at 96px, 14.1em at 24px). It is now sized for 14.4em.
- Hover styles were only gated on `(hover: hover)`, and the underline change was not gated at all. All hover rules now need `(hover: hover) and (pointer: fine)`.
- Printing the page before scrolling would have left the waiting parts blank. Print shows them.

## AI code audit

No critical, high or medium findings, on the first pass and again on the full `v2..v3` diff (no `innerHTML`, `eval`, `document.write`, keys, tokens or `http://` in the added lines). No dependencies, no secrets, no `innerHTML` or `eval`, every `target="_blank"` link has `rel="noopener"`, the JSON-LD parses, ids are unique, and `.gitignore` covers `.env` and `secrets.toml`. Two low findings: the print blank (fixed), and a missing photo shows the browser's broken-image icon inside the wine square (left as is).

## Independent review

A reviewer that had not seen the build, with a reality-checker default of NEEDS WORK, graded the final state: **NEEDS WORK, B+**. Its measurements matched mine: 0px overflow and no console errors at 1440, 768 and 390 in normal, reduced-motion and JS-off modes; no gradient, shadow, blur, border or radius in any computed style; contrast legal (every text on coral is 34px or larger); 0 of 42 entrance parts left hidden; the exact wording of the Weather line, both experience entries, the also-built line and the tools line; Smart Campus Navigation absent; no phone-like number in any file or in the resume. Links: 200 for 12 of 14; FORAGE 303 to scripts and loads in a browser; LinkedIn 999 to scripts and shows its sign-in wall in a browser.

Its issues, and what was done:

1. The hero picture is an illustration, not a photo. Kept: the owner chose it and knows it is not a photo (see DECISIONS). Replacing it is one file.
2. The hero lead is two sentences. Kept: it is the wording the owner gave.
3. "B.E.", "graduating in 2029" and "MSEC, Chennai" are not checkable from the repo. They come from the owner's brief and need his confirmation.
4. "Its Express server hashes passwords with bcrypt" names a framework. Kept: FairSplit's `server/package.json` lists Express, the brief allows it in that case, and the page says the code is written with AI coding tools.
5. The Resume button is cream and the projects button wine, so Resume looks weaker. Kept: it is the brief's two-button pair, and cream on coral still clears 3:1.
6. The phone hero sits close under the bar. Kept: 28px of space, even with the rest of the page.

No code changed after the review, so no checks needed re-running. Not verified by anyone: a real phone, Safari, Firefox, the live site, hover and press feedback in motion, and the LinkedIn profile itself.
