# CIS105 Chapter 7 | Networks Everywhere: From Wi-Fi to Satellite Internet

Saguaro Hall has full bars, a happy crowd, and 80 viewers at home with a frozen stream. Follow the connection out of the building, learn which numbers on an Internet plan matter, and hand a list of 54 plans to Excel.

- Meeting 1 covers [slides 1 to 13](index.html#slide-1) and meeting 2 covers [slides 14 to 26](index.html#slide-14). Each runs 42 minutes.
- Allow eight minutes for [two speed tests](index.html#slide-7) and nine for [the fill handle](index.html#slide-20). Try a room full of speed tests on the classroom Wi-Fi before meeting 1. The cellular run needs one phone per pair.
- Hold the vote on [slide 2](index.html#slide-2) and come back to it on [slide 26](index.html#slide-26). Slides 19 to 24 follow the data pack file, internet-plans.xlsx, so have it on the lab computers. [Slide 25](index.html#slide-25) introduces Lab 7A.
- Use the arrow keys to change slides and N to show notes. Tab to a reveal and press Enter or Space. On phones, scroll down for the navigation buttons, and swipe the wide drawings.
- The deck uses the shared runtime, the phoenix-classic palette and the [CIS105 components](../gallery.html). Blue marks the road in, gold marks the road out or the mark that proves the point, and a small clock marks the wait. See the [illustration notes](assets/image-prompts.md) for the four scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch07 --shots
node scripts/audit-deck-fit.mjs cis105/ch07
```
