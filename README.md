# First Light — Personal Portfolio

A responsive personal portfolio for SITE 1101, Principles of Information Systems, Fall 2026, with a restrained space-inspired visual theme.

## Preview

Open `index.html` in a browser, or use the **Live Server** extension in VS Code and choose **Open with Live Server**. The project uses plain HTML, CSS, and JavaScript; no installation or build step is needed.

## Pages and files

- `index.html` — Home and the First Light opening screen
- `about.html` — Readable biography with editable background, education, qualifications, future goal, and planet records
- `projects.html` — Mission Archive with independent Project 1, Hour of Code, and Robotics sections
- `css/style.css` — Shared responsive styles
- `js/main.js` — Responsive navigation, reusable astronaut SVG, and portrait setting
- `assets/images/` — Add your images here when ready
- `assets/videos/` — Add your videos here when ready

## Play the optional solar-system game

From Home, **Wake the ship** opens the game in an immersive, full-viewport presentation. On About, **Enter full screen** is available above the game; **Exit full screen** appears at the ship when you want to leave the game view. The game can also be opened directly with `about.html?start=1`. Starting or resuming play enters full screen, and returning from the biography restores the game without scrolling the page. The detailed spacecraft, cartoon-style astronaut, animated solar system, and planet-specific information screens are drawn locally with CSS and SVG. Select a planet to fly and dock, then choose **Release astronaut** in the separate stage control (or the docking description). The astronaut emerges from the ship and glides to the planet post before its activity opens; the post is marked in the solar system during exploration. The control is positioned in a stage corner and is emphasized when available. Planet information views show a full-width illustrated horizon. Closing a completed planet post returns the astronaut to the ship. Drag the smaller astronaut with a mouse or finger, or move with **W**, **A**, **S**, **D** or the arrow keys; on regular exploration, movement stays inside a local area around the active planet. During the Genesis asteroid run, movement spans the field but stays within the stage. Press **E** or use **Interact** to enter the planet activity even after dragging, and press **Escape** to return to the ship. Touch-friendly movement and action buttons are available below the solar system. The game follows the device's reduced-motion preference.

### Biography database

The biography on `about.html` starts locked with the message **Collect the information from planet exploration to unlock the database**. Choose **Start exploration** from the locked screen to open the immersive game, or complete the post on each of the four planets to unlock the database and add the Genesis story, Technos skills, and Forge Prime contact record to the readable biography. Beacon project details stay on the Projects page instead of being duplicated here. **Unlock database without playing** opens the same editable placeholders and non-project planet records without completing the game. The unlock persists on this device; **Reset progress** locks it again.

Visit planets in any order; each counts once. When browser storage is available, **Resume journey** restores your progress and **Reset progress** clears it. If storage is blocked, play continues for the current visit and the page displays a notice. **Skip to full light** reveals every destination without changing your visited progress. The biography remains ordinary readable page content below the game and does not require playing.

### Complete the journey

Finish the actual encounter and post on each world, in any order: Genesis, Technos, Forge Prime, and Beacon. Visiting a planet or using **Skip to full light** does not count as completion. Once all four planet posts are activated, a **Complete Beacon transmission** button appears in the final post (and remains available after refresh). The ending sends Beacon's last signal, pulls back to the system as golden light sweeps across its orbits, then reveals the astronaut with sunrise reflected on the visor edge. Its future-goal text is drawn from the editable **A future goal** slot in the biography. The ending links to all three Mission Archive entries. Choose **Explore the illuminated system** to fly between the lit worlds, or **Replay journey** to reset planet discoveries and start again. The star-lit state and completed ending survive refresh.

### Genesis asteroid run

After docking at Genesis, choose **Enter asteroid field**. Asteroids fall close to the astronaut's current lane, with a small spread and drift to keep dodging possible. They arrive about every 0.7 seconds (every 1.05 seconds with reduced motion enabled). Drag with a mouse or finger, or use the arrow keys, **W/A/S/D**, or touch controls to evade them. The flight lasts 20 seconds; the astronaut has twelve hull points, and a collision uses one. If the hull runs out, retry the flight. The **Interact** control pauses the run. After 20 seconds, the astronaut lands, approaches and activates a locally illustrated Genesis post, and waits while its information loads. The editable post then appears as a cyan hologram over the planet and smoothly expands into the full-screen reading view. Reduced-motion mode shortens the sequence and removes its projection effects.

The Genesis post has editable **My bio**, **My background**, and **What I do** slots in the `genesis-post-template` in `about.html`. Replace the bracketed placeholders there; this post is also available again after landing.

### Technos skill constellations

After docking at Technos, release the astronaut and choose **Restore the constellations** (or press **E**). Only the current constellation appears; connect its numbered stars in order by dragging between them, tapping/clicking them in sequence, or focusing each star and pressing **Enter** or **Space**. Each completed shape lights up and reveals its editable skill name and description beside the constellation. The **Next constellation** button appears after the reveal; after the third skill it becomes **Activate skill archive**, beginning the shared hologram-to-full-screen reveal. Use **Retry this shape** to restart the current constellation and **Escape** or **Pause challenge** to leave; completed constellations are saved and can be revisited. The sequence also works with reduced motion and can be skipped without changing visited-world progress.

The three practice labels and editable post copy are in the `technos-post-template` in `about.html`. Change each skill's `<h4>` label and placeholder description there. The constellation examples are generic practice content, not claims about personal skills.

### Beacon project match

After docking at Beacon, release the astronaut and choose **Match project cards** (or press **E**). Flip two cards to find each of the three space-themed pairs. Every match opens a project preview with an illustrated screenshot slot, short-description slot, and a link to its Mission Archive section. The preview's **Continue matching** button starts the next pair; after the third, it activates the shared hologram-to-full-screen post. Matched pairs are saved and can be reopened while the challenge is in progress. The cards and post are keyboard-accessible, and reduced-motion settings shorten the flip and post animations.

Edit the three Beacon project cards in the `beacon-post-template` in `about.html`: each has its own screenshot placeholder, title, short description, full description, role, challenges, result, reflection, skills, credits, and link to `project-1`, `hour-of-code`, or `robotics`. The same template supplies the card-match previews and the final post, so editing its slots updates both. These are temporary slots; no project details or images are invented.

### Forge Prime contact code

After docking at Forge Prime, release the astronaut and interact with the signal post. The astronaut lands and approaches the illustrated relay before its code hologram opens. Solve both transmissions to unlock the contact post: rotate the radio dial to **95.5 MHz**, and enter the two missing letters in the scrambled message. The word option gives five attempts with Wordle-style letter feedback. Each solved route is saved separately, the remaining route opens next, and the contact post stays locked until both are decoded. The encounter stays silent, supports keyboard and touch, and saves completed progress for revisits.

Replace the contact placeholders in the `forge-post-template` in `about.html`. The email, preferred contact method, and optional profile link are intentionally blank until you add your own details.

## Personalize

Search the project for `EDIT HERE` to find the content to replace. Replace remaining bracketed placeholders in the biography and each Mission Archive entry with your own writing and media. Each project has its own fields for description, role, challenges, result, reflection, skills, credits, cover photo and caption, two additional photos and captions, two video slots with captions, and optional links. The portrait setting in `js/main.js` points to `assets/images/profile.jpg`; replace that file or update `PORTRAIT_SRC` to use another image. The astronaut visor uses an upright, cropped copy of the image; its crop can be adjusted at the marked SVG image dimensions in the same file. The Home page shows the same image as an ordinary profile portrait, while the About profile frame zooms into the astronaut’s head and upper body.

The custom astronaut and placeholder artwork are drawn in code, so the pages work without personal media files. If the portrait is missing, a star reflection stays visible in the visor and the Home profile frame shows its placeholder. The GitHub profile links use the supplied username, and the repository icon in each footer links to this website’s repository.
