# FIELD

## Idea
One closed loop of steel wire hangs from a thread and it is a string. Pull it anywhere, let go,
and a wave runs round the loop both ways while you hear it. FIELD is a made-up instrument brand.

## Layout
Text and controls keep to one column on the left (top and bottom on a phone). The wire gets
the rest of the screen and hangs from the FIELD wordmark, which sits above it. `compose()`
measures the column and fits each shape beside it, so the wire never crosses the copy. It may
run off the free edges.

## Colour
- Ground: #0d0e0f dark, #e4e2dd light, following the system with a toggle.
- Ink: #e9e8e4 / #141414, secondary #a3a29d / #4b4a46.
- One accent: temper blue (#2f7dff dark, #1f5fe0 light), the colour steel turns when heated.
  It appears only where the wire is moving hard, and as the dot on the tension peg.

## Type
Funnel Display for the one line and readouts, Funnel Sans for everything else (Google Fonts).
No mono, no kickers, no uppercase labels apart from the FIELD mark.

## Material
Brushed steel, MeshPhysicalMaterial with anisotropy, lit only by a PMREM room of softboxes built
in code. The pegs, rail and knob are drawn in the same steel behind real DOM controls.

## Motion and sound
A damped two-polarisation 1D string at 900 Hz fixed step drives the tube. Ghost copies fade
with the ring to read as vibration blur. Sound is Karplus-Strong seeded with the real pluck
shape, so where you pluck sets the timbre and how far you pull sets the level, through a
compressor and soft clip. Silent idle pluck after load; no audio before a gesture. Reduced
motion gives the still wire, with bends that follow the hand and no travelling wave.

## Rejected
The long split page of sliders, the torus knot, the recipe output, the orange button,
browser range inputs, a data-texture vertex shader (CPU tube rebuild was simpler and fast enough).
