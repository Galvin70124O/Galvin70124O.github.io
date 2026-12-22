# Design: v7, five app colours

One idea: the page itself is quiet grey and ink, and the colour comes from the apps. Each app has one field colour, used for its door in the hero and its page below.

## Colour
Page `#F1F1EF`, ink `#161616`, white panels for the playable versions. App fields: CareerPilot stone `#DCD7CA`, FairSplit deep teal `#0E4039`, FinSight pale periwinkle `#C5D0EE`, Weather sun `#F3C64E`, FORAGE cocoa `#35191A`. Each `c-*` class also sets its text colour and its highlight (`--key`). The profile picture is shown in grey, so any photo fits.

## Type
Schibsted Grotesk only, self-hosted. Big tight headings, 16px or larger text.

## Shape
4px corners, no borders on panels, no shadows, no gradients. Surfaces separate by tone.

## Motion
Nothing plays on load. Doors widen on hover or keyboard focus. Pages pin and stack with a 45svh hold to play; the page underneath shrinks and fades, parts rise into place, and screenshots drift, all tied to the scroll. Reduced motion turns all of it off.

## Avoid
Comic devices (speed lines, thick outlines, dot screens, slanted panels), matching colours to the profile picture, badges, mono labels.
