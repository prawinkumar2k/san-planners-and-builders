"""Build public copies of approval drawings from the private originals.

Only the listed areas (percent: left, top, right, bottom) are copied onto a blank sheet, so
names, site plans, key plans, title blocks and signature areas never reach the public file.
Look at every output before publishing it. Needs Pillow.

Run from the project root:  python tools/sanitize_blueprints.py
"""
from pathlib import Path
from PIL import Image

SOURCE = Path('private-originals/projects/blueprint')
PUBLIC = Path('server/media/projects/blueprint')
THUMBS = Path('server/media/thumbs/blueprint')

KEEP = {
    1: [(0, 5, 55.5, 66), (0, 69, 57, 92)],
    2: [(20, 19, 66, 30), (0, 69, 90, 95)],
    3: [(0, 0, 55, 72), (49, 33, 69, 72), (0, 74, 48, 95)],
    4: [(0, 7, 20.5, 63), (22, 19, 40.5, 39), (23, 42, 51.5, 62), (0, 66, 54, 91)],
    5: [(3, 8, 86, 78.3)],
    6: [(6, 7, 75, 96)],
    7: [(0, 0, 51.5, 64), (0, 68, 74, 98)],
    8: [(0, 0, 60.5, 30), (0, 34, 76, 64), (0, 66, 73, 93)],
    9: [(0, 3, 54, 25.8), (0, 26, 27, 69), (0, 71, 53, 97)],
    10: [(0, 3, 68, 22.5), (0, 23, 29.5, 64)],
    11: [(3, 12, 34.5, 43), (3, 44, 34.5, 70), (0, 72, 36.5, 88)],
    12: [(17, 4, 41, 19), (17, 20, 40, 38), (39.5, 21, 59, 36), (17, 80, 49, 97)],
    13: [(10, 0, 32, 23), (35, 4, 56, 24), (59.5, 1, 82, 26), (10, 70, 68, 98)],
    14: [(1, 3, 18, 20), (18, 4, 40, 25), (1, 22, 18, 75), (20, 26, 34.5, 52), (1, 80, 52.5, 98)],
    15: [(1, 1, 65, 24), (4, 23, 29.5, 66), (2, 70, 64, 95)],
    16: [(18, 2, 32.5, 15.5), (41.5, 0, 64.6, 16.5), (18, 17, 34.5, 50), (18, 76, 64, 96)],
    17: [(0, 9, 22, 56), (27, 11, 54, 34), (23, 36, 42, 56), (0, 64, 59, 91)],
}

THUMBS.mkdir(parents=True, exist_ok=True)
for number, boxes in KEEP.items():
    original = Image.open(SOURCE / f'img{number}.jpg').convert('RGB')
    width, height = original.size
    sheet = Image.new('RGB', original.size, 'white')
    pixels = []
    for left, top, right, bottom in boxes:
        box = (round(width * left / 100), round(height * top / 100), round(width * right / 100), round(height * bottom / 100))
        sheet.paste(original.crop(box), box[:2])
        pixels.append(box)
    edge = 24
    sheet = sheet.crop((max(min(b[0] for b in pixels) - edge, 0), max(min(b[1] for b in pixels) - edge, 0),
                        min(max(b[2] for b in pixels) + edge, width), min(max(b[3] for b in pixels) + edge, height)))
    # Saving a new image drops any metadata held in the original file
    sheet.save(PUBLIC / f'img{number}.jpg', quality=86, optimize=True)
    small = sheet.copy()
    small.thumbnail((640, 640), Image.LANCZOS)
    small.save(THUMBS / f'img{number}.jpg', quality=82, optimize=True)
print('done')
