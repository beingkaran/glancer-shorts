#!/usr/bin/env python3
"""Generate Glancer-branded app icons from glancer-ai/public/glancer-mark.svg."""

from pathlib import Path
import cairosvg
from PIL import Image
import io

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
MARK = Path(__file__).resolve().parent.parent.parent / "glancer-ai" / "public" / "glancer-mark.svg"
BG = "#000814"


def render_mark(size: int, padding: float = 0.18) -> Image.Image:
    inner = int(size * (1 - padding * 2))
    png = cairosvg.svg2png(url=str(MARK), output_width=inner, output_height=inner)
    mark = Image.open(io.BytesIO(png)).convert("RGBA")
    canvas = Image.new("RGBA", (size, size), BG)
    ox = (size - inner) // 2
    canvas.paste(mark, (ox, ox), mark)
    return canvas


def save_all():
    ASSETS.mkdir(exist_ok=True)
    icon = render_mark(1024, 0.22)
    icon.save(ASSETS / "icon.png")
    splash = render_mark(512, 0.12)
    splash.save(ASSETS / "splash-icon.png")
    fg = render_mark(1024, 0.15)
    fg.save(ASSETS / "android-icon-foreground.png")
    mono = render_mark(1024, 0.15)
    mono.save(ASSETS / "android-icon-monochrome.png")
    bg = Image.new("RGBA", (1024, 1024), BG)
    bg.save(ASSETS / "android-icon-background.png")
    # favicon for web
    render_mark(48).save(ASSETS / "favicon.png")
    print("Icons saved to", ASSETS)


if __name__ == "__main__":
    save_all()