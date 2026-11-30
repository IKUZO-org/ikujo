"""단서 그림 칸을 화면용으로 맞춘다: 가장자리 처리(블러 섞어 #0B0B0B 로 녹이기, 어두운 그레인 평평하게) → 1024x1536 안에 넣기 → 안전 상자(가로 8~92%, 세로 23~77%)를 넘으면 줄이기.
사용: python measure.py <원본 폴더> [<결과 폴더>]   (결과 폴더를 주면 맞춘 그림을 1024x1536 PNG로 저장)
"""
import os, sys
from PIL import Image, ImageChops, ImageFilter

W, H = 1024, 1536
SAFE = (0.08 * W, 0.23 * H, 0.92 * W, 0.77 * H)
BG = (11, 11, 11)
THRESH = 70  # 이보다 밝으면 물건 (바닥의 청록 빛 번짐은 40~60이라 뺀다)

def fade(im, frac=0.12, blur=0.04):
    """가장자리를 #0B0B0B 로 넓고 부드럽게 뺀다 (칸 끝에서 잘린 물건의 단면이 경계처럼 안 보이게).
    1) 가장자리 쪽일수록 흐린 그림을 섞고 2) 완만한 곡선(smoothstep)으로 바탕색에 녹인다. frac: 빠지는 폭, blur: 흐림 반경(폭 비율)"""
    w, h = im.size
    bw, bh = max(1, int(w * frac)), max(1, int(h * frac))
    def ramp(n, b):
        out = []
        for i in range(n):
            v = min(1.0, min(i, n - 1 - i) / b)
            out.append(int(255 * v * v * (3 - 2 * v)))  # smoothstep
        return out
    hx = Image.new("L", (w, 1)); hx.putdata(ramp(w, bw))
    hy = Image.new("L", (1, h)); hy.putdata(ramp(h, bh))
    m = ImageChops.darker(hx.resize((w, h)), hy.resize((w, h)))
    soft = im.filter(ImageFilter.GaussianBlur(max(1, w * blur)))
    mixed = Image.composite(im, soft, m)  # 가장자리일수록 흐린 쪽
    out = Image.composite(mixed, Image.new("RGB", im.size, BG), m)
    # 생성 그림의 바탕(#080709 등)이 여백 #0B0B0B 보다 어두우면 줄인 칸이 옅은 사각형으로 떠 보인다. 바탕보다 어두운 점은 #0B0B0B 로 맞춘다
    out = ImageChops.lighter(out, Image.new("RGB", im.size, BG))
    # 아주 어두운 곳(밝기 20 아래)의 그레인을 #0B0B0B 로 부드럽게 눌러 여백과 질감 차이로 사각형이 보이지 않게 (ART.md §4 검정 여백은 깨끗하게)
    lut = []
    for v in range(256):
        if v <= 14:
            lut.append(BG[0])
        elif v < 22:
            k = (v - 14) / 8
            lut.append(round(BG[0] + (v - BG[0]) * k))
        else:
            lut.append(v)
    return out.point(lut * 3)

def bbox(im):
    g = im.convert("L").filter(ImageFilter.MedianFilter(5))
    g = g.point(lambda v: 255 if v > THRESH else 0)
    return g.getbbox()

src = sys.argv[1]
dst = sys.argv[2] if len(sys.argv) > 2 else None
if dst:
    os.makedirs(dst, exist_ok=True)
print(f"{'그림':28} {'물건 상자 (x0,y0,x1,y1 %)':34} {'판정':8} 배율")
for f in sorted(os.listdir(src)):
    if not f.lower().endswith((".png", ".jpg", ".jpeg", ".webp")):
        continue
    raw = fade(Image.open(os.path.join(src, f)).convert("RGB"))
    # 비율을 바꾸지 않고 1024x1536 안에 넣은 뒤 남는 곳은 #0B0B0B (칸 비율이 2:3이 아니어도 늘어나지 않게)
    k = min(W / raw.width, H / raw.height)
    fit = raw.resize((round(raw.width * k), round(raw.height * k)), Image.LANCZOS)
    im = Image.new("RGB", (W, H), BG)
    im.paste(fit, ((W - fit.width) // 2, (H - fit.height) // 2))
    b = bbox(im)
    if not b:
        print(f"{f:28} 물건을 못 찾음"); continue
    pct = tuple(round(100 * v / s) for v, s in zip(b, (W, H, W, H)))
    # 물건 상자를 안전 상자 안에 넣는 배율 (가운데 기준으로 줄인다)
    cx, cy = W / 2, H / 2
    need = [
        (cx - SAFE[0]) / max(cx - b[0], 1), (cy - SAFE[1]) / max(cy - b[1], 1),
        (SAFE[2] - cx) / max(b[2] - cx, 1), (SAFE[3] - cy) / max(b[3] - cy, 1),
    ]
    s = min(1.0, *need)
    verdict = "통과" if s >= 1 else ("다시 뽑기" if s < 0.5 else "줄임")
    print(f"{f:28} {str(pct):34} {verdict:8} {s:.2f}")
    if dst:
        out = Image.new("RGB", (W, H), BG)
        sm = im.resize((round(W * s), round(H * s)), Image.LANCZOS)
        out.paste(sm, ((W - sm.width) // 2, (H - sm.height) // 2))
        out.save(os.path.join(dst, os.path.splitext(f)[0] + ".png"))
