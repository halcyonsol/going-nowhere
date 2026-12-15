# Going Nowhere — complete local build
Read this first in future sessions. Specification: docs/project-specification.md.

## Delivered
Static Canvas/ES-module game with fixed-step physics, seeded bounded terrain, jump buffering/coyote time, jump/slide/gaps, capped difficulty, death/restart and once-only banking.
City + Underground with crossfades, four parallax rates, weather, animated protagonist, advertisements and visual anomaly.
Station, shop, four working consumables, four purchasable outfit palettes, previews, persistent stats/settings.
Dealer with contextual skippable typewriter dialogue, fair Web Crypto outcomes, animation lock and save-before-reveal.
Safe voluntary rest: seated pose, frozen distance/hazards/effects, softer audio, bank-and-return.
Adaptive procedural audio, keyboard and touch controls, visibility pause and reduced ambient motion.
Authentic screenshots and actual-play video; README, process, testing, credits and deployment instructions.

## Architecture / persistence
Compact modules in js/. No dependency installation/build. Relative paths and .nojekyll support GitHub Pages.
Original procedural art/audio remain explicitly replaceable placeholder assets, not commissioned artwork.
Low configurable prices support early purchases. Slow effect floors at 180 px/s; 80 px gaps and 1-second slide preserve timing margins.
Refresh discards unfinished earnings; spent consumables remain spent. One-tab localStorage model, player-editable saves.
?debug displays hitboxes. ?capture exposes only a read-only snapshot for browser QA. Normal sessions expose neither.

## Verification
17 automated tests pass, including hazard clearance at starting/capped/boosted/slowed speeds.
Actual Chrome playthrough reached 850 m, banked 31 earned coins, bought/equipped magnet, rested, tested dealer invalid and repeated wagers, and activated magnet; no runtime exceptions.
Final-build Chrome checks: outfit purchase/equip/reload, boost/slow, pause freeze, settings, audio unlock and simulated touch jump passed, no runtime exceptions.
The test scripts temporarily isolate save data and restore it.

## External / artist responsibilities
Published source: https://github.com/halcyonsol/going-nowhere. GitHub Pages uses main / root at https://halcyonsol.github.io/going-nowhere/. Video and local browser tooling are excluded from the repository at the artist’s request.
Actual artist hours and reflections must be supplied by the artist; no 20-hour claim.
Safari/Firefox, physical mobile devices, subjective sound quality and long-term difficulty balance need human acceptance testing.
Optional double jump, multiplier, upgrades, achievements and third biome are deliberately out of scope.

Latest gameplay fix: gap coin trails no longer suggest a jump ending in a pit. Added more ground/slide/jump coins and a concrete k-rail. Explicit high-contrast Play again (R) button verified visually in Chrome and by restart click.

Latest revision: replaced hazard-adjacent rewards entirely with separate safe coin sections (600 px minimum forward clearance, 300 px after a hazard). Added cross-chunk spacing checks across 30 seeds and late-jump landing/re-jump simulations at normal/boost/slow speeds. Softer atmospheric palette, background haze, smooth scaling and coin glow verified visually in Chrome.

Visual direction update: restrained teal/violet neon, NEX credit signage, rooftop antennae/ducts, overhead cables, surveillance cameras/drone and wet pavement reflections. Preserved soft haze, safe coin geometry and readable hazards. Browser preview inspected with no runtime exceptions; renderer syntax check passed.

Reference-directed skyline: original dense pixel city with three cached parallax layers, varied tower silhouettes/roofs, fine illuminated windows, purple atmospheric depth, coral cloud bands and pink neon signage. js/city.js owns the cached background; renderer retains gameplay entities. Real Chrome screenshots inspected with no exceptions; syntax checks passed.
