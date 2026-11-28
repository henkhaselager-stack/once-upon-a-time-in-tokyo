import os
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, "..", "assets")
os.makedirs(ASSETS, exist_ok=True)

FONT_DIR = os.path.join(
    os.path.expanduser("~"),
    ".local/lib/python3.12/site-packages/matplotlib/mpl-data/fonts/ttf",
)
BOLD = os.path.join(FONT_DIR, "DejaVuSans-Bold.ttf")
REG = os.path.join(FONT_DIR, "DejaVuSans.ttf")

YELLOW = (255, 210, 0)
INK = (11, 11, 11)
PAPER = (245, 238, 218)
MOON = (239, 230, 207)
CRATER = (221, 210, 184)


def draw_sint(d, cx, base_y, s):
    def X(x):
        return cx + x * s
    def Y(y):
        return base_y + y * s
    d.ellipse([X(-24), Y(-62), X(24), Y(-8)], fill=INK)
    d.polygon([(X(-19), Y(-45)), (X(19), Y(-45)), (X(26), Y(0)), (X(-26), Y(0))], fill=INK)
    d.ellipse([X(-18), Y(-74), X(18), Y(-34)], fill=INK)
    d.ellipse([X(-12), Y(-82), X(12), Y(-58)], fill=INK)
    d.polygon([(X(-14), Y(-77)), (X(0), Y(-116)), (X(14), Y(-77)), (X(0), Y(-68))], fill=INK)
    d.line([X(31), Y(-66), X(31), Y(-124)], fill=INK, width=int(8 * s))
    d.ellipse([X(31) - 9 * s, Y(-131) - 9 * s, X(31) + 9 * s, Y(-131) + 9 * s], outline=INK, width=int(8 * s))
    d.line([X(0), Y(-110), X(0), Y(-84)], fill=YELLOW, width=max(2, int(6 * s)))
    d.line([X(-6), Y(-97), X(6), Y(-97)], fill=YELLOW, width=max(2, int(6 * s)))


def make_og():
    W, H = 1200, 630
    img = Image.new("RGB", (W, H), INK)
    d = ImageDraw.Draw(img)
    for gx in range(0, W, 40):
        for gy in range(0, H, 40):
            d.ellipse([gx - 2, gy - 2, gx + 2, gy + 2], fill=(40, 36, 8))
    d.ellipse([880 - 230, 360 - 230, 880 + 230, 360 + 230], fill=MOON)
    d.ellipse([790 - 30, 380 - 30, 790 + 30, 380 + 30], fill=CRATER)
    d.ellipse([950 - 44, 420 - 44, 950 + 44, 420 + 44], fill=CRATER)
    d.ellipse([870 - 20, 480 - 20, 870 + 20, 480 + 20], fill=CRATER)
    draw_sint(d, 880, 130, 1.0)
    f1 = ImageFont.truetype(BOLD, 96)
    f2 = ImageFont.truetype(REG, 32)
    for y, text, col in [(150, "ONCE UPON", YELLOW), (250, "A TIME IN", YELLOW), (350, "TOKIO", PAPER)]:
        d.text((64, y), text, font=f1, fill=col, stroke_width=5, stroke_fill=INK)
    d.rectangle([64, 480, 64 + 660, 480 + 86], fill=YELLOW, outline=INK, width=6)
    d.text((84, 498), "Een Sinterklaasgedicht in 6 panelen", font=f2, fill=INK)
    d.text((84, 534), "Swipe en lees mee — swipe to read", font=f2, fill=INK)
    out = os.path.join(ASSETS, "og-image.png")
    img.save(out, "PNG")
    print("wrote", out)


def make_icon(size):
    img = Image.new("RGB", (size, size), INK)
    d = ImageDraw.Draw(img)
    r = size // 5.3
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * .19), fill=INK)
    cx, cy = size // 2, int(size * .605)
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=MOON)
    d.ellipse([cx - r // 3, cy - r // 10, cx + r // 10, cy + r // 5], fill=CRATER)
    d.ellipse([cx - r // 2 + r // 4, cy + r // 4, cx + r // 8 + r // 4, cy + r // 2], fill=CRATER)
    draw_sint(d, cx, cy - r, size / 512)
    out = os.path.join(ASSETS, f"icon-{size}.png")
    img.save(out, "PNG")
    print("wrote", out)
    return out


make_og()
make_icon(192)
make_icon(512)
apple = Image.open(os.path.join(ASSETS, "icon-512.png")).resize((180, 180), Image.LANCZOS)
apple.save(os.path.join(ASSETS, "apple-touch-icon.png"), "PNG")
print("wrote", os.path.join(ASSETS, "apple-touch-icon.png"))
