# Galvin G, portfolio

A one-page portfolio: a terminal you can type into, my five live web projects, a player card, my skills and how to reach me. Plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as it is.

## Run it locally

From this folder:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the file system works too. If a browser refuses clipboard access there, "Copy email" selects the address instead, so Ctrl+C copies it.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, open Settings, then Pages.
3. Under "Build and deployment", choose "Deploy from a branch", pick the branch and `/ (root)`, and save.
4. After a minute the site is live at `https://<your-username>.github.io/<repository>/`.

Every path in the page is relative, so it also works from that sub-folder address.

## What's in the page

- **Terminal (`terminal.js`).** It types a short `whoami` when the page loads, then takes commands: `help`, `about`, `projects`, `skills`, `contact`, `open <name>`, `github`, `linkedin`, `theme`, `clear`, and one `sudo` command. Up and Down go through earlier commands, and Tab completes a command or a project name. The chips under the prompt run the same commands, so on a phone you never need the keyboard. The boot text is in the HTML, so screen readers and visitors without JavaScript get the same facts; the typing is a copy hidden from screen readers.
- **Command palette (`main.js`).** Ctrl+K, or Cmd+K on a Mac, opens a search box that jumps to any section or project. It is a native `<dialog>`, so Esc and focus handling come from the browser.
- **Projects.** On a wide screen with a mouse, the section pins and the five cards move sideways as you scroll. On phones, tablets and with reduced motion they are a row you swipe. Each card has a real screenshot of the live app, saved in `assets/projects/` at 1400 and 700 pixels wide.
- **Motion.** Section entrances, the stats counting up, magnetic buttons, a cursor spotlight, card tilt and a scroll-progress bar. With reduced motion turned on, everything appears at once and nothing moves; the skills marquee becomes a plain list.

All the JavaScript together is about 9 KB compressed, with no libraries.

## Editing the projects

Each project is one `<li class="card">` in `index.html`. The terminal and the palette read the project list from those cards (`data-slug`, `data-live` and the card's heading), so adding or renaming a card updates both. To refresh the screenshots, run `python .taste-skill/restyle/shoot.py` while the server is up. That script lives in a folder git ignores, so copy it somewhere you keep if you want it later.

## Licences

Inter and JetBrains Mono are under the SIL Open Font License; the licence texts are in `assets/fonts/`. The project screenshots are of my own apps.
