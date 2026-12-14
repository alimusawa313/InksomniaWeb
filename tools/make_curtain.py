# A stippled curtain panel for the morning scene: folds, a lumpy hem, gathered rings at the top.
# The left panel is drawn; the right one is the same picture mirrored in css. Run: python3 make_curtain.py
import numpy as np
from PIL import Image
exec(open("make_art.py").read().split("# ---- 1.")[0])

def fbm(h, w, octs=5, base=4, seed=0):
    g = np.random.default_rng(seed); out = np.zeros((h, w)); amp = 1.0; tot = 0
    for o in range(octs):
        n = base * (2 ** o)
        grid = g.random((max(2, int(n * h / w)) + 1, n + 1))
        im = Image.fromarray((grid * 255).astype(np.uint8)).resize((w, h), Image.BICUBIC)
        out += amp * np.asarray(im, float) / 255.0; tot += amp; amp *= 0.5
    return out / tot


W, H = 560, 1100
g = np.random.default_rng(23)
yy, xx = np.mgrid[0:H, 0:W].astype(float)

def wobble(n, amp, seed):
    """a lumpy 1d curve: a few slow waves plus a little jitter, never a clean sine"""
    r = np.random.default_rng(seed)
    t = np.linspace(0, 1, n)
    out = np.zeros(n)
    for k, a in ((2, 1.0), (5, 0.45), (11, 0.22), (23, 0.08)):
        out += a * np.sin(t * k * np.pi + r.uniform(0, 6.3)) * r.uniform(0.6, 1.2)
    return out * amp

# outline: top just under the rod, sides that wander, a hem of uneven scallops
top = 34 + wobble(W, 6, 1)
left = 10 + wobble(H, 9, 2)
right = W - 14 + wobble(H, 11, 3)
hem_x = np.arange(W)
folds = 7
hem = H - 70 + wobble(W, 14, 4) + 26 * np.abs(np.sin(hem_x / W * folds * np.pi + 0.4)) ** 0.7 * (0.7 + 0.5 * wobble(W, 1, 5) ** 2)
inside = (yy > top[None, :]) & (yy < hem[None, :]) & (xx > left[:, None]) & (xx < right[:, None])

# folds: bright ridges and deep valleys that drift a little as they fall, darker towards the hem
phase = wobble(H, 0.9, 6)[:, None]
warp = np.interp(xx, np.arange(W), np.cumsum(0.7 + 0.6 * np.abs(wobble(W, 1, 9))) / np.sum(0.7 + 0.6 * np.abs(wobble(W, 1, 9))) * W)
ridge = np.sin(warp / W * folds * 2 * np.pi + phase + 0.4)
L = 0.36 + 0.26 * np.sign(ridge) * np.abs(ridge) ** 1.3
L += 0.12 * (fbm(H, W, 4, 5, 7) - 0.5)
L -= 0.18 * smooth(0.6 * H, H, yy)                 # shadow low down
L -= 0.16 * (1 - smooth(0, 70, yy - top[None, :]))  # gathered top is darker
L += 0.10 * smooth(W * 0.55, W, xx)                # light from the window side
L = np.clip(L, 0, 1)

alpha = inside.astype(float)
img = stipple(L, alpha, scale=1.0, cell=3.6, cream_amt=0.55, dark_amt=0.8)

# rings where the curtain hangs from the rod: small lumpy loops in cream
from PIL import ImageDraw
d = ImageDraw.Draw(img)
for i in range(folds + 1):
    cx = left[40] + (right[40] - left[40]) * i / folds + g.uniform(-6, 6)
    pts = []
    for k in range(18):
        a = k / 17 * 2 * np.pi
        r = 13 + g.uniform(-2.5, 2.5)
        pts.append((cx + r * np.cos(a) * 1.1, 26 + r * np.sin(a) * 0.9))
    d.line(pts, fill=(0xFB, 0xFB, 0xF8, 255), width=4, joint="curve")
    d.line(pts, fill=(0x0C, 0x1B, 0x78, 255), width=2, joint="curve")
save(img, "curtain", 72)
