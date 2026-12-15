// The slow scroll: smooth scrolling, the sticky scenes, the sofa that sits in front of the title,
// words that rise like breath, a drawing that fills in, the sky that comes up, the curtains.
// Everything here only adds motion: the page already reads fine without it.
const PINNED = "(min-height: 740px), (min-width: 900px) and (min-height: 620px)";
const WIDE = "(min-width: 700px) and (orientation: landscape)";
const FINE = "(hover: hover) and (pointer: fine)";
const NIGHT = "#1F3FD1", CREAM = "#FBFBF8";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const lerp = (a, b, t) => a + (b - a) * t;

export function drawOn(svg, p) {
  svg.querySelectorAll(".scribble-hand path").forEach((path) => {
    if (!path.hasAttribute("pathLength")) { path.setAttribute("pathLength", "1"); path.style.strokeDasharray = "1 1.01"; }
    path.style.strokeDashoffset = String(1 - Math.max(0, Math.min(1, p)));
  });
}

function nightTime(p) {
  const start = 23 * 60 + 20, span = 450;           // 11:20pm to 6:50am
  const m = Math.round(start + span * Math.min(1, p)) % 1440;
  const h = Math.floor(m / 60), mm = m % 60;
  return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
}

export function initScenes({ phone, phoneApi, onClock, sound }) {
  const { gsap, ScrollTrigger, Lenis } = window;
  if (!gsap || !ScrollTrigger) return null;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const root = document.documentElement;
  let inCream = false, morningLate = false;
  function sync() { root.classList.toggle("on-cream", inCream || morningLate); root.classList.toggle("in-day", inCream); }

  // ---- smooth scroll
  let lenis = null;
  if (Lenis) {
    lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute("href") === "#") return;
      const target = document.querySelector(a.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { duration: 1.8, offset: 0 });
      history.replaceState(null, "", a.getAttribute("href"));
    });
  }

  // ---- the hero: the title is behind the sofa; layers drift at their own speeds
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl.from(".hero-title span", { yPercent: 55, opacity: 0, duration: 2.2 }, 0.1)
    .from(".l-window", { opacity: 0, scale: 1.08, duration: 3 }, 0)
    .from(".l-girl", { yPercent: 14, opacity: 0, duration: 2.4 }, 0.4)
    .from(".l-far, .l-near", { opacity: 0, duration: 2.4 }, 0.2)
    .from(".hero-text > *, .scroll-hint", { yPercent: 40, opacity: 0, stagger: 0.14, duration: 1.4 }, 1.3);

  const heroLayers = [[".l-window", 0.3, 0.9], [".l-far", 0.2, 0.5], [".hero-title span", -0.1, 0.3], [".l-girl", 0.07, 1.4], [".l-near", -0.06, 2.4]];
  gsap.matchMedia().add("all", () => {
    heroLayers.forEach(([sel, speed]) => {
      gsap.fromTo(sel, { y: 0 }, { y: () => innerHeight * speed, ease: "none", immediateRender: false, scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
    });
    gsap.fromTo(".hero-text, .scroll-hint", { y: 0, opacity: 1 }, { y: () => -innerHeight * 0.12, opacity: 0, ease: "none", immediateRender: false, scrollTrigger: { trigger: "#hero", start: "top top", end: () => (innerWidth < 700 ? "40% top" : "60% top"), scrub: true, invalidateOnRefresh: true } });
  });
  gsap.matchMedia().add(FINE, () => {
    // the pointer moves the layers a little, as if you were leaning
    const setters = heroLayers.map(([sel, , depth]) => [gsap.quickTo(sel, "xPercent", { duration: 1.4, ease: "power3" }), gsap.quickTo(sel, "rotation", { duration: 2, ease: "power3" }), depth]);
    const move = (e) => {
      const nx = (e.clientX / innerWidth - 0.5) * 2;
      setters.forEach(([qx, qr, depth]) => { qx(-nx * depth * 1.2); qr(nx * depth * 0.12); });
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  });

  // ---- which scenes are sticky depends on the screen
  const mm = gsap.matchMedia();
  mm.add({ pinned: PINNED, wide: WIDE }, (ctx) => {
    const pinned = ctx.conditions.pinned, wide = ctx.conditions.wide;
    const range = { start: pinned ? "top 75%" : "top 85%", end: pinned ? "bottom bottom" : "bottom 30%" };
    const scene = (id, build, extra = {}) => {
      const el = document.getElementById(id);
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      build(tl, el);
      return ScrollTrigger.create({ trigger: el, ...range, scrub: true, animation: tl, invalidateOnRefresh: true, ...extra });
    };

    // 1. it calls you
    scene("calls", (tl, el) => {
      tl.from($$(".scene-copy > *", el), { y: 46, opacity: 0, stagger: 0.04, duration: 0.14, ease: "power2.out" }, 0.04)
        .from(phone, { y: 90, opacity: 0, scale: 0.9, duration: 0.2, ease: "power2.out", transformOrigin: "50% 100%" }, 0.06)
        .fromTo(".halo", { scale: 0.6, opacity: 0.1 }, { scale: 1.15, opacity: 0.6, duration: 0.9 }, 0)
        .fromTo(".lamp", { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }, 0)
        .to(".lamp", { y: -50, duration: 0.7 }, 0.3)
        .to(phone, { y: -12, duration: 0.75 }, 0.25);
    }, {
      onUpdate: (self) => {
        if (self.progress > 0.58 && phoneApi.mode === "ring") phoneApi.pickUp();
        else if (self.progress < 0.42 && phoneApi.mode === "up") { phoneApi.reset(); document.getElementById("whisper").textContent = ""; }
      },
      onToggle: (self) => { if (self.isActive && sound) sound.startRing(); else if (sound) sound.stopRing(); },
    });

    // 2. you talk about your day: words rise like breath
    scene("talks", (tl, el) => {
      const H = () => el.querySelector(".stage").clientHeight;
      const W = () => el.querySelector(".stage").clientWidth;
      tl.from($$(".scene-copy > *", el), { y: 46, opacity: 0, stagger: 0.05, duration: 0.14, ease: "power2.out" }, 0.04)
        .from(".plate", { y: 90, opacity: 0, scale: 1.06, duration: 0.24, ease: "power2.out" }, 0.04)
        .to(".plate", { y: -50, duration: 0.9 }, 0.2)
        .fromTo(el.querySelector(".ground"), { y: 90 }, { y: -40, duration: 1 }, 0)
        .from(".smoke", { opacity: 0, duration: 0.25, ease: "power2.out" }, 0.04)
        .fromTo(".s-far", { y: 120 }, { y: -160, duration: 1 }, 0)
        .fromTo(".s-near", { y: 200 }, { y: -420, duration: 1 }, 0);
      // words rise one or two at a time into clear sky: beside the picture on wide screens,
      // one at a time above it on narrow ones. never on top of each other or of the picture.
      const words = $$(".breath li", el);
      const plate = $(".plate", el), copy = $(".scene-copy", el);
      const box = (n) => { const s = el.querySelector(".stage").getBoundingClientRect(), r = n.getBoundingClientRect(); return { l: r.left - s.left, t: r.top - s.top, r: r.right - s.left, b: r.bottom - s.top }; };
      const slotsWide = [0.58, 0.72, 0.86];
      const gap = wide ? 0.11 : 0.12, life = wide ? 0.2 : 0.11;
      words.forEach((li, i) => {
        const t0 = 0.18 + i * gap;
        const place = () => {
          const p = box(plate), c = box(copy), W = el.querySelector(".stage").clientWidth;
          if (wide && p.l > W * 0.4) {
            // the strip between the words of the scene and the picture, under the copy
            const room = Math.max(0, p.l - 40 - li.offsetWidth - 30);
            const x = 30 + Math.min(room, [0.02, 0.2, 0.08][i % 3] * W);
            const y = Math.max(c.b + 100, el.querySelector(".stage").clientHeight * slotsWide[i % 3]);
            return { x, y };
          }
          // narrow: centred in the gap between the words and the picture
          const x = Math.max(24, (W - li.offsetWidth) / 2);
          const y = Math.max(c.b + 56, (c.b + p.t) / 2 - li.offsetHeight / 2 + 20);
          return { x, y };
        };
        tl.fromTo(li, { x: () => place().x, y: () => place().y + 50, opacity: 0 },
          { x: () => place().x + (i % 2 ? 10 : -10), y: () => place().y - 40, duration: life, ease: "none" }, t0)
          .to(li, { opacity: 1, duration: life * 0.25, ease: "power1.out" }, t0)
          .to(li, { opacity: 0, duration: life * 0.3, ease: "power1.in" }, t0 + life * 0.7);
      });
    });

    // 3. it draws while you sleep: pen, then colour
    scene("draws", (tl, el) => {
      const fill = $(".frame .fill", el), pen = $(".penline", el);
      const fx = { p: 0, d: 0 };
      tl.from($$(".scene-copy > *", el), { y: 46, opacity: 0, stagger: 0.05, duration: 0.14, ease: "power2.out" }, 0.04)
        .from(".frame", { y: 110, opacity: 0, rotation: 4, duration: 0.24, ease: "power2.out" }, 0.04)
        .from(".tape", { scale: 0, opacity: 0, duration: 0.08, stagger: 0.04, ease: "back.out(2)" }, 0.22)
        .to(fx, { d: 1, duration: 0.3, onUpdate: () => drawOn(pen, fx.d) }, 0.28)
        .to(fx, { p: 1, duration: 0.34, onUpdate: () => fill.style.setProperty("--p", fx.p.toFixed(3)) }, 0.52)
        .fromTo(el.querySelector(".ground"), { y: 90 }, { y: -40, duration: 1 }, 0)
        .to(".frame", { rotation: -1.2, y: -16, duration: 0.7 }, 0.3);
      fill.style.setProperty("--p", "0");
      drawOn(pen, 0);
    });

    // 4. by morning: the sky comes up, the curtains open
    scene("morning", (tl, el) => {
      const sky = $(".sky", el), copy = $(".scene-copy", el);
      const fx = { lift: 0 };
      const paint = () => {
        const l = fx.lift, g1 = l * 125;
        sky.style.setProperty("--g1", `${g1.toFixed(1)}%`);
        sky.style.setProperty("--g2", `${(g1 + 18).toFixed(1)}%`);
        sky.style.setProperty("--g3", `${(g1 + 55).toFixed(1)}%`);
        const night = l < 0.62;
        copy.style.color = night ? CREAM : NIGHT;
        morningLate = !night;
        sync();
      };
      tl.from($$(".scene-copy > *:not(.verse)", el), { y: 46, opacity: 0, stagger: 0.05, duration: 0.14, ease: "power2.out" }, 0.03)
        .from(".curtain-stage", { y: 100, opacity: 0, duration: 0.22, ease: "power2.out" }, 0.04)
        .to(fx, { lift: 1, duration: 0.5, onUpdate: paint }, 0.12)
        .fromTo(".verse", { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" }, 0.78)
        .to(".curtain.cl", { scaleX: 0.26, duration: 0.28, ease: "power2.inOut" }, 0.5)
        .to(".curtain.cr", { scaleX: 0.26, duration: 0.28, ease: "power2.inOut" }, 0.5)
        .fromTo(".cartoon img", { scale: 1.12 }, { scale: 1, duration: 0.3, ease: "power2.out" }, 0.5);
      gsap.set(".verse", { opacity: 0 });
      paint();
    });
    return () => { morningLate = false; sync(); };
  });

  // ---- the day: things come in as you reach them
  const dayEls = $$(".block .page > *, .block .more, .end .page .end-copy > *, .desk, .line-scroll, .swipe");
  gsap.set(dayEls, { opacity: 0, y: 36 });
  // shown however they are reached: scrolled to, jumped past (a link, a fast fling) or come back up to
  const show = (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.1, duration: 1, ease: "power2.out", overwrite: true });
  ScrollTrigger.batch(dayEls, { start: "top 92%", once: true, onEnter: show, onLeave: show, onEnterBack: show });

  // ---- the clock of the night, and who is dark and who is light
  ScrollTrigger.create({ trigger: "#six", start: "top 70px", endTrigger: "#end", end: "bottom top", onToggle: (s) => { inCream = s.isActive; sync(); } });
  const track = $(".night-clock");
  ScrollTrigger.create({
    trigger: "#hero", start: "top top", endTrigger: "#morning", end: "bottom bottom",
    onUpdate: (self) => {
      const p = self.progress;
      onClock?.({ p, time: nightTime(p) });
      if (track && track.clientHeight) root.style.setProperty("--ride", `${(p * (track.clientHeight - 34)).toFixed(1)}px`);
    },
  });
  ScrollTrigger.create({ trigger: "#six", start: "top 90%", onEnter: () => onClock?.({ p: 1, time: "7:10am", day: true }), onLeaveBack: () => onClock?.({ p: 0.99, time: nightTime(1), day: false }) });

  addEventListener("load", () => ScrollTrigger.refresh());
  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
  return { lenis, refresh: () => ScrollTrigger.refresh() };
}
