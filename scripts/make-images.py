#!/usr/bin/env python3
# JAST 진로상담 — OG 이미지(1200x630)와 apple-touch-icon(180x180) 생성
from PIL import Image, ImageDraw, ImageFont

SERIF = "/usr/share/fonts/pickle-hwp/NotoSerifCJKkr-Regular.otf"
SANS = "/usr/share/fonts/pickle-hwp/NotoSansCJKkr-Regular.otf"
SANS_BOLD = "/workspace/work/ypp/assets/fonts/Pretendard-Bold.otf"

INK = (17, 26, 46)
INK2 = (28, 41, 66)
PAPER = (247, 245, 241)
COPPER = (179, 112, 58)
SLATE = (150, 164, 190)

W, H = 1200, 630
img = Image.new("RGB", (W, H), INK)
d = ImageDraw.Draw(img)

# 은은한 그라데이션 (오른쪽 위로 밝아짐)
for y in range(H):
    for x in range(0, W, 4):
        pass
grad = Image.new("RGB", (W, H))
gd = ImageDraw.Draw(grad)
for y in range(H):
    t = y / H
    r = int(INK[0] + (INK2[0] - INK[0]) * t)
    g = int(INK[1] + (INK2[1] - INK[1]) * t)
    b = int(INK[2] + (INK2[2] - INK[2]) * t)
    gd.line([(0, y), (W, y)], fill=(r, g, b))
img = grad
d = ImageDraw.Draw(img)

# 옅은 격자
for gx in range(0, W, 60):
    d.line([(gx, 0), (gx, H)], fill=(INK[0] + 8, INK[1] + 10, INK[2] + 14), width=1)

f_brand = ImageFont.truetype(SANS_BOLD, 30)
f_eyebrow = ImageFont.truetype(SANS, 24)
f_title = ImageFont.truetype(SERIF, 58)
f_sub = ImageFont.truetype(SANS, 24)
f_foot = ImageFont.truetype(SANS, 22)

M = 88

# 브랜드 마크
d.rounded_rectangle([M, 74, M + 62, 136], radius=16, fill=PAPER)
d.text((M + 22, 88), "J", font=ImageFont.truetype(SANS_BOLD, 42), fill=INK)
d.ellipse([M + 62 - 14, 136 - 16, M + 62 - 2, 136 - 4], fill=COPPER)

d.text((M + 82, 82), "JAST CAREER", font=f_brand, fill=PAPER)
d.text((M + 82, 116), "자스트 진로상담", font=f_eyebrow, fill=SLATE)

# 제목
d.text((M, 246), "전공과 경험을,", font=f_title, fill=PAPER)
d.text((M, 320), "다음 커리어의 언어로.", font=f_title, fill=(240, 226, 208))

# 구분선
d.line([(M, 424), (M + 120, 424)], fill=COPPER, width=4)

d.text((M, 456), "진로·직무 탐색   ·   취업·이직 전략   ·   진학·자격증   ·   상담 안내", font=f_sub, fill=SLATE)

# 우측 하단 표시
d.text((W - M - 210, H - 96), "jast-career.pages.dev", font=f_foot, fill=(120, 134, 160))

img.save("/workspace/work/jast.github.io/assets/img/og-default.png", optimize=True)

# apple-touch-icon
icon = Image.new("RGB", (180, 180), INK)
di = ImageDraw.Draw(icon)
di.rounded_rectangle([0, 0, 180, 180], radius=38, fill=INK)
ji = ImageFont.truetype(SANS_BOLD, 120)
tw = di.textlength("J", font=ji)
di.text(((180 - tw) / 2 - 2, 20), "J", font=ji, fill=PAPER)
di.ellipse([118, 118, 140, 140], fill=COPPER)
icon.save("/workspace/work/jast.github.io/assets/img/apple-touch-icon.png", optimize=True)
print("done")
