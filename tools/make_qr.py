import os
import qrcode

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.normpath(os.path.join(HERE, "..", "assets"))
URL = "https://henkhaselager-stack.github.io/once-upon-a-time-in-tokyo/"

qr = qrcode.QRCode(version=None, error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=20, border=4)
qr.add_data(URL)
qr.make(fit=True)
img = qr.make_image(fill_color="black", back_color="white").convert("RGB")
img.save(os.path.join(ASSETS, "qr-code.png"), optimize=True)
print("qr-code.png", img.size, os.path.getsize(os.path.join(ASSETS, "qr-code.png")), "bytes ->", URL)
