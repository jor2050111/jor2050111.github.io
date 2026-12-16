# CIS105 Chapter 12 | Automate Your Work: Macros, VBA, and AI Coding Assistants

Renee spends 20 minutes every month on the same clicks. Follow that routine as it becomes a plan, a recorded macro, and a drafted piece of code, and keep asking who checks it. Along the way, learn to sketch a program in plain words, tell a loud mistake from a quiet one, and test code you didn't write.

- Meeting 1 covers [slides 1 to 13](index.html#slide-1) and meeting 2 covers [slides 14 to 26](index.html#slide-14). Each runs 42 minutes, with eight to spare.
- Allow ten minutes for [the room check](index.html#slide-8) and ten for [the first recorded macro](index.html#slide-18). Put `booking-export.xlsx` on the lab computers for the first one. The second one needs desktop Excel.
- Before meeting 2, rehearse on a lab computer. Save a blank workbook as `.xlsm`, turn on the Developer tab, record the two clicks on [slide 18](index.html#slide-18), and reopen the file. Excel in a browser can't record.
- Have students keep the chore they write down on [slide 13](index.html#slide-13). It comes back on [slide 15](index.html#slide-15) and [slide 26](index.html#slide-26). [Slide 25](index.html#slide-25) introduces Skills Lab 12A.
- Use the arrow keys to change slides and N to show notes. Tab to a reveal and press Enter or Space. On phones, scroll down for the navigation buttons, and swipe the wide drawings and the code.
- The deck uses the shared runtime, the golden-hour palette and the [CIS105 components](../gallery.html). Gold marks the line or step being read, rust marks what a person decides, and navy marks what the machine does. Red means the code won't run. A dashed tag means it ran and got the answer wrong. See the [illustration notes](assets/image-prompts.md) for the three scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch12 --shots
node scripts/audit-deck-fit.mjs cis105/ch12
```
