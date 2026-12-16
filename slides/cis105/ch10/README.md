# CIS105 Chapter 10 | Where Data Lives: Tables, Records, and Relationships

One client has two phone numbers on file, and one of them is dead. Follow Darnell's problem from a single booking row to a small linked base. Along the way, learn how a coat check explains records, keys, links, and who gets behind the counter.

- Meeting 1 covers [slides 1 to 14](index.html#slide-1) and meeting 2 covers [slides 15 to 26](index.html#slide-15). Each runs 42 minutes, with eight to spare.
- Allow nine minutes for [reading the bookings file](index.html#slide-9) and ten for [the potluck base](index.html#slide-18). The first needs `saguaro-bookings.csv` from the chapter 10 data pack. The second needs a free Airtable account, so ask students to bring their login.
- Build the potluck once on a lab computer before meeting 2. Airtable can rename a button. Every menu name on [slide 17](index.html#slide-17), [slide 18](index.html#slide-18), and [slide 21](index.html#slide-21) is live text in `index.html`, so a change takes one edit.
- [Slide 2](index.html#slide-2) asks students to write down one idea, and [slide 26](index.html#slide-26) returns to that opening question. [Slide 25](index.html#slide-25) introduces Skills Lab 10A.
- Use the arrow keys to change slides and N to show notes. Tab to a reveal and press Enter or Space. On phones, scroll down for the navigation buttons, and swipe the wide drawings.
- The deck uses the shared runtime, the canyon-sand palette and the [CIS105 components](../gallery.html). Gold marks the one true home of a fact and the tag that finds it. A blue line links two tables, and a dashed outline marks an old copy or a hidden row. See the [illustration notes](assets/image-prompts.md) for the three scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch10 --shots
node scripts/audit-deck-fit.mjs cis105/ch10
```
