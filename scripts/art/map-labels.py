"""섬 약도(c-r1-18)에 장소 이름과 걸리는 분을 얹는다 (#190, ART.md §8 예외: 생성 도구는 한글을 깨뜨려 직접 얹는다).
사용: python scripts/art/map-labels.py docs/art/clues/o-island-map-base.webp <출력.png> [글꼴.ttf]

배치 (편집실이 있는 본관에서 걸어서, 단서 글과 같게):
- 발전기실 2분: 본관과 곧은 길로 바로 이어진 오른쪽 건물 (가장 가까움)
- 작가 숙소, PD 숙소, 출연자 숙소 3분: 왼쪽 위, 오른쪽 위, 왼쪽 건물
- 의무실 4분: 오른쪽 아래 건물 (발전기실 갈림길을 지나 더 감)
- 선착장 5분: 아래 부두 (가장 멂)
위아래 빈 어둠을 잘라 1024x890 으로 낸다. 화면에서 전체 보이기(contain)로 폭 약 330px에 들어가면 40px 글자가 약 13px다
"""
import sys
from PIL import Image, ImageDraw, ImageFont

src, dst = sys.argv[1], sys.argv[2]
font_path = sys.argv[3] if len(sys.argv) > 3 else "C:/Windows/Fonts/malgunbd.ttf"
IVORY = (242, 235, 220)
INK = (11, 11, 11)
RED = (191, 48, 38)

# (이름, 분, 건물 가운데 x, y, 글자 놓을 쪽) — 좌표는 1024x1536 기준
PLACES = [
    ("본관 · 편집실", None, 480, 700, "up"),
    ("발전기실", 2, 775, 725, "down"),
    ("작가 숙소", 3, 380, 530, "up"),
    ("PD 숙소", 3, 722, 540, "up"),
    ("출연자 숙소", 3, 255, 830, "down"),
    ("의무실", 4, 675, 910, "down"),
    ("선착장", 5, 365, 1085, "down"),
]

TRIM = (300, 1190)  # 1024x1536 기준 세로 범위
im = Image.open(src).convert("RGB").resize((1024, 1536), Image.LANCZOS)
SS = 3
big = im.resize((1024 * SS, 1536 * SS), Image.LANCZOS)
d = ImageDraw.Draw(big)
f_name = ImageFont.truetype(font_path, 40 * SS)
f_min = ImageFont.truetype(font_path, 30 * SS)

for name, minutes, cx, cy, side in PLACES:
    label = name if minutes is None else f"{name} {minutes}분"
    font = f_name
    l, t, r, b = d.textbbox((0, 0), label, font=font)
    tw, th = r - l, b - t
    pad_x, pad_y = 14 * SS, 8 * SS
    w, h = tw + 2 * pad_x, th + 2 * pad_y
    gap = 50 * SS
    x = cx * SS - w / 2
    y = cy * SS - gap - h if side == "up" else cy * SS + gap
    x = max(20 * SS, min(1024 * SS - 20 * SS - w, x))
    fill = RED if minutes is None else INK
    d.rounded_rectangle((x, y, x + w, y + h), radius=6 * SS, fill=fill, outline=IVORY, width=2 * SS)
    d.text((x + pad_x - l, y + pad_y - t), label, font=font, fill=IVORY)

out = big.resize((1024, 1536), Image.LANCZOS)
# 위아래 빈 어둠을 잘라 전체 보이기(contain)에서 약도와 글자가 크게 보이게 (섬과 이름표가 있는 세로 범위 + 여유)
out = out.crop((0, TRIM[0], 1024, TRIM[1]))
out.save(dst)
print("saved", dst)
