import os
import re
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.normpath(os.path.join(HERE, "..", "assets"))
CITIES = os.path.join(ASSETS, "cities")

VARIANTS = {
    "cyan": (34, 224, 255),
    "gold": (255, 210, 122),
    "white": (255, 255, 255),
    "pink": (255, 45, 120),
}

PLACEMENTS = {
    "tokyo": ("cyan", 648, 516, 44, 0, 0.8),
    "amsterdam": ("gold", 426, 350, 58, 0, 0.85),
    "accra": ("gold", 368, 592, 66, 0, 0.85),
    "paris": ("white", 208, 624, 96, 0, 0.9),
    "dubai": ("gold", 624, 598, 56, 0, 0.8),
    "london": ("gold", 450, 686, 50, -6, 0.85),
    "milan": ("white", 516, 658, 80, 0, 0.9),
    "barcelona": ("pink", 194, 690, 88, 0, 0.9),
    "berlin": ("pink", 138, 710, 80, -8, 0.8),
    "lisbon": ("white", 426, 674, 70, 0, 0.85),
    "losangeles": ("white", 264, 702, 92, 0, 0.9),
    "osaka": ("white", 440, 500, 76, 0, 0.9),
}


def make_variants():
    src = Image.open(os.path.join(ASSETS, "logo-rm.png")).convert("RGBA")
    a = np.asarray(src).astype(int)
    alpha = np.clip(a[:, :, 3] * 1.15, 0, 255).astype("uint8")
    aspect = src.size[1] / src.size[0]
    paths = {}
    for name, color in VARIANTS.items():
        out = np.zeros((src.size[1], src.size[0], 4), dtype="uint8")
        out[:, :, 0], out[:, :, 1], out[:, :, 2] = color
        out[:, :, 3] = alpha
        img = Image.fromarray(out, "RGBA")
        w = 240
        img = img.resize((w, int(w * aspect)), Image.LANCZOS)
        p = os.path.join(ASSETS, f"logo-neon-{name}.png")
        img.save(p, optimize=True)
        paths[name] = (f"logo-neon-{name}.png", aspect, os.path.getsize(p))
    return paths


def main():
    variants = make_variants()
    for slug, (color, x, y, w, rot, op) in PLACEMENTS.items():
        fname, aspect, _ = variants[color]
        h = int(w * aspect)
        svg_path = os.path.join(CITIES, f"{slug}.svg")
        with open(svg_path, encoding="utf-8") as f:
            svg = f.read()
        svg = re.sub(r'<g transform="translate\([^"]*logo-neon[^>]*>.*?</g>\s*</svg>', "</svg>", svg, flags=re.DOTALL)
        if 'xmlns:xlink' not in svg:
            svg = svg.replace('<svg xmlns="http://www.w3.org/2000/svg"', '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"', 1)
        tag = (
            f'<g transform="translate({x},{y}) rotate({rot})" opacity="{op}">'
            f'<image href="../{fname}" xlink:href="../{fname}" x="{-w // 2}" y="0" width="{w}" height="{h}" filter="url(#gl)" opacity=".55"/>'
            f'<image href="../{fname}" xlink:href="../{fname}" x="{-w // 2}" y="0" width="{w}" height="{h}"/>'
            f'</g>'
        )
        svg = svg.replace("</svg>", tag + "</svg>")
        with open(svg_path, "w", encoding="utf-8") as f:
            f.write(svg)
        print(f"{slug}: logo {color} at ({x},{y}) w={w}")
    for name, (_, _, size) in variants.items():
        print(f"variant {name}: {size} bytes")


if __name__ == "__main__":
    main()
