# Build plan: v2 (branch `v2`)

Progress checklist for v2. Every item in the v2 brief is in scope.

## Setup
- [x] Branch `v2` from `master`; read the restyle build
- [x] GitHub avatar checked: a drawn character, not a photo, so the circle shows a "G" monogram until a real photo arrives
- [x] `assets/resume.pdf` absent at first, so the Resume button asked for it by email; the owner then added it, and every Resume entry point now downloads it
- [x] Space Grotesk self-hosted (latin, variable 400 to 700, OFL)
- [x] Skeleton: tokens, chapter fields, every section with its exact copy, hooks for motion (commit b606259)

## Build (parallel)
- [x] A. Hero: blue field, aurora, grain, stacked gradient name with letter rise, monogram circle with ring, float and tilt, status pill, IST clock, glass chips, three buttons; OG image
- [x] B. Terminal section with animated gradient border; `experience`, `resume`, `certificates`; every output updated. About (Graduating 2029), Experience, Certificates, Skills (20 chips), Resume, Contact
- [x] C. Motion: chapter field crossfade, entrances, magnetic buttons, count-ups, marquee, footer reveal, progress bar, spotlight, card edge glow, lite mode
- [x] Build committed (240f5ea)

## Integrate and verify
- [x] Seams fixed (hero tokens after the field switch, contact glow, hero bottom); CSS kept in four files (see DECISIONS)
- [x] Screenshots 1440 / 768 / 390, normal, reduced motion, JS off: 0px overflow, 0 console errors
- [x] Terminal test 65/65, palette test 16/16, keyboard walk 38 to 40 stops
- [x] Console errors, external link statuses, phone-number count in tree and history (0 and 0)
- [x] Lighthouse mobile 96/100/100/100 (two runs), desktop 99/100/100/100
- [x] Independent review (B+, NEEDS WORK): fixed the projects landing, chips on the ring, Certificates field at 768, keycap size and marquee role (see REVIEW.md)
- [x] Resume PDF added by the owner: every Resume entry point downloads it
- [x] README, DECISIONS, DESIGN.md, REVIEW.md
