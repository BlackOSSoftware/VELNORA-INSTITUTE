from pathlib import Path

from PIL import Image

ROOT = Path(r"E:\alok-service-website")
SRC = ROOT / "assets" / "logo-diamond.png"
PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"


def to_transparent(im: Image.Image) -> Image.Image:
    im = im.convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            lum = (r + g + b) / 3
            if min(r, g, b) > 246:
                px[x, y] = (r, g, b, 0)
            elif min(r, g, b) > 228:
                px[x, y] = (r, g, b, int(min(a, (255 - lum) * 9)))
    return im


def bbox(im: Image.Image, x0=0, x1=None):
    px = im.load()
    w, h = im.size
    x1 = w if x1 is None else x1
    minx, miny, maxx, maxy = w, h, 0, 0
    for y in range(h):
        for x in range(x0, x1):
            if px[x, y][3] > 24:
                minx, miny = min(minx, x), min(miny, y)
                maxx, maxy = max(maxx, x), max(maxy, y)
    return minx, miny, maxx, maxy


def crop_pad(im: Image.Image, box, pad):
    minx, miny, maxx, maxy = box
    w, h = im.size
    return im.crop((max(0, minx - pad), max(0, miny - pad), min(w, maxx + 1 + pad), min(h, maxy + 1 + pad)))


def square(im: Image.Image, size: int, fill=(0, 0, 0, 0), inset=0.86) -> Image.Image:
    art = im.copy()
    art.thumbnail((int(size * inset), int(size * inset)), Image.Resampling.LANCZOS)
    canvas = Image.new("RGBA", (size, size), fill)
    canvas.paste(art, ((size - art.width) // 2, (size - art.height) // 2), art)
    return canvas


im = to_transparent(Image.open(SRC))
lockup = crop_pad(im, bbox(im), 16)
lockup.save(PUBLIC / "logo-diamond.png", "PNG")

# Split the diamond from the wordmark at the first wide empty column gap.
lp = lockup.load()
lw, lh = lockup.size
cols = [sum(1 for y in range(lh) if lp[x, y][3] > 24) for x in range(lw)]
started, run, gap_x = False, 0, None
for x, n in enumerate(cols):
    if n:
        started, run = True, 0
    elif started:
        run += 1
        if run >= 10:
            gap_x = x - run + 1
            break

mark = crop_pad(lockup, bbox(lockup, 0, gap_x), 6)
mark.save(PUBLIC / "logo-diamond-mark.png", "PNG")

icon = square(mark, 512)
icon.save(APP / "icon.png", "PNG")
icon.save(PUBLIC / "icon.png", "PNG")
square(mark, 32, inset=0.96).save(PUBLIC / "favicon-32.png", "PNG")
apple = square(mark, 180, fill=(255, 255, 255, 255), inset=0.78)
apple.convert("RGB").save(APP / "apple-icon.png", "PNG")
apple.convert("RGB").save(PUBLIC / "apple-touch-icon.png", "PNG")

print("lockup", lockup.size, "gap_x", gap_x, "mark", mark.size)
