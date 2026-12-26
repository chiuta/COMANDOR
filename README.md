# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

The Commander's Ascension — a clean-room, single-file, offline app for a multi-table tabletop event, with a card tournament, miniatures, a first-person labyrinth and tactical battles. All images are generated fractally in the browser.

Version: 0.40 · Last updated: 2026-12-26

[Presentation page](index.html) · [Guide](docs/GUIDE.md) · [Changelog](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

To publish: enable GitHub Pages for the `main` branch, root folder. The page is `index.html`; the game is `COMANDOR.html`.

## What is inside

- Event: players, Dungeon Masters, automatic tables of 4–5, three-act campaign with a shared state
- NHI · trans-X: the 1001 non-human intelligences of the NOMIA catalogue, with trans-X, uplift and post-X stages and a 4X-style species workshop
- Labyrinth: WebGL first-person view, nine depths, post-X beings, keys and doors, secrets, artefacts, armies and grid battles
- Card tournament: Swiss system and a playable Duel of Sigils against the AI
- Minis & map: fractal terrain, fog of war, paper minis and a 3D-printable medallion (STL)
- Single player: AI players, AI tables and four difficulty levels
- Eight interface languages; serverless sync between devices by text codes

## How to use

Open `COMANDOR.html` in any modern browser. No installation, no network, no account. Data stays in the browser.

## Clean-room

Story, rules, names, numbers and art are original. Not affiliated with or endorsed by the makers of any game that inspired a mechanic. Compatible with 5th-edition-style rules.

This work includes generic terms and mechanics from the System Reference Document 5.1 ("SRD 5.1") by Wizards of the Coast LLC, available at <https://dnd.wizards.com/resources/systems-reference-document>, licensed under the Creative Commons Attribution 4.0 International License (<https://creativecommons.org/licenses/by/4.0/legalcode>). "Dungeons & Dragons" and "D&D" are trademarks of Wizards of the Coast LLC; this project is not affiliated with or endorsed by them. See `NOTICE`.

## Licence

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR is a working name.

## New in 0.33

Nineteen more languages, 27 in all. The eight core languages stay inside the single file; the others are packs in `lang/`, loaded on demand, so keep that folder next to `COMANDOR.html` if you want them offline. README, guide, presentation page and demo subtitles exist in all 27. The new translations are AI-made and have not been reviewed by native speakers.

## New in 0.31

A close-up view of the gallery (tap the picture), hero sheets and one-page rules in the paper kit, and a second phone as a lever for the rising, by sound.

### Modular sources

The single file is now assembled from `src/` (one module per section, order in `src/ordine.json`). Edit the modules, then run `npm run build`; `npm run check` verifies that `COMANDOR.html` matches them, and `npm test` runs that check first. After editing `COMANDOR.html` directly, run `npm run split`.

The build is self-contained (plain Node, nothing from the hub at run time) and puts back everything the page needs besides the modules, so a rebuilt page always starts:

- the shared fff-kit block, kept in `vendor/fff-kit.html` (what `fff-kit/build.mjs apply` writes into the page). After applying a newer kit to `COMANDOR.html`, run `node scripts/build.js --adopt-kit` to take the block into `vendor/`, then `npm run build`;
- the SHA-256 hashes of every inline script in the page's Content-Security-Policy. `script-src` has no `'unsafe-inline'`, so a stale hash stops the game from starting. `src/00-cap.html` only says `script-src 'self'`; the build adds the hashes;
- the cache key in `sw.js` (version and SHA-256 of `COMANDOR.html`), so that every republished game is noticed and the “new version” bar appears;
- the integrity stamp of the `fff-info` block and of `app.json` (SHA-256, size, CSP summary, version, date, and the scores and exceptions from `fff.config.json`). The static-analysis fields of `app.json` (network hosts, permissions, storage keys) come from the last `fff-kit info` run and are not recomputed;
- `npm run check` fails and names what is stale: the modules, the kit block, the CSP hashes or the stamp. The version and date metas live in `src/00-cap.html`.

## New in 0.30

The Beginning now leaves traces in the night: the temper of Varkas and his debts, the other side of the thread, the chronicle of the thirty years, memories from the cell, the hall’s clarity (camera), rising as two or on the hall’s breath (microphone), dwellers with bodies shaped from their genome, prologue ruins in the land outside, the thread as a tool, an eyes-closed mode with speech and stereo sound, and inherited galleries.

## New in 0.29

The Beginning, completed: dwellers eat, gallery events with choices, an exchange stall, a small map on the path, sky and drifting spores in the 3D scenes. Pace measured with a bot pressing once per second: about 7–8 minutes to a launch-ready Bell.

## New in 0.28

The game now begins with **The Beginning**, an original five-stage prologue with 3D scenes drawn on canvas (the cell, the silent gallery, the path, the Bell, the rising). The other tabs open as you advance; a button skips it and opens everything. The self-playing night now walks the real labyrinths.

## New in 0.27

Narrow screens per role (DM, player, audience), the leash heard in the soundtrack, the tree of charters (CRT2 codes carry generation and parent print), contact sheets written by players, the night that plays itself (simplified model, 1 or 100 runs), systems opened one by one, the paper kit (mazes and a die to print), species voices from the genome, a deep that lives on between sessions, the places of the tables in the room, audience votes by sound, and locks that open for two. All 1001 species names are now translated into the six extra languages (not yet reviewed by native speakers).

## New in 0.18–0.23

- Depths down to level 120, a fractal overland map and five deep mouths, each with its own rule.
- The Commander's Ascension: no one wins by killing Varkas; five outcomes are computed from votes and from freed soldiers.
- Consent as a resource, parley by channel, a language that is born at the table, parley with the body.
- Umwelt: six ways of perceiving the labyrinth, by species.
- The fractal as genome: it sets the hero's stage and the shape of the battlefield.
- Table reports by sound, a generated soundtrack, the event's score as WAV, fold-up paper figures.
- Tests live in `tests/` (Node 24 or newer, Playwright): `npm install && npm test`.
