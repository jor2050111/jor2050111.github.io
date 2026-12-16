# CIS360 Chapter 11 | Interactive Dashboards and Reporting

- The split-flap train station board frames the deck: many people read one board, each looks for their own line, and the printed timetable serves readers who never click. Meeting 1 covers slides 1-15 (11.1 and 11.2, 50 minutes) and Meeting 2 covers slides 16-28 (11.3, 11.4, and Skills Lab 11A, 50 minutes).
- The deck uses the `midnight-gold` palette, the shared deck runtime, and the components in `../course.css`.
- Run `./scripts/validate-decks` from the site root. With the site served on port 8137, run `node scripts/audit-deck.mjs cis360/ch11 --shots` and `node scripts/audit-deck-fit.mjs cis360/ch11`.
- The three editorial illustrations (`assets/title-station-board.png`, `assets/printed-timetable.png`, and `assets/board-after-hours.png`) are flat editorial vector artworks rendered to PNG under 400 KB (prompts in `assets/image-prompts.md`). All data values trace to `store_sales.csv` (7,832 orders, 2024-2025).
