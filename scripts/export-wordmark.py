from pathlib import Path
import hashlib
import json

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont


FONT_SHA256 = "3ae11c49db0455a3cc33e37d380f20fdb8c7f8b41dc07625c177e3d87a9d6ae6"
FONT_PATH = Path(__file__).resolve().parent.parent / "assets/source/Manrope-Variable.ttf"
OUTPUT_PATH = Path(__file__).resolve().parent.parent / "assets/source/wordmark.json"
TEXT = "LedgerBoard"
WEIGHT = 700
TRACKING = 18


font_bytes = FONT_PATH.read_bytes()
if hashlib.sha256(font_bytes).hexdigest() != FONT_SHA256:
    raise ValueError("Manrope-Variable.ttf does not match the documented source")

font = instantiateVariableFont(TTFont(FONT_PATH), {"wght": WEIGHT}, inplace=False)
glyph_set = font.getGlyphSet()
character_map = font.getBestCmap()
path_pen = SVGPathPen(glyph_set)
bounds_pen = BoundsPen(glyph_set)
x_offset = 0

for character in TEXT:
    glyph_name = character_map[ord(character)]
    glyph = glyph_set[glyph_name]
    glyph.draw(TransformPen(path_pen, (1, 0, 0, 1, x_offset, 0)))
    glyph.draw(TransformPen(bounds_pen, (1, 0, 0, 1, x_offset, 0)))
    x_offset += font["hmtx"].metrics[glyph_name][0] + TRACKING

outline = {
    "font": "Manrope",
    "weight": WEIGHT,
    "unitsPerEm": font["head"].unitsPerEm,
    "advance": x_offset - TRACKING,
    "bounds": bounds_pen.bounds,
    "d": path_pen.getCommands(),
}
OUTPUT_PATH.write_text(
    json.dumps(outline, separators=(",", ":")),
    encoding="utf-8",
)
print(f"Generated {OUTPUT_PATH.relative_to(OUTPUT_PATH.parent.parent.parent)}")
