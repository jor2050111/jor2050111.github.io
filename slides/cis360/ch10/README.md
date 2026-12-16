# CIS360 Chapter 10 | Data Storytelling and Narrative Design

- The lighting booth motif runs across the deck: a follow spot aims attention without changing the set. Slides 1-14 and 15-28 each cover a 50-minute meeting.
- The deck uses the `golden-hour` palette, the shared deck runtime, and the components in `../course.css`. Story beats keep their color roles throughout: Context (`#7d7560` marks on light, `#bcd0e6` on dark), Tension (`#7c3626` on light, `#ffc845` on dark), and Call to action (`#002e5d` on light, `#ffffff` on dark).
- Run `./scripts/validate-decks` from the site root. With the site served on port 8137, run `node scripts/audit-deck.mjs cis360/ch10 --shots` and `node scripts/audit-deck-fit.mjs cis360/ch10`.
- The four generated editorial illustrations and their prompts live in `assets/`. All chart numbers come from `support_tickets.csv` (2,136 tickets in 2025).
