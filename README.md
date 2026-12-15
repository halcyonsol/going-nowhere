# GOING NOWHERE
*How far can you go without getting anywhere?*

A static browser artwork about productivity, accumulation, and repetition. Your character runs in place while a procedural city moves around them. The Station sells temporary relief; a dealer exchanges effort for uncertainty; a bench asks nothing.

**Status:** complete local playable build, ready for GitHub Pages. Includes authentic screenshots. [Play online](https://halcyonsol.github.io/going-nowhere/) · [Source repository](https://github.com/halcyonsol/going-nowhere). Procedural graphics and audio are original, replaceable placeholder assets. No claimed artist hours or grade.

## Artist statement — supplied preliminary draft
Going Nowhere is an interactive browser-based artwork exploring repetition, consumption, productivity, and the pursuit of fulfillment. I wanted to create an experience that initially appears to be a conventional endless platformer but gradually reveals a more contradictory and introspective nature.

The player continuously runs, collects coins, purchases possessions, and attempts to travel further. Despite their apparent progress, the character remains horizontally stationary while the world moves around them. This reflects my interest in how achievement is often measured through productivity and accumulation rather than personal fulfillment.

Inspired by the progression systems of Subway Surfers, the character-driven interactions of Undertale, and atmospheric digital environments, the project uses procedural generation, persistent data, interactive sound, and player decisions to communicate its themes.

The dealer introduces uncertainty by allowing players to exchange earned progress for chance. In contrast, resting offers an opportunity to exist outside the game's systems of measurement.

Ultimately, the experience asks whether constantly moving, accumulating, and improving necessarily means we are getting somewhere.

## Play locally
Run from this directory:
```sh
python3 -m http.server 4173
```
Open http://localhost:4173. ES modules require HTTP rather than opening index.html directly. No installation or build is needed. Enable sound with the top-right button.

- Space, W, Up: jump; release early for a lower jump.
- S, Down: timed slide.
- E: activate equipped power-up. Second Chance triggers automatically.
- Escape: pause/resume or close a menu.
- R: restart after death.
- Touch: Jump, Slide, Use buttons. Rest and pause use HTML buttons.

## Systems
Seeded obstacle templates supply crates, low pipes, gaps and coin arcs. Speed grows from 220 to 360 pixels/second. A boost reaches 432. Time Distortion has a 180-pixel/second floor to preserve comfortable gap clearance. Templates are at least 650 pixels apart; gaps are 80 pixels wide. A 120 Hz simulation includes jump buffering, coyote time, forgiving hitboxes and variable jump height. Objects are pruned behind the camera.

The City gradually becomes the Underground after 540 m; the cycle repeats. Parallax architecture, rain, advertisements and a recurring departure board establish the atmosphere. Optional rest windows begin at 250 m, then recur every 300 m. Rest freezes physics, distance and effect timers indefinitely. Return to the Station banks your run.

Shop: magnet (15 s), boost (8 s), automatic Second Chance, time distortion (10 s). Consumables are spent only when used. One slot; no stacking. Boost breaks ordinary hazards; gaps stay dangerous. Four additional outfit palettes have no physics effect.

Dealer: fictional coins, unbiased Web Crypto bit, 50% per side. Wagers resolve and save before a locked 1.5-second animation. A win adds the wager; a loss subtracts it. No rewards for wagering frequency.

## Persistence
Versioned localStorage validates known fields. Unsupported versions reset to defaults; a migration is not needed for this initial schema. Missing/corrupt/unavailable storage falls back to an in-memory session. Shop and dealer operations save immediately. Death or leaving through rest banks run earnings once; refresh/abandon discards an unfinished run. Consumed items remain spent. Use one tab: concurrent tabs are not synchronized. Saves are editable by the player, with no secure online economy. Storage is browser/device/origin specific; clearing it removes progress.

## Architecture and assets
- js/world.js: fixed-step physics, seeded generator, collision.
- js/renderer.js: original procedural Canvas scenes, character animation and palettes.
- js/save.js: schema validation and centralized economy.
- js/audio.js: Web Audio drone, filtered noise ambience and event tones.
- js/main.js: input, single animation loop, accessible HTML menus and state transitions.
- js/data.js: tunable items, cosmetics and condensed statement.

Adaptive audio smoothly changes drone gain between running and resting. Rhythmic tones begin after 100 m and change pitch underground. Music, ambience and effects have independent controls. Audio starts only after an explicit click.

Replace character drawing in renderer.js with licensed sprite frames while retaining the existing fixed gameplay hitboxes. Replace scene drawing independently from generation. For authored music, connect looped AudioBufferSourceNodes to the music/ambient gains in audio.js and preserve the unlock and gain-transition behavior. System fonts only: Courier New, Impact/Arial Narrow and Georgia fallbacks; no downloaded fonts or third-party assets.

Creative references: Subway Surfers, Undertale, The Last Night, Eastward and Dead Cells, as specified by the artist. No assets from those works are included. Implementation is AI assisted.

## Verification
```sh
npm test
```
All 14 tests pass. Chrome end-to-end checks cover gameplay, banked earnings, shop, saved outfits, dealer locking, rest, powers, audio unlock and touch input. Node's built-in test runner needs no packages. Add ?debug to the local URL for obstacle outlines and object counts. See [testing log](docs/testing-log.md) for executed checks and remaining manual work.

## GitHub Pages
Create a repository and upload these files with index.html at its root. In Settings → Pages, choose Deploy from a branch, main, /(root), and save. Open the resulting Pages URL and verify gameplay, saves, audio unlock and subdirectory asset loading. All production resources use relative paths. No backend, secrets or build workflow is required. Add the verified live link here after publishing.

## Presentation and process
[Design](docs/design-document.md) · [development log](docs/development-log.md) · [rubric checklist](docs/rubric-checklist.md) · [video shot list](docs/video-shot-list.md) · [asset credits](docs/asset-credits.md).

Authentic screenshots from the running game are included below. Video is omitted from this release at the artist’s request.

## Known limitations
This is a procedural development art pass, not a finished custom sprite set. Human balance review and Safari/Firefox/physical-device compatibility remain unverified; Chrome automated play and simulated touch checks passed. Mobile uses a letterboxed gameplay viewport to preserve visibility. No permanent upgrades, achievements, moving platforms or third biome. Character animations are simple procedural poses rather than full authored animation sets. A distance-triggered distant-layer reversal provides a subtle visual anomaly. Screen shake is not implemented. Tab hiding pauses gameplay; suspended browser audio behavior still needs device testing. Large lifetime totals and multiple concurrent tabs are outside the supported economy model.

![Actual title screen](docs/screenshots/final/01-title.png)

[Current project status](PROJECT_STATUS.md) · [Process and evidence](docs/PROCESS.md) · [Video plan](docs/VIDEO_PLAN.md)

![City gameplay](docs/screenshots/final/02-city.png)

![Underground gameplay](docs/screenshots/final/03-underground.png)

![The Station](docs/screenshots/final/04-station.png)

![General shop](docs/screenshots/final/05-shop.png)

![The dealer](docs/screenshots/final/06-dealer.png)

![A moment of rest](docs/screenshots/final/09-rest.png)
