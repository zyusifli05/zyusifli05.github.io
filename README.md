# First Light — Personal Portfolio

A responsive personal portfolio for SITE 1101, Principles of Information Systems, Fall 2026, with a restrained space-inspired visual theme. Non-game content uses subtle scroll-up reveals; these are skipped when reduced motion is preferred.

## Preview

Open `index.html` in a browser, or use the **Live Server** extension in VS Code and choose **Open with Live Server**. The project uses plain HTML, CSS, and JavaScript; no installation or build step is needed.

## Pages and files

- `index.html` — Home and the First Light opening screen
- `about.html` — Readable biography with an education timeline, grouped qualifications, future goal, and planet records
- `projects.html` — Mission Archive with Construction of Logic Gates, Hour of AI, and Robotics
- `css/style.css` — Shared responsive styles
- `js/main.js` — Responsive navigation, reusable astronaut SVG, and portrait setting
- `assets/images/` — Portrait plus local thumbnails for the three linked project videos
- `assets/videos/` — Add your videos here when ready

## Play the optional solar-system game

From Home, **Wake the ship** opens the game in an immersive, full-viewport presentation. On About, **Enter full screen** is available above the game; **Exit full screen** appears at the ship when you want to leave the game view. The game can also be opened directly with `about.html?start=1`. Starting or resuming play enters full screen, and returning from the biography restores the game without scrolling the page. The detailed spacecraft, cartoon-style astronaut, animated solar system, and planet-specific information screens are drawn locally with CSS and SVG. Select a planet to fly and dock, then choose **Release astronaut** in the separate stage control (or the docking description). The astronaut emerges from the ship and glides to the planet post before its activity opens; the post is marked in the solar system during exploration. The control is positioned in a stage corner and is emphasized when available. Planet information views show a full-width illustrated horizon. Closing a completed planet post returns the astronaut to the ship. Drag the smaller astronaut with a mouse or finger, or move with **W**, **A**, **S**, **D** or the arrow keys; on regular exploration, movement stays inside a local area around the active planet. During the Genesis asteroid run, movement spans the field but stays within the stage. Press **E** or use **Interact** to enter the planet activity even after dragging, and press **Escape** to return to the ship. Touch-friendly movement and action buttons are available below the solar system. The game follows the device's reduced-motion preference.

### Biography database

The biography on `about.html` starts locked with the message **Collect the information from planet exploration to unlock the database**. Choose **Start exploration** from the locked screen to open the immersive game, or complete the post on each of the four planets to unlock the database and add the Genesis story, Technos skills, and Forge Prime contact record to the readable biography. Project writeups appear in the Mission Archive and are mirrored in Beacon's in-game cards and post. **Unlock database without playing** reveals the supplied biography and planet records without requiring the game. The unlock persists on this device; **Reset progress** locks it again.

Visit planets in any order; each counts once. When browser storage is available, **Resume journey** restores your progress and **Reset progress** clears it. If storage is blocked, play continues for the current visit and the page displays a notice. **Skip to full light** reveals every destination without changing your visited progress. The biography remains ordinary readable page content below the game and does not require playing.

### Complete the journey

Finish the actual encounter and post on each world, in any order: Genesis, Technos, Forge Prime, and Beacon. Visiting a planet or using **Skip to full light** does not count as completion. Once all four planet posts are activated, a **Complete Beacon transmission** button appears in the final post (and remains available after refresh). The ending sends Beacon's last signal, pulls back to the system as golden light sweeps across its orbits, then reveals the astronaut with sunrise reflected on the visor edge. Its future-goal text is drawn from the editable **A future goal** slot in the biography. The ending links to all three Mission Archive entries. Choose **Explore the illuminated system** to fly between the lit worlds, or **Replay journey** to reset planet discoveries and start again. The star-lit state and completed ending survive refresh.

### Genesis asteroid run

After docking at Genesis, choose **Enter asteroid field**. Asteroids fall close to the astronaut's current lane, with a small spread and drift to keep dodging possible. They arrive about every 0.7 seconds (every 1.05 seconds with reduced motion enabled). Drag with a mouse or finger, or use the arrow keys, **W/A/S/D**, or touch controls to evade them. The flight lasts 20 seconds; the astronaut has twelve hull points, and a collision uses one. If the hull runs out, retry the flight. The **Interact** control pauses the run. After 20 seconds, the astronaut lands, approaches and activates a locally illustrated Genesis post, and waits while its information loads. The editable post then appears as a cyan hologram over the planet and smoothly expands into the full-screen reading view. Reduced-motion mode shortens the sequence and removes its projection effects.

The Genesis post shares the SITE 1101 course, engineering studies, and space-science interests already supplied for the portfolio. It is also available again after landing.

### Technos skill constellations

After docking at Technos, release the astronaut and choose **Restore the constellations** (or press **E**). Only the current constellation appears; connect its numbered stars in order by dragging between them, tapping/clicking them in sequence, or focusing each star and pressing **Enter** or **Space**. Each completed shape lights up and reveals its editable skill name and description beside the constellation. The **Next constellation** button appears after the reveal; after the third skill it becomes **Activate skill archive**, beginning the shared hologram-to-full-screen reveal. Use **Retry this shape** to restart the current constellation and **Escape** or **Pause challenge** to leave; completed constellations are saved and can be revisited. The sequence also works with reduced motion and can be skipped without changing visited-world progress.

The three constellation labels and descriptions are in the `technos-post-template` in `about.html` and can be edited there. They summarize the project experience supplied for this portfolio.

### Beacon project match

After docking at Beacon, release the astronaut and choose **Match project cards** (or press **E**). Flip two cards to find each of the three space-themed pairs. Every match opens a project preview with its video thumbnail, short description, and a link to its Mission Archive section. The preview's **Continue matching** button starts the next pair without shifting the page; after the third, it activates the shared hologram-to-full-screen post. Matched pairs are saved and can be reopened while the challenge is in progress. The cards and post are keyboard-accessible, and reduced-motion settings shorten the flip and post animations.

The three Beacon project cards in the `beacon-post-template` in `about.html` use the same local video thumbnails and YouTube links as the Mission Archive. Each has a title, short description, full description, role, challenges, result, reflection, skills, and a link to its `projects.html` entry. The template supplies both the card-match previews and the final post.

### Forge Prime contact code

After docking at Forge Prime, release the astronaut and interact with the signal post. The astronaut lands and approaches the illustrated relay before its code hologram opens. Solve both transmissions to unlock the contact post: rotate the radio dial to **95.5 MHz**, and enter the two missing letters in the scrambled message. The word option gives five attempts with Wordle-style letter feedback. Each solved route is saved separately, the remaining route opens next, and the contact post stays locked until both are decoded. The encounter stays silent, supports keyboard and touch, and saves completed progress for revisits.

The `forge-post-template` in `about.html` contains the contact details and additional link you supplied; edit those values there if they change.

## Personalize

Search the project for `EDIT HERE` to find editable content. The Education timeline and grouped qualification lists are in `about.html`. Each project includes its description, role, challenges, result, reflection, and skills; its supplied YouTube thumbnail links to the video. The Home profile photo is set by `PORTRAIT_SRC` in `js/main.js` and defaults to `assets/images/profile.jpg`. The astronaut visor uses its own photo, set by `ASTRONAUT_PORTRAIT_SRC` and defaulting to `assets/images/astronaut-portrait.jpeg`; it is not used as the Home profile photo. Adjust the visor crop at the marked SVG image dimensions in the same file. The About profile frame zooms into the astronaut’s head and upper body.

The custom astronaut is drawn in code. If the portrait is missing, a star reflection stays visible in the visor and the Home profile frame shows its fallback. The GitHub profile links use the supplied username, and the repository icon in each footer links to this website’s repository.
