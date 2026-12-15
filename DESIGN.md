---
version: 1
name: galvin-portfolio
description: |
  A developer-who-games portfolio told in full-bleed chapters: near-black, white and one electric blue, each
  taking the whole width of the page in turn. Display type is very large, light-weight Inter with tight tracking;
  terminal panels and small technical labels are set in JetBrains Mono. Real screenshots of the live apps carry
  the projects chapter. Depth comes from soft blue radial glows, a faint grain and thin translucent borders.
  Inspired by two public design write-ups (a console-maker's chaptered marketing site and a terminal app's
  site); no names, logos, fonts or copy from either are used.

colors:
  canvas: "#07080b"          # near-black, slightly cool: hero, projects, contact, footer
  canvas-raised: "#0e1117"   # cards and the terminal window on black
  canvas-sunk: "#05060a"     # terminal body
  paper: "#ffffff"           # the white chapter (about)
  paper-soft: "#f3f5f9"      # cards on white
  blue: "#0070d1"            # the brand blue: filled buttons, the blue chapter, links on white
  blue-pressed: "#005fb3"
  blue-bright: "#2f8cff"     # glows, focus rings, accents and links on black
  on-dark: "#f5f7fa"
  on-dark-body: "rgba(245,247,250,0.72)"
  on-dark-mute: "rgba(245,247,250,0.56)"
  on-light: "#07080b"
  on-light-body: "rgba(7,8,11,0.72)"
  hairline-dark: "rgba(255,255,255,0.10)"
  hairline-light: "rgba(7,8,11,0.10)"
  status: "#ffb547"          # the one warm colour: the small "available" dot only

typography:
  display:  { fontFamily: Inter, fontSize: "clamp(4.5rem, 17vw, 17rem)", fontWeight: 300, lineHeight: 0.86, letterSpacing: -0.055em }
  h2:       { fontFamily: Inter, fontSize: "clamp(2.5rem, 6.2vw, 5.5rem)", fontWeight: 300, lineHeight: 1, letterSpacing: -0.04em }
  h3:       { fontFamily: Inter, fontSize: "clamp(1.4rem, 2.2vw, 1.9rem)", fontWeight: 500, lineHeight: 1.15, letterSpacing: -0.02em }
  lead:     { fontFamily: Inter, fontSize: "clamp(1.15rem, 1.6vw, 1.4rem)", fontWeight: 400, lineHeight: 1.45 }
  body:     { fontFamily: Inter, fontSize: 1.0625rem, fontWeight: 400, lineHeight: 1.6 }
  small:    { fontFamily: Inter, fontSize: 0.875rem, fontWeight: 400, lineHeight: 1.5 }
  button:   { fontFamily: Inter, fontSize: 0.9375rem, fontWeight: 600, letterSpacing: 0.01em }
  mono:     { fontFamily: JetBrains Mono, fontSize: 0.9375rem, fontWeight: 400, lineHeight: 1.6 }
  label:    { fontFamily: JetBrains Mono, fontSize: 0.75rem, fontWeight: 500, letterSpacing: 0.08em, textTransform: uppercase }

rounded:
  chip: 9999px
  button: 9999px
  input: 10px
  card: 18px
  window: 16px
  band: 0px

spacing:
  gutter: "clamp(20px, 4vw, 64px)"
  section: "clamp(96px, 12vw, 176px)"
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Overview

The page is a sequence of chapters. Each one switches the whole field colour at full width, and that switch is
the only divider: no rules or wave shapes between sections.

| Chapter  | Field        | Purpose |
|----------|--------------|---------|
| Hero     | canvas       | The huge name, the one-line pitch, two buttons and the live terminal |
| Projects | canvas + blue glow | Five live projects as a pinned sideways showcase, then "Also built" |
| About    | paper        | The player card: who, what, studying, looking for, Loadout, stats |
| Skills   | blue         | A slow marquee of skill chips |
| Contact  | canvas       | "Let's talk", the email, profiles |
| Footer   | canvas       | Giant wordmark, credit line, Back to top |

## Colour

- One chromatic colour: blue. `blue` (#0070d1) fills buttons and the skills chapter and is the link colour on white.
  `blue-bright` (#2f8cff) is for light on black: glows, focus rings, terminal prompt, links on black.
- `status` amber is used once, for the small "available for internships" dot. Nothing else is warm.
- No green or lime anywhere.
- Body text on black is white at 72%; on white it is black at 72%. Both pass WCAG AA at body size.

## Type

- Inter (variable, 300 to 700) for display and text. Display at weight 300 with very tight tracking; the name in
  the hero is the largest thing on the page.
- JetBrains Mono for the terminal, tech tags, small labels and the command palette hints.
- Both self-hosted from Google Fonts files (latin subset, SIL OFL). Both replace proprietary faces in the references.
- No serif display type.

## Depth and texture

- Soft radial blue glows behind the hero and behind the project cards (CSS radial gradients, a mesh of three).
- A faint grain overlay from an inline SVG turbulence filter at low opacity.
- Cards: `canvas-raised` with a 1px `hairline-dark` border, 18px radius. They lift and gain a faint blue glow on hover.
- Shadows only on raised, interactive things (cards, the terminal window, buttons on hover).

## Components

- **Primary button:** filled `blue` pill, white label, 48px tall; hover lifts 2px with a faint blue glow; pressed
  drops to `blue-pressed`.
- **Secondary button:** outlined pill, 1px border at 24% of the text colour; hover fills faintly.
- **Chip:** small pill in mono or Inter, translucent fill, 1px hairline.
- **Terminal window:** title bar with three dots and a mono title, `canvas-sunk` body, mono text, prompt in `blue-bright`.
- **Project card:** screenshot in a browser frame at the top, name, one line, tags, Live + Code buttons.
- **Player card:** white chapter, `paper-soft` card with a mono header strip, facts list, Loadout chips, stats.
- **Command palette:** native dialog, `canvas-raised`, search input and a list of jump targets.

## Motion

Transform and opacity only. Every effect has a reduced-motion fallback (no movement, content shown at once).

- Terminal boot typing (printed instantly under reduced motion).
- Section entrances: heading, then text, then media, staggered by 80 to 120ms.
- Pinned sideways project scroll on wide screens with a fine pointer; a native swipe list on phones and under
  reduced motion.
- 3D tilt on project cards under a mouse.
- Magnetic buttons and a blue spotlight that follows the cursor (desktop mouse only).
- Scroll-progress bar at the top; skills marquee (paused on hover, focus and reduced motion).

## Responsive

- Wide (1100px and up): pinned project showcase, terminal beside or below the name.
- Tablet (700 to 1099px): projects as a swipe row; everything else single column.
- Phone (under 700px): terminal fits the width, chips are the main way in, the keyboard is never forced open.
  Inputs are at least 16px so iOS does not zoom.

## Do and don't

- Do let the screenshots and the name do the work. Keep copy short and true.
- Do use one blue. Do keep every full-bleed band square-edged.
- Don't use another brand's names, logos, fonts or copy.
- Don't add particles, WebGL, serif display type, green, skill bars or percentages.
