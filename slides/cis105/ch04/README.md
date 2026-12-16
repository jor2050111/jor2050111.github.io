# CIS105 Chapter 4 | What Makes Your Device Run: Operating Systems and Utilities

An update notice lands on Darnell's front desk on the morning of a 200-guest event. Follow it from the power button to closing time and learn what the operating system does for every app, when to say yes to an update, and how to pitch an idea in five minutes.

- Meeting 1 covers [slides 1 to 14](index.html#slide-1) and meeting 2 covers [slides 15 to 26](index.html#slide-15). Each runs 42 minutes, with eight to spare.
- Allow nine minutes for [Task Manager or Activity Monitor](index.html#slide-9) and nine for [six words](index.html#slide-21). Try Task Manager with one student sign-in first. Pair up anyone without a computer.
- Hold the vote on [slide 2](index.html#slide-2) and come back to it on [slide 26](index.html#slide-26). Slides 23 and 24 pair with live PowerPoint demonstrations. Check the menu names on a lab computer. [Slide 25](index.html#slide-25) introduces Lab 4A.
- Use the arrow keys to change slides and N to show notes. Tab to a reveal and press Enter or Space. On phones, scroll down for the navigation buttons, and swipe the drawings on slides 6 and 23.
- The deck uses the shared runtime, the twilight-data palette and the [CIS105 components](../gallery.html). Gold marks the operating system at work, and a dashed outline marks a closed door. See the [illustration notes](assets/image-prompts.md) for the four scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch04 --shots
node scripts/audit-deck-fit.mjs cis105/ch04
```
