# CIS105 Chapter 9 | How Organizations Turn Data into Decisions

Maya's gut says one store is in trouble. How would she know? Follow one sale from the register to the owner's desk, then build a pivot table that answers a business question.

- Meeting 1 covers [slides 1 to 13](index.html#slide-1) and meeting 2 covers [slides 14 to 26](index.html#slide-14). Each runs 42 minutes, with eight to spare.
- Allow nine minutes for [the systems that wrote you down](index.html#slide-10) and ten for [your first pivot table](index.html#slide-21). Students need `device-comparison.xlsx` from Chapter 6 for slides 21 to 23, so have a spare copy ready. Pair up anyone without Excel.
- Ask for a written guess before you open the answers on slides 5, 12, 14, 15, 20, 22, and 24. [Slide 2](index.html#slide-2) asks a question that [slide 26](index.html#slide-26) comes back to. [Slide 25](index.html#slide-25) introduces Lab 9A.
- Slides 18, 22, and 23 pair with a live Excel demonstration. Menus and refresh behavior change between versions, so try them on a lab computer first.
- Use the arrow keys to change slides and N to show notes. Tab to a reveal and press Enter or Space. On phones, scroll down for the navigation buttons.
- The deck uses the shared runtime, the midnight-gold palette and the [CIS105 components](../gallery.html). Gold marks the one sale or number to follow, blue marks a summary, and a torn strip is one transaction. See the [illustration notes](assets/image-prompts.md) for the three scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch09 --shots
node scripts/audit-deck-fit.mjs cis105/ch09
```
