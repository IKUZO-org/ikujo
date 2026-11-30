"""여러 칸 그림을 검정 띠로 잘라 칸마다 PNG로 저장한다.
사용: python split.py <그림> <출력 폴더> <id1,id2,...>   (칸 순서: 왼위, 오위, 왼아래, 오아래 / 2칸은 왼, 오)
띠는 가운데 근처(±12%)에서 평균 밝기가 가장 낮은 줄들, 바깥 테두리는 가장자리에서 평균 밝기가 낮은 줄들로 찾는다.
"""
import os, sys
from PIL import Image

src, dst, ids = sys.argv[1], sys.argv[2], sys.argv[3].split(",")
os.makedirs(dst, exist_ok=True)
im = Image.open(src).convert("RGB")
W, H = im.size
g = im.convert("L")
px = g.load()
col = [sum(px[x, y] for y in range(0, H, 2)) / (H / 2) for x in range(W)]
row = [sum(px[x, y] for x in range(0, W, 2)) / (W / 2) for y in range(H)]

def gutter(prof, n):
    lo, hi = int(n * 0.38), int(n * 0.62)
    m = min(prof[lo:hi])
    dark = [i for i in range(lo, hi) if prof[i] <= m + 1.5]
    return dark[0], dark[-1] + 1

def border(prof, n):
    m = min(prof)
    a = 0
    while a < n * 0.05 and prof[a] <= m + 3:
        a += 1
    b = n
    while b > n * 0.95 and prof[b - 1] <= m + 3:
        b -= 1
    return a, b

def segs(prof, n, k):
    a, b = border(prof, n)
    if k == 1:
        return [(a, b)]
    g0, g1 = gutter(prof, n)
    return [(a, g0), (g1, b)]

two = len(ids) <= 2
cols = segs(col, W, 2)
rows = segs(row, H, 1 if two else 2)
print("image", W, H, "cols", cols, "rows", rows)
k = 0
for r in rows:
    for c in cols:
        if k >= len(ids):
            break
        T = 4  # 칸 가장자리의 띠 잔여를 빼려고 안쪽으로 조금 자른다
        p = im.crop((c[0] + T, r[0] + T, c[1] - T, r[1] - T))
        p.save(os.path.join(dst, ids[k] + ".png"))
        print(f"{ids[k]:18} {p.width}x{p.height}  ratio {p.height / p.width:.2f}")
        k += 1
