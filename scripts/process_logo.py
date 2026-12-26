from pathlib import Path

from PIL import Image

ROOT = Path(r"E:\alok-service-website")
SRC = ROOT / "assets" / "logo.jpeg"
PUBLIC = ROOT / "public"
PUBLIC.mkdir(exist_ok=True)

im = Image.open(SRC).convert("RGBA")
pixels = im.load()
w, h = im.size

minx, miny, maxx, maxy = w, h, 0, 0
for y in range(h):
    for x in range(w):
        r, g, b, _ = pixels[x, y]
        if r < 248 or g < 248 or b < 248:
            minx = min(minx, x)
            miny = min(miny, y)
            maxx = max(maxx, x)
            maxy = max(maxy, y)

pad = 24
minx = max(0, minx - pad)
miny = max(0, miny - pad)
maxx = min(w - 1, maxx + pad)
maxy = min(h - 1, maxy + pad)

cropped = im.crop((minx, miny, maxx + 1, maxy + 1))
cp = cropped.load()
cw, ch = cropped.size

for y in range(ch):
    for x in range(cw):
        r, g, b, a = cp[x, y]
        if r > 242 and g > 242 and b > 242:
            cp[x, y] = (255, 255, 255, 0)
        elif r > 230 and g > 230 and b > 230:
            # soften JPEG fringe
            alpha = max(0, min(255, int((255 - (r + g + b) / 3) * 8)))
            cp[x, y] = (r, g, b, alpha)

cropped.save(PUBLIC / "logo.png", "PNG")

# Extract mark: find vertical gap between emblem and wordmark
row_density = []
for y in range(ch):
    count = 0
    for x in range(cw):
        if cp[x, y][3] > 20:
            count += 1
    row_density.append(count)

# Search from middle of content for a low-density gap after the emblem
start = int(ch * 0.35)
end = int(ch * 0.75)
gap_y = None
run = 0
for y in range(start, end):
    if row_density[y] < cw * 0.02:
        run += 1
        if run >= 12:
            gap_y = y - 6
            break
    else:
        run = 0

if gap_y is None:
    gap_y = int(ch * 0.52)

mark = cropped.crop((0, 0, cw, gap_y))
mp = mark.load()
mw, mh = mark.size
mminx, mminy, mmaxx, mmaxy = mw, mh, 0, 0
for y in range(mh):
    for x in range(mw):
        if mp[x, y][3] > 20:
            mminx = min(mminx, x)
            mminy = min(mminy, y)
            mmaxx = max(mmaxx, x)
            mmaxy = max(mmaxy, y)

mark_pad = 8
mark_cropped = mark.crop(
    (
        max(0, mminx - mark_pad),
        max(0, mminy - mark_pad),
        min(mw, mmaxx + 1 + mark_pad),
        min(mh, mmaxy + 1 + mark_pad),
    )
)
mark_cropped.save(PUBLIC / "logo-mark.png", "PNG")

# Favicon / app icon from mark
icon = mark_cropped.copy()
icon.thumbnail((512, 512), Image.Resampling.LANCZOS)
canvas = Image.new("RGBA", (512, 512), (0, 0, 0, 0))
ox = (512 - icon.size[0]) // 2
oy = (512 - icon.size[1]) // 2
canvas.paste(icon, (ox, oy), icon)
canvas.save(PUBLIC / "icon.png", "PNG")
canvas.resize((32, 32), Image.Resampling.LANCZOS).save(PUBLIC / "favicon-32.png", "PNG")
canvas.resize((180, 180), Image.Resampling.LANCZOS).save(PUBLIC / "apple-touch-icon.png", "PNG")

print("logo", cropped.size)
print("mark", mark_cropped.size, "gap_y", gap_y)
print("bbox", minx, miny, maxx, maxy)
