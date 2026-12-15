# GOING NOWHERE — Master Project Specification

## Objective

Build a polished, original 2D endless platformer and interactive digital artwork titled **Going Nowhere**.

The project is a university-level creative coding final intended to demonstrate artistic intention, technical ambition, visual polish, and meaningful interaction.

Develop an actual working browser game, not a mockup. It must be compatible with GitHub Pages.

## Development Efficiency

Optimize development for limited Codex usage.

- Inspect the existing workspace before creating files.
- Use existing working code rather than unnecessarily rewriting it.
- Implement features in cohesive batches.
- Avoid excessive planning, explanations, abstractions, and dependencies.
- Read only files relevant to the current task.
- Do not repeatedly scan the entire repository.
- Resolve straightforward technical decisions independently.
- Prioritize working functionality over architectural perfection.
- Use targeted tests after meaningful changes.
- Do not implement speculative features before essential systems are stable.
- Maintain a concise PROJECT_STATUS.md containing completed features, architectural decisions, known issues, and remaining priorities.
- Read PROJECT_STATUS.md at the beginning of future sessions to recover context efficiently.
- Update documentation incrementally without duplicating information.

Begin implementation immediately after establishing a brief plan. Do not stop after providing a proposal.

## 1. Artistic Concept

**Going Nowhere — How far can you go without getting anywhere?**

The game explores repetition, consumerism, productivity culture, chance, and the illusion of progress.

The protagonist continuously runs, collects wealth, purchases possessions, improves their abilities, and attempts to travel further. However, the protagonist remains horizontally stationary while the world moves around them.

There is no final destination.

Connect mechanics to artistic meaning:

- Running: continuous productivity.
- Stationary protagonist: illusion of progress.
- Coins: quantification of effort.
- Power-ups: purchasing temporary relief.
- Cosmetics: identity through consumption.
- Gambling: exchanging earned progress for uncertainty.
- Increasing difficulty: growing expectations.
- Death: returning to the same cycle.
- Resting: temporarily existing outside systems of measurement.

Communicate these themes subtly through mechanics, atmosphere, environmental details, and NPC dialogue. The game must remain enjoyable without requiring players to understand its underlying commentary.

## 2. Technical Stack

Use vanilla HTML, CSS, JavaScript ES modules, HTML5 Canvas, Web Audio API, and localStorage.

Requirements:

- Static GitHub Pages compatibility.
- No backend, accounts, API keys, or unnecessary frameworks.
- Relative asset paths.
- Responsive 16:9 gameplay canvas.
- Keyboard and mobile touch controls.
- Frame-rate-independent physics.
- requestAnimationFrame rendering.
- Bounded memory usage during endless gameplay.
- Persistent progression across browser sessions.
- Automatic pause when the browser becomes inactive.

Keep the architecture modular but compact. Separate gameplay, rendering, world generation, economy, audio, saves, and interfaces where useful. Avoid unnecessary individual files for trivial functions.

## 3. Visual Direction

Combine the accessible gameplay and progression of Subway Surfers with the eccentric characters and interactive storytelling of Undertale.

Use The Last Night and Eastward as additional references for atmospheric environments.

Create an original semi-realistic cinematic pixel-art aesthetic:

- Nostalgic, mysterious, melancholic, slightly surreal.
- Detailed urban environments.
- Layered parallax scenery.
- Atmospheric lighting, rain, fog, and particles.
- Restrained neon accents.
- Expressive character animations.
- Minimal, cohesive interface design.

Base palette:

- Midnight: #15191F
- Concrete: #2B333D
- Cold Steel: #566B78
- Old Brass: #C6AB75
- Faded Red: #A85E59
- Bone White: #DED9CD

Use original procedural Canvas graphics, SVG artwork, or sprite sheets. Make assets easy to replace with custom artwork.

Avoid generic cartoon graphics, emoji-based sprites, excessive gradients, and dashboard-like interfaces.

Do not copy copyrighted game assets.

## 4. Core Gameplay

Create an endless side-scrolling platformer.

The protagonist automatically runs near the horizontal center of the screen while terrain and environments move from right to left.

Controls:

- Space/W/Up Arrow: Jump.
- S/Down Arrow: Slide.
- E: Activate equipped power-up or interact.
- Escape: Pause.
- R: Restart after death.

Implement responsive gravity, jumping, sliding, grounded detection, collision detection, coyote time, and jump buffering.

The player must survive obstacles, navigate gaps, and collect coins.

Generate the world using reusable procedural chunks and validated obstacle patterns. Ensure obstacles remain avoidable at current movement speeds. Increase difficulty gradually and cap maximum speed.

Recycle or remove off-screen entities.

Death ends the run, banks earned coins exactly once, and presents the player's distance, earnings, personal best, restart option, and return to the hub.

## 5. Character and Environments

Create an original small humanoid protagonist wearing an oversized jacket, loose trousers, boots, and a scarf.

Implement running, jumping, falling, sliding, resting, and death animations. Cosmetics must not affect hitboxes.

Create two visually distinct initial environments:

**The City:** Rainy streets, abandoned buildings, advertisements, cold lighting, distant architecture.

**The Underground:** Subway tunnels, industrial machinery, pipes, overhead lights, railway infrastructure.

Stretch environment:

**The Elsewhere:** Surreal versions of familiar locations containing repeating buildings, unusual colors, and impossible architecture.

Use at least four parallax layers and smooth environment transitions.

Introduce subtle procedural visual anomalies and fictional advertisements that evolve with distance:

- PROGRESS IS MANDATORY.
- REST IS LOST REVENUE.
- YOU ARE ALMOST THERE.
- EARN MORE. BECOME MORE.
- PLEASE CONTINUE.

Visual anomalies must not interfere with fair gameplay.

## 6. Economy and Progression

Collectible coins are earned during runs and transferred to a persistent balance when a run ends.

Implement:

- Current run earnings.
- Persistent balance.
- Lifetime statistics.
- Personal best distance.
- Inventory.
- Owned and equipped cosmetics.

Centralize economy transactions. Validate all amounts and prevent negative balances, duplicate rewards, and duplicate purchases.

Use a versioned localStorage save structure. Handle missing, corrupted, and unavailable storage gracefully.

Document that saves are browser-specific and editable by the player. No secure online economy is required.

## 7. The Station

Create a recurring central hub resembling an abandoned railway station.

The hub should feel quiet, familiar, and atmospheric.

Include access to:

- Begin Journey.
- Shop.
- Wardrobe.
- Dealer's Room.
- Statistics.
- Settings.
- About.

Use an illustrated interactive scene rather than building a separate walkable environment.

Include environmental animation, ambient sound, and restrained visual transitions.

## 8. Shop, Power-Ups, and Cosmetics

Create a functional shop using earned coins.

Players can purchase consumable power-ups and permanently unlock cosmetics. Allow one equipped consumable per run.

Initial power-ups:

| Item | Effect | Price |
|---|---|---:|
| Coin Magnet | Attract nearby coins for 15 seconds | 100 |
| Speed Boost | Increase speed and protect against ordinary obstacles for 8 seconds | 150 |
| Second Chance | Automatically survive one ordinary fatal collision | 200 |
| Time Distortion | Slow environmental movement for 10 seconds | 150 |
| Double Jump | Enable an additional midair jump for 20 seconds | 125 |
| Coin Multiplier | Double collected coins for 15 seconds | 200 |

Prioritize the first four. Add remaining items after the core game is stable.

Ensure power-ups cannot create unavoidable terrain or permanent unintended effects. Consume items only when activated. Display active durations in the HUD.

Implement at least four purchasable cosmetic variations, such as jackets, masks, scarves, color palettes, and particle trails.

Include cosmetic previews and persistent equipment selection.

Treat prices and durations as configurable balancing values.

## 9. The Dealer

Create a distinctive NPC who operates an optional virtual coin-flipping minigame inside the shop.

Present the dealer sitting behind a worn wooden table beneath a dim overhead light. Include original character artwork, idle animation, animated hands, a visible coin, and dialogue.

The player can:

- View their balance.
- Type a positive integer wager.
- Choose heads or tails.
- Confirm the wager.
- Watch the dealer physically animate a coin flip.
- Receive the result and leave or play again.

Use Web Crypto API randomness with equal 50/50 odds.

Winning adds the wager amount to the balance; losing subtracts it.

Validate wagers, prevent duplicate transactions, lock controls during animation, and persist the resolved transaction before revealing the result.

Display odds and payouts clearly.

Use fictional earned coins only. No real money, purchases of wagerable currency, withdrawals, manipulated odds, or pressure to continue gambling.

Create contextual dialogue based on visits, personal records, and interaction outcomes.

Examples:

"Everyone ends up here eventually."

"Two sides. Neither cares about you."

"How inconvenient. Congratulations."

"The coin owes you nothing."

"Further than before. And yet, here you are."

"Do you remember where you were going?"

Use skippable typewriter dialogue and persistent encounter history.

## 10. Rest Stops

Occasionally generate safe rest areas containing a bench, streetlight, or quiet railway platform.

Allow the player to continue, sit and rest, or return to The Station.

While resting:

- Stop environmental movement.
- Pause hazards, distance accumulation, and power-up timers.
- Animate the protagonist resting.
- Reduce musical intensity.
- Emphasize environmental ambience.

Resting provides no numerical reward or penalty. Players can remain indefinitely.

This feature is conceptually essential: it introduces an alternative to the game's constant demand for progress.

## 11. Audio

Implement a reusable audio manager with separate music, ambience, and sound-effect volume controls.

Include original or procedural placeholder sounds for movement, coins, collisions, power-ups, UI interactions, and dealer interactions.

Implement adaptive audio:

- Musical intensity increases with gameplay progression.
- Environments introduce distinct textures.
- Resting removes rhythmic layers and emphasizes ambience.
- Transitions use smooth gain changes.

Support replacing placeholder audio with original DAW-produced music and synchronized stems.

Respect browser autoplay restrictions.

## 12. Interface

Create cohesive, functional screens:

- Title screen.
- The Station.
- Gameplay HUD.
- Pause and game-over screens.
- Shop and wardrobe.
- Dealer's Room.
- Statistics.
- Settings.
- About.

Display the title:

GOING NOWHERE

How far can you go without getting anywhere?

Keep gameplay HUD minimal: distance, run coins, equipped item, active duration, and pause.

Include keyboard-accessible menus, readable text, volume settings, reduced motion, and confirmed progress reset.

Do not include nonfunctional buttons or present unfinished features as implemented.

## 13. Artist Statement

Include the following preliminary statement in the About screen and README. Revise it to reflect the final implementation.

Going Nowhere is an interactive browser-based artwork exploring repetition, consumption, productivity, and the pursuit of fulfillment. I wanted to create an experience that initially appears to be a conventional endless platformer but gradually reveals a more contradictory and introspective nature.

The player continuously runs, collects coins, purchases possessions, and attempts to travel further. Despite their apparent progress, the character remains horizontally stationary while the world moves around them. This reflects my interest in how achievement is often measured through productivity and accumulation rather than personal fulfillment.

Inspired by the progression systems of Subway Surfers, the character-driven interactions of Undertale, and atmospheric digital environments, the project uses procedural generation, persistent data, interactive sound, and player decisions to communicate its themes.

The dealer introduces uncertainty by allowing players to exchange earned progress for chance. In contrast, resting offers an opportunity to exist outside the game's systems of measurement.

Ultimately, the experience asks whether constantly moving, accumulating, and improving necessarily means we are getting somewhere.

## 14. Grading Requirements

Target the following 170-point rubric:

**Concept and Intent — 40 points**
- Thoughtful artist statement.
- Original artistic concept communicated through interaction.

**Technical Execution — 60 points**
- Stable, organized, responsive implementation.
- Ambitious interconnected systems.
- Evidence of independent learning and meaningful development.

**Visual and Interaction Design — 40 points**
- Cohesive aesthetic.
- Polished animations, environments, interfaces, and interactions.

**Documentation — 30 points**
- Authentic process and final screenshots.
- Clean gameplay demonstration video.
- Complete README and GitHub documentation.

Prioritize cohesive artistic and technical execution rather than maximizing feature count.

## 15. Development Order

Implement in this sequence:

1. Playable endless runner: physics, obstacles, coins, death, restart.
2. Original visual identity: character animation, two environments, parallax, atmosphere.
3. Persistent progression: saves, station, shop, power-ups, cosmetics.
4. Dealer: artwork, dialogue, animation, fair coin flipping.
5. Artistic refinement: environmental storytelling, anomalies, rest stops, adaptive audio.
6. Testing, balancing, documentation, and deployment preparation.

Each phase must leave the game in a functional state.

Continue through essential phases without requesting unnecessary confirmation.

If time or usage becomes limited, preserve the core game, dealer, two environments, meaningful rest interaction, and visual polish before adding optional features.

## 16. Testing and Documentation

Test critical behavior:

- Jumping, sliding, collisions, and obstacle reachability.
- Extended procedural generation and object cleanup.
- Purchases, coin banking, inventory, and save persistence.
- Dealer wager validation, duplicate clicks, winning and losing outcomes.
- Power-up activation and expiration.
- Screen transitions, resizing, keyboard and touch input.

Use lightweight automated tests for economy, save validation, and procedural generation where practical.

Maintain:

- README.md — overview, artist statement, controls, features, setup, architecture, deployment, credits, limitations.
- PROJECT_STATUS.md — concise current development state and next priorities.
- docs/PROCESS.md — design decisions, actual development log, experiments, testing, and rubric evidence.
- docs/VIDEO_PLAN.md — gameplay demonstration shot list.
- docs/screenshots/ — authentic process and final screenshots.

Include a documentation checklist covering the 20-hour development expectation, actual contributions, still images, and video capture.

Never fabricate development hours, screenshots, test results, video footage, or deployment status.

Prepare a 90–120 second demonstration showing gameplay, environment transitions, power-ups, the shop, dealer, and resting.

Ensure GitHub Pages compatibility, relative paths, case-sensitive asset references, and no production localhost dependencies.

## Final Instruction

Build the actual game in the existing workspace.

Prioritize responsive gameplay, cohesive visual design, and the central artistic concept. Use sensible defaults and avoid spending limited usage on unnecessary explanations or speculative features.

Maintain a working project throughout development.

At the end of each implementation batch, provide only a concise summary of changes, actual test results, remaining issues, and the next highest-priority task.

The finished experience should feel like an intentionally designed independent digital artwork, not a generic coding assignment.

**How far can you go without getting anywhere?**