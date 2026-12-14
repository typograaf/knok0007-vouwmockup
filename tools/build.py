"""Builds index.html from tools/template.html and tools/pages/p1..p6.jpg.
p1-p3 = outside spread left to right (flap, back, cover); p4-p6 = inside spread."""
import base64, io, os, sys
from PIL import Image
here = os.path.dirname(os.path.abspath(__file__))
key = sys.argv[1] if len(sys.argv) > 1 else "2.2"
fill = sys.argv[2] if len(sys.argv) > 2 else "1.5"
def atlas(nums):
    ims = [Image.open(os.path.join(here, "pages", "p%d.jpg" % n)).convert("RGB") for n in nums]
    c = Image.new("RGB", (sum(i.width for i in ims), ims[0].height))
    x = 0
    for i in ims:
        c.paste(i, (x, 0)); x += i.width
    b = io.BytesIO(); c.save(b, "JPEG", quality=90)
    return "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()
html = open(os.path.join(here, "template.html")).read()
html = html.replace("__OUTSIDE__", atlas([1, 2, 3])).replace("__INSIDE__", atlas([4, 5, 6]))
html = html.replace("__KEY__", key).replace("__FILL__", fill)
open(os.path.join(here, "..", "index.html"), "w").write(html)
print("index.html", len(html))
