# Decisions

- 2026-12-14: Plain HTML, CSS and JavaScript, no build step, so the site deploys to GitHub Pages as it is.
- 2026-12-14: Direction "The name as a monument" (taste-skill seed 1223720293). The brief overrode the sheet's type (Imbue + Albert Sans), palette (forest, black, white, lime) and hero.
- 2026-12-14: The work section is one poster paragraph of the five live project names; each name opens its details (hover with a mouse, click, tap or Enter). Without script, the names are anchor links to a plain list of all panels.
- 2026-12-14: Pictures are real Chennai pictures from Wikimedia Commons, credited in the footer, never presented as Galvin's own.
- 2026-12-15: Hero override: a three.js particle name over a visually hidden `<h1>`. The SVG wordmark stays underneath as the first paint and the fallback (no WebGL 2, under 4 GB memory, under 4 cores, data saver, no import maps, file://).
- 2026-12-15: three.js 0.187.0 from jsDelivr, pinned with SRI in an import map, rather than a Vite bundle, to keep the no-build deploy. The module file asks for the unminified core; the import map points it at `three.core.min.js`.
- 2026-12-15: Reduced motion draws the particle name once and runs no loop.
- 2026-12-15: Fonts are self-hosted (latin subsets, OFL) to drop two third-party origins from the first paint and stop sharing visitors' IPs with Google.
- 2026-12-15: The inline frames after project names use 320px thumbnails (the Ripon one cropped to the clock face), not the 800px copies.
- 2026-12-15: Inspector rules allowed and disclosed: headline-lines (the poster paragraph is a paragraph; a strict run shows it is the only element that trips the rule), no-title and late-title (the brief asks for a visually hidden h1). focal-point no longer fires and is not allowed.
- 2026-12-15: The device gate keeps `cores < 4`: iOS Safari clamps hardwareConcurrency to 4 or 8, so iPhones pass; Firefox with resistFingerprinting reports 2 and gets the SVG name.
