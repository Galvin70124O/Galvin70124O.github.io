# Build plan: v3 (branch `v3`)

Progress checklist for v3. Every item in the v3 brief is in scope; nothing outside it is added.

## Setup
- [x] Branch `v3` from `v2`; read DESIGN.md, DECISIONS.md and REVIEW.md
- [x] Direction dealt with `--keep palette,type`: name as monument (seed 274023962); redraws for projects, experience and about (see DECISIONS)
- [x] Bricolage Grotesque latin woff2 self-hosted with its OFL licence
- [x] GitHub picture downloaded to `assets/galvin.jpg` (460x460, 47 KB)
- [x] FairSplit's `server/package.json` checked: it lists Express, so the mention stays

## Build
- [x] `index.html`: bar, hero, five project blocks, Also built, Experience, About, Contact, footer; meta tags and JSON-LD with both internships
- [x] `styles.css`: tokens, fields, type, buttons, every section, entrances, phone layout, reduced motion
- [x] `main.js`: section entrances only
- [x] Deleted the v2 terminal, hero, sections and motion files and the old fonts
- [x] `404.html` restyled; `assets/og.png` regenerated (1200x630, 19.5 KB)
- [x] DESIGN.md, DECISIONS, README, SCHEMA, PRD

## Verify
- [x] Screenshots at 1440 / 768 / 390 in normal, reduced motion and JS off: 0px overflow, 0 console errors
- [x] Keyboard walk: 24 stops at every width, each in view with a focus ring; every control has an accessible name
- [x] design-taste-frontend lint (0 FAIL) and inspector (0 FAIL with the palette rule allowed)
- [x] Worst cases: missing photo, missing screenshots, font blocked, long project name, long email
- [x] Mobile-native checklist
- [x] Lighthouse mobile 98/100/100/100, desktop 100/100/100/100
- [x] External links; resume PDF opens; phone number 0 in the PDF, tree and history
- [x] ai-code-auditor pass on the diff
- [x] Independent reviewer: NEEDS WORK, B+; its issues were owner choices, so nothing changed (REVIEW.md)
