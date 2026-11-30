"""라운드 배경 처리 (#159): 화면을 꽉 채우는(cover) 배경이라 줄이지 않는다.
1) 가장자리 frac 만큼을 블러 섞어 #0B0B0B 로 녹이고 2) 아주 어두운 그레인을 평평하게 3) --camera 면 카메라 원본 표시(ART.md §12)를 얹는다.
사용: python scripts/art/background.py <입력> <출력.png> [--camera] [--trim]
--trim: 전체 보이기(contain)로 넣는 그림용. 위아래의 빈 어둠을 잘라 장면이 크게 보이게 한다 (장면은 자르지 않음, 위아래 여유 4%)
"""
import sys
from PIL import Image, ImageChops, ImageDraw, ImageFilter

BG = (11, 11, 11)
IVORY = (242, 235, 220)
VERM = (191, 48, 38)


def fade(im, frac=0.06, blur=0.03):
    w, h = im.size
    bw, bh = max(1, int(w * frac)), max(1, int(h * frac))

    def ramp(n, b):
        out = []
        for i in range(n):
            v = min(1.0, min(i, n - 1 - i) / b)
            out.append(int(255 * v * v * (3 - 2 * v)))
        return out

    hx = Image.new("L", (w, 1)); hx.putdata(ramp(w, bw))
    hy = Image.new("L", (1, h)); hy.putdata(ramp(h, bh))
    mask = ImageChops.darker(hx.resize((w, h)), hy.resize((w, h)))
    soft = im.filter(ImageFilter.GaussianBlur(max(1, w * blur)))
    out = Image.composite(Image.composite(im, soft, mask), Image.new("RGB", im.size, BG), mask)
    out = ImageChops.lighter(out, Image.new("RGB", im.size, BG))
    lut = [BG[0] if v <= 14 else round(BG[0] + (v - BG[0]) * (v - 14) / 8) if v < 22 else v for v in range(256)]
    return out.point(lut * 3)


def camera(im):
    """ART.md §12 카메라 원본 표시. V-03(480폭)에서 잰 값을 폭 비율로 옮긴다"""
    W, H = im.size
    SS = 4
    k = W / 480 * SS  # 480폭 기준 px → 이 그림(크게 그린) px
    big = im.resize((W * SS, H * SS))
    d = ImageDraw.Draw(big)
    inset, arm, th = 28 * k, 44 * k, max(1, round(2 * k))
    x0, y0, x1, y1 = inset, inset, W * SS - inset, H * SS - inset
    for (cx, cy, dx, dy) in [(x0, y0, 1, 1), (x1, y0, -1, 1), (x0, y1, 1, -1), (x1, y1, -1, -1)]:
        d.line([(cx, cy), (cx + dx * arm, cy)], fill=IVORY, width=th)
        d.line([(cx, cy), (cx, cy + dy * arm)], fill=IVORY, width=th)
    # REC 점: 지름 18px, 오른쪽 위 꺾쇠 선에서 위와 오른쪽으로 13px 안쪽
    r = 9 * k; g = 13 * k
    d.ellipse((x1 - g - 2 * r, y0 + g, x1 - g, y0 + g + 2 * r), fill=VERM)
    edge = (0, 0, 0)
    # 배터리: 36x14, 칸 3개 중 2칸, 왼쪽 아래 꺾쇠 안쪽
    bw, bh = 36 * k, 14 * k
    bx, by = x0 + g, y1 - g - bh
    # V-03 모양: 단자는 왼쪽, 칸 3개 중 오른쪽 2칸이 찬다
    tw = 4 * k
    bx += tw
    d.rectangle((bx - tw - k, by - k, bx + bw + k, by + bh + k), outline=edge, width=round(k))
    d.rectangle((bx, by, bx + bw, by + bh), outline=IVORY, width=th)
    d.rectangle((bx - tw, by + bh * 0.3, bx, by + bh * 0.7), fill=IVORY)
    pad, gap = 3 * k, 2 * k
    cw = (bw - 2 * pad - 2 * gap) / 3
    for i in (1, 2):
        cx0 = bx + pad + i * (cw + gap)
        d.rectangle((cx0, by + pad, cx0 + cw, by + bh - pad), fill=IVORY)
    # 가운데 십자: 44px(팔 22px), 가늘게, 반투명 검정 테두리
    cx, cy, a = W * SS / 2, H * SS / 2, 22 * k
    for (p, q) in [((cx - a, cy), (cx + a, cy)), ((cx, cy - a), (cx, cy + a))]:
        d.line([p, q], fill=edge, width=th + round(2 * k))
    for (p, q) in [((cx - a, cy), (cx + a, cy)), ((cx, cy - a), (cx, cy + a))]:
        d.line([p, q], fill=IVORY, width=max(1, round(1.2 * k)))
    return big.resize((W, H), Image.LANCZOS)


def trim(im, thresh=40, margin=0.04):
    """밝기 thresh 넘는 곳(장면)의 세로 범위만 남긴다. 가로는 그대로"""
    g = im.convert("L").filter(ImageFilter.MedianFilter(5)).point(lambda v: 255 if v > thresh else 0)
    box = g.getbbox()
    if not box:
        return im
    m = int(im.height * margin)
    return im.crop((0, max(0, box[1] - m), im.width, min(im.height, box[3] + m)))


src, dst = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB").resize((1024, 1536), Image.LANCZOS)
if "--trim" in sys.argv:
    im = trim(im)
out = fade(im)
if "--camera" in sys.argv:
    out = camera(out)
out.save(dst)
print("saved", dst)
