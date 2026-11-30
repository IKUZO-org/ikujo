"""1024x1536 검수용 가이드: 안전 상자(빨강), ART.md §11 가운데 띠(아이보리 점선), 정사각 자르기(청록 점선)."""
import sys
from PIL import Image, ImageDraw

W, H = 1024, 1536
im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(im)

def dashed_rect(box, color, width=3, dash=24):
    x0, y0, x1, y1 = box
    for x in range(x0, x1, dash * 2):
        d.line([(x, y0), (min(x + dash, x1), y0)], fill=color, width=width)
        d.line([(x, y1), (min(x + dash, x1), y1)], fill=color, width=width)
    for y in range(y0, y1, dash * 2):
        d.line([(x0, y), (x0, min(y + dash, y1))], fill=color, width=width)
        d.line([(x1, y), (x1, min(y + dash, y1))], fill=color, width=width)

# 바깥(안전 상자 밖)을 옅게 어둡게
safe = (int(W * 0.08), int(H * 0.23), int(W * 0.92), int(H * 0.77))
shade = (0, 0, 0, 90)
d.rectangle((0, 0, W, safe[1]), fill=shade)
d.rectangle((0, safe[3], W, H), fill=shade)
d.rectangle((0, safe[1], safe[0], safe[3]), fill=shade)
d.rectangle((safe[2], safe[1], W, safe[3]), fill=shade)

dashed_rect((2, int(H * 0.23), W - 3, int(H * 0.77)), (242, 235, 220, 230))  # 가운데 띠 23~77%
dashed_rect((2, (H - W) // 2, W - 3, (H + W) // 2), (40, 94, 96, 255))  # 정사각 자르기
d.rectangle(safe, outline=(191, 48, 38, 255), width=5)  # 안전 상자
im.save(sys.argv[1])
print("saved", sys.argv[1], "safe box", safe)
