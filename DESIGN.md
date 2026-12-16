---
version: 3
name: galvin-portfolio
description: |
  A flat, confident one-page portfolio built around five live web apps. Whole fields of solid colour change
  with hard edges: coral for the hero and contact, cream for projects and about, wine for the bar, experience
  and footer. The name is the monument: huge Bricolage Grotesque with the GitHub picture set in its word space.
  Body text is the system sans. No gradients, glow, glass, pills, eyebrows, mono, rules, chips or numbering.

colors:
  coral: "#EC5F4A"   # main field: hero, contact, the plate behind every project screenshot
  cream: "#FFF3E6"   # light field (projects, about); the name and big headings on coral; text on wine
  wine: "#4A1B0C"    # ink on cream and coral; buttons; the bar, experience and footer fields
  accent: "#FC9E42"  # used twice: the experience lines (on wine) and the footer name (on wine)

contrast:
  wine-on-cream: 13.22    # body text, any size
  cream-on-wine: 13.22    # body text, any size
  accent-on-wine: 6.96    # any size
  wine-on-coral: 4.34     # large text only (24px+, or 18.66px+ bold); every line on coral is set that large
  cream-on-coral: 3.05    # large text only: the name and headings
  accent-on-cream: 1.90   # never for text

typography:
  display: "Bricolage Grotesque, self-hosted latin woff2, weights 400 to 800, optical sizing on"
  text: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
  name: "min(16vw, (100vw - 2 margins) / 4.5), 800, leading 0.88, tracking -0.045em; 19vw under 800px wide"
  h2: "clamp(48px, 7vw, 120px), 800, leading 0.95, tracking -0.035em"
  h3: "clamp(28px, 3vw, 44px), 700, leading 1.05"
  statement: "clamp(24px, 2.4vw, 34px), system sans, leading 1.3 (every line on coral, the about paragraph)"
  body: "18px / 1.55, system sans, full ink"

space:
  margin: "clamp(20px, 4vw, 56px), equal on both sides at every width"
  section: "clamp(96px, 11vw, 176px) top and bottom"
  grid: "12 columns, 24px gutters, one column under 800px"

shape:
  corners: "square everywhere"
  buttons: "flat fill, 52px tall, 28px side padding; wine with cream text, or cream with wine text"
  focus: "3px solid outline, 4px offset; wine on light fields, cream on wine"
---

# Design

## Idea

Name as monument. The visitor first meets the name, set larger than anything else on the page, with the GitHub picture sitting in the space between "Galvin" and "G" as if it were a letter. The rest of the page is the proof: five apps you can click, each shown big.

## Page

| Part | Field | Composition |
| --- | --- | --- |
| Bar | wine | Name on the left, four text links on the right. Not fixed. Wraps to two rows on a phone. |
| Hero | coral | Name in two lines ("Galvin [picture] G" / "Godsberry"), cream. Under it, left: the sentence and the two buttons; right: the internship line. All wine text on coral is 24px or larger. |
| Projects | cream | Heading left, short note right. Then five blocks, each laid out differently from its neighbours: image right, image left, full width with the text below in two columns, image left, image right. Each screenshot sits on a flat coral plate. One plain "Also built" line closes the section. |
| Experience | wine | Heading in the left five columns, the two entries pushed right. Titles cream, company and dates in the accent, description cream. |
| About | cream | Heading in the left third, the paragraph at statement size from the third line, the tools line under it. |
| Contact | coral | Cream heading, the email as display type on one line, then LinkedIn, GitHub and the resume button. |
| Footer | wine | The name in accent, one line across the full width (two lines on a phone). |

Under 800px everything is one column, and each project's screenshot comes before its text.

## Motion

Transform and opacity only.

- Hero: the two name lines rise 0.18em (transform only, so the name is never invisible), then the sentence, buttons and internship line rise and fade in, 75ms apart. CSS only, so it runs without JavaScript too.
- Every other section: its heading, text and picture rise 24px and fade in, 75ms apart, once, as they scroll in. `main.js` hides only parts that start below the first screen, so if the script never runs nothing is hidden.
- Buttons and links lift 2px on hover and press down on tap. Project screenshots scale to 1.02 over 1.2s on hover. Hover is only applied with a precise pointer.
- Reduced motion: no animation, no transition, no travel; everything is in place from the start.

## Rules

- No gradients, glow, shadows, glass or blur, pill badges, eyebrows, monospace, index numbers, thin rules or hairline boxes, icon cards, rows of identical cards, chips, orbits, marquee, terminal, particles, emoji.
- No green, lime, blue, violet or purple in the site's own colours. The project screenshots are other apps and keep their colours.
- Sentence case. Every heading fits in two lines at every width; `text-wrap: balance` on headings, `pretty` on paragraphs.
- One h1 (the name). Every section has an h2.
- The palette is the owner's brand. The taste-skill inspector flags cream with a terracotta-like red as an "assistant palette"; that one rule is allowed for this site (`--allow palette-claude`).
