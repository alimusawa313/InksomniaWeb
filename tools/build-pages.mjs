// Writes the inner pages (pricing, faq, about, wind-down, the three "alternative" pages and the question pages) as plain static HTML, so the head,
// the header, the price slips and the footer are the same on all of them.
// The home page (index.html) is hand-made and is not touched by this.
//   node tools/build-pages.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { stamp } from "./stamp.mjs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { FAQ } from "./faq-data.mjs";
import { ALT, US } from "./alt-data.mjs";
import { QUESTIONS } from "./q-data.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://inksomnia.macon.id";
const STORE = "https://apps.apple.com/app/id6839111214";
const SUPPORT = "https://nightline-prod.up.railway.app";

/** The App Store link for a page, tagged so App Store Connect shows which page brought the download. */
// TODO(owner): add the provider token from App Store Connect (pt=...) to every apps.apple.com link on the site.
const store = (page) => `${STORE}?ct=web-${page}&amp;mt=8`;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const linked = (s) => esc(s).replace(/\[(.+?)\]\((.+?)\)/g, (_, text, url) => `<a href="${url}">${text}</a>`);
const plain = (s) => s.replace(/\[(.+?)\]\((.+?)\)/g, "$1");

const PLANS = [
  { name: "inksomnia plus, weekly", price: "2.99" },
  { name: "inksomnia plus, monthly (1 week free trial)", price: "8.99" },
  { name: "inksomnia plus, yearly (2 weeks free trial)", price: "69.99" },
];
const softwareApp = (url, image, description) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "inksomnia: night voice journal",
  alternateName: "inksomnia",
  operatingSystem: "iOS",
  applicationCategory: "LifestyleApplication",
  description,
  url,
  downloadUrl: STORE,
  installUrl: STORE,
  image,
  offers: PLANS.map((p) => ({ "@type": "Offer", name: p.name, price: p.price, priceCurrency: "USD", url: STORE })),
});
const breadcrumb = (name, path, middle = null) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "inksomnia", item: `${SITE}/` },
    ...(middle ? [{ "@type": "ListItem", position: 2, name: middle.name, item: `${SITE}${middle.path}` }] : []),
    { "@type": "ListItem", position: middle ? 3 : 2, name, item: `${SITE}${path}` },
  ],
});
const faqPage = (list = FAQ) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: list.map((q) => ({ "@type": "Question", name: q.q, acceptedAnswer: { "@type": "Answer", text: q.a.map(plain).join(" ") } })),
});

/* ---------- pieces every page shares ---------- */

const head = ({ slug, path, title, description, ogTitle, ogDescription, alt, schemas, night = false }) => `<!DOCTYPE html>
<html lang="en" class="js ${night ? "pg-night" : "pg-day"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${path}">
<meta name="theme-color" content="${night ? "#1F3FD1" : "#FBFBF8"}">

<meta property="og:type" content="website">
<meta property="og:site_name" content="inksomnia">
<meta property="og:title" content="${esc(ogTitle)}">
<meta property="og:description" content="${esc(ogDescription)}">
<meta property="og:url" content="${SITE}${path}">
<meta property="og:image" content="${SITE}/assets/og-${slug}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(alt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(ogTitle)}">
<meta name="twitter:description" content="${esc(ogDescription)}">
<meta name="twitter:image" content="${SITE}/assets/og-${slug}.png">
<meta name="twitter:image:alt" content="${esc(alt)}">
<meta name="apple-itunes-app" content="app-id=6839111214">

<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

<link rel="preload" href="/fonts/gaegu-Bold.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/tokens.css">
<link rel="stylesheet" href="/css/base.css">
<link rel="stylesheet" href="/css/below.css">
<link rel="stylesheet" href="/css/page.css">
<!-- TODO(owner): add the provider token from App Store Connect (pt=...) to every apps.apple.com link on this page. -->
${schemas.map((s) => `<script type="application/ld+json">\n${JSON.stringify(s, null, 2)}\n</script>`).join("\n")}
</head>
`;

const header = (page) => `<a class="skip" href="#main">skip to the page</a>
<div class="grain" aria-hidden="true"></div>
<header class="site-head">
  <a class="logo" href="/" aria-label="inksomnia, back to the home page"><svg class="logo-moon" aria-hidden="true" focusable="false"></svg><span>inksomnia</span></a>
  <a class="tag" href="${store(page)}" aria-label="get inksomnia on the app store"><svg class="tag-string" aria-hidden="true" focusable="false"></svg><span class="tag-body"><span class="tag-hole" aria-hidden="true"></span>get it</span></a>
</header>
`;

const badge = (page) => `<a class="store-badge" href="${store(page)}"><img src="/assets/app-store-badge.svg" width="120" height="40" alt="Download on the App Store"></a>`;

/** The price slips on a washing line, as on the home page. */
const slips = (page, { heading = "try plus free.", kicker = "and, if you want more, plus", lead = "2 weeks free on the yearly plan, 1 week on the monthly. without plus you get 3 calls a week.", level = "h2" } = {}) => `  <section class="block sec cream slips-wrap" id="plus" aria-labelledby="plus-t">
    <div class="page">
      <p class="kicker">${kicker}</p>
      <${level} id="plus-t">${heading}</${level}>
      <p class="big-p">${lead}</p>
    </div>
    <div class="line-scroll slips" id="priceline" tabindex="0" role="group" aria-label="three plus plans on a washing line. drag, swipe or use the arrow keys to slide the line.">
      <ul class="track">
        <li class="peg-item"><a class="slip" href="${store(page)}"><h3>weekly</h3><span class="price">$2.99</span><span class="per">a week</span></a></li>
        <li class="peg-item"><a class="slip" href="${store(page)}"><h3>monthly</h3><span class="price">$8.99</span><span class="per">a month</span><span class="trial">1 week free</span></a></li>
        <li class="peg-item"><a class="slip slip-year" href="${store(page)}"><h3>yearly</h3><span class="price"><span class="circled">$69.99</span></span><span class="per">a year. about $5.83 a month</span><span class="trial">2 weeks free</span></a>
          <p class="note year-note"><svg class="note-arrow" aria-hidden="true" focusable="false"></svg><span>this one. 2 weeks free first.</span></p></li>
      </ul>
    </div>
    <div class="page slips-foot">
      <p class="fine">plus is weekly, monthly or yearly, renews until you cancel in your apple account settings, and is paid through apple.</p>
      <div class="badge-row">${badge(page)}</div>
    </div>
  </section>
`;

const footer = (page) => `  <footer class="foot" id="foot">
    <div class="foot-hills" aria-hidden="true"><img class="day-art" src="/assets/art/day-hills.webp" width="1600" height="330" alt="" loading="lazy" decoding="async"></div>
    <div class="page">
      <nav class="foot-cols" aria-label="the site">
        <div class="foot-col">
          <p class="foot-label">inksomnia</p>
          <ul>
            <li><a href="/"${page === "home" ? ' aria-current="page"' : ""}>home</a></li>
            <li><a href="/pricing/"${page === "pricing" ? ' aria-current="page"' : ""}>pricing</a></li>
            <li><a href="/faq/"${page === "faq" ? ' aria-current="page"' : ""}>faq</a></li>
            <li><a href="/about/"${page === "about" ? ' aria-current="page"' : ""}>about</a></li>
            <li><a href="${store(page)}">get the app</a></li>
          </ul>
        </div>
        <div class="foot-col">
          <p class="foot-label">free to read</p>
          <ul>
            <li><a href="/wind-down/"${page === "wind-down" ? ' aria-current="page"' : ""}>wind-down</a></li>
            <li><a href="/questions/"${page === "questions" ? ' aria-current="page"' : ""}>questions</a></li>
          </ul>
        </div>
        <div class="foot-col">
          <p class="foot-label">compared with</p>
          <ul>
${Object.values(ALT).map((a) => `            <li><a href="${a.path}"${page === a.page ? ' aria-current="page"' : ""}>${a.name.toLowerCase()}</a></li>`).join("\n")}
          </ul>
        </div>
        <div class="foot-col">
          <p class="foot-label">the small print</p>
          <ul>
            <li><a href="${SUPPORT}/terms">terms</a></li>
            <li><a href="${SUPPORT}/privacy">privacy</a></li>
            <li><a href="${SUPPORT}/support">help</a></li>
          </ul>
        </div>
      </nav>
      <p class="copy">inksomnia, 2026. come back tonight.</p>
    </div>
  </footer>
`;

const tail = (scripts) => `<noscript><p class="noscript">the hand-drawn parts of this page use a little javascript. everything it says is written here without it.</p></noscript>
<script src="/js/doodles.js" defer></script>
<script src="/js/vendor/scribble.js" defer></script>
${scripts.map((s) => `<script type="module" src="${s}"></script>`).join("\n")}
</body>
</html>
`;

const tick = `<svg class="mark tick" data-doodle="tick" data-crop="1" aria-hidden="true" focusable="false"></svg>`;
const li = (text) => `<li>${tick}<span>${text}</span></li>`;

/* ---------- the pages ---------- */

const pricing = () => {
  const page = "pricing";
  const description = "inksomnia is free to download, with 3 calls a week. inksomnia plus is $2.99 a week, $8.99 a month with 1 week free, or $69.99 a year with 2 weeks free. renews until you cancel, paid through apple.";
  return head({
    slug: page, path: "/pricing/",
    title: "pricing: inksomnia is free to start, plus from $2.99 a week",
    description,
    ogTitle: "inksomnia pricing: free to start, plus when you want more",
    ogDescription: "3 calls a week free. plus is $2.99 a week, $8.99 a month with 1 week free, or $69.99 a year with 2 weeks free.",
    alt: "three price slips pegged to a washing line under a crescent moon: weekly $2.99, monthly $8.99, yearly $69.99",
    schemas: [softwareApp(`${SITE}/pricing/`, `${SITE}/assets/og-pricing.png`, description), breadcrumb("pricing", "/pricing/")],
  }) + `<body>
${header(page)}
<main id="main">

  <section class="block sec pg-head" aria-labelledby="top-t">
    <div class="page two text-wide">
      <div>
        <p class="kicker">pricing</p>
        <h1 id="top-t">free to start. plus when you want more.</h1>
        <p class="lede">without plus you get 3 calls a week. plus is weekly, monthly or yearly, and the monthly and yearly plans start with a free week or two.</p>
      </div>
      <svg class="hero-doodle" data-doodle="heroMoon" data-pen="3.2" aria-hidden="true" focusable="false"></svg>
    </div>
  </section>

  <section class="block sec" id="compare" aria-labelledby="compare-t">
    <div class="page">
      <p class="kicker">free and plus</p>
      <h2 id="compare-t">what you get.</h2>
      <div class="plans">
        <div class="plan free">
          <h3>free</h3>
          <p class="plan-sub">what you get for nothing.</p>
          <ul>
            ${li("3 calls a week, up to 10 minutes each")}
            ${li("one drawing a night, in pen and ink")}
            ${li("the plain voice")}
            ${li("everything you make stays yours")}
          </ul>
        </div>
        <div class="plan plus">
          <svg class="tape" aria-hidden="true" focusable="false"></svg>
          <h3>inksomnia plus</h3>
          <p class="plan-sub">everything in free, and more of it.</p>
          <ul>
            ${li("a call every night, up to 30 minutes")}
            ${li("two drawings a night, in any style")}
            ${li("every voice, mood and costume")}
            ${li("morning calls, call-backs and bedtime stories")}
            ${li("a song for your month and your year")}
          </ul>
        </div>
      </div>
    </div>
  </section>

${slips(page, { kicker: "plus, on a washing line", heading: "three ways to have plus.", lead: "2 weeks free on the yearly plan, 1 week on the monthly. the weekly plan has no free trial." })}
  <section class="block sec" id="know" aria-labelledby="know-t">
    <div class="page">
      <p class="kicker">the small print, said plainly</p>
      <h2 id="know-t">good to know.</h2>
      <ul class="good-to-know">
        <li><strong>how it renews.</strong> plus renews every week, month or year until you cancel it in your apple account settings (settings, your name, subscriptions), at least 24 hours before it renews. you pay through apple, and apple handles refunds.</li>
        <li><strong>the free week or two.</strong> the monthly plan starts with 1 week free and the yearly plan with 2 weeks free. apple decides who can start a free trial. cancel at least a day before it ends and you won't pay for the plan.</li>
        <li><strong>prices.</strong> they are shown here in US dollars. the app shows the price in your own currency before you buy.</li>
        <li><strong>already paid and don't see plus?</strong> open the plus page in the app and tap "restore".</li>
        <li><strong>if you stop.</strong> you go back to 3 calls a week. everything you've made stays yours.</li>
      </ul>
      <p class="fine">more answers are on the <a href="/faq/">faq</a>, and the <a href="${SUPPORT}/support">help page</a> has the rest.</p>
    </div>
  </section>
</main>
${footer(page)}
` + tail(["/js/page.js"]);
};

const faq = () => {
  const page = "faq";
  const description = "how inksomnia works: the nightly call, missed calls, drawing styles, what happens to your data, deleting your account, friends, iPad, price and cancelling plus.";
  const qs = FAQ.map((q, i) => `        <div class="q"><details${i === 0 ? " open" : ""}>
          <summary><svg class="mark" data-doodle="arrowRight" aria-hidden="true" focusable="false"></svg><span>${esc(q.q)}</span></summary>
          <div class="a">${q.a.map((p) => `<p>${linked(p)}</p>`).join("")}</div>
        </details></div>`).join("\n");
  return head({
    slug: page, path: "/faq/",
    title: "faq: how inksomnia works, your data, and what it costs",
    description,
    ogTitle: "inksomnia faq: questions people ask about the night journal that calls you",
    ogDescription: "how the call works, what if you miss it, who draws the pictures, what happens to your data, and how to cancel.",
    alt: "two friends laughing over a golden loaf of bread in a floury kitchen, drawn in ink-blue dots, with the words inksomnia faq",
    schemas: [faqPage(), breadcrumb("faq", "/faq/")],
  }) + `<body>
${header(page)}
<main id="main">

  <section class="block sec pg-head" aria-labelledby="top-t">
    <div class="page two">
      <div>
        <p class="kicker">faq</p>
        <h1 id="top-t">questions people ask.</h1>
        <p class="lede">the night journal that phones you, answered plainly. if yours isn't here, the <a href="${SUPPORT}/support">help page</a> has more.</p>
      </div>
      <figure class="taped tilt-r">
        <svg class="tape tape-a" aria-hidden="true" focusable="false"></svg>
        <svg class="tape tape-b" aria-hidden="true" focusable="false"></svg>
        <div class="pic"><img src="/assets/art/kitchen.webp" width="760" height="1013" loading="lazy" decoding="async" alt="two friends laughing over a golden loaf of bread in a floury kitchen, a cat watching, drawn in ink-blue dots"></div>
        <figcaption>a night in the kitchen, from a call.</figcaption>
      </figure>
    </div>
  </section>

  <section class="block sec" id="questions" aria-label="questions and answers">
    <div class="page">
      <div class="qs">
${qs}
      </div>
    </div>
  </section>

${slips(page)}
</main>
${footer(page)}
` + tail(["/js/page.js"]);
};

const about = () => {
  const page = "about";
  const description = "inksomnia is a journal with company: it phones you at night, you talk about your day, and by morning it has made cartoons, a little limerick and a song from what you said.";
  const nights = [
    ["11:42pm", "the call", "it rings like a real phone call, at the time you pick. or spin the dial and call whenever you like."],
    ["12:30am", "the talk", "you talk about your day: the good bits, the awkward bits, the person who made you laugh. a friendly voice remembers what you told it last time."],
    ["2:10am", "the drawing", "while you sleep, it makes cartoons, a little limerick and a song from what you said, in the style you picked."],
    ["6:50am", "the morning", "your night is waiting. keep the ones you love, say \"nope\" to the ones you don't."],
  ];
  return head({
    slug: page, path: "/about/",
    title: "about: inksomnia, a journal with company",
    description,
    ogTitle: "about inksomnia: a journal with company, at night",
    ogDescription: "a journal that phones you at night, so there's no blank page. you talk, and by morning it has drawn your day.",
    alt: "a crescent moon in a window at night, drawn in ink-blue dots, with the words about inksomnia",
    schemas: [breadcrumb("about", "/about/")],
  }) + `<body>
${header(page)}
<main id="main">

  <section class="block sec pg-head" aria-labelledby="top-t">
    <div class="page two">
      <div>
        <p class="kicker">about</p>
        <h1 id="top-t">a journal with company.</h1>
        <p class="lede">inksomnia is an app for iPhone and iPad that phones you at night. you talk about your day, and by morning it has drawn it.</p>
      </div>
      <figure class="taped tilt-l">
        <svg class="tape tape-a" aria-hidden="true" focusable="false"></svg>
        <svg class="tape tape-b" aria-hidden="true" focusable="false"></svg>
        <div class="pic"><img src="/assets/art/window-moon.webp" width="1000" height="542" loading="lazy" decoding="async" alt="a full moon in a window with the curtain drawn back, in ink-blue dots"></div>
      </figure>
    </div>
  </section>

  <section class="block sec" id="why" aria-labelledby="why-t">
    <div class="page">
      <p class="kicker">why a phone call</p>
      <h2 id="why-t">no typing, no blank page.</h2>
      <p>most journals start with a blank page, and at the end of a long day a blank page is a lot to face. a phone call isn't. so inksomnia rings you at the time you pick, and all you have to do is pick up and talk.</p>
      <p>then it gets drawing. by morning your night is waiting as cartoons, a little limerick and a song, made from what you said. it's a journal with company, for the hour when everything is quiet.</p>
    </div>
  </section>

  <section class="block sec" id="night" aria-labelledby="night-t">
    <div class="page">
      <p class="kicker">one night, for example</p>
      <h2 id="night-t">from the call to the morning.</h2>
      <div class="night-line">
        <svg class="nl-rule" aria-hidden="true" focusable="false"></svg>
        <ol>
${nights.map(([time, name, text], i) => `        <li><svg class="nl-dot" data-doodle="${["telephoneHandset", "moonSmall", "star", "weatherSun"][i]}" data-crop="1" aria-hidden="true" focusable="false"></svg><span class="nl-time">${time}, ${name}</span><p>${text}</p></li>`).join("\n")}
        </ol>
      </div>
    </div>
  </section>

  <section class="block sec" id="honest" aria-labelledby="honest-t">
    <div class="page">
      <p class="kicker">what it is, and isn't</p>
      <h2 id="honest-t">said honestly.</h2>
      <ul class="not-list">
        ${li("the voice is an AI, and the drawings, verses and songs are made with AI from what you said. they can be wrong, odd or not to your taste. they are not drawn by hand.")}
        ${li("it's a journal with company, not therapy. it isn't medical advice and it isn't an emergency service. if you are in danger, call your local emergency number.")}
        ${li("your calls are yours. friends only ever see what you choose to send them, and you can delete your account any time in the app.")}
        ${li("it's for people who are 13 or older.")}
      </ul>
      <p class="links-row"><a href="/faq/">the faq</a> <a href="${SUPPORT}/privacy">privacy</a> <a href="${SUPPORT}/terms">terms</a> <a href="${SUPPORT}/support">help</a></p>
    </div>
  </section>

${slips(page)}
</main>
${footer(page)}
` + tail(["/js/page.js"]);
};

const windDown = () => {
  const page = "wind-down";
  const description = "a free wind-down for nights you can't sleep: a slow drawn breath (in 4, hold, out 6) and three sleep sounds, rain, crickets and the sea, made live in your browser. nothing plays until you tap.";
  return head({
    slug: page, path: "/wind-down/", night: true,
    title: "wind-down: slow breathing, rain, crickets and the sea, free",
    description,
    ogTitle: "a wind-down for nights you can't sleep",
    ogDescription: "breathe with a slow drawn shape, and put rain, crickets or the sea under it. free, in your browser, no recordings.",
    alt: "a lopsided hand-drawn loop for slow breathing under a crescent moon, with the words wind-down for nights you can't sleep",
    schemas: [breadcrumb("wind-down", "/wind-down/")],
  }) + `<body>
${header(page)}
<canvas class="wd-sky" id="wd-sky" aria-hidden="true"></canvas>
<main id="main">

  <section class="wd night" aria-labelledby="top-t">
    <div class="page">
      <p class="kicker">wind-down</p>
      <h1 id="top-t">for nights you can't sleep.</h1>
      <p class="lede">breathe with the shape: in for 4, hold for 2, out for 6. then, if you like, put a sound under it.</p>
      <div class="wd-grid">
        <div class="breath">
          <div class="breath-box">
            <svg class="breath-guide" id="breath-guide" aria-hidden="true" focusable="false"></svg>
            <svg class="breath-art" id="breath-art" aria-hidden="true" focusable="false"></svg>
            <p class="breath-say bare"><b id="breath-word">breathe in</b><span id="breath-count">1 of 4</span></p>
          </div>
          <div class="breath-ctl"><button class="pause" id="breath-toggle" type="button" aria-pressed="false">pause the breathing</button></div>
        </div>
        <div class="sounds">
          <h2>and a sound.</h2>
          <p class="lede">made live in your browser, no recordings. turn your volume down first, then tap one.</p>
          <div class="sound-row" role="group" aria-label="sleep sounds">
            <button class="snd" type="button" data-sound="rain" aria-pressed="false"><svg class="snd-art" data-doodle="rainDrop" data-crop="1" aria-hidden="true" focusable="false"></svg><span>rain</span></button>
            <button class="snd" type="button" data-sound="crickets" aria-pressed="false"><svg class="snd-art" data-doodle="cricket" data-crop="1" aria-hidden="true" focusable="false"></svg><span>crickets</span></button>
            <button class="snd" type="button" data-sound="sea" aria-pressed="false"><svg class="snd-art" data-doodle="seaWaves" data-crop="1" aria-hidden="true" focusable="false"></svg><span>the sea</span></button>
          </div>
          <p class="sound-note" id="sound-note" role="status">tap one to start. nothing plays until you do.</p>
          <p class="fine wd-fine">a gentle thing to do before sleep, not a treatment. the sounds are made on your device and fade out on their own after 45 minutes.</p>
        </div>
      </div>
    </div>
    <img class="wd-ground" src="/assets/art/dunes-near.webp" width="1800" height="520" alt="" loading="lazy" decoding="async">
  </section>

  <div class="day-rest cream">
${slips(page, { kicker: "when you're ready", heading: "it can call you.", lead: "inksomnia phones you at night. you talk about your day, and by morning it has drawn it. a journal with company, not therapy." })}
  </div>
</main>
${footer(page)}
` + tail(["/js/page.js", "/js/winddown.js"]);
};

/** The visible faq list (the same questions go into the page's FAQPage JSON-LD). */
const faqBlock = (list) => list.map((q, i) => `        <div class="q"><details${i === 0 ? " open" : ""}>
          <summary><svg class="mark" data-doodle="arrowRight" aria-hidden="true" focusable="false"></svg><span>${esc(q.q)}</span></summary>
          <div class="a">${q.a.map((p) => `<p>${linked(p)}</p>`).join("")}</div>
        </details></div>`).join("\n");

/** The picture beside a page heading: taped, or a cut-out with no frame. */
const artFigure = (art) => art.tape
  ? `<figure class="taped ${art.tilt}${art.h > art.w ? " portrait" : ""}">
        <svg class="tape tape-a" aria-hidden="true" focusable="false"></svg>
        <svg class="tape tape-b" aria-hidden="true" focusable="false"></svg>
        <div class="pic"><img src="/assets/art/${art.src}" width="${art.w}" height="${art.h}" loading="lazy" decoding="async" alt="${esc(art.alt)}"></div>${art.caption ? `\n        <figcaption>${art.caption}</figcaption>` : ""}
      </figure>`
  : `<figure class="cutout ${art.tilt}"><img src="/assets/art/${art.src}" width="${art.w}" height="${art.h}" loading="lazy" decoding="async" alt="${esc(art.alt)}"></figure>`;

/** One "alternative" page: who the other app suits, a side by side, when each one wins, a short FAQ. */
const alternative = (a) => {
  const page = a.page;
  const rows = [
    ["how you journal", a.them.journal, US.journal],
    ["what you get back", a.them.back, US.back],
    ["price", a.them.price, US.price],
    ["platforms", a.them.platforms, US.platforms],
    ["privacy basics", a.them.privacy, US.privacy],
  ];
  const row = ([label, them, us]) => `        <div class="vs-row">
          <h3>${label}</h3>
          <div class="vs-cell them"><p class="who">${a.name}</p><p>${linked(them)}</p></div>
          <div class="vs-cell us"><p class="who">inksomnia</p><p>${linked(us)}</p></div>
          <svg class="vs-rule" aria-hidden="true" focusable="false"></svg>
        </div>`;
  const qs = faqBlock(a.faq);
  const others = Object.values(ALT).filter((o) => o !== a);
  const art = artFigure(a.art);
  return head({
    slug: page, path: a.path,
    title: a.title,
    description: a.description,
    ogTitle: a.ogTitle,
    ogDescription: a.ogDescription,
    alt: a.ogAlt,
    schemas: [breadcrumb(`${a.name} alternative`, a.path), faqPage(a.faq)],
  }) + `<body>
${header(page)}
<main id="main">

  <section class="block sec pg-head" aria-labelledby="top-t">
    <div class="page two">
      <div>
        <p class="kicker">${a.name} alternative</p>
        <h1 id="top-t">${esc(a.h1)}</h1>
        <p class="lede">${esc(a.opening)}</p>
      </div>
      ${art}
    </div>
  </section>

  <section class="block sec" id="compare" aria-labelledby="compare-t">
    <div class="page">
      <p class="kicker">side by side</p>
      <h2 id="compare-t">${a.name} and inksomnia, plainly.</h2>
      <p class="fine vs-note">prices are in US dollars, as of december 2026. they change, so check ${esc(a.name)}'s own page (<a href="${a.site.url}">${a.site.label}</a>) before you decide.</p>
      <div class="vs">
${rows.map(row).join("\n")}
      </div>
    </div>
  </section>

  <section class="block sec" id="better" aria-labelledby="better-t">
    <div class="page">
      <p class="kicker">fair is fair</p>
      <h2 id="better-t">when ${a.name} is the better pick.</h2>
      <p class="pick-lead">go with ${esc(a.name)} if</p>
      <ul class="not-list">
        ${a.better.map((t) => li(esc(t))).join("\n        ")}
      </ul>
    </div>
  </section>

  <section class="block sec" id="fits" aria-labelledby="fits-t">
    <div class="page">
      <p class="kicker">and the other way round</p>
      <h2 id="fits-t">when inksomnia fits better.</h2>
      <div class="plan plus pick-us">
        <svg class="tape" aria-hidden="true" focusable="false"></svg>
        <p class="pick-lead">go with inksomnia if</p>
        <ul>
          ${a.fits.map((t) => li(esc(t))).join("\n          ")}
        </ul>
      </div>
    </div>
  </section>

  <section class="block sec" id="questions" aria-labelledby="questions-t">
    <div class="page">
      <p class="kicker">questions</p>
      <h2 id="questions-t">${a.name} and inksomnia, asked.</h2>
      <div class="qs">
${qs}
      </div>
    </div>
  </section>

  <section class="block sec" id="small-print" aria-labelledby="small-print-t">
    <div class="page">
      <h2 class="sr" id="small-print-t">how this page was checked</h2>
      <p class="fine">every fact about ${esc(a.name)} on this page was read from its own website, help pages or App Store listing on 14 december 2026. apps change, so look at theirs too. ${esc(a.name)} and the other names on this page belong to their owners, and inksomnia isn't connected to them.</p>
      <p class="links-row">${others.map((o) => `<a href="${o.path}">inksomnia and ${o.name.toLowerCase()}</a>`).join(" ")}<a href="/pricing/">inksomnia pricing</a></p>
    </div>
  </section>

${slips(page, { kicker: "if the call sounds right", heading: "ring ring, tonight.", lead: "free to download, with 3 calls a week. if you want more, plus has a free week or two. it's a journal with company, not therapy." })}
</main>
${footer(page)}
` + tail(["/js/page.js"]);
};

/* ---------- the question pages: /questions/ and one page for each question ---------- */

const TODAY = "2026-12-14";
/** Text with [links] and a little <strong>/<em> markup. */
const rich = (s) => linked(s).replace(/&lt;(\/?(?:strong|em))&gt;/g, "<$1>");
const mark = (name, cls = "") => `<svg class="mark ${cls}" data-doodle="${name}" data-crop="1" aria-hidden="true" focusable="false"></svg>`;
const bullet = (name, text) => `<li>${mark(name, name)}<span>${text}</span></li>`;

/** One block of a question page's body. Each kind is a different look: a list, steps, notes, a sheet, a flow, two boxes, cards. */
const block = (b) => {
  if (b.p) return `      <p>${rich(b.p)}</p>`;
  if (b.ul) return `      <ul class="not-list">\n${b.ul.map((t) => `        ${bullet("tick", rich(t))}`).join("\n")}\n      </ul>`;
  if (b.ol) return `      <ol class="q-steps">\n${b.ol.map((t) => `        <li>${rich(t)}</li>`).join("\n")}\n      </ol>`;
  if (b.steps) return `      <ol class="big-steps">\n${b.steps.map((t) => `        <li><p>${rich(t)}</p></li>`).join("\n")}\n      </ol>`;
  if (b.notes) return `      <ul class="note-grid">\n${b.notes.map((t) => `        <li class="nt">${esc(t)}</li>`).join("\n")}\n      </ul>`;
  if (b.sheet) return `      <div class="taped sheet tilt-l">
        <svg class="tape tape-a" aria-hidden="true" focusable="false"></svg>
        <svg class="tape tape-b" aria-hidden="true" focusable="false"></svg>
        <div class="paper">\n${b.sheet.map((t) => `          <p>${esc(t)}<svg class="vs-rule" aria-hidden="true" focusable="false"></svg></p>`).join("\n")}\n        </div>
      </div>`;
  if (b.flow) {
    const dots = ["moonSmall", "telephoneHandset", "speaker", "star"];
    return `      <div class="night-line">
        <svg class="nl-rule" aria-hidden="true" focusable="false"></svg>
        <ol>\n${b.flow.map(([step, name, text], i) => `          <li><svg class="nl-dot" data-doodle="${dots[i % dots.length]}" data-crop="1" aria-hidden="true" focusable="false"></svg><span class="nl-time">${step}: ${esc(name)}</span><p>${rich(text)}</p></li>`).join("\n")}\n        </ol>
      </div>`;
  }
  if (b.pair) {
    const box = (cls, d, name) => `        <div class="plan ${cls}">${cls === "plus" ? '\n          <svg class="tape" aria-hidden="true" focusable="false"></svg>' : ""}
          <h3>${esc(d.title)}</h3>
          <ul>\n${d.items.map((t) => `            ${bullet(name, rich(t))}`).join("\n")}\n          </ul>
        </div>`;
    return `      <div class="plans">\n${box("free", b.pair.found, "tick")}\n${box("plus", b.pair.unknown, "arrowRight")}\n      </div>`;
  }
  if (b.cards) return `      <div class="q-cards">\n${b.cards.map(([doodle, title, text]) => `        <div class="plan q-card">${mark(doodle, "q-card-art")}<h3>${esc(title)}</h3><p>${rich(text)}</p></div>`).join("\n")}\n      </div>`;
  throw new Error("unknown block");
};

const section = (sec) => `  <section class="block sec${sec.night ? " night band" : ""}" id="${sec.id}" aria-labelledby="${sec.id}-t">
    <div class="page">
      <p class="kicker">${esc(sec.kicker)}</p>
      <h2 id="${sec.id}-t">${esc(sec.h2)}</h2>
${sec.blocks.map(block).join("\n")}
    </div>
  </section>
`;

const articleLd = (q, path) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: q.title,
  description: q.description,
  datePublished: TODAY,
  dateModified: TODAY,
  inLanguage: "en",
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE}${path}` },
  image: [`${SITE}/assets/og-q-${q.slug}.png`],
  author: { "@type": "Organization", name: "inksomnia", url: `${SITE}/` },
  publisher: { "@type": "Organization", name: "inksomnia", url: `${SITE}/`, logo: { "@type": "ImageObject", url: `${SITE}/apple-touch-icon.png` } },
});

const questionPage = (q) => {
  const page = `q-${q.slug}`;
  const path = `/${q.slug}/`;
  const related = q.more.map((slug) => QUESTIONS.find((o) => o.slug === slug));
  const schemas = [articleLd(q, path), breadcrumb(q.h1, path, { name: "questions", path: "/questions/" })];
  if (q.faq) schemas.push(faqPage(q.faq));
  return head({
    slug: page, path,
    title: q.title,
    description: q.description,
    ogTitle: q.title,
    ogDescription: q.description,
    alt: q.ogAlt,
    schemas,
  }) + `<body>
${header(page)}
<main id="main">

  <section class="block sec pg-head" aria-labelledby="top-t">
    <div class="page two">
      <div>
        <p class="kicker">a question</p>
        <h1 id="top-t">${esc(q.h1)}</h1>
        <div class="lede answer">${q.answer.map((p) => `<p>${rich(p)}</p>`).join("")}</div>
      </div>
      ${artFigure(q.art)}
    </div>
  </section>

${q.sections.map(section).join("\n")}
${q.faq ? `  <section class="block sec" id="questions" aria-labelledby="questions-t">
    <div class="page">
      <p class="kicker">quick answers</p>
      <h2 id="questions-t">a few more questions.</h2>
      <div class="qs">
${faqBlock(q.faq)}
      </div>
    </div>
  </section>
` : ""}
  <section class="block sec" id="sources" aria-labelledby="sources-t">
    <div class="page">
      <p class="kicker">where this comes from</p>
      <h2 id="sources-t">sources.</h2>
      <p class="fine">every health claim on this page is from these pages, read on 14 december 2026. this is general information, not medical advice. if you're worried about your health, talk to a doctor.</p>
      <ul class="src-list">
${q.sources.map(([name, url]) => `        <li><a href="${url}">${esc(name)}</a></li>`).join("\n")}
      </ul>
      <p class="links-row">${related.map((o) => `<a href="/${o.slug}/">${esc(o.h1)}</a>`).join(" ")}<a href="/questions/">all the questions</a></p>
    </div>
  </section>

${slips(page, { kicker: "only if you like", heading: "or let it call you.", lead: rich(q.call) + " free to download, with 3 calls a week." })}</main>
${footer(page)}
` + tail(["/js/page.js"]);
};

const questionsIndex = () => {
  const page = "questions";
  const description = "short, plain answers to six questions about sleep, journaling and remembering your days: what to do when you can't sleep, what to write before bed, how to journal if you hate writing, voice journaling and more.";
  const doodles = ["moonSmall", "noteSlip", "inkBottle", "speaker", "zzz", "star"];
  const cards = QUESTIONS.map((q, i) => `        <a class="plan q-link" href="/${q.slug}/">${mark(doodles[i], "q-card-art")}<h2>${esc(q.h1)}</h2><p>${esc(plain(q.answer[0]).replace(/\s*\((the NHS|the Sleep Foundation)[^)]*\)/g, ""))}</p><span class="q-go">read the answer</span></a>`).join("\n");
  const itemList = { "@context": "https://schema.org", "@type": "CollectionPage", name: "questions", url: `${SITE}/questions/`, description,
    mainEntity: { "@type": "ItemList", itemListElement: QUESTIONS.map((q, i) => ({ "@type": "ListItem", position: i + 1, name: q.h1, url: `${SITE}/${q.slug}/` })) } };
  return head({
    slug: page, path: "/questions/",
    title: "questions: sleep, journaling and remembering your days",
    description,
    ogTitle: "questions about sleep, journaling and remembering your days",
    ogDescription: "short, plain answers: what to do when you can't sleep, what to write before bed, voice journaling and more.",
    alt: "a full moon in a window with the curtain drawn back, in ink-blue dots, with the word questions",
    schemas: [itemList, breadcrumb("questions", "/questions/")],
  }) + `<body>
${header(page)}
<main id="main">

  <section class="block sec pg-head" aria-labelledby="top-t">
    <div class="page two text-wide">
      <div>
        <p class="kicker">questions</p>
        <h1 id="top-t">questions, answered plainly.</h1>
        <p class="lede">six questions people ask about sleep, journaling and remembering their days. each page starts with the short answer, then the detail, and says where it comes from.</p>
      </div>
      <svg class="hero-doodle" data-doodle="heroMoon" data-pen="3.2" aria-hidden="true" focusable="false"></svg>
    </div>
  </section>

  <section class="block sec" id="list" aria-label="the questions">
    <div class="page">
      <div class="q-links">
${cards}
      </div>
    </div>
  </section>

${slips(page, { kicker: "and, if you'd like company at night", heading: "it can call you.", lead: "inksomnia is an iPhone journal that phones you at night. free to download, with 3 calls a week. it's a journal with company, not therapy." })}</main>
${footer(page)}
` + tail(["/js/page.js"]);
};

const pages = {
  pricing: pricing(), faq: faq(), about: about(), "wind-down": windDown(),
  ...Object.fromEntries(Object.values(ALT).map((a) => [a.path.replace(/\//g, ""), alternative(a)])),
  questions: questionsIndex(),
  ...Object.fromEntries(QUESTIONS.map((q) => [q.slug, questionPage(q)])),
};
/** Puts a section's label and heading in a .sec-head and the rest in a .sec-body, so wide screens can set them side by side.
 *  Sections that hold something wide (the side by side table, two boxes) stay one column. */
const split = (html) => html.replace(
  /(<section class="block sec(?: night band)?" [^>]*>\n    <div class="page">\n)(      <p class="kicker">.*?<\/p>\n      <h2[^>]*>.*?<\/h2>\n)([\s\S]*?)(\n    <\/div>\n  <\/section>)/g,
  (all, open, headPart, body, close) => /class="(vs|plans)"/.test(body) ? all
    : `${open.replace('class="page"', 'class="page split"')}      <div class="sec-head">\n${headPart}      </div>\n      <div class="sec-body">\n${body}\n      </div>${close}`);

for (const [slug, rawHtml] of Object.entries(pages)) {
  const html = split(rawHtml);
  mkdirSync(join(ROOT, slug), { recursive: true });
  writeFileSync(join(ROOT, slug, "index.html"), html);
  console.log(`wrote ${slug}/index.html (${html.length} bytes)`);
}
stamp();
