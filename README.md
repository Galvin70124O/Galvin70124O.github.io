# Galvin G Godsberry, portfolio

A one-page portfolio in colour chapters: an electric-blue hero with my name and a monogram circle, a terminal you can type into, my five live web projects, an About card, my experience and certificate, my skills, a resume request and how to reach me. Plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as it is.

## Run it locally

From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the file system works too. If a browser refuses clipboard access there, "Copy email" selects the address instead, so Ctrl+C copies it.

## Deploy to GitHub Pages

The site is published from the `master` branch of `Galvin70124O.github.io`, at https://galvin70124o.github.io/. Push to `master` and Pages rebuilds in about a minute. Every path in the page is relative, so it also works from a sub-folder address.

## What's in the page

- Each section has a `data-field` colour: blue (hero, resume, contact), navy (terminal, projects, footer), off-white (About, Experience, Certificates) or lavender (Skills). Without JavaScript each section paints its own colour. With it, `main.js` crossfades fixed colour layers as you scroll and the text colours follow, so a chapter edge never puts dark text on a dark field.
- The hero (`hero.css`, `hero.js`) has the stacked name, which rises in letter by letter in CSS alone, beside a monogram circle with a turning gradient ring. Under it are the status pill, three buttons, and a Chennai clock in IST.
- The terminal (`terminal.js`) types a short `whoami` when the page loads, then takes commands: `help`, `about`, `projects`, `experience`, `certificates`, `skills`, `resume`, `contact`, `open <name>`, `github`, `linkedin`, `theme`, `clear`, and one `sudo` command. Up and Down go through earlier commands, and Tab completes a command or a project name. The chips under the prompt run the same commands, so on a phone you never need the keyboard. The boot text is in the HTML, so screen readers and visitors without JavaScript get the same facts.
- Ctrl+K, or Cmd+K on a Mac, opens a command palette (`main.js`) that jumps to any section or project. It is a native `<dialog>`, so the browser handles Esc and focus.
- On a wide screen with a mouse, the projects section pins and the five cards move sideways as you scroll; a card tilts and its border lights up under the cursor. On phones, tablets and with reduced motion the cards are a row you swipe. Each card has a real screenshot of the live app from `assets/projects/`.
- The motion covers section entrances, the stats counting up, magnetic buttons, a cursor spotlight, the skills marquee, the footer wordmark rising in, and a scroll-progress bar, all animated with transform and opacity only. Phones, touch screens, devices with 4 or fewer CPU cores and reduced motion get a lighter set (`html.lite`): no spotlight, no floating chips and a still aurora. With reduced motion, everything appears at once and nothing moves.

## Adding a photo

The circle in the hero shows a "G" monogram. To use a photo, save it as `assets/galvin.jpg` (square, about 460 px), then in `index.html` replace the line `<span class="avatar__mono" aria-hidden="true">G</span>` with:

```
<img class="avatar__img" src="assets/galvin.jpg" alt="Galvin G" width="460" height="460" fetchpriority="high">
```

## Adding a resume

There is no resume file yet, so the Resume buttons open an email with the subject "Resume request". To offer a download, save the PDF as `assets/resume.pdf`. Then, in `index.html`, change the Resume section's button to `<a class="btn btn--primary" href="assets/resume.pdf" download>Download resume</a>`, point the hero's Resume button at `assets/resume.pdf`, change the section's sentence about it being available on request, and update the `resume` command in `terminal.js`.

## Editing the projects

Each project is one `<li class="card">` in `index.html`. The terminal and the palette read the project list from those cards (`data-slug`, `data-live` and the card's heading), so adding or renaming a card updates both.

## Licences

Space Grotesk, Inter and JetBrains Mono are under the SIL Open Font License; the licence texts are in `assets/fonts/`. The project screenshots are of my own apps.
