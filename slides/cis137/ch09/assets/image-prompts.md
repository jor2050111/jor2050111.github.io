# CIS137 Chapter 9 image prompts

Rendered 2026-10-22 with Codex image generation (codex exec, -m gpt-5.6-sol, one prompt file for all four). All four were accepted on review from that one run. Codex reported it made its own small re-renders inside the run to correct palette, the window-glow count, and unrequested elements. To re-render, send the block for one image with the same opening line and change the output path to your local clone.

Opening line: Use your image generation tool. Render each image below and save it to the exact absolute path given. After saving all of them, print each file's size in bytes.

## title-ledger-desk.png (slide 1, title art)

Output: `assets/title-ledger-desk.png`

Scene: A wooden ledger desk seen at a slight angle against a deep blue background. On the desk stands a brass-style balance with one center post and a long beam carrying five small hanging pans, each pan holding a different simple pictogram object (a coin, a clock face with no numerals, a small cracked tile, a shield, a person silhouette). Beside the balance sit a stopwatch and a hand tally counter, and an open ledger book with blank ruled columns. Keep the left third of the frame calm and mostly empty blue so title text can sit over it, with the objects grouped toward the right. Gold accents on the beam and the stopwatch.

Style: Flat vector course illustration, clean geometric shapes, soft shadows, no gradients heavier than a subtle wash. Palette locked to these hexes only: #03488f (background), #ffc845, #025a8c, #edf5fa, #bcd0e6, white. NO text, letters, numbers, words, logos, or UI labels of any kind. Pictograms only. 1536x1024.

## sales-flyer.png (slide 3)

Output: `assets/sales-flyer.png`

Scene: On a pale blue background, a desk holds two things side by side. On the left, a glossy sales flyer with a rocket launching upward, star bursts, and a big price tag hanging from its corner, with a large question mark hovering over it. On the right, a plain spiral pilot logbook lies open with neat rows of tally marks, a stopwatch resting on its page, and a pencil. The flyer is loud and empty of evidence. The logbook is quiet and full of counts. The image says: a promise is not a measurement.

Style: Flat vector course illustration, clean geometric shapes, soft shadows, no gradients heavier than a subtle wash. Palette locked to these hexes only: #edf5fa (background), #03488f, #ffc845, #025a8c, #bcd0e6, white. NO text, letters, numbers, words, logos, or UI labels of any kind. Pictograms only. 1536x1024.

## society-block.png (slide 19)

Output: `assets/society-block.png`

Reference: the previous `assets/society-block.png` illustration.

Prompt: Edit the attached CIS137 slide illustration. Use it as the edit target and the style reference. Return one 1536 × 1024 PNG in the same flat course illustration style. Match the reference palette, line weight, lighting, softness, perspective, and level of detail. Preserve the same framing and arrangement wherever possible. Leave no drawn people, faces, hands, human silhouettes or their shadows. Add no words, pseudo-text, letters, numbers, logos or labels. Keep the original abstract ruled lines and nonhuman pictograms where specified. Remove all six people from the outdoor sidewalks and every single person inside the buildings. This includes all four tiny dark-blue human silhouettes visible through the four gold-lit windows, one on each building. Replace those four gold-lit window interiors with plain empty glowing panes and visible window dividers only. No shapes or furniture silhouettes behind the glass. Keep the four buildings, the school bus, library emblem, satellite dish, trees, street lamps and the power lines in the same places. Make the street and buildings visibly unoccupied.

## memo-readers.png (slide 23)

Output: `assets/memo-readers.png`

Reference: the previous `assets/memo-readers.png` illustration.

Prompt: Remove the two seated readers, hands, and human shadows. Keep the table, one-page memo with gold-highlighted first line, small five-pan balance, and closed navy logbook. Pull the memo into the center of the table to anchor the scene. A pen may rest on the table beside it.
