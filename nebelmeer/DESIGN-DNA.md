# Nebelmeer

A made-up studio that builds houses above the Nebelmeer, the sea of fog that
fills Swiss valleys on still winter mornings. One page: you start inside the
fog and climb out of it.

## Idea

Scroll is altitude, 640 to 1840 m ü. M., shown on a plate in the corner. A
hand-written WebGL shader (domain-warped value noise, lit from the sun side)
lies over the 61-frame dawn film. For the first stretch it is a flat warm
white wall. Then it thins, tears, and its top edge sinks below you, and the
house comes through. That breakthrough takes about three and a half screens of
scroll on purpose; no captions stand in it. A pointer or finger leaves a trail
of holes that drift on with inertia and close over 1.5 s.

After the film, a drawn section of one slope with four houses. The fog top is
a line you drag, throw (spring and throw from `shared/hand.js`), click to, or
move with the arrow, Page and Home/End keys. The same shader fills the
drawing below the line. Houses under it go grey and their signs go blank.

## Colour

Fog `#e9e6e0`, fog shadow `#dcd8d0`, ink `#1b1a18`, second ink `#4a4741`,
white plate `#f7f5f0`. Signal yellow `#f5b400` is the only accent and it only
ever appears as a sign: Wanderweg arrow plates, the black-edged location plate,
the lit windows of houses above the fog.

## Type

Signika, a typeface drawn for wayfinding, in 300 for the big words and 400 and
600 on the plates. Nothing else.

## Motion

Scroll is smoothed with a 9/s exponential follow. The fog animates only while
the film is on screen and the tab is visible; the slope shader only while the
drawing is on screen. Fog renders at 0.42 to 0.55 of a DPR capped at 2.
Reduced motion gets one still page: the hero still, the signs in a row, the
drawing with a static fog fill and instant springs. No WebGL falls back to an
SVG-turbulence CSS fog that still drops away on scroll.

## Rejected

The old dark page with Cormorant and a gold italic word; three overlapping
pages (`scroll-sequence.html`, `cinematic.html` and `parallax.html` now
redirect here); a stats row; a reservation email to a made-up
address; captions during the breakthrough.

Assets `hero.jpg` and `sequence-end.jpg` stay because `v1/index.html` uses them
as posters.
