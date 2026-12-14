# inksomniaweb

The intro site for **[inksomnia: night journal](https://apps.apple.com/app/id6839111214)**,
the iOS app that phones you at night. You talk about your day, and by morning it
has made hand-drawn cartoons, a little limerick and a song from what you said.

Live at **[inksomnia.macon.id](https://inksomnia.macon.id)**. English only. This is
an intro site, not a web version of the app.

## Stack

A hand-built **static site**, no framework, no build step. Plain HTML, CSS, and
vanilla JS, served straight from this repo via GitHub Pages from `main` at `/`
(`CNAME` + `.nojekyll`). Same setup as [macon.id](https://github.com/alimusawa313/MacOnWeb).

```
index.html      the home page: one long night, plain HTML in reading order
pricing/ faq/ about/ wind-down/
                the inner pages (cream "morning" pages; wind-down is night ink). Plain static html,
                written by tools/build-pages.mjs so the head, header, price slips and footer match
css/            tokens, base, scenes (the night), below (the day: washing line, slips)
js/             main.js boots; scenes.js is the scroll show (GSAP + ScrollTrigger + Lenis);
                stars.js, phone.js + rope.js (the telephone and its coiled cord), ink.js
                (lumpy outlines), below.js, sound.js, clock.js; doodles.js is generated from the app
js/page.js      the inner pages' pen (header, labels, boxes, doodle marks), built on ink.js + below.js
js/winddown.js  the drawn breath (in 4, hold 2, out 6) and the sound buttons; sleep-worklet.js is
                the app's sleep-sound generator (rain, crickets, sea) ported to an AudioWorklet
js/vendor/      gsap, ScrollTrigger, lenis (vendored, no build step), scribble.js (the app's pen)
assets/art/     the stippled ink-and-cream pictures (webp), made by tools/make_art*.py
assets/img/     the six style pictures and a night picture, as the app ships them
assets/og*.png  social cards: og.png from tools/og.html, og-<page>.png from tools/og-page.html (node tools/og-render.mjs)
tools/          the art pipeline, the doodle picker, build-pages.mjs + faq-data.mjs (the inner pages and the
                faq's answers, which also write its FAQPage JSON-LD), og-page.html + og-render.mjs
CNAME           inksomnia.macon.id
.nojekyll       no Jekyll processing
robots.txt      AI answering bots and crawlers welcome
sitemap.xml     the home page and the four inner pages
fonts/          Gaegu (Regular, Bold), the app's font
research/       W0 reference study, and sleepwell-notes.md (what we learned from a craft reference)
```

## Design

The look is fixed by the app: everything hand-drawn and lower-case, ink `#1F3FD1`
on paper `#FBFBF8` only (dark mode swaps them), Gaegu, no perfect shapes, no
stock icons. The app's real pen paths and stills are reused, never redrawn.

## Art pipeline

The big pictures are the app's own drawings turned into ink-and-cream stipple with Python
(Pillow + numpy): `tools/make_art.py` (subject cut-outs from Apple's Vision foreground mask via
`tools/mask.swift`, the window, the kitchen, the hills, the halo, film grain) and
`tools/make_art2.py` (the lamp-lit wall and the breath-smoke plumes). The source drawings are
read from the Nightline repo's marketing kit and are not copied here. Re-run with
`/usr/bin/python3 tools/make_art.py` after pointing `SRC`/`OUT` at your folders.

## Behaviour

Everything is readable with scripts off (real text in order, plain scenes). With scripts on and
motion allowed: smooth scroll, sticky scenes (css `position: sticky` where the screen is tall
enough, otherwise plain scrolling), parallax, rising words, a drawing that fills in, curtains,
a sky that comes up. With `prefers-reduced-motion`, none of that runs: still stars, still page.

## Develop

No tooling required, serve the folder:

```sh
python3 -m http.server 8080   # then http://localhost:8080
```

The inner pages are generated: edit `tools/build-pages.mjs` (or `tools/faq-data.mjs` for the faq,
`tools/alt-data.mjs` for the alternative pages),
run `node tools/build-pages.mjs`, and commit the html it writes. The home page is hand-made.
Every App Store link is `?ct=web-<page>&mt=8`; the owner still has to add `pt=` (see
`research/W2-search-console.md`).

Deploys are a push to `main` (GitHub Pages). The DNS record is
`CNAME inksomnia -> alimusawa313.github.io`; turn on "enforce HTTPS" once it resolves.

## Plan

- **W0** reference study: real screenshots of hand-made sites, competitors and
  indie app sites, then 2 or 3 home page directions (`research/W0.md`).
- **W1** the home page as one night, run on the visitor's own clock.
- **W2** (done) pricing, FAQ, about and the wind-down page, plus what every page gets:
  the App Store tag, pricing slips, a preview image per page, structured data,
  sitemap, Search Console, and per-page App Store campaign links.
- **W3** (done) the three "alternative" pages (Rosebud, Day One, Reflection), written from
  `tools/alt-data.mjs`; every fact about another app is in `research/W3-sources.md` with its address.
- **W4** (done) six question pages and an index at `/questions/`, written from `tools/q-data.mjs`; every health
  claim is in `research/W4-sources.md` with its address and what the source said.
- **W5** (done) `research/W5-outreach.md`: "best apps" articles, directories, communities, two pitch templates and a do-first list. Research only; nothing was sent.

DNS stays with the owner at the very end.
