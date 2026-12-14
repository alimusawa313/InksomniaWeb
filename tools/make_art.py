# Turns the app's real pictures into ink-blue and cream stippled illustrations (and a few procedural
# plates: dunes, a halftone halo, film grain). Run: /usr/bin/python3 make_art.py
import numpy as np, os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageOps
SRC = "/Users/alihaidar/Kuliah/Nightline France/Nightline/marketing/kit/drawings"
OUT = "/Users/alihaidar/Kuliah/Nightline France/InksomniaWeb/assets/art"
os.makedirs(OUT, exist_ok=True)
rng = np.random.default_rng(7)
INK = np.array([0x1F, 0x3F, 0xD1], float); DEEP = np.array([0x0C, 0x1B, 0x78], float)
LIGHT = np.array([0x6B, 0x86, 0xF0], float); CREAM = np.array([0xFB, 0xFB, 0xF8], float)
WARM = np.array([0xFF, 0xE8, 0x9A], float)
smooth = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))

def lum(im):
    g = ImageOps.autocontrast(im.convert("L"), cutoff=1)
    return np.asarray(g, float) / 255.0

def stipple(L, alpha, scale=1.0, cell=3.0, invert=False, cream_amt=1.0, dark_amt=0.9, base_shift=0.0):
    """L: luminance 0..1 (H,W); alpha: 0..1 coverage. Returns an RGBA image at `scale` x the input."""
    H, W = L.shape
    if invert: L = 1 - L
    OH, OW = int(H * scale), int(W * scale)
    # soft shaded base: deep ink in the shadows, ink in the middle, light ink in the highlights
    Ls = np.asarray(Image.fromarray((L * 255).astype(np.uint8)).resize((OW, OH), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.2 * scale)), float) / 255.0
    Ls = np.clip(Ls + base_shift, 0, 1)
    t = Ls[..., None]
    base = np.where(t < 0.5, DEEP + (INK - DEEP) * (t / 0.5), INK + (LIGHT - INK) * ((t - 0.5) / 0.5))
    A = np.asarray(Image.fromarray((alpha * 255).astype(np.uint8)).resize((OW, OH), Image.BICUBIC), float) / 255.0
    img = Image.fromarray(np.dstack([base, A * 255]).astype(np.uint8), "RGBA")
    ss = 2
    big = Image.new("RGBA", (OW * ss, OH * ss), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    step = cell * scale
    ys, xs = np.mgrid[0:OH:step, 0:OW:step]
    xs = xs + rng.uniform(-0.45, 0.45, xs.shape) * step
    ys = ys + rng.uniform(-0.45, 0.45, ys.shape) * step
    for y, x in zip(ys.ravel(), xs.ravel()):
        xi, yi = int(min(OW - 1, max(0, x))), int(min(OH - 1, max(0, y)))
        a = A[yi, xi]
        if a < 0.4: continue
        v = Ls[yi, xi]
        r_c = step * 0.62 * smooth(0.42, 0.98, v) * cream_amt * rng.uniform(0.7, 1.15)
        r_d = step * 0.55 * smooth(0.5, 0.05, v) * dark_amt * rng.uniform(0.7, 1.15)
        if r_c > 0.35: d.ellipse([(x - r_c) * ss, (y - r_c) * ss, (x + r_c) * ss, (y + r_c) * ss], fill=tuple(int(c) for c in CREAM) + (int(255 * min(1, a * 1.1)),))
        elif r_d > 0.35: d.ellipse([(x - r_d) * ss, (y - r_d) * ss, (x + r_d) * ss, (y + r_d) * ss], fill=tuple(int(c) for c in DEEP) + (int(255 * min(1, a)),))
    big = big.resize((OW, OH), Image.LANCZOS)
    out = Image.alpha_composite(img, big)
    return out

def save(im, name, q=80):
    p = f"{OUT}/{name}.webp"; im.save(p, "WEBP", quality=q, method=6); print(name, im.size, os.path.getsize(p) // 1024, "KB")

def load(path): return Image.open(path).convert("RGB")
def mask_of(name, size): return np.asarray(Image.open(f"mask-{name}.png").convert("L").resize(size, Image.BICUBIC), float) / 255.0

# ---- 1. the girl on the sofa, cut out, in ink and cream
comic = load(f"{SRC}/styles/comic.jpg")
m = mask_of("comic", comic.size)
ys, xs = np.where(m > 0.5)
box = (max(0, xs.min() - 6), max(0, ys.min() - 6), min(comic.width, xs.max() + 6), min(comic.height, ys.max() + 6))
sub = comic.crop(box); sm = m[box[1]:box[3], box[0]:box[2]]
save(stipple(lum(sub), sm, scale=1.5, cell=3.0), "girl", 82)
# the window and its moon, from the same picture, fading out at the edges
win = comic.crop((0, 0, 960, 520)); Lw = lum(win)
H, W = Lw.shape; yy, xx = np.mgrid[0:H, 0:W]
fade = smooth(0, 1, np.minimum.reduce([xx / 140, (W - xx) / 140, yy / 90, (H - yy) / 220]))
save(stipple(Lw, fade, scale=1.2, cell=3.0), "window-moon", 78)

# ---- 2. the night kitchen and the pen-and-ink picture
kit = load(f"{SRC}/day/kitchen.jpg")
Lk = lum(kit); H, W = Lk.shape; yy, xx = np.mgrid[0:H, 0:W]
fk = smooth(0, 1, np.minimum.reduce([xx / 120, (W - xx) / 120, yy / 120, (H - yy) / 120]))
save(stipple(Lk, fk, scale=0.95, cell=3.2), "kitchen", 78)
cl = load(f"{SRC}/styles/classic.jpg").crop((0, 470, 960, 1280))
Lc = lum(cl); H, W = Lc.shape; yy, xx = np.mgrid[0:H, 0:W]
fc = smooth(0, 1, np.minimum.reduce([xx / 90, (W - xx) / 90, yy / 90, (H - yy) / 90]))
save(stipple(Lc, fc, scale=1.0, cell=3.4, invert=True, cream_amt=1.0, dark_amt=0.2), "classic-ink", 78)
Lcm = lum(comic); H, W = Lcm.shape; yy, xx = np.mgrid[0:H, 0:W]
fcm = smooth(0, 1, np.minimum.reduce([xx / 90, (W - xx) / 90, yy / 90, (H - yy) / 90]))
save(stipple(Lcm, fcm, scale=0.95, cell=3.2), "comic-duo", 78)

# ---- 3. procedural plates: dunes, a halftone halo, film grain
def dunes(w, h, seed, base, amp, tone, contour=True, stip=True):
    r = np.random.default_rng(seed)
    x = np.linspace(0, 1, w)
    prof = base * h + sum(a * h * np.sin(2 * np.pi * (f * x + r.uniform()) ) for a, f in zip(amp, (0.7, 1.3, 2.9)))
    A = np.zeros((h, w, 4), np.uint8)
    yy = np.arange(h)[:, None]
    inside = yy >= prof[None, :]
    depth = np.clip((yy - prof[None, :]) / (h * 0.5), 0, 1)
    col = (tone[0] + (tone[1] - tone[0]) * depth[..., None])
    A[..., :3] = col.astype(np.uint8); A[..., 3] = np.where(inside, 255, 0)
    im = Image.fromarray(A, "RGBA"); d = ImageDraw.Draw(im)
    if contour:
        for k in range(1, 9):
            off = k * h * 0.045
            pts = [(int(i), float(prof[i] + off + 5 * np.sin(i / 160 + k * 1.7))) for i in range(0, w, 6)]
            d.line(pts, fill=tuple(int(c) for c in CREAM) + (int(max(24, 150 - k * 16)),), width=2)
    if stip:
        for _ in range(int(w * h / 150)):
            i = r.integers(0, w); j = prof[i] + abs(r.normal(0, h * 0.09))
            if j < h:
                rr = r.uniform(0.8, 2.1); d.ellipse([i - rr, j - rr, i + rr, j + rr], fill=tuple(int(c) for c in CREAM) + (int(r.uniform(90, 230)),))
    return im
save(dunes(1800, 520, 3, 0.34, (0.07, 0.04, 0.02), (INK * 0.75 + DEEP * 0.25, DEEP)), "dunes-far", 80)
save(dunes(1800, 520, 11, 0.50, (0.09, 0.05, 0.03), (DEEP * 1.1, np.array([0x07, 0x10, 0x55], float))), "dunes-near", 80)

def halo(size, seed):
    r = np.random.default_rng(seed); im = Image.new("RGBA", (size, size), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    c = size / 2
    for _ in range(int(size * size / 22)):
        x, y = r.uniform(0, size, 2); dist = np.hypot(x - c, y - c) / c
        if dist > 1: continue
        p = (1 - dist) ** 1.7
        if r.random() < p:
            rr = 0.8 + 2.6 * p * r.uniform(0.5, 1); d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=tuple(int(v) for v in CREAM) + (int(60 + 170 * p),))
    return im
save(halo(1100, 5), "halo", 78)

g = (rng.normal(0.5, 0.22, (256, 256)).clip(0, 1) * 255).astype(np.uint8)
Image.fromarray(np.dstack([g, g, g, np.full_like(g, 255)]), "RGBA").save(f"{OUT}/grain.webp", "WEBP", quality=60); print("grain", os.path.getsize(f"{OUT}/grain.webp") // 1024, "KB")
