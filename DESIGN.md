---
version: 2
name: galvin-portfolio
description: |
  A recruiter-facing portfolio told in saturated colour chapters. An electric-blue hero with a huge stacked name in a
  white-ice-pink gradient, a monogram circle and a slow aurora; then navy, off-white and lavender chapters that take
  over the whole field as you scroll. Display type is Space Grotesk, text is Inter, labels and the terminal are
  JetBrains Mono. Gradients, glow, glass and rounded corners are part of the look.

colors:
  blue: "#1f3bff"         # hero, resume, contact; primary buttons on navy and paper
  blue-deep: "#0a14b8"    # where the blue field deepens; ink on white buttons
  navy: "#0a0e2a"         # terminal, projects, footer
  navy-raised: "#121838"  # project cards and the palette
  paper: "#f4f3ef"        # About, Experience, Certificates
  lav-bg: "#14112b"       # Skills field
  lav: "#a98bdc"          # Skills accent
  pink: "#ff5fa2"         # highlight only: the name gradient, the status dot, the share image
  ice: "#7cc4ff"          # highlight only on blue; links and focus on navy

typography:
  display: { fontFamily: Space Grotesk, fontWeight: 700, use: "the name, chapter headings, card names" }
  name:    { fontSize: "min(15vw, 24vh, 15rem)", lineHeight: 0.86, letterSpacing: -0.04em }
  h2:      { fontSize: "clamp(2.75rem, 7vw, 6.25rem)", fontWeight: 600, lineHeight: 0.92, letterSpacing: -0.045em }
  body:    { fontFamily: Inter, fontSize: 1.0625rem, lineHeight: 1.6 }
  mono:    { fontFamily: JetBrains Mono, use: "terminal, tags, corner labels, palette hints" }

rounded:
  button: 9999px
  chip: 9999px
  card: 22px
  window: 18px
---

## Chapters

Each chapter sets `data-field`. Without JavaScript it paints its own field. With JavaScript, fixed layers crossfade
by opacity and the text tokens (`--ink`, `--ink-soft`, `--ink-mute`, `--line`, `--surface`, `--accent`, `--link`,
`--focus`, `--glow`) follow the active field, so text at a chapter edge always matches the colour behind it.

| Chapter | Field | What it holds |
|---|---|---|
| Hero | blue | Stacked name, monogram circle, line, status pill, three buttons, IST clock, chips |
| Terminal | navy | The terminal window with a turning gradient border |
| Projects | navy | Pinned sideways showcase (wide screens) or swipe row, then "Also built" |
| About | paper | Player card with Graduating 2029, Loadout chips and the stats strip |
| Experience | paper | Timeline of the internship and the training |
| Certificates | paper | One ticket-style certificate card |
| Skills | lavender | The 20 skills as chips, then the skills and project-names marquee |
| Resume | blue | Download resume (PDF) button, the email as text |
| Contact | blue | "Let's talk", the email as text and link, LinkedIn, GitHub |
| Footer | navy | Giant "Galvin G" wordmark that rises in, credits, Back to top |

## Colour rules

- White on #1f3bff is about 6.7:1. Ice and pink on blue fail contrast for small text, so they are highlights and
  huge display type only.
- Cards, the terminal, the player card and the palette carry their own surfaces and inks, so they read on any field.
- No green or lime anywhere.

## Components

- **Buttons:** pills. Filled primary (`--accent` with `--accent-ink`), outlined secondary. Hover lifts 3px and fades
  in a glow layer (opacity, never an animated shadow). Magnetic under a mouse.
- **Monogram circle:** a "G" on a white-ice-pink radial fill, a conic-gradient ring that turns, a gentle float and a
  pointer tilt. Swapping in a photo is one line (see README).
- **Terminal window:** dots, mono title, mono body, prompt and links in the terminal accent (ice, or pink after `theme`).
- **Project card:** browser-framed screenshot, number, name, one line, tags, Live and Code buttons; tilt and a border
  glow that follows the cursor.

## Motion

Transform and opacity only, and nothing moves under reduced motion. `html.lite` (phones, touch, 4 or fewer cores,
reduced motion) drops the spotlight, the floating chips, the card edge glow and the aurora drift.

- Name letters rise in, staggered, in CSS (they never start hidden); the gradient layer fades in, then crossfades
  with a second gradient.
- Chapter fields crossfade as each chapter's top passes the middle of the screen.
- Entrances, count-ups, marquee, footer wordmark rise, scroll-progress bar, cursor spotlight.

## Do and don't

- Do keep copy short and true; describe projects by what they do.
- Don't add particles, WebGL, skill levels, percentages, "verified" badges or invented numbers.
