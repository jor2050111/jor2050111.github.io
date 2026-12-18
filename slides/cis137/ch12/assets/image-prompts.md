# CIS137 Chapter 12 image prompts

Rendered 2026-10-23 with Codex image generation (codex exec, -m gpt-5.6-sol, one prompt file for all four). All four were accepted on review from that one run: no text, on palette, and each enacts its slide's claim. Codex reported the files were saved byte-for-byte without post-processing. To re-render, send the block for one image with the same opening and closing lines and change the output path to your local clone.

Opening line: Use your image generation tool. Render each image below and save it to the exact absolute path given. After saving all of them, print each file's size in bytes.

Closing line: Do not post-process, dither, palette-remap, or recompress any image. Save each render exactly as generated.

## title-marked-trail.png (slide 1, title art)

Output: `assets/title-marked-trail.png`

Scene: A hiking trail climbs a gentle ridge at dusk under a deep navy sky. Wooden posts stand along the trail at even intervals, and each post carries one painted gold rectangular blaze, so the eye can follow the blazes from the near foreground up to the ridge top. The trail itself is a light dashed path winding upward, with faint contour lines across the hillside. Keep the left third of the frame calm, mostly empty navy sky and dark slope so title text can sit over it, with the trail and posts grouped toward the right. No people.

Style: Flat vector course illustration, clean geometric shapes, soft shadows, no gradients heavier than a subtle wash. Palette locked to these hexes only: #002e5d (background), #ffc845, #025a8c, #e3f2fa, #bcd0e6, white. NO text, letters, numbers, words, logos, or UI labels of any kind. Pictograms only. 1536x1024.

## retracing.png (slide 11)

Output: `assets/retracing.png`

Reference: the previous `assets/retracing.png` illustration.

Prompt: Remove the seated figure, pointing hand, sleeves and human shadow. Reconstruct the blue desk behind them. Keep the open logbook, three tabbed file folders and single result page. Make the existing continuous gold trail easy to follow from the highlighted result line through all three folders to the highlighted entry in the logbook.

## accountability.png (slide 19)

Output: `assets/accountability.png`

Reference: the previous `assets/accountability.png` illustration.

Prompt: Remove both hands and both sleeves. Preserve the one-page filing with its ruled lines and existing abstract ink signature, and the closed navy laptop apart from it. Lay the pen down next to the signed line. Keep the signature as the reference drawing’s cursive squiggle with no legible name or letters.

## trail-fork.png (slide 23)

Output: `assets/trail-fork.png`

Scene: On a pale blue background, a dashed hiking trail comes up from the bottom center of the frame and forks into two paths that lead toward two distant ridges under a pale sky. At the fork stands one wooden post with two gold rectangular blazes, one pointing along each path, and beside the post rests a closed, packed toolkit case with a handle. Faint contour lines cross the hills. No people. The image says: the course ends at a fork, and you carry your toolkit down either path.

Style: Flat vector course illustration, clean geometric shapes, soft shadows, no gradients heavier than a subtle wash. Palette locked to these hexes only: #e3f2fa (background), #002e5d, #ffc845, #025a8c, #bcd0e6, white. NO text, letters, numbers, words, logos, or UI labels of any kind. Pictograms only. 1536x1024.
