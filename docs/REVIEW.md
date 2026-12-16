# Review of v2 (branch `v2`, 2026-12-16)

Reality check, AI code audit and an independent review of the `v2` branch. Test scripts and screenshots are in `.taste-skill/v2/`, which git ignores. The local server is `python -m http.server 8770 --bind 127.0.0.1`.

## Evidence

| Check | Command | Result |
|---|---|---|
| Terminal | `python .taste-skill/v2/b/term_test.py` | 65/65 pass: every command including `experience`, `certificates` and `resume`, history, Tab completion, chips, `theme`, `sudo hire galvin`, no console errors |
| Palette and contact | `python .taste-skill/v2/palette_test.py` | 16/16 pass: Ctrl+K opens with the input focused, lists every chapter and project, Enter jumps, arrows and Esc work, Copy email works, the email shows as text, the Resume buttons open an email and nothing links to a missing `resume.pdf` |
| Keyboard walk | `python .taste-skill/v2/tabwalk.py` | 40 stops at 1440 and 768, 38 at 390. The marquee's focus ring starts below the screen while the smooth scroll and its entrance run, then lands on screen |
| Screenshots | `python .taste-skill/v2/shots.py full 1440,768,390 normal,reduced,nojs full` and `chapters.py` | 1440, 768, 390 in normal, reduced motion and JS off: 0px horizontal overflow and no console errors in all nine. Every chapter readable at 1440 and 390 |
| Lighthouse mobile (2 runs) | `npx lighthouse@12` | 96 / 100 / 100 / 100 both runs; LCP 2.6 s, TBT 0 to 10 ms, CLS 0.002 |
| Lighthouse desktop | `npx lighthouse@12 --preset=desktop` | 99 / 100 / 100 / 100; LCP 0.5 s, CLS 0 |
| Links in the shipped files | curl, following redirects | 13 return 200. FORAGE returns 303 (a Streamlit redirect) and loads in a real browser. LinkedIn returns 999, its block on scripts, so it is unverified |
| Phone number | count of matches only, with the number split across two shell variables so it is never written down | 0 in the tree, 0 in `git log --all -p` |
| Honesty and colour | grep | No "verified", TypeScript, Docker, Tailwind, Node.js, three.js, particles, green or lime. No hex or rgba colour in the CSS is green |
| JavaScript size | `wc -c *.js` | 35,680 bytes in total, under the 150 KB budget |
| Share image | PIL | `assets/og.png` is 1200x630 and 144,990 bytes |

Local numbers come from `python -m http.server`, which sends no compression or cache headers, so GitHub Pages should score at least as well.

## Issues found and fixed during the build

- `body [data-field]` outranked `.hero`, so the hero lost its gradient with JS off. The field rules are now wrapped in `:where()`, which gives them zero priority.
- Selected text was white on pink, about 2.8:1. It is now navy on pink.
- Once the page field turned navy, the hero buttons went blue on blue. The hero now always keeps the blue tokens.
- The name's space collapsed, so it read "GALVING". The space now keeps `white-space: pre`.
- Seams at the bottom of the hero and around the contact glow. Both fixed.

## AI code audit

No findings. There are no dependencies and no secrets. No `innerHTML`, `eval`, storage or `fetch` is used, and every `target="_blank"` link has `rel="noopener"`. The clipboard fallback tells the visitor when copying fails.

## Photo and resume

- The GitHub avatar is a drawn character, not a photo of a person, so the hero shows a "G" monogram. The README says how to swap in a photo.
- There is no `assets/resume.pdf`, so every Resume button opens an email with the subject "Resume request", and the Resume section says the resume is available on request.

## Independent review

Pending.

## Not verified

- A real phone (only Chromium's phone emulation was used), Firefox and Safari.
- The live site, until `v2` is merged and pushed.
- The LinkedIn link, which blocks scripts.
