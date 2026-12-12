# Cover generator (standard look): bg frame, dark top scrim, Anton title, yellow impact word, red tag
import os
from PIL import Image, ImageDraw, ImageFont
FD = os.environ.get('FONTS', 'fonts')
A = os.path.join(FD, 'Anton-Regular.ttf')
P = os.path.join(FD, 'Poppins-Bold.ttf')
INK = (29, 20, 32); YEL = (255, 212, 59); RED = (226, 69, 60); WHITE = (255, 255, 255)
def base(bg, top_col=(14, 8, 20)):
    im = Image.open(bg).convert('RGB').resize((1080, 1920))
    sh = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(sh)
    for y in range(980):
        a = 0.92 - 0.17 * (y / 539) if y < 539 else 0.75 * (1 - (y - 539) / 441)
        d.line([(0, y), (1080, y)], fill=top_col + (int(a * 255),))
    return Image.alpha_composite(im.convert('RGBA'), sh)
def text(im, xy, s, size, fill, stroke, rot=0):
    f = ImageFont.truetype(A, size)
    while f.getbbox(s, stroke_width=stroke)[2] > 860 and size > 60: size -= 4; f = ImageFont.truetype(A, size)
    l, t, r, b = f.getbbox(s, stroke_width=stroke); w, h = r - l + 40, b - t + 60
    layer = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    d.text((20 - l, 20 - t + int(size * 0.07)), s, font=f, fill=INK, stroke_width=stroke, stroke_fill=INK)
    d.text((20 - l, 20 - t), s, font=f, fill=fill, stroke_width=stroke, stroke_fill=INK)
    if rot: layer = layer.rotate(rot, expand=True, resample=Image.BICUBIC)
    im.alpha_composite(layer, (xy[0] - 20, xy[1] - 20)); return h - 60
def tag(im, xy, s, rot=2):
    f = ImageFont.truetype(P, 40); l, t, r, b = f.getbbox(s); w, h = r - l + 48, b - t + 26
    layer = Image.new('RGBA', (w + 20, h + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    d.rounded_rectangle([10, 10, 10 + w, 10 + h], 8, fill=RED); d.text((34 - l, 23 - t), s, font=f, fill='white')
    layer = layer.rotate(rot, expand=True, resample=Image.BICUBIC); im.alpha_composite(layer, (xy[0] - 10, xy[1] - 10)); return h
def cover(bg, out, lines, tag_text=None, tag_first=True, top_col=(14, 8, 20)):
    """lines: list of (text, 'white'|'impact'|'number')"""
    im = base(bg, top_col); y = 190
    if tag_text and tag_first: y += tag(im, (70, y), tag_text) + 46
    for s, kind in lines:
        if kind == 'white': y += text(im, (70, y), s, 150, WHITE, 10) + 6
        elif kind == 'impact': y += text(im, (60, y + 14), s, 236, YEL, 14, rot=3) + 30
        elif kind == 'number': y += text(im, (70, y), s, 330, YEL, 16) + 16
    if tag_text and not tag_first: tag(im, (70, y + 30), tag_text)
    im.convert('RGB').save(out)
