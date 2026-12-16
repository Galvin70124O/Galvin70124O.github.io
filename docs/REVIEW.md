# Review of v2 (branch `v2`, 2026-12-16)

Reality check, AI code audit and an independent review of the `v2` branch. Test scripts and screenshots are in `.taste-skill/v2/`, which git ignores. The local server is `python -m http.server 8770 --bind 127.0.0.1`. The table is the last full run, after the independent review's fixes and the resume PDF.

## Evidence

| Check | Command | Result |
|---|---|---|
| Terminal | `python .taste-skill/v2/b/term_test.py` | 66/66 pass: every command including `experience`, `certificates` and `resume` (which downloads `Galvin-G-Godsberry-Resume.pdf` and prints the link), history, Tab completion, chips, `theme`, `sudo hire galvin`, no console errors |
| Palette, contact, resume, regressions | `python .taste-skill/v2/palette_test.py` | 20/20 pass: Ctrl+K opens with the input focused, lists every chapter and project, Enter jumps, arrows and Esc work, Copy email works, the email shows as text, both Resume buttons download the PDF, `resume.pdf` is served as a PDF, "View projects" shows the first card's name and buttons clear of the top bar (also with reduced motion at 1366x768), and Certificates keeps its off-white field at 768 |
| Hero chips | `python .taste-skill/v2/chips_test.py` | Pass at 8 sizes from 1000x800 to 2560x1440: every chip clears the ring and halo by 18px or more, and none touches the name, the top bar, the corner label or the screen edge |
| Projects landing | `python .taste-skill/v2/measure.py` | At 1280x720, 1366x768, 1440x900 and 1920x1080, with normal and with reduced motion, the first card's name and Live/Code buttons are on screen and the card's top is below the top bar |
| Resume PDF render | `pypdfium2` | Both pages render. The header has the city, email, GitHub and LinkedIn; the PDF holds no images; a digits-only count of its text finds 0 phone matches |
| Keyboard walk | `python .taste-skill/v2/tabwalk.py` | 40 stops at 1440 and 768, 38 at 390. The marquee's focus ring starts below the screen while the smooth scroll and its entrance run, then lands on screen |
| Screenshots | `python .taste-skill/v2/shots.py fix 1440,768,390 normal,reduced,nojs full` and `chapters.py` | 1440, 768, 390 in normal, reduced motion and JS off: 0px horizontal overflow and no console errors in all nine. Every chapter readable at 1440, 768 and 390 |
| Lighthouse mobile | `npx lighthouse@12` | 96 / 100 / 100 / 100; LCP 2.6 s, TBT 10 ms, CLS 0.002 (two earlier runs: 96 both) |
| Lighthouse desktop | `npx lighthouse@12 --preset=desktop` | 100 / 100 / 100 / 100; LCP 0.5 s, TBT 0 ms, CLS 0.001 |
| Resume PDF | `pdftotext`, `pypdf`, curl | 2 pages, not encrypted, served with status 200 as `application/pdf`. Phone number: 0 matches in its text (also with spaces and dashes removed), its raw bytes and its 9 links; no `tel:` link |
| Links in the shipped files | curl, following redirects | 13 return 200. FORAGE returns 303 (a Streamlit redirect) and loads in a real browser. LinkedIn returns 999, its block on scripts, so it is unverified |
| Phone number | count of matches only, with the number split across two shell variables so it is never written down | 0 in the tree, 0 in `git log --all -p` |
| Honesty and colour | grep | No "verified", TypeScript, Docker, Tailwind, Node.js, three.js, particles, green or lime on the page. No hex or rgba colour in the CSS is green |
| JavaScript size | `cat *.js \| wc -c` | 36,559 bytes in total, under the 150 KB budget |
| Share image | PIL | `assets/og.png` is 1200x630 and 144,990 bytes |

Local numbers come from `python -m http.server`, which sends no compression or cache headers, so GitHub Pages should score at least as well.

## Issues found and fixed during the build

- `body [data-field]` outranked `.hero`, so the hero lost its gradient with JS off. The field rules are now wrapped in `:where()`, which gives them zero priority.
- Selected text was white on pink, about 2.8:1. It is now navy on pink.
- Once the page field turned navy, the hero buttons went blue on blue. The hero now always keeps the blue tokens.
- The name's space collapsed, so it read "GALVING". The space now keeps `white-space: pre`.
- Seams at the bottom of the hero and around the contact glow. Both fixed.

## AI code audit

No findings. There are no dependencies and no secrets. No `innerHTML`, `eval`, storage or `fetch` is used, and every `target="_blank"` link has `rel="noopener"`. The clipboard fallback tells the visitor when copying fails. The terminal's `resume` command clicks its own printed link, which the browser allows because it runs from a key press or a chip tap.

## Photo and resume

- The GitHub avatar is a drawn character, not a photo of a person, so the hero shows a "G" monogram. The README says how to swap in a photo.
- `assets/resume.pdf` exists (added by the owner), so the hero's Resume button, the Resume section's "Download resume" button and the terminal's `resume` command download it as `Galvin-G-Godsberry-Resume.pdf`.

## Independent review

A reviewer that had not seen the build re-ran the tests and graded it B+, NEEDS WORK. Its numbers matched: 65/65, 16/16, 0px overflow in all nine screenshots, and the Lighthouse files.

| Severity | Finding | Outcome |
|---|---|---|
| High | After "View projects" at 1366x768 and 1440x900, no project name or Live/Code button was on screen | Fixed. A heading plus a whole card is taller than a 768px screen, so on wide screens with a mouse the jump now lands on the pinned cards, and the pinned panel keeps 64px clear for the top bar. With reduced motion the cards stay an unpinned row; there the card width is capped by the screen height too, and the jump puts the first card just under the top bar. Regression checks for both in `palette_test.py` |
| Medium | Floating chips sat on the photo ring; at 768, Git was about 30px from the name | Fixed. Chips moved outside the ring and halo and are hidden under 1000px. `chips_test.py` checks the geometry |
| Medium | At 768, Certificates sat on the lavender Skills field, where its dark card blended in | Fixed with `min-height: 55svh` on Certificates, so Skills stays below the switch line. Regression check in `palette_test.py` |
| Medium | JSON-LD `worksFor` lists an internship that has ended | Kept. It is an `EmployeeRole` with `startDate` and `endDate`, schema.org's way of stating a past role, and the internship is a fact the owner approved |
| Low | Photo circle 215px at 1366x768, under the brief's "about 220" | Not changed. Raising the size would also grow the circle at 768 and crowd the chips again |
| Low | Empty space around the certificate card, the 768 hero and before "Also built" | Not changed, apart from the smaller Certificates minimum height |
| Low | During the letter rise, GODSBERRY briefly covers the line under it | Not changed; it lasts under a second and clipping would cut the glow |
| Low | "Filled: studying now" chips could read as skill levels | Left for the owner to decide; see DECISIONS |
| Low | The marquee had `tabindex` and `aria-label` but no role | Fixed with `role="region"` |
| Low | The Ctrl and K keycaps rendered at 9.75px | Fixed: 11px |
| Low | Mobile LCP 2.6 s, just over 2.5 s | Not changed; Space Grotesk and Inter are already preloaded |
| (advice) | Shorten the pinned showcase | Not changed: one length sets the page height, the card position and every jump to a card |

## Not verified

- A real phone (only Chromium's phone emulation was used), Firefox and Safari.
- The live site, until `v2` is merged and pushed.
- The LinkedIn link, which blocks scripts.
- How the motion feels and its frame rate on real hardware; the checks are screenshots and geometry.
