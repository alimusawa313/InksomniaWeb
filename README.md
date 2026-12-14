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
index.html      placeholder for now (home page comes after the W0 direction is picked)
CNAME           inksomnia.macon.id
.nojekyll       no Jekyll processing
robots.txt      AI answering bots and crawlers welcome
sitemap.xml     only / for now
fonts/          Gaegu (Regular, Bold), the app's font
research/       W0 reference study; shots/ is gitignored
```

## Design

The look is fixed by the app: everything hand-drawn and lower-case, ink `#1F3FD1`
on paper `#FBFBF8` only (dark mode swaps them), Gaegu, no perfect shapes, no
stock icons. The app's real pen paths and stills are reused, never redrawn.

## Develop

No tooling required, serve the folder:

```sh
python3 -m http.server 8080   # then http://localhost:8080
```

Deploys are a push to `main` (GitHub Pages). The DNS record is
`CNAME inksomnia -> alimusawa313.github.io`; turn on "enforce HTTPS" once it resolves.

## Plan

- **W0** reference study: real screenshots of award-winning hand-made sites,
  competitors and indie iOS app sites, then 2 or 3 home page directions
  (`research/W0.md`).
- **W1** home page: one night, run on the visitor's own clock.
- **W2** pricing, FAQ and about.
- **W3** wind-down page (breathing, rain, crickets, sea), fully in the browser.
- **W4** "alternative" pages for Rosebud, Day One and Reflection.
- **W5** question pages ("what to do when you can't sleep", "how to journal at
  night"), sitemap, structured data, launch checks.

Pricing and the App Store tag go on every page.
