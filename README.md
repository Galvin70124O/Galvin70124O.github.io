# Galvin G, portfolio

A one-page portfolio: who I am, my five live web projects, a short about, a few figures and how to reach me. Plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as it is.

## Run it locally

From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000.

Opening `index.html` straight from the file system also works, but browsers block module scripts there, so you see the drawn name instead of the particle one.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository>/`.

Every path in the page is relative, so it also works from that sub-folder address.

## How the name in the first screen works

The name is drawn twice:

- **The particle name.** `hero-particles.js` samples GALVIN G from a canvas into lime squares with three.js: 6000 on a desktop, 2500 on a phone. They scatter away from the cursor or a finger, reform, and fall into a slow wave as you scroll toward the work.
- **The drawn name.** An SVG wordmark sits underneath. It is what shows first, and it stays whenever the particles can't run.

`main.js` only loads the particles after the page has finished loading. It skips them entirely when:

- WebGL 2 is missing;
- the device reports less than 4 GB of memory or fewer than 4 cores;
- data saver is on;
- the browser does not support import maps.

With reduced motion turned on, the particles are drawn once, as a still name. The animation pauses when the tab is hidden or the first screen is scrolled away, and the pixel ratio is capped at 2.

The real title for screen readers and search engines is a visually hidden `<h1>Galvin G</h1>`.

three.js 0.187.0 is loaded from jsDelivr, pinned, with integrity hashes in the import map in `index.html`. It is about 156 KB compressed. To update it, change every `0.187.0` in the import map and recompute both hashes.

## Editing the projects

Each name in the work paragraph links to a details panel by id (`href="#p-fairsplit"` opens `id="p-fairsplit"`). If a name and a panel don't match, the script leaves every panel visible as a plain list and logs an error in the console.

A short name sits in a `<span class="nb">` with its picture and comma so they never split across lines. Leave a long name, like Weather Data Analyzer, outside that span, or it can run past the edge of the screen.

## Credits and licences

The pictures are from Wikimedia Commons, cropped and shown in black and white:

- "Sunrise at Chennai Marina beach" by Irfanahmed605, CC BY-SA 4.0
- "Chennai Central Railway Station Building" by Rangan Datta Wiki, CC BY-SA 4.0
- "Kapaleeshwarar Temple, Mylapore, Chennai, India" by N. Vivekananthamoorthy, CC BY 4.0
- "Ripon building chennai" by Dreamora96x, CC0
- "1911 Map of Chennai Tamil Nadu India" by Internet Archive Book Images, CC BY-SA 2.0

Source pages are in `assets/credits.json` and in the page footer.

The fonts, Imbue and Albert Sans, are under the SIL Open Font License; the licence texts are in `assets/fonts/`. three.js is under the MIT License.
