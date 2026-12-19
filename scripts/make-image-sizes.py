"""
Creates resized WebP copies of the site photos in public/images/sized/.

The site is exported as static files for Hostinger, where Next.js cannot
resize images on request. src/lib/image-loader.ts points every <Image> at
the nearest of these pre-made sizes. Re-run after adding or changing photos:

    python scripts/make-image-sizes.py
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "images"
OUT = SRC / "sized"
# Keep in sync with WIDTHS in src/lib/image-loader.ts
WIDTHS = [128, 256, 384, 640, 828, 1200, 1600, 2000]

OUT.mkdir(exist_ok=True)
for f in sorted(SRC.glob("*.jpg")):
    if f.stem == "og-default":
        continue
    img = Image.open(f).convert("RGB")
    # Every width is written (capped at the original size) so the loader can
    # rely on each file existing.
    for w in WIDTHS:
        target = min(w, img.width)
        h = round(img.height * target / img.width)
        out = OUT / f"{f.stem}-{w}.webp"
        img.resize((target, h), Image.LANCZOS).save(out, "WEBP", quality=78, method=6)
    print("sized", f.name)
