#!/usr/bin/env python3
"""Make the small copies of gallery photos that phones and laptops load.

Run after adding a photo to a gallery page (needs Pillow: pip install pillow):
    python3 tools/make-gallery-sizes.py

For every photo in a page's GALLERY list it writes three WebP copies to
assets/portfolio-images/grid/ (names end in -480, -720 and -1080, the width of
the card they fill). Each is cut to the 4:5 shape of the card, from the middle,
exactly the part a visitor sees in the grid. js/gallery-photos.js uses them in the photo grid. The big
photo still opens when a visitor clicks. Copies that already exist are skipped,
so give a changed photo a new file name.
"""
import pathlib
import re

from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/portfolio-images/grid"
PAGES = ["100-gardens", "collections-plants", "giverny",
         "london-garden-photography", "the_french_riviera", "wentworth_house"]
# Width: WebP quality. The biggest is only used on very sharp phone screens.
WIDTHS = {480: 80, 720: 78, 1080: 72}


def slug(path):
    """Same rule as gridName() in js/gallery-photos.js."""
    return re.sub(r"[^a-z0-9]+", "-", pathlib.Path(path).stem.lower()).strip("-")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    photos = set()
    for page in PAGES:
        html = (ROOT / f"{page}.html").read_text(encoding="utf-8")
        for base, src in re.findall(r'src: (IMAGE_BASE \+ )?"([^"]+)"', html):
            photos.add(("assets/portfolio-images/" if base else "") + src)
    made = 0
    for photo in sorted(photos):
        source = ROOT / photo
        if not source.exists():
            print("MISSING", photo)
            continue
        for w, quality in WIDTHS.items():
            target = OUT / f"{slug(photo)}-{w}.webp"
            if target.exists():
                continue
            photo_img = ImageOps.exif_transpose(Image.open(source)).convert("RGB")
            pw, ph = photo_img.size
            card_w = min(w, pw, ph * 4 // 5)  # never enlarged
            small = ImageOps.fit(photo_img, (card_w, card_w * 5 // 4), Image.LANCZOS)
            small.save(target, "WEBP", quality=quality, method=6)
            made += 1
    print(f"{len(photos)} photos, {made} new small copies")


if __name__ == "__main__":
    main()
