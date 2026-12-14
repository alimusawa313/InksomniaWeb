# Procedural plates for the calls and talks scenes: a lamp-lit wall with a table, and banks of breath-smoke.
import numpy as np
exec(open("make_art.py").read().split("# ---- 1.")[0])
from PIL import Image
r2 = np.random.default_rng(11)

def fbm(h, w, octs=5, base=4, seed=0):
    g = np.random.default_rng(seed); out = np.zeros((h, w)); amp = 1.0; tot = 0
    for o in range(octs):
        n = base * (2 ** o)
        grid = g.random((max(2, int(n * h / w)) + 1, n + 1))
        im = Image.fromarray((grid * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        out += amp * np.asarray(im, float) / 255.0; tot += amp; amp *= 0.5
    return out / tot

# ---- the lamp wall: a pendant lamp, its cone of light, a table, faint wall texture
W, H = 1600, 1000
yy, xx = np.mgrid[0:H, 0:W]
ax, ay = 0.60 * W, 0.10 * H                    # the lamp
dy = np.clip((yy - ay) / (0.78 * H), 0, 1)
half = 0.04 * W + dy * 0.34 * W                 # the cone widens downwards
inside = np.clip(1 - np.abs(xx - ax) / half, 0, 1) ** 0.8
cone = inside * (1 - dy) ** 0.9 * (yy > ay)
wall = 0.24 + 0.14 * fbm(H, W, 5, 5, 3) + 0.10 * np.exp(-((xx - ax) ** 2 / (0.5 * W) ** 2 + (yy - 0.5 * H) ** 2 / (0.7 * H) ** 2))
table_y = 0.80 * H
table = smooth(table_y - 30, table_y + 60, yy) * (0.18 + 0.5 * np.exp(-((xx - ax) ** 2) / (0.28 * W) ** 2) * (1 - (yy - table_y) / (H - table_y)) ** 0.7)
shade = ((np.abs(xx - ax) < (0.05 * W + (yy - ay) * 0.35)) & (yy > ay - 0.06 * H) & (yy < ay + 0.045 * H)) * 0.95
cord = (np.abs(xx - ax) < 2.2) & (yy < ay - 0.05 * H)
L = np.clip(wall + cone * 0.85 + table + shade + cord * 0.8, 0, 1)
# wood grain on the table
L = np.clip(L + 0.06 * (fbm(H, W, 4, 8, 9) - 0.5) * smooth(table_y, table_y + 80, yy), 0, 1)
fade = smooth(0, 1, np.minimum.reduce([xx / 420, (W - xx) / 420, yy / 260, (H - yy) / 90]))
save(stipple(L, fade, scale=1.0, cell=3.4), "lamp-wall", 78)

# ---- breath: plumes of smoke made of many soft puffs that grow as they rise
def plumes(H, W, seed, n, r0, r1, puffs=70):
    g = np.random.default_rng(seed); F = np.zeros((H, W))
    for k in range(n):
        x0 = (k + 0.5 + g.uniform(-0.3, 0.3)) / n * W; ph = g.uniform(0, 6.28); sw = g.uniform(40, 120); strength = g.uniform(0.6, 1.0)
        for i in range(puffs):
            t = i / (puffs - 1)
            y = H * (0.95 - 0.88 * t) + g.normal(0, 6); x = x0 + np.sin(t * 5 + ph) * sw * (0.3 + t) + g.normal(0, 8)
            r = r0 + (r1 - r0) * t ** 0.8; a = 0.5 * strength * (1 - t) ** 0.9 * (0.5 + 0.5 * g.random())
            x_lo, x_hi, y_lo, y_hi = int(max(0, x - 3 * r)), int(min(W, x + 3 * r)), int(max(0, y - 3 * r)), int(min(H, y + 3 * r))
            if x_hi <= x_lo or y_hi <= y_lo: continue
            gy, gx = np.mgrid[y_lo:y_hi, x_lo:x_hi]
            F[y_lo:y_hi, x_lo:x_hi] += a * np.exp(-(((gx - x) ** 2 + (gy - y) ** 2) / (2 * r * r)))
    return F
for name, seed, cell, n, r0, r1 in (("breath-far", 31, 3.6, 7, 10, 52), ("breath-near", 32, 5.4, 4, 22, 90)):
    W, H = 1500, 1000
    yy, xx = np.mgrid[0:H, 0:W]
    f = plumes(H, W, seed, n, r0, r1)
    f = f + 0.18 * (fbm(H, W, 4, 6, seed) - 0.5) * (f > 0.05)
    wisp = smooth(0.04, 2.6, f) ** 1.4; cover = smooth(0.03, 0.45, f)
    fade = smooth(0, 1, np.minimum.reduce([xx / 120, (W - xx) / 120, yy / 120, (H - yy) / 160]))
    save(stipple(0.5 + 0.5 * wisp, cover * fade, scale=1.0, cell=cell, cream_amt=0.95, dark_amt=0.05), name, 70)
print("done")
