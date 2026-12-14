// A telephone cord that behaves like one: a verlet rope between the phone and the handset,
// drawn as the app's own telephoneCord wave (M99 84 C106 79 106 92 112 87 ...) laid coil by coil along it.
import { random } from "./ink.js";

// the first segment of the app's cord, straightened: how far along it goes (of 13) and how far to each side
const UNIT_LEN = 13;
const C1 = [7, -6.6];
const C2 = [7, 6.4];

const f = (n) => Math.round(n * 100) / 100;
const COILS = 11;                       // a cord keeps its coils: they bunch up when it is slack and open out when it is pulled

export class Rope {
  constructor(a, b, length, count = 24) {
    this.count = count;
    this.length = length;
    this.seg = length / (count - 1);
    this.floor = Infinity;
    this.nodes = Array.from({ length: count }, (_, i) => {
      const t = i / (count - 1);
      const bulge = Math.sin(Math.PI * t);
      const x = a[0] + (b[0] - a[0]) * t + bulge * 26;
      const y = a[1] + (b[1] - a[1]) * t + bulge * 8;
      return { x, y, px: x, py: y };
    });
  }

  /** One physics step, with both ends held where the phone and the handset are. */
  step(a, b, gravity = 0.1) {
    // the cord is always a little longer than the gap it spans, so it hangs in a soft loop and never piles up
    const chord = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const want = Math.min(chord * 1.07, chord + 8) + 2;
    this.seg += (want / (this.count - 1) - this.seg) * 0.25;
    const n = this.nodes, last = n.length - 1;
    for (let i = 1; i < last; i += 1) {
      const p = n[i];
      const vx = (p.x - p.px) * 0.985, vy = (p.y - p.py) * 0.985;
      p.px = p.x; p.py = p.y;
      p.x += vx + 0.07 * Math.sin((Math.PI * i) / last); p.y += vy + gravity * Math.min(1, i / 6);   // no sag right where the cord leaves the phone   // a little drift to the right, so the cord bows away from the phone
    }
    n[0].x = n[0].px = a[0]; n[0].y = n[0].py = a[1];
    n[last].x = n[last].px = b[0]; n[last].y = n[last].py = b[1];
    for (let it = 0; it < 16; it += 1) {
      for (let i = 0; i < last; i += 1) {
        const p = n[i], q = n[i + 1];
        const dx = q.x - p.x, dy = q.y - p.y;
        const d = Math.hypot(dx, dy) || 0.0001;
        const diff = (d - this.seg) / d;
        const wp = i === 0 ? 0 : 1, wq = i + 1 === last ? 0 : 1;
        if (!wp && !wq) continue;
        const share = wp + wq;
        p.x += dx * diff * (wp / share); p.y += dy * diff * (wp / share);
        q.x -= dx * diff * (wq / share); q.y -= dy * diff * (wq / share);
      }
      for (let i = 1; i < last; i += 1) {
        const p = n[i];
        if (p.y > this.floor) { p.y = this.floor; p.px = p.x - (p.x - p.px) * 0.6; }
      }
    }
  }

  /** How much the rope is still moving, for knowing when it can rest. */
  motion() {
    let m = 0;
    for (const p of this.nodes) m += Math.abs(p.x - p.px) + Math.abs(p.y - p.py);
    return m;
  }

  /** The cord as an svg path, `frame` being the pen's current hand: each frame the coils are redrawn a little differently. */
  path(frame, { amp = 2.2, taut = 0 } = {}) {
    // a smooth dense polyline through the nodes (Catmull-Rom), with its running length
    const n = this.nodes;
    const pts = [];
    for (let i = 0; i < n.length - 1; i += 1) {
      const p0 = n[Math.max(0, i - 1)], p1 = n[i], p2 = n[i + 1], p3 = n[Math.min(n.length - 1, i + 2)];
      for (let k = 0; k < 4; k += 1) {
        const t = k / 4, t2 = t * t, t3 = t2 * t;
        pts.push([
          0.5 * (2 * p1.x + (p2.x - p0.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (3 * p1.x - p0.x - 3 * p2.x + p3.x) * t3),
          0.5 * (2 * p1.y + (p2.y - p0.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (3 * p1.y - p0.y - 3 * p2.y + p3.y) * t3),
        ]);
      }
    }
    pts.push([n[n.length - 1].x, n[n.length - 1].y]);
    const cum = [0];
    for (let i = 1; i < pts.length; i += 1) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = cum[cum.length - 1];
    const at = (s) => {
      s = Math.max(0, Math.min(total, s));
      let lo = 0, hi = cum.length - 1;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (cum[mid] <= s) lo = mid; else hi = mid; }
      const t = (s - cum[lo]) / ((cum[hi] - cum[lo]) || 1);
      return [pts[lo][0] + (pts[hi][0] - pts[lo][0]) * t, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * t];
    };
    const side = (s, v) => {
      const a = at(s - 1.6), b = at(s + 1.6);
      let tx = b[0] - a[0], ty = b[1] - a[1];
      const m = Math.hypot(tx, ty) || 1; tx /= m; ty /= m;
      const c = at(s);
      return [c[0] - ty * v, c[1] + tx * v];
    };

    // the coils: each a little different in length and in height, and different again every frame
    const coils = COILS;
    const fixed = random(23), wob = random(frame * 7919 + 13);
    const weights = Array.from({ length: coils }, () => 0.72 + fixed() * 0.62);
    const sum = weights.reduce((x, y) => x + y, 0);
    const tall = taut > 0.9 ? 0.62 : 1 - taut * 0.4;
    let s = 0, d = "";
    for (let i = 0; i < coils; i += 1) {
      const span = (weights[i] / sum) * total;
      const ends = i === 0 || i === coils - 1 ? 0.35 : 1;   // the coils settle down where the cord joins the phone and the handset
      const h = amp * tall * ends * (0.78 + fixed() * 0.55) * (0.94 + wob() * 0.12);
      const mid = s + span * (C1[0] / UNIT_LEN);
      const p0 = at(s), p3 = at(s + span);
      const c1 = side(mid, C1[1] * h + (wob() - 0.5) * 0.7);
      const c2 = side(mid + span * 0.04, C2[1] * h + (wob() - 0.5) * 0.7);
      if (i === 0) d += `M${f(p0[0])} ${f(p0[1])}`;
      // the very ends are a plain stub of cord, as on a real one, where it goes into the phone and the handset
      d += i === 0 || i === coils - 1 ? `L${f(p3[0])} ${f(p3[1])}` : `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p3[0])} ${f(p3[1])}`;
      s += span;
    }
    return d;
  }
}
