# CIS105 Chapter 8 | Digital Self-Defense: Security, Privacy, and Ethics in the AI Era

A voicemail reaches Maya's coffee shop, and it sounds exactly like her supplier. Follow it from the first listen to the phone call that settles it. Along the way, learn how to check a surprising request, protect your accounts, and draw an honest chart.

- Meeting 1 covers [slides 1 to 14](index.html#slide-1) and meeting 2 covers [slides 15 to 26](index.html#slide-15). Each runs 42 minutes, with eight to spare.
- Allow eight minutes for [two questions about one app](index.html#slide-7) and ten for [the chart activity](index.html#slide-23). Open the chapter 8 workbook on a lab computer first. Nobody has to show a phone, and a pair can share one.
- Have students keep the sentence they write on [slide 2](index.html#slide-2) and the number they write on [slide 14](index.html#slide-14). Both come back on [slide 26](index.html#slide-26). [Slide 25](index.html#slide-25) introduces Skills Lab 8A.
- Use the arrow keys to change slides and N to show notes. Tab to a reveal and press Enter or Space. On phones, scroll down for the navigation buttons, and swipe the wide drawings.
- The deck uses the shared runtime, the twilight-data palette and the [CIS105 components](../gallery.html). Gold marks the channel you already trusted, and a dashed outline marks a fake. See the [illustration notes](assets/image-prompts.md) for the four scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch08 --shots
node scripts/audit-deck-fit.mjs cis105/ch08
```
