# Galvin G Godsberry, portfolio

My one-page portfolio. Each of my five live web apps has a small working version you can play on the page, next to a screenshot and links to the real app and its code. It's plain HTML, CSS and JavaScript with no build step, so GitHub Pages serves it as it is. Built with AI coding tools.

## Run it locally

From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the file system works too.

## Deploy to GitHub Pages

The site is published from the `master` branch of `Galvin70124O.github.io`, at https://galvin70124o.github.io/. Push to `master` and Pages rebuilds in about a minute. Every path in the page is relative, so it also works from a sub-folder address.

## How the page is built

- `index.html` has all the text. Each project is an `<article class="pg">` with four panels: title, about, small version and screenshot.
- `styles.css` has the colours, one per app, and the layout. `DESIGN.md` explains the rules.
- `main.js` stacks the project pages, ties the motion to the scroll and wakes the live apps.
- `demos.js` has the five small versions. Their rules and data come from the apps' own repositories.
- Without JavaScript the page still shows every project, screenshot and link. With reduced motion turned on nothing moves.

## Changing the picture

The hero picture is `assets/galvin.jpg`, my GitHub profile picture at 460 x 460. To use another one, save a square JPEG under 60 KB with the same name.

## Updating the resume

The Resume button in the hero and the "Download resume" button in Contact both download `assets/resume.pdf`, saved as `Galvin-G-Godsberry-Resume.pdf`. To update it, replace that file and keep the name. Anything in it is public once it's pushed, so leave out what shouldn't be on the site; the phone number stays off it.

## Licences

Schibsted Grotesk is under the SIL Open Font License; the licence text is in `assets/fonts/`. The project screenshots are of my own apps. Weather data is from Open-Meteo (CC BY 4.0).
