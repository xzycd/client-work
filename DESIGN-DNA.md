# DESIGN DNA — the index

The root page (`index.html`, `landing.css`, `landing.js`). It shows ten pieces
and should look like none of them.

## What it replaced, and why

The previous index was a "Live Work" hero with kinetic letters, a canvas signal
field, a reticle cursor, a scroll-progress bar and a blinking green "All systems
online" dot. Every one of those is a stock HUD trope, and together they make a
page look generated. They also competed with the work: five pieces with strong
colours of their own sat under an index that had its own motion system.

All of it is gone. The index now does three things: it names the pieces,
shows them, and gets out of the way on click.

## Colour

    --ground  #d9d9d5   neutral grey, no warmth, no tint
    --ink     #121211   13.24 : 1 on ground
    --ink-2   #3f3f3b    7.47 : 1
    --ink-3   #585854    5.05 : 1   smallest text, still AA

There is no accent. ACID is `#D6FF00`, FIELD has the blue steel turns when heated, HAUL
has one magenta, Low Water has a buoy orange, Sakai is amber, Suodis has one lit window, Small Mercy is chilli red,
Nebelmeer has signal-yellow trail signs, Cities Inside has terracotta roofs and Two
Suns has its sun. Any accent on the index would argue with one of them. Grey is
the one ground all of them read cleanly on, and it is the only choice that makes
the colophon line true: the only colour on the page is the work's own.

## Type

- **Boska** (Indian Type Foundry, served by Fontshare), variable 200–900 with
  an italic. Statement, titles and the transition label. It is narrow and high
  contrast with a sharp italic, so large settings stay light without looking
  thin. Newsreader held this role first and was replaced on 2026-09-23: side
  by side with nine other serifs at the real statement size, it read as the
  default editorial serif.
- **Host Grotesk** for everything functional: specs, captions, the header.

Neither font appears in any of the pieces, so the index never looks like
one more piece.

The statement is a sentence that doubles as the index. Each of its terms
("a wire you play", "a fly in amber") carries the number of its plate as a small
superscript. Hovering a term opens that plate, and the open plate underlines its
term, so the sentence and the strip always show the same piece. On touch screens
the terms stay plain, because nothing there can hover. The statement was cut down
to three lines at desktop sizes (2026-09-24, capped at 3.2rem) so the strip gets
the height back. With a longer list of terms it needed a smaller size to stay at three
lines from 1280px up (2026-11-24: `0.8rem + 1.95vw`, capped at 2.9rem, measure
29em). With ten terms it runs to five lines at most widths; shrinking it again
made it too weak, so it stays at five until the index is rebuilt. Its weight is 300, and 340 under 720px, where Boska's hairlines
thin out on 1× screens. Title tracking stops at `-0.012em`, because anything tighter
makes the "Fi" in *Field* collide.

## The mark is the index

The logo is ten bars, and one of them is wide. It is the strip in miniature:
the wide bar is whichever piece is open or in view, and the header repeats that
piece's number and name. The favicon is the same ten bars with the first one
open. There is no separate logotype to maintain.

## The strip

The first screen is ten plates in a row. One is open (`flex-grow: 3.6`); the
others stay narrow and slightly desaturated. With a fine pointer the strip
cycles every 3.6 s until someone hovers or focuses a plate, then hands control
over, and it resumes when they leave. On a phone it becomes a swipe row of
equal plates with scroll snap, because opening on hover makes no sense there.

The plates are the pieces themselves: real stills for FIELD, Nebelmeer, Sakai, Suodis,
Cities Inside and Two Suns,
CSS-drawn HAUL, ACID and Low Water set in the same faces those
pages use (Archivo, Chivo, Zodiak), and Small Mercy's melted name as inline SVG. A
plate caption drops its name when the plate is too narrow to hold it cleanly,
so nothing is ever truncated to "H…".

## Honest copy

Every figure on the index is checked against the piece it describes. Sakai's
122 frames are the two films' 61 each. The ACID ratio is 18.16 : 1
because that page measures 18.16 : 1. Low Water's "4 min" is the largest
timing error between its predictor and NOAA's published tables, measured over
every high and low from September to December 2026. Plate copy is taken from the pages, not
written for the index. If a piece changes, the index changes with it.

## The rows

Below the strip each piece gets a row: title, one paragraph, a short spec list
and a link. No row has a label above its title. The piece number sits on the
title as a superscript, the way it sits on its term in the statement, and the
kind of piece ("Instrument in Three.js") is the first spec line. Rows alternate
plate left and plate right. The full-width cinematic row went with the Aether films
on 2026-11-24; Nebelmeer, their renamed successor, is one ordinary row.

## Transition

Clicking a piece wipes up a panel in that page's own ground colour, with its
name set in Boska, then navigates. The next page therefore arrives into
its own colour rather than cutting from grey. FIELD has a light theme, so it
also carries a light ground and uses it when the visitor prefers light.
Modified clicks, and visitors with reduced motion, get plain navigation.

## Motion

One material carries all of it: things arrive as a wipe from below. On load,
the statement rises out of a mask line by line, then the plates wipe up
one after another, 85 ms apart, so the strip draws itself the way the mark
reads. The underline under a statement term draws from the left when its plate
opens. The Low Water plate carries its own waterline, moving the one way that
piece moves. The edition button fills from below on hover. Clicking a piece wipes
the destination ground up over the page.

Allowed besides that: the strip cycling, a reveal on first view, a few pixels
of scroll parallax on the copy, and a pointer shift on previews. Not allowed:
motion that runs without a reason, anything that blinks, and anything that
suggests the page is a live system. Under `prefers-reduced-motion` all of it
stops and everything is visible at once.

Measured on 2026-09-24 in headless Chromium at 1440×900, with the six plates of
that date (Aether films included):
plate switches and scrolling ran at a 16.7 ms p95 frame time. One frame reached
33 ms the first time the cinematic plate opened (its 2560px still decoding), and
one during the first scroll. Opening the same plate again ran clean.

## First edition

The index this one replaced is kept at `v1/`, linked from the header as
"First edition" and wiping to its near-black ground on the way in. It keeps
its own look: dark ground, orange accent, Archivo and DM Mono. Only its facts
and its floor were fixed:

- The status dot is gone, and the edition date is there instead.
- The sequence is 71 frames, and its preview copy comes from the real page.
- The cinematic chip shows the real 5 s loop instead of a made-up timecode.
- No text is smaller than 11px. On a phone, the "Open" chip no longer covers
  the preview copy.

## Constraint

Every piece, the index included, opens as a plain file with no server. Cities
Inside is the one piece with a build step, and its built copy is committed.
