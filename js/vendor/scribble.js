// Vendored from the app repo (marketing/kit/scribble.js, origin/main). Changed here: shaky() measures each stroke once. Not minified.
// The app's pen, for the films: a doodle from doodles.js drawn as a wobbly pen line, the way
// ScribbleStroke draws it on the phone. Everything is seeded, so every frame renders the same.
//
//   Scribble.mount("#phone", "telephoneBody", { seed: 4, width: 3 })   // builds the drawing
//   Scribble.drawIn(tl, "#phone", 0.4, 0.6)                              // the pen draws it
//   Scribble.boil(tl, "#phone", 0, 8)                                    // redrawn by a slightly different hand
(function () {
  const DOODLES = window.SCRIBBLE_DOODLES || {};
  const NS = "http://www.w3.org/2000/svg";
  /** How often a boiling line is redrawn, as in ScribbleMotion.boilInterval. */
  const BOIL_INTERVAL = 0.14;
  const HANDS = 3;

  function random(seed) {
    let state = (Math.abs(Math.floor(seed)) * 2654435761 + 1013904223) >>> 0 || 1;
    return () => {
      state ^= state << 13; state >>>= 0;
      state ^= state >>> 17;
      state ^= state << 5; state >>>= 0;
      return state / 4294967296;
    };
  }

  let measurer;
  function measuringPath(d) {
    if (!measurer) {
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("width", "0");
      svg.setAttribute("height", "0");
      svg.style.position = "absolute";
      svg.style.visibility = "hidden";
      measurer = document.createElementNS(NS, "path");
      svg.appendChild(measurer);
      document.body.appendChild(svg);
    }
    measurer.setAttribute("d", d);
    return measurer;
  }

  /** The doodle's path split at each "M", so every pen lift stays a lift. */
  function strokes(d) {
    return d.split(/(?=M)/).map((part) => part.trim()).filter(Boolean);
  }

  /** Points along a stroke and the sideways direction at each, measured once and shared by
   *  every hand (the site's change: measuring was most of the page's start-up time). */
  const MAX_POINTS = 220;
  const samples = new Map();
  function sample(d) {
    if (samples.has(d)) return samples.get(d);
    const path = measuringPath(d);
    const length = path.getTotalLength();
    const step = Math.max(1.2, Math.min(4, length / 60), length / MAX_POINTS);
    const count = Math.max(2, Math.ceil(length / step));
    const pts = [];
    for (let index = 0; index <= count; index += 1) {
      const here = path.getPointAtLength((length * index) / count);
      pts.push([here.x, here.y]);
    }
    const normals = pts.map((_, i) => {
      const a = pts[Math.min(count, i + 1)], b = pts[Math.max(0, i - 1)];
      const nx = -(a[1] - b[1]), ny = a[0] - b[0];
      const size = Math.hypot(nx, ny) || 1;
      return [nx / size, ny / size];
    });
    const out = { length, count, pts, normals };
    samples.set(d, out);
    return out;
  }

  /** One stroke traced by a hand that shakes a little: points along it, each pushed sideways by
   *  a smooth seeded wobble of about `tremor` units. */
  function shaky(d, seed, tremor) {
    const { length, count, pts, normals } = sample(d);
    const next = random(seed);
    const phaseA = next() * Math.PI * 2;
    const phaseB = next() * Math.PI * 2;
    const waveA = 0.05 + next() * 0.05;
    const waveB = 0.13 + next() * 0.08;
    let out = "M";
    for (let index = 0; index <= count; index += 1) {
      const at = (length * index) / count;
      const push = tremor * (0.65 * Math.sin(at * waveA + phaseA) + 0.35 * Math.sin(at * waveB + phaseB));
      const x = pts[index][0] + normals[index][0] * push, y = pts[index][1] + normals[index][1] * push;
      out += (index ? " L" : "") + x.toFixed(2) + " " + y.toFixed(2);
    }
    return out;
  }

  function element(target) {
    return typeof target === "string" ? document.querySelector(target) : target;
  }

  /**
   * Draws `name` into the element (an <svg> or anything, which gets one) at the element's size.
   * Options: seed, width (pen width in px at the drawn size), tremor (doodle units), fill
   * (a colour: the doodle's closed shape filled instead of stroked), color, size ([w, h] in px,
   * when the element can't be measured yet), aspect (preserveAspectRatio).
   */
  function mount(target, name, options = {}) {
    const host = element(target);
    // A name from the app, or a drawing of the film's own: { d, w, h }.
    const doodle = typeof name === "string" ? DOODLES[name] : name;
    if (!host || !doodle) throw new Error(`no doodle ${name} for ${target}`);
    const { seed = 0, width = 2.6, tremor = 0.9, fill = null, color = "currentColor" } = options;
    let svg = host;
    if (host.tagName.toLowerCase() !== "svg") {
      svg = document.createElementNS(NS, "svg");
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      host.appendChild(svg);
    }
    svg.setAttribute("viewBox", `0 0 ${doodle.w} ${doodle.h}`);
    svg.setAttribute("preserveAspectRatio", options.aspect || "xMidYMid meet");
    svg.style.overflow = "visible";
    // Pen width is given in screen pixels; the viewBox scales it, so undo that.
    // The drawn size: given, for a drawing on a clip that isn't on screen yet; else measured.
    const box = options.size ? { width: options.size[0], height: options.size[1] } : host.getBoundingClientRect();
    const scale = Math.min(box.width / doodle.w, box.height / doodle.h) || 1;
    const hands = [];
    for (let hand = 0; hand < HANDS; hand += 1) {
      const group = document.createElementNS(NS, "g");
      group.setAttribute("class", "scribble-hand");
      group.style.opacity = hand === 0 ? "1" : "0";
      if (fill) {
        const shape = document.createElementNS(NS, "path");
        shape.setAttribute("d", fill === true ? doodle.d : doodle.d);
        shape.setAttribute("fill", typeof fill === "string" ? fill : color);
        shape.setAttribute("stroke", "none");
        group.appendChild(shape);
      } else {
        strokes(doodle.d).forEach((part, index) => {
          const line = document.createElementNS(NS, "path");
          line.setAttribute("d", shaky(part, seed * 97 + hand * 31 + index * 7 + 1, tremor));
          line.setAttribute("fill", "none");
          line.setAttribute("stroke", color);
          line.setAttribute("stroke-width", String(width / scale));
          line.setAttribute("stroke-linecap", "round");
          line.setAttribute("stroke-linejoin", "round");
          group.appendChild(line);
        });
      }
      svg.appendChild(group);
      hands.push(group);
    }
    svg.__scribbleHands = hands;
    return svg;
  }

  function hands(target) {
    const host = element(target);
    const svg = host.tagName.toLowerCase() === "svg" ? host : host.querySelector("svg");
    return svg.__scribbleHands || [];
  }

  /** The pen draws every stroke in, one after another, over `duration` seconds from `at`. */
  function drawIn(tl, target, at, duration, ease = "power1.inOut") {
    const lines = hands(target).flatMap((group) => Array.from(group.querySelectorAll("path")));
    const strokesPerHand = lines.length / HANDS;
    lines.forEach((line, index) => {
      const length = line.getTotalLength() + 2;
      // Pushed back a pen's width further, so a round pen tip leaves no dot before it starts.
      const start = length + Number(line.getAttribute("stroke-width") || 0) * 1.5;
      line.setAttribute("stroke-dasharray", `${length} ${start * 2}`);
      const order = index % strokesPerHand;
      const share = duration / strokesPerHand;
      tl.fromTo(line, { strokeDashoffset: start }, { strokeDashoffset: 0, duration: share * 1.15, ease }, at + order * share);
    });
  }

  /** Rubs it out the way it came: the strokes pull back into the pen. */
  function drawOut(tl, target, at, duration, ease = "power2.in") {
    const lines = hands(target).flatMap((group) => Array.from(group.querySelectorAll("path")));
    lines.forEach((line) => {
      const length = line.getTotalLength() + 2;
      line.setAttribute("stroke-dasharray", `${length} ${length}`);
      tl.to(line, { strokeDashoffset: -length, duration, ease }, at);
    });
  }

  /** From `from` to `to` seconds, the drawing is redrawn by the next hand every 0.14 s. */
  function boil(tl, target, from, to, interval = BOIL_INTERVAL) {
    const groups = hands(target);
    let frame = 0;
    for (let time = from; time < to; time += interval) {
      const shown = frame % HANDS;
      groups.forEach((group, index) => tl.set(group, { opacity: index === shown ? 1 : 0 }, time));
      frame += 1;
    }
  }

  /** A rectangle with softened corners, as a path to give `mount` (it wobbles once drawn). */
  function roundedBox(w, h, r, inset = 0) {
    const a = inset, b = inset, c = w - inset, d = h - inset;
    return {
      w, h,
      d: `M${a + r} ${b} L${c - r} ${b} Q${c} ${b} ${c} ${b + r} L${c} ${d - r} Q${c} ${d} ${c - r} ${d} `
        + `L${a + r} ${d} Q${a} ${d} ${a} ${d - r} L${a} ${b + r} Q${a} ${b} ${a + r + 6} ${b - 2}`,
    };
  }

  /** Splits a line into words (an element inside it, like a marked word, stays one piece). */
  function wordsOf(target) {
    const line = element(target);
    if (line.__words) return line.__words;
    const pieces = [];
    Array.from(line.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        const fragment = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { fragment.appendChild(document.createTextNode(part)); return; }
          const word = document.createElement("span");
          word.className = "word";
          word.style.display = "inline-block";
          word.textContent = part;
          fragment.appendChild(word);
          pieces.push(word);
        });
        node.replaceWith(fragment);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        pieces.push(node);
      }
    });
    line.__words = pieces;
    return pieces;
  }

  /** Words arrive one after another, each sharpening out of a blur; nothing slides. */
  function wordsIn(tl, target, at, { stagger = 0.07, duration = 0.14 } = {}) {
    tl.fromTo(wordsOf(target), { opacity: 0, filter: "blur(6px)" },
              { opacity: 1, filter: "blur(0px)", duration, stagger, ease: "power2.out" }, at);
  }

  /** The words blur away together, quicker than they came. */
  function wordsOut(tl, target, at, duration = 0.2) {
    tl.to(wordsOf(target), { opacity: 0, filter: "blur(6px)", duration, stagger: 0.02, ease: "power2.in" }, at);
  }

  /**
   * Frames real footage as a phone on the page: a lumpy pen line round it and two strips of tape
   * across its top edge (half on the screen, half on the page, solid). `w` and `h` are the
   * screen's size in px; `ink` and `ground` the page's colours.
   */
  function framePhone(target, { w, h, seed = 0, ink = "#1f3fd1", ground = "#fbfbf8", pen = 5 } = {}) {
    const phone = element(target);
    const reach = 12;
    const edge = document.createElement("div");
    Object.assign(edge.style, { position: "absolute", left: `${-reach}px`, top: `${-reach}px`,
                                width: `${w + reach * 2}px`, height: `${h + reach * 2}px`, color: ink });
    phone.appendChild(edge);
    mount(edge, roundedBox(w + reach * 2, h + reach * 2, w * 0.1, 4),
          { seed, width: pen, tremor: 2.4, size: [w + reach * 2, h + reach * 2], aspect: "none", color: ink });
    const tapeW = w * 0.19, tapeH = tapeW * 0.45;
    [[w * 0.1, -6], [w * 0.7, 5]].forEach(([left, turn], index) => {
      const tape = document.createElement("div");
      Object.assign(tape.style, { position: "absolute", left: `${left}px`, top: `${-reach - tapeH / 2}px`,
                                  width: `${tapeW}px`, height: `${tapeH}px`, transform: `rotate(${turn}deg)` });
      const body = document.createElement("div");
      const lines = document.createElement("div");
      [body, lines].forEach((layer) => Object.assign(layer.style, { position: "absolute", inset: "0", color: ink }));
      tape.append(body, lines);
      phone.appendChild(tape);
      mount(body, "tapeBody", { fill: ground, size: [tapeW, tapeH], aspect: "none" });
      mount(lines, "tape", { seed: seed + 3 + index, width: 2.6, size: [tapeW, tapeH], aspect: "none", color: ink });
    });
    return edge;
  }

  window.Scribble = { mount, drawIn, drawOut, boil, roundedBox, wordsIn, wordsOut, framePhone, BOIL_INTERVAL };
})();
