# 그림 처리 도구 (그림 담당용)

> Python 3 + Pillow 필요 (`pip install pillow`). 앱 빌드, 테스트와는 상관없다.
> 근거와 규칙: [docs/art/clues.md](../../docs/art/clues.md), [ART.md](../../ART.md) §7, §11. 이슈 #157

| 파일 | 하는 일 |
| --- | --- |
| `assemble.py` | `docs/art/clues.md` 의 블록을 이어 붙여 복사용 완성 프롬프트(한 장짜리, 여러 칸)를 만든다 |
| `split.py` | 여러 칸으로 뽑은 그림을 검정 띠에서 잘라 칸마다 PNG로 저장한다 |
| `measure.py` | 칸마다 가장자리 처리(블러 섞어 `#0B0B0B` 로 녹이기, 어두운 그레인 평평하게) → 1024×1536 안에 넣기 → 안전 상자(가로 8~92%, 세로 23~77%)를 넘으면 줄이기. 판정 표를 찍는다 |
| `background.py` | 화면을 꽉 채우는 배경(라운드, 배정 대기)용. 줄이지 않고 가장자리만 `#0B0B0B` 로 녹이고 어두운 그레인을 평평하게. `--camera` 면 카메라 원본 표시(ART.md §12)를 얹는다 (#159) |
| `guide.py` | 검수용 가이드 그림 `docs/art/clue-safe-area.png` 를 만든다 |

## 순서 (예: G1)
```sh
python scripts/art/assemble.py docs/art/clues.md single.txt grids.txt
# grids.txt 의 G1 을 생성 도구에 붙여 넣고 뽑는다
python scripts/art/split.py g1.png out/g1 o-trophy,o-towel,r-phone,r-photo
python scripts/art/measure.py out/g1 out/g1-fit
# out/g1-fit/*.png 를 WebP(품질 80)로 public/images/clue-<그림 ID>.webp 에 저장
```
- Windows 콘솔에서 한글이 깨지면 `PYTHONIOENCODING=utf-8` 을 붙인다
- 판정이 "다시 뽑기"(0.5배 아래)면 그 칸만 `single.txt` 의 한 장짜리 프롬프트로 다시 뽑는다
- 생성 원본은 `docs/art/clues/` 에 JPG로 남긴다
