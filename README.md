# Galvin G Godsberry, portfolio

My one-page portfolio. It shows my name, my five live web apps with screenshots and links, my two internships, a short about, and how to reach me. The resume downloads as a PDF. It's plain HTML, CSS and JavaScript with no build step, so GitHub Pages serves it as it is.

## Run it locally

From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the file system works too.

## Deploy to GitHub Pages

The site is published from the `master` branch of `Galvin70124O.github.io`, at https://galvin70124o.github.io/. Push to `master` and Pages rebuilds in about a minute. Every path in the page is relative, so it also works from a sub-folder address.

## How the page is built

- Five parts, each a solid field of colour with a hard edge: coral hero, cream projects, wine experience, cream about, coral contact, then a wine footer. `DESIGN.md` has the colours, sizes and rules.
- The name is set in Bricolage Grotesque (`assets/fonts/`), with my GitHub picture between "Galvin" and "G". Everything else uses the system font.
- Each project is an `<article class="project">` in `index.html`. The class `project--img-right`, `project--img-left` or `project--wide` decides where the screenshot goes. Screenshots live in `assets/projects/` at 1400 and 700 pixels wide.
- `styles.css` holds all the styles. `main.js` (23 lines) fades and lifts each section's parts in as you scroll to them. It only hides parts that start below the first screen, so without JavaScript nothing is hidden. With reduced motion turned on nothing moves.

## Changing the picture

The hero picture is `assets/galvin.jpg`, my GitHub profile picture at 460 x 460. To use another one, save a square JPEG under 60 KB with the same name.

## Updating the resume

The Resume button in the hero and the "Download resume" button in Contact both download `assets/resume.pdf`, saved as `Galvin-G-Godsberry-Resume.pdf`. To update it, replace that file and keep the name. Anything in it is public once it's pushed, so leave out what shouldn't be on the site; the phone number stays off it.

## Licences

Bricolage Grotesque is under the SIL Open Font License; the licence text is in `assets/fonts/`. The project screenshots are of my own apps.
