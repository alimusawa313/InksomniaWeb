# Sleep Well Creatives: choreography notes (studied 2026-12-14)

Source: https://sleep-well-creatives.com at 1440x900, walked with real wheel events, 60 shots
(one per 700px of a 41,338px page). Screens are not committed (research/shots is gitignored).

## Libraries (read from the page and its bundle)
Webflow shell, jQuery, hls.js for the video scenes, and one bundled script
(`index-*.js`, ~1 MB) that contains **GSAP + ScrollTrigger + ScrollSmoother-style Lenis smooth scroll**,
SplitText, `canvas` drawing (29 uses), `pointermove`/`mousemove` listeners (cursor parallax),
and a little `Audio`. Fonts: a condensed serif (Editorial) for titles, a grotesk (NM) for small labels.

## The gate
Cream screen with film grain. A small pill outline holding a moon glyph, "Enter Site" below. Clicking
it removes the gate and unlocks sound. Afterwards the same moon-in-a-pill sits top-centre as the logo.

## Chrome that never leaves
- top-centre: the moon pill. top-right: tiny label "the note" + a round dotted button.
- bottom-left: "Insights • • • • • •" progress dots (one lights per chapter).
- bottom-right: a small curved line glyph.
- a fine film grain over everything, and tiny yellow star dots drifting on every blue screen.

## Scene by scene
1. **Hero.** Deep ink-blue gradient with a violet glow and a handful of tiny warm-yellow stars. A wide
   letter-spaced serif title (SLEEP WELL CREATIVE) with a small dotted label above it. One big
   illustration at the bottom: black-and-cream swirled dunes, a woman in a dotted coat standing on them.
   Layers move at different speeds with the cursor and with scroll; the title fades up and out.
2. **Hand-over to cream.** The dunes scroll off; the screen turns to grainy cream with one centred serif
   paragraph. A big blue circle arc rises from the bottom edge and swallows the page into blue.
3. **Chapters 01 to 06.** Each is pinned. Pattern: a round chapter number ring left, a two-line title in
   serif with a sans second line, tiny dotted labels in the corners, two small paragraphs left and right,
   hairline geometry (radiating lines, concentric rings, orbit arcs) drawn as you scroll. Big art per
   chapter: a tunnel of blue and cream rings (pills falling through it), a dotted-leopard cave with the
   woman and a cream moon, a pendulum, tilted cans, a phone in a hand. Stipple/leopard-spot texture is
   the signature. Chapters alternate blue and cream screens; each switch is a hard wipe, not a fade.
4. **Tips.** A starry blue field and one horizontal hairline; six small stippled square illustrations
   travel across it with a title and a line each, one after another, as you scroll.
5. **Bright blue "apply" screen.** Serif paragraph; the six tip images drift across it.
6. **Ending.** Cream footer: an open book, z's rising from it, a short note, socials, credits.

## Motion rules worth copying
- Everything is scroll-scrubbed, slow, with eased smooth scroll (about 1.2s lag). Nothing pops.
- Text enters by fading up with a slight letter-spacing tighten; labels fade after titles.
- Scene art moves at 0.2x to 1.4x of scroll speed depending on depth.
- Hairline SVG paths draw themselves with the scroll position.
- The cursor nudges the layers a few pixels in opposite directions.

## What we take, as principles (not as elements)
The owner's rule: take inspiration, do not copy. Sleep Well is a reference for craft and quality only.
Taken as principles:
- **Richness.** Every scene has one big, textured, deep picture (stipple, grain, layers), never thin line
  icons on an empty colour. Ours are the app's own pictures turned into ink and cream, plus procedural
  plates made the same way (a lamp-lit wall, banks of breath-smoke, hills).
- **Atmosphere.** Film grain over everything and a field of slowly twinkling stars on the night screens.
- **Space.** Few words per screen, generous empty paper, one idea at a time.
- **Pace.** Slow, eased, scroll-scrubbed motion; nothing pops; layers at different speeds give depth.
- **A night that ends in morning.** The page darkens into night and lightens into cream day.

Deliberately not taken (all of these were dropped when the owner said not to copy 1:1): their gate screen,
the wide letter-spaced title, the dotted "label" style, bottom-left progress dots, the round top-right
button, the concentric rings and radiating rays, the open book with z's, the order and layout of their
scenes, the hard wipes between blue and cream chapters.

Inksomnia's own composition, from the app's world:
- The title sits **behind** the woman on the sofa (depth through overlap), left-aligned on phones.
- Navigation is a **moon that slides down a pen line** and tells the time of the night (11:20pm to 6:50am,
  then a sun and 7:10am), plus a **luggage tag on a string** for "get it". No gate, no dots.
- Scenes are the app's objects: the telephone and its coiled cord (the handset lifts as you scroll, or you
  pick it up), a pendant lamp lighting the call, words rising like breath-smoke, a drawing taped up that is
  drawn in pen and then fills in, the curtains opening on the morning, the washing line, price slips on a
  line, the phone back on its hook beside a sun.

## Colours
Ink #1F3FD1 night (deeper and lighter shades and glows) and paper #FBFBF8 morning; a pale warm yellow only for
small star dots; Gaegu for everything; lumpy hand-drawn UI.
