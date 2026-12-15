# Testing log
2026-12-15: npm test — 7 tests passed, 0 failed. Covers save defaults/corruption/unavailable storage, round-trip data, shop ownership and inventory, once-only banking, controlled dealer outcomes and invalid wagers, seeded bounded generation over 1,000,000 pixels, basic jump/landing physics. node --check passed for main.js and renderer.js.

These tests do not prove subjective fairness or comprehensive browser compatibility. The initial npm test before tests existed reported zero tests; that was not treated as verification.

Manual checklist (pending unless recorded below):
- Consecutive runs, early jump release, slide under pipe, gap deaths.
- Every power-up including boost ending near a gap; immunity expiry.
- Rest indefinitely, resume, bank once.
- Dealer rapid clicks and refresh during animation.
- Purchases, outfits and reload.
- Keyboard focus, touch at portrait and landscape sizes.
- Hidden-tab pause and independent audio controls.
- Chrome, Safari and Firefox, long runs and performance.

Efficiency refinement, 2026-12-15: 10 tests passed, 0 failed. Added effect expiration/collision rescue, pipe sliding/gap death, and grounded safe-rest checks. JavaScript syntax checks passed. Repeated real Chrome smoke check after changes: title/Station/shop/dealer and pause navigation succeeded; HUD reported 25 m during the sampled run; no captured runtime exceptions. Seven authentic screenshots refreshed. This smoke check does not cover long survival, all purchases, dealer transactions, mobile touch gestures, or audio listening.

## Final verification — 2026-12-15
14 Node tests passed. Added malformed prototype-key saves, once-only magnet pickup, boost-vs-gap behavior and an 18-case hazard clearance matrix (three hazards × two base speeds × three effect states). The matrix exposed short slide duration and tight slow-motion gap clearance. Final tuning: 1-second slides, 80 px gaps and 180 px/s slow floor; matrix passed after changes.

Real Chrome playthrough with normal input events reached over 850 m, collected and banked 31 coins, bought/equipped magnet, captured Underground and rest, verified rest freezes distance, rejected a zero wager, verified a repeated click cannot change the resolved wager, and activated magnet on a second run. No captured runtime exceptions. This recording predates the final gap/slide timing widening.

Final-build browser checks separately verified outfit purchase/equip/reload persistence, boost and slow activation, pause freezes, saved reduced-motion settings, audio unlock, and simulated touch jumping at 390×844. No captured runtime exceptions. Two initial QA-script attempts failed on test navigation/frame timing; these were corrected in the harness, then the checks passed.

Capture tooling: tools/browser-finish.mjs; final checks: tools/browser-final-check.mjs. Browser tests use local Chrome DevTools on port 9227. Recording uses real screenshots encoded by MediaRecorder, with normal gameplay and unmodified currency. Cosmetic persistence checks use a separately labeled test fixture and restore the user's saved state. The demo is silent; audio listening is not claimed.

Unverified: actual Safari/Firefox, physical touch hardware, subjective audio mix, extended human balancing. No deployment test because no repository is configured.

Coin-route/k-rail fix: 16 tests passed, including gap coin exclusion, increased pattern variety, bounded generation and k-rail clearance across speed/effect combinations. Chrome death-screen capture verified visible Play again (R) text with dark text on brass; clicking it restarted successfully.

Safe coin sections / soft visuals: 17 tests passed. New checks cover every coin against every hazard across 30 seeded worlds, including chunk boundaries, and simulate a late jump at the last coin followed by landing and a second jump across normal/boost/slow speeds. Browser loaded without runtime exceptions; screenshot visually inspected for softer background and isolated coin arc.

Cyberpunk art pass: renderer syntax check passed. Real browser title/gameplay screenshots inspected; no runtime exceptions captured. Gameplay generation and physics unchanged. Drone motion respects reduced-motion setting.

Reference-directed pixel skyline: js/city.js and renderer.js syntax checks passed. Chrome title and gameplay previews rendered without captured runtime exceptions. Cached offscreen layers avoid rebuilding thousands of facade/window details per frame. Gameplay and safe coin layout unchanged.
