"""docs/art/clues.md 에서 복사용 완성 프롬프트를 만든다.
사용: python assemble.py <clues.md> <한 장짜리 출력> <여러 칸 출력>
"""
import re, sys
src, out1, out2 = sys.argv[1], sys.argv[2], sys.argv[3]
t = open(src, encoding="utf-8").read()
blocks = dict((k.strip(), v) for k, v in re.findall(r"### ([^\n]+)\n```text\n(.+?)\n```", t, re.S))
style = {k[4]: v for k, v in blocks.items() if k.startswith("스타일 ")}
avoid = {k[3]: v for k, v in blocks.items() if re.match(r"금지 \d", k)}
frame = blocks["공통 틀"]
items = {}
res = []
for m in re.finditer(r"^\| `([or]-[a-z-]+)` \| ([ABC]) \| ([123]) \| (.+?) \|$", t, re.M):
    i, s, a, subj = m.groups()
    items[i] = subj
    res.append(f"===== {i} =====\n{subj}\n{style[s]}\n{frame}\n{avoid[a]}\n")
open(out1, "w", encoding="utf-8").write("\n".join(res))

layout = {"4": blocks["칸 배치 4칸"], "2": blocks["칸 배치 2칸"]}
pframe = blocks["칸 공통 틀"]
pavoid = blocks["칸 금지 (금지 줄 끝에 붙인다)"]
grids = []
for m in re.finditer(r"^\| (G\d) \| ([24]) \| ([ABC]) \| ([123]) \| (.+?) \|$", t, re.M):
    g, n, s, a, cells = m.groups()
    ids = re.findall(r"`([or]-[a-z-]+)`|\(빈 칸\)", cells)
    panels = []
    for k, i in enumerate(ids, 1):
        panels.append(f"Panel {k}: " + (items[i] if i else "completely empty, plain black #0B0B0B."))
    av = avoid[a]
    if g == "G1":
        av = av.replace("faces, hands, people,", "faces, hands, sharp or recognizable people, hats, caps, radios, accessories on the people in the photographs,")
    av = av.rstrip(".") + ", " + pavoid
    grids.append(f"===== {g} ({', '.join(i or '빈 칸' for i in ids)}) =====\n{layout[n]}\n" + "\n".join(panels) + f"\n{style[s]}\n{pframe}\n{av}\n")
open(out2, "w", encoding="utf-8").write("\n".join(grids))
print(len(res), "single;", len(grids), "grids")
