"""Blurred stand-ins for the client screenshots and the 3D pictures.

Writes src/components/site/copy/blur.json: file path -> a 14 px webp as a data
URI, painted under each picture so a slow connection shows a soft version of it
and never an empty box. Run after changing any of the pictures:

    python3 scripts/blur.py
"""

import base64
import glob
import io
import json
import os

from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PATTERNS = ["site/minerda-top*.webp", "site/cases/*-top*.webp", "3d/*/card*.webp"]

out = {}
for pattern in PATTERNS:
    for path in sorted(glob.glob(os.path.join(ROOT, "public", pattern))):
        im = Image.open(path).convert("RGB")
        im.thumbnail((14, 14), Image.LANCZOS)
        buf = io.BytesIO()
        im.save(buf, "WEBP", quality=40, method=6)
        key = "/" + os.path.relpath(path, os.path.join(ROOT, "public"))
        out[key] = "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()

with open(os.path.join(ROOT, "src/components/site/copy/blur.json"), "w") as f:
    json.dump(out, f, indent=1)
    f.write("\n")
print(len(out), "pictures,", sum(map(len, out.values())), "bytes")
