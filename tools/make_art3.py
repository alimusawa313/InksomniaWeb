# Day plate for the ending: ink dots on transparent (for the cream page): a stippled sun with a halftone glow and soft hills.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
exec(open("make_art.py").read().split("# ---- 1.")[0])

def fbm2(h, w, seed):
    g = np.random.default_rng(seed); out = 0; amp = 1; tot = 0
    for o in range(4):
        n = 3 * 2 ** o
        im = Image.fromarray((g.random((n + 1, n + 1)) * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        out = out + amp * np.asarray(im, float) / 255; tot += amp; amp *= 0.5
    return out / tot

def render(F, W, H, cell, name, q=60):
    A = np.clip(F, 0, 1) ** 0.9
    ss = 2
    big = Image.new("RGBA", (W * ss, H * ss), (0, 0, 0, 0)); dr = ImageDraw.Draw(big)
    ys, xs = np.mgrid[0:H:cell, 0:W:cell]
    g = np.random.default_rng(5)
    xs = xs + g.uniform(-0.45, 0.45, xs.shape) * cell; ys = ys + g.uniform(-0.45, 0.45, ys.shape) * cell
    for y, x in zip(ys.ravel(), xs.ravel()):
        xi, yi = int(min(W - 1, max(0, x))), int(min(H - 1, max(0, y)))
        v = A[yi, xi]
        if v < 0.07: continue
        r = cell * 0.62 * v * g.uniform(0.7, 1.15)
        if r > 0.5: dr.ellipse([(x - r) * ss, (y - r) * ss, (x + r) * ss, (y + r) * ss], fill=(0x1F, 0x3F, 0xD1, 255))
    big = big.resize((W, H), Image.LANCZOS)
    p = "/Users/alihaidar/Kuliah/Nightline France/InksomniaWeb/assets/art/" + name
    big.save(p, quality=q)
    import os; print(name, os.path.getsize(p) // 1024, "KB")

# the sun: a lumpy stippled disc with a halftone glow that fades out before the edge
W, H = 720, 720
yy, xx = np.mgrid[0:H, 0:W]
cx, cy, sr = W / 2, H / 2, 0.20 * W
ang = np.arctan2(yy - cy, xx - cx)
d = np.hypot(xx - cx, yy - cy) * (1 + 0.08 * (fbm2(H, W, 3) - 0.5) * 2) * (1 + 0.035 * np.sin(ang * 3 + 1))
sun = np.where(d < sr, 0.95, 0) + np.exp(-((np.clip(d - sr, 0, None)) / (0.2 * W)) ** 1.5) * 0.6 * (d >= sr)
sun = sun * (1 - smooth(0.30 * W, 0.49 * W, np.hypot(xx - cx, yy - cy)))
render(sun, W, H, 5.4, "day-sun.webp")

# the hills: three ridges of dots, thickest on the ridge and thinning downwards
W, H = 1600, 330
yy, xx = np.mgrid[0:H, 0:W]
hills = np.zeros((H, W))
for base, amp, ph, dens in [(0.22, 0.07, 0.0, 0.45), (0.46, 0.08, 1.7, 0.65), (0.70, 0.07, 3.1, 0.85)]:
    ridge = (base + amp * np.sin(xx / W * 5.2 + ph) + 0.5 * amp * np.sin(xx / W * 11 + ph * 2)) * H
    below = np.clip((yy - ridge) / 30.0, 0, 1)
    fall = np.exp(-np.clip(yy - ridge, 0, None) / (0.2 * H))
    hills = np.maximum(hills, dens * below * (0.25 + 0.75 * fall))
render(hills, W, H, 5.6, "day-hills.webp")
