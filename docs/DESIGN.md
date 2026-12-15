# Design

Direction: the name as a monument. GALVIN G spans 97.5% of the first screen; the corners carry the sentence, the one action, the navigation, the city and the profiles.

## Tokens (styles.css)

- Colour: forest `#1c3a2b` (ground), black `#0d0e0c` and white `#f2f4ed` (alternating section fields), lime `#c6f24e` only on small squares and the one action.
- Type: Imbue (display, condensed serif) and Albert Sans (text). Five sizes: small, body, lead, head, poster.
- Margins: `clamp(16px, 2.2vw, 32px)`; sections `clamp(96px, 11vw, 200px)` apart.

## House rules

Square buttons and inputs, 2px corners at most on cards and badges, no emojis, gradients, shadows at rest, monospace, eyebrow labels, index numbering or thin rules. Headlines are two lines or fewer at every width.

## Motion

Transform and opacity only, each with a reduced-motion fallback:

- the particle name (scatter, reform, scroll wave);
- staggered section entrances;
- the desktop lime square cursor;
- press, hover and focus on every control;
- a slow drift on the Ripon photograph;
- the footer wordmark growing on scroll.
