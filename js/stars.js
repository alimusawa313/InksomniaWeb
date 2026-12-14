// A fixed field of small twinkling stars behind the night scenes. A few are the pale warm yellow
// (the only warm colour on the site); they drift very slowly and sit a little deeper than the page.
const WARM = "255, 232, 154", COOL = "251, 251, 248";

export function startStars(canvas, { still = false } = {}) {
  const ctx = canvas.getContext("2d");
  let w = 0, h = 0, dpr = 1, stars = [], raf = 0, scrollY = 0, last = 0;

  function seed() {
    const count = Math.round(Math.min(170, Math.max(60, (w * h) / 9500)));
    let s = 7;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    stars = Array.from({ length: count }, () => {
      const deep = rnd();
      return { x: rnd(), y: rnd(), r: 0.5 + deep * 1.5, depth: 0.04 + deep * 0.22, ph: rnd() * 6.28, sp: 0.4 + rnd() * 1.4, warm: rnd() < 0.09, drift: 0.002 + rnd() * 0.006 };
    });
  }
  function size() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
  }
  function frame(t) {
    // 24 frames a second is plenty for twinkling, and nothing at all once it is daytime
    if (!still && (t - last < 41 || document.documentElement.classList.contains("in-day"))) { raf = requestAnimationFrame(frame); return; }
    const dt = Math.min(0.05, (t - last) / 1000 || 0); last = t;
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      s.y -= s.drift * dt * (still ? 0 : 1);
      if (s.y < -0.02) s.y += 1.04;
      const y = (((s.y * h - scrollY * s.depth) % (h + 20)) + h + 20) % (h + 20) - 10;
      const tw = still ? 0.8 : 0.45 + 0.55 * Math.sin(t / 1000 * s.sp + s.ph);
      ctx.fillStyle = `rgba(${s.warm ? WARM : COOL}, ${(0.25 + 0.7 * tw).toFixed(3)})`;
      const px = Math.round(s.x * w * 10) / 10, r = s.r * (0.8 + 0.3 * tw);
      ctx.fillRect(px - r / 2, y - r / 2, r * 1.4, r);   // a tiny lopsided dot, not a perfect circle
    }
    if (!still) raf = requestAnimationFrame(frame);
  }
  size();
  let sizing = 0;
  window.addEventListener("resize", () => { cancelAnimationFrame(sizing); sizing = requestAnimationFrame(() => { size(); if (still) frame(0); }); });
  window.addEventListener("scroll", () => { scrollY = window.scrollY; if (still) frame(0); }, { passive: true });
  document.addEventListener("visibilitychange", () => { cancelAnimationFrame(raf); if (!document.hidden && !still) raf = requestAnimationFrame(frame); });
  raf = requestAnimationFrame(frame);
  return { stop: () => cancelAnimationFrame(raf) };
}
