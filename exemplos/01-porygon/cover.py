from PIL import Image, ImageDraw, ImageFont
import sys
A = '/usr/share/fonts/truetype/google-fonts/ofl/anton/Anton-Regular.ttf'
P = '/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf'
INK = (29, 20, 32); YEL = (255, 212, 59); RED = (226, 69, 60)
def base(bg, top_col, ypos):
    im = Image.open(bg).convert('RGB').resize((1080, 1920))
    sh = Image.new('RGBA', (1080, 1920), (0, 0, 0, 0)); d = ImageDraw.Draw(sh)
    for y in range(980):
        a = 0.92 - (0.92 - 0.75) * min(1, y / 539) if y < 539 else 0.75 * (1 - (y - 539) / 441)
        d.line([(0, y), (1080, y)], fill=top_col + (int(a * 255),))
    return Image.alpha_composite(im.convert('RGBA'), sh)
def text(im, xy, s, size, fill, stroke, rot=0, font=A):
    f = ImageFont.truetype(font, size)
    l, t, r, b = f.getbbox(s, stroke_width=stroke)
    w, h = r - l + 40, b - t + 60
    layer = Image.new('RGBA', (w, h), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    d.text((20 - l, 20 - t + int(size * 0.07)), s, font=f, fill=INK, stroke_width=stroke, stroke_fill=INK)
    d.text((20 - l, 20 - t), s, font=f, fill=fill, stroke_width=stroke, stroke_fill=INK)
    if rot: layer = layer.rotate(rot, expand=True, resample=Image.BICUBIC)
    im.alpha_composite(layer, (xy[0] - 20, xy[1] - 20)); return h - 60
def tag(im, xy, s, rot=2):
    f = ImageFont.truetype(P, 40); l, t, r, b = f.getbbox(s)
    w, h = r - l + 48, b - t + 26
    layer = Image.new('RGBA', (w + 20, h + 20), (0, 0, 0, 0)); d = ImageDraw.Draw(layer)
    d.rounded_rectangle([10, 10, 10 + w, 10 + h], 8, fill=RED); d.text((34 - l, 23 - t), s, font=f, fill='white')
    layer = layer.rotate(rot, expand=True, resample=Image.BICUBIC); im.alpha_composite(layer, (xy[0] - 10, xy[1] - 10)); return h
# main
im = base('cover/bg_kid.jpg', (14, 8, 20), 0)
y = 190; y += tag(im, (70, y), 'JAPÃO · 1997') + 46
y += text(im, (70, y), 'O EPISÓDIO', 150, (255, 255, 255), 10) + 6
y += text(im, (70, y), 'QUE FOI', 150, (255, 255, 255), 10) + 20
text(im, (60, y), 'BANIDO', 236, YEL, 14, rot=3)
im.convert('RGB').save(sys.argv[1] + '/Capa principal - O episodio proibido.png')
im = base('cover/bg_critter.jpg', (6, 8, 30), 0)
y = 190; y += text(im, (70, y), '685', 330, YEL, 16) + 16
y += text(im, (70, y), 'CRIANÇAS NO', 130, (255, 255, 255), 10) + 4
y += text(im, (70, y), 'HOSPITAL', 130, (255, 255, 255), 10) + 44
tag(im, (70, y), 'EM UMA SÓ NOITE')
im.convert('RGB').save(sys.argv[1] + '/Capa alternativa - O episodio proibido.png')
