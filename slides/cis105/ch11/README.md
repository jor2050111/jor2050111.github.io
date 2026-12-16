# CIS105 Chapter 11 | From Idea to Rollout: Planning Technology Solutions

Darnell had half a booking table built by lunch, and he still wasn't ready. Plan a household move in six cartons, then use the same six phases to plan a switch to new software.

- Meeting 1 covers [slides 1 to 13](index.html#slide-1) and meeting 2 covers [slides 14 to 26](index.html#slide-14). Each runs 42 minutes, with eight to spare.
- Allow ten minutes for [the clinic's three doors](index.html#slide-12) and ten for [the chores list in Airtable](index.html#slide-21). Students need `project-tasks.csv` from the Chapter 11 folder for slide 21. CSV import works on the web only, so plan on a computer and not a phone.
- Try slide 21's Airtable steps in a class account first. Menu names change, and a new base may open with an empty sample table. Every menu name on the slide is plain text, so you can swap a word in one edit.
- Ask for a written guess before you open the answers on slides 3, 7, 9, 14, 17, 19, and 22. [Slide 2](index.html#slide-2) asks three questions that [slide 26](index.html#slide-26) comes back to. [Slide 25](index.html#slide-25) introduces Lab 11A.
- Use the arrow keys to change slides and N to show notes. Tab to a reveal and press Enter or Space. On phones, scroll down for the navigation buttons.
- The deck uses the shared runtime, the canvas-light palette and the [CIS105 components](../gallery.html). Gold marks the phase or choice to look at now. A navy taped carton is the old system, a blue open carton is the new one, and a dashed outline is a step somebody skipped. See the [illustration notes](assets/image-prompts.md) for the four scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch11 --shots
node scripts/audit-deck-fit.mjs cis105/ch11
```
