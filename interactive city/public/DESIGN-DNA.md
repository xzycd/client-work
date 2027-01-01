# DESIGN DNA — Cities Inside

A model of Vilnius and Klaipėda, built like an architect's model on a walnut
table and lit by one sun you move by hand. Made in Vilnius. "Cities Inside" is a
made-up name, not a city service or a tourism brand. The places, dates and
sources are real.

Source: `interactive city/` (Vite). Built output: `vilnius/`. This file and
`plate.webp` live in `interactive city/public/` so a rebuild with
`emptyOutDir` copies them back.

## The idea

One gesture sets the hour. Drag the sun along its arc (or use the arrow keys,
Home, End, Page Up and Page Down) and the light swings from east to west: long
shadows at either end, then the sun goes under and the windows light. That
replaced the old Day/Night switch. The arc is not tied to a date; the About
dialog says so.

The model is a street grid laid over the whole city. A block inside a district
takes that district's style (perimeter blocks with terracotta roofs in the Old
Town, wooden houses in Šnipiškės and Žvėrynas, slabs in Karoliniškės, glass
towers at Šnipiškės, sheds in the industrial quarters) and answers clicks for
it. Blocks between districts thin out towards the forest edge. Opening a place
sinks the blocks around it towards the table, shadows included, so the
landmark stands clear, the way a model maker lifts neighbours out.

Landmarks are built to be recognised, not surveyed: Gediminas tower on its
hill with the tricolour, the Cathedral's portico and its separate bell tower,
St Anne's brick front with its three spires, the TV tower's deck and red and
white mast, Europa tower's slanted top, and the Meridianas with three masts.
A moored ship and the bridges are set on the nearest modelled water, because
the rivers are simplified and their real coordinates can land on the bank.

Below city level the sun arc shrinks to a paper dial in the corner, because its
horizon line would cut through the houses. Phones look along the river so the
long side of Vilnius fits a tall screen. `frame3d()` pulls the camera back until
every place in a district has room for its label.

## Colour

    --paper  #f1e9da   every panel and label: model card stock
    --ink    #1f1812   14.54 : 1 on paper
    --ink-2  #4f4035    8.22 : 1
    --ink-3  #6a5646    5.74 : 1, smallest text
    --clay   #a63d1b    5.27 : 1, the one accent: numbers, current state, focus
    --sun    #f08a3c   the sun disc only, never text

All text sits on solid paper, never on the canvas, so contrast is the same at
noon and at night. The scene itself is saturated on purpose: terracotta,
plaster, the green Neris, forest on the plinth, a walnut table. No fog.

## Type

- **Petrona** (Google Fonts), the headline, place names and the italic hook.
  A text serif with some weight to it, like a lettered model label.
- **Geologica** (Google Fonts), everything functional. It carries Lithuanian
  diacritics cleanly at small sizes.

Neither is used by another piece in this repo.

## Motion

- Sun: `shared/hand.js` spring and throw. A flick carries the sun on.
- Camera flies between city, district and place, about a second each.
- Blocks rise from the table on load; blocks sink around an open place.
- Rendering is on demand. Nothing draws while nothing moves.
- Reduced motion: no rise, no fly, no sink, no spring. Every state is a still.

## Rejected

- White fog and grey blocks: the old look read as a generic 3D map.
- Lime pill buttons, a mono kicker, a stat row: template furniture.
- A Day/Night toggle: one sun does both and says more.
- Manrope and IBM Plex Mono (Manrope is another piece's face here).
- Translucent panels over the model: they fail contrast at night.
