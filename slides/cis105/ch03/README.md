# CIS105 Chapter 3 | Apps and AI Copilots: Choosing the Right Tool

Elena has one bookstore report and thirteen offers to help. Follow her from a kitchen drawer full of tools to five questions that help her choose an app, decide where to run it, and check what AI produces.

- One meeting covers 20 slides in 42 minutes, with eight minutes to spare. Slides 9, 11, 15, 16, 19 and 20 carry the “Read on your own” label. All 26 slides work in sequence for review.
- Allow eight minutes for the [Word and Excel exercise](index.html#slide-8). Open the [five drawers](index.html#slide-21) one at a time. Demonstrate Word on [slide 24](index.html#slide-24), then introduce [Lab 3A](index.html#slide-25).
- Use the arrow keys to change slides and N to show notes. Tab to a reveal or drawer and press Enter or Space. Tap the same control to close it. On phones, scroll down for the navigation buttons.
- The deck uses the shared runtime, the canvas-light palette and the [CIS105 components](../gallery.html). The kitchen drawer, inline drawings and drawer controls live in this chapter. See the [illustration prompts](assets/image-prompts.md) for the four original scenes.

With the site running on port 8137, run these checks from the site root.

```sh
./scripts/validate-decks
node scripts/audit-deck.mjs cis105/ch03 --shots
node scripts/audit-deck-fit.mjs cis105/ch03
```
