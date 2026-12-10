# First Light — Personal Portfolio

A responsive personal portfolio for SITE 1101, Principles of Information Systems, Fall 2026, with a restrained space-inspired visual theme.

## Preview

Open `index.html` in a browser, or use the **Live Server** extension in VS Code and choose **Open with Live Server**. The project uses plain HTML, CSS, and JavaScript; no installation or build step is needed.

## Pages and files

- `index.html` — Home and the First Light opening screen
- `about.html` — Mission area and biography placeholders
- `projects.html` — Project cards ready for your content
- `css/style.css` — Shared responsive styles
- `js/main.js` — Responsive navigation, reusable astronaut SVG, and portrait setting
- `assets/images/` — Add your images here when ready
- `assets/videos/` — Add your videos here when ready

## Personalize

Search the project for `EDIT HERE` to find the content to replace. Replace bracketed placeholders such as `[My name]`, `[My introduction]`, `[Project title]`, and `[My project description]` with your own writing. The portrait setting in `js/main.js` is intentionally empty. When ready, place a portrait in `assets/images/` and set `PORTRAIT_SRC` to its path (for example, `assets/images/profile.jpg`). The astronaut visor uses an upright, cropped copy of that image; its crop can be adjusted at the marked SVG image dimensions in the same file. The Home page also shows the same image as an ordinary profile portrait.

The custom astronaut and placeholder artwork are drawn in code, so the pages work without personal media files. If the portrait is missing, a star reflection stays visible in the visor and the Home profile frame shows its placeholder. The GitHub icon in each footer is intentionally inactive until you provide the repository URL.
