#!/usr/bin/env python3
"""Generate Glancer-branded app icons (PIL only — no cairo dependency)."""

from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
BG = (0, 8, 20, 255)
PURPLE = (124, 58, 237)
CYAN = (6, 182, 212)


def draw_mark(size: int) -> Image.Image:
    img = Image.new("RGBA", (size, size), BG)
    d = ImageDraw.Draw(img)
    cx = cy = size // 2
    r_outer = int(size * 0.31)
    r_inner = int(size * 0.18)

    # Gradient-ish rings (purple → cyan layers)
    for i, (r, color, w) in enumerate([
        (r_outer, PURPLE, max(2, size // 80)),
        (r_inner, (*CYAN[:3], 115), max(1, size // 120)),
    ]):
        d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=color, width=w)

    # Radar sweep wedge (subtle)
    d.pieslice([cx - r_outer, cy - r_outer, cx + r_outer, cy + r_outer],
               start=-45, end=0, fill=(*PURPLE, 40))

    # Sweep line
    ex = cx + int(r_outer * 0.72)
    ey = cy - int(r_outer * 0.72)
    d.line([(cx, cy), (ex, ey)], fill=PURPLE, width=max(3, size // 55))

    # Center + tip dots
    dr = max(4, size // 32)
    d.ellipse([cx - dr, cy - dr, cx + dr, cy + dr], fill=PURPLE)
    d.ellipse([ex - dr, ey - dr, ex + dr, ey + dr], fill=CYAN)

    return img


def save_all():
    ASSETS.mkdir(exist_ok=True)
    for name, sz in [
        ("icon.png", 1024),
        ("splash-icon.png", 512),
        ("android-icon-foreground.png", 1024),
        ("android-icon-monochrome.png", 1024),
        ("favicon.png", 48),
    ]:
        draw_mark(sz).save(ASSETS / name)
    Image.new("RGBA", (1024, 1024), BG).save(ASSETS / "android-icon-background.png")
    print("Icons saved to", ASSETS)


if __name__ == "__main__":
    save_all()