# CIS360 Chapter 5 | Data Transformation and Feature Engineering

- The dock rail motif carries combining and feature building from five separate Valley Cycle Share files to one complete, defensible table for trip `T20260001`. Slides 1-15 and 16-27 each cover 50 minutes.
- The deck uses `golden-hour`, the shared deck runtime, and the components in `../course.css`. Source color roles stay fixed across every slide (gold for `trips`, canyon with a notched left edge for `stations`, mid navy with a rounded right edge for `riders`, white with a dashed navy border for built features, hatched gray for `NaN`).
- Run `./scripts/validate-decks` from the site root. With the site served on port 8137, run `node scripts/audit-deck.mjs cis360/ch05 --shots` and `node scripts/audit-deck-fit.mjs cis360/ch05`.
- The three editorial illustrations (`title-dock-rail.png`, `closed-station.png`, `two-sorters.png`) and their prompts live in `assets/`. They were created as flat editorial vector artwork rendered to PNG because subagent image generation is disabled for this build.
