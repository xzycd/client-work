# DESIGN DNA: Two Suns

A page that sells custom websites made in two days to small firms.

## The idea

The website is a plaster shopfront. Its relief has the parts of a web page: a header
ledge, a menu, an empty panel, a button, three cards, a door. Scroll is the clock. Two
suns cross the wall, the shapes grow out of it, and on the third morning the door is open.

Then the visitor carves a business name into the panel. The name goes into the link
(`#name=...`), so a page can be sent to a firm with its name already on the wall.

## Discarded

A laptop on a desk, floating interface panels, a dark page with a glow behind it, a
before and after slider, three feature cards.

## Colour

Plaster, its shadow, and one accent, `--sun #d9610f`, which is also the lamp in the
windows. Text is `#2a1c12` or `#fff8ee`, whichever reads better on the wall at that
frame. `suns.js` holds the average colour of every frame, because a page opened from
disk can't read its own canvas. Replacing the film means measuring those again.

## Type

- **Anybody** for the headline, the carved name, the clock and the price. Its width axis
  fits any name to the panel, and it has the Lithuanian letters.
- **Instrument Sans** for sentences.

Carved letters are darker than the plaster, with a dark edge at the top left and a light
one at the bottom right, because the sun is always on the left.

## Signature

The button. The HTML button sits exactly on the plaster one and presses into the wall.

## Motion

Scroll is the playhead, through `shared/scrub-film.js`: 97 frames, slow at both ends. On
a tall screen the film takes the top 60% and pans from the panel to the door, and the
ground under it takes the colour of the pavement. Under reduced motion the page is the
finished wall with the four steps written below it.

## Copy

Short, first person, one fact per step. No invented clients, reviews or counts. Deposit
terms are not decided, so the page doesn't mention them.

## The film

Seedance 2.5, 720p, 4 s, first and last frame, 116 credits, 2027-01-01. Upscaled to 1080p
with macOS's own video super-resolution. Prompts are in `media/prompts.md`. Dreamina's
free plan puts its mark bottom right, and it is left in.
