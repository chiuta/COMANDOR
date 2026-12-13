# Changelog

## 0.40.0 — 2026-12-13
Accessibility and robustness (the game file only; new text is in Romanian and English, other languages fall back to English): a "Skip to content" link and a labelled main region, the tab bar marks the current section (`aria-current`), arrow keys, Home and End move between tabs and Alt+Shift+1…8 jumps to a tab, a visible 3 px focus outline, 44 px touch targets on touch screens, no animation or smooth scrolling when the system asks for reduced motion, the page title follows the tab, and a backup file over 5 MB is refused with a message. New test `tests/t49.js`. The service-worker cache is renamed so installed copies refresh.

## 0.39.1 — 2026-12-13
Presentation page only (the game file is unchanged): a strict content security policy bound to the hashes of the page's own style and script, canonical address, sharing tags with absolute addresses and structured data, and the "night of the game" grid no longer overflows a 320 px screen. Workflows pinned to commit hashes, with read-only permissions for the tests.

## 0.39 — 2026-12-11
Second campaign "The Stolen Hours" (another Commander, same rules) as a preset in the campaign editor, with a way back to the first. Adversarial audit and repairs: a saved state or backup with wrong field types no longer stops the game from starting (the damaged copy is kept under `comandor-stricat`), damaged side records (witness, field log, states, UI) are ignored, a sync code with no valid shape is refused with a message, and a state carrying a `__proto__` key can no longer swap the state object's prototype. Names containing markup, a full or corrupt local storage and hostile sync codes were tried without script execution.

## 0.38 — 2026-12-11
The game opens in the phone's language on first launch (any of the 27), a round timer with sound and vibration, a screen-hiding button (double-tap to show), the night chronicle saved as a text file, and an install button where the browser offers it.

## 0.37 — 2026-12-11
On the About tab: a printable night sheet, an evening plan (acts, breaks, end time), a pace hint for tables that fall behind, a witness log that joins the night summary, and continuous sync (a refreshing QR code to broadcast, a scanning loop to receive; receiving needs a browser with QR detection and was not tested with two real phones).

## 0.36 — 2026-12-11
On the About tab: an evening check of the phone (microphone, camera, vibration, voice, sound, screen, saving), a field log (table, rating, note, saved as a file), the last five saved states with a way back, and, for machine-translated languages, a place to note corrections and save them as a file.

## 0.35 — 2026-12-11
Night summary on the About tab: players, tables, camp alert, the Commander's guard and hits, as a short text to share from the phone or copy.

## 0.34 — 2026-12-11
On the About tab: save the progress to a file and load it back (a backup that survives a cleared browser), keep the screen on during play (where the browser allows it), and a text size setting (100–150%).

## 0.33 — 2026-12-11
Nineteen more languages (27 in all): Ukrainian, Romani, Turkish, Crimean Tatar, Russian, Serbian, Slovak, Bulgarian, Croatian, Greek, Yiddish, Czech, Polish, Armenian, Rusyn, Albanian, Macedonian, Esperanto and Latin. They ship as separate packs in `lang/`, loaded on demand; the single file keeps the eight core languages. README, guide, presentation page and demo subtitles are in all 27. The new translations are AI-made and not reviewed by native speakers; Romani, Crimean Tatar, Rusyn and Yiddish are the least reliable.

## 0.32 — 2026-12-11
Prepared for publication: presentation page (8 languages, dark and light), guide in 8 languages, demo video with subtitles, installable web app (manifest, icon, offline worker), NOTICE, manual release workflow.

## 0.31
Close-up view of the gallery, hero sheets and one-page rules in the paper kit, a second phone as a sound lever for the rising, modular sources in `src/` with a byte-identical build check.

## 0.30
The Beginning leaves traces in the night: the temper of Varkas and his debts, the other side of the thread, the chronicle of the thirty years, memories from the cell, the hall's clarity, rising as two or on the hall's breath, dwellers with bodies shaped from their genome, prologue ruins in the land outside, the thread as a tool, an eyes-closed mode, inherited galleries.

## 0.29
Dwellers eat, gallery events with choices, an exchange stall, a small map on the path, sky and spores in the 3D scenes; pace measured with a bot.

## 0.28
The Beginning: an original five-stage prologue with 3D scenes; the other tabs open as you advance.

## 0.27
Screens per role, the leash heard in the soundtrack, the tree of charters, contact sheets, the night that plays itself, the paper kit, species voices, a deep that lives between sessions, the room plan, audience votes by sound, locks for two. All 1001 species names in eight languages.

## 0.18 – 0.26
Depths and outer world, rune workshop, the Commander's Ascension objectives, consent and leash, charter and seal, genome and Umwelt, sound reports, generated soundtrack, journal score, sentence templates and species names for six more languages.

## 0.1 – 0.17
Event, campaign, 1001 species with trans-X, uplift and post-X, first-person labyrinth, armies and tactical battles, card tournament, miniatures and map, single-player mode, device sync by codes.
