# CIS137 Chapter 11 image prompts

Rendered 2026-10-23 with Codex image generation:
`codex exec --skip-git-repo-check --sandbox workspace-write -m gpt-5.6-sol -C <this assets folder> - < prompts.txt`.
All four renders were kept on the first run. The full prompt file, sent as one message, follows.

Use your image generation tool. Render each image below and save it to the exact absolute path given. After saving all of them, print each file's size in bytes.

## Title hero, slide 1 (title-cutting-table.png)

Path: assets/title-cutting-table.png
Scene: A tailor's cutting table seen from directly above, filling the right two thirds of the frame. A long tape measure runs along the near edge of the table with plain tick marks only, pale chalk lines are drawn across a sheet of pattern paper, and several flat pattern pieces of different shapes are held in place with round-headed pins, before any cloth has been cut. A pair of closed shears rests beside the pattern pieces. The left third of the frame is open, plain dark field with nothing in it. Background color #002e5d so the image blends into a dark slide.
Style: Flat vector course illustration, clean geometric shapes, soft shadows, no gradients heavier than a subtle wash. Palette locked to these hexes only: #002e5d, #ffc845, #0374b5, #f7f4ec, #edf5fa, white. NO text, letters, numbers, words, logos, or UI labels of any kind. Pictograms only. The tape measure has tick marks and no digits. 1536x1024.

## The hook, slide 3 (one-tool-five-jobs.png)

Path: assets/one-tool-five-jobs.png
Scene: Five job cards of clearly different shapes lie in a row on a desk: a tall narrow card, a wide short card, a round card, a triangular card, and a small square card. Each card carries one simple pictogram: an inbox tray, a short bulleted list, a small bar chart, a picture frame with a flower, and a folded receipt with a small padlock. One oversized wrench lies across all five cards at once, far too big for any of them, and its outline matches none of the card shapes. Background color #f7f4ec.
Style: Flat vector course illustration, clean geometric shapes, soft shadows, no gradients heavier than a subtle wash. Palette locked to these hexes only: #002e5d, #ffc845, #0374b5, #f7f4ec, #edf5fa, white. NO text, letters, numbers, words, logos, or UI labels of any kind. Pictograms only. 1536x1024.

## The checkpoint, slide 10 (checkpoint-gate.png)

Output: `assets/checkpoint-gate.png`

Reference: the previous `assets/checkpoint-gate.png` illustration.

First edit prompt: Remove the man, hands and shadow and keep the original small helper robot waiting behind the dashed floor line with its sheets. Make the yellow gate span and block the crossing from post to post. Clip the original plan checklist to the front of the gate, with one line highlighted in gold. Keep the checklist as simple drawn lines and boxes.

Final edit prompt, with the original and first edit attached: Edit the first supplied CIS137 illustration as the original style and scene reference. Use the second image as the edit target. Keep the second image’s 1536 × 1024 PNG framing, off-white and light blue field, small friendly helper robot holding blank sheets, dashed floor line and closed yellow gate. Keep the five-row plan checklist clipped to the front of the gate. Move the one gold highlight down by one row: the first, second, third and fifth lines must be plain blue. Only the fourth line from the top has a gold highlight around it. Retain five empty checkboxes and five simple horizontal strokes, without writing or digits. Preserve the rest of the image as closely as possible. No humans, new words, labels, letters, logos or numbers.

## No AI here, slide 18 (no-ai-here.png)

Output: `assets/no-ai-here.png`

Reference: the previous `assets/no-ai-here.png` illustration.

Prompt: Remove the seated figure and hands. Preserve the desk, open folder with two pictures of the leaking water heater, payment card, gold lamp and closed laptop pushed aside. Center the open folder in the foreground. Do not add a stamp or new symbols.

Do not post-process, dither, palette-remap, or recompress any image. Save each render exactly as generated.
