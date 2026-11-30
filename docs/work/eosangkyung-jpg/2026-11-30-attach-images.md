# 그림 붙이기: 단서 카드, 투표 칸, 정확히 추리한 사람

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/feat-194-attach-images |
| 이슈 | #194 |
| 문서 번호 | FR-041, FR-060, FR-071, S-09, S-11, S-12, DESIGN.md §6, ART.md §6, §7, 단계 7 |

## 할 일
플레이테스트 3차 2회 3, 7, 13, 15번. 만들어 둔 단서 그림과 인물 썸네일이 화면에 연결되지 않은 곳을 붙인다.

## 한 일
- `src/components/CardImage.tsx`(새): 카드 안 작은 그림. 비율로 자리를 먼저 잡고, 못 불러오면 빈 면으로 둔다
- `round.tsx`: 단서 카드 맨 위에 `clueImage(id)` 그림 (5:4, 가운데 자르기). 섬 약도와 미션 영상은 전체 보이기 (이름표, 녹화 테두리가 가장자리까지 있어서). 공용, 내 단서, 지난 라운드 접기 안 모두
- `vote.tsx`: 투표 칸 회색 빈칸을 인물 썸네일로 (`game.characters`, #180)
- `reveal.tsx`: "정확히 추리한 사람" 카드에 인물 썸네일. 해설 데이터에는 인물 표기 전체만 있어 공용 인물 표에서 이름과 역할로 찾음 (서버 변경 없음)
- `tests/attach-images.test.ts`: 세 곳이 그림을 쓰는지

## 프롬프트 요약
1. #194 시작
2. PR 올리기 (작업 기록은 worklog skill로)

## 사용한 skill
- worklog: 이 기록
- 에이전트, MCP: 없음 (카드 자르기 흉내는 Python Pillow)

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 26개 파일, 228개 테스트 통과 (새 테스트 3개)
- 단서 그림 25장을 카드 비율(5:4)로 잘라 봄: 물건은 모두 남음. 미션 영상은 녹화 테두리가 잘려 전체 보이기로 바꿈
- 실제 게임 화면은 안 띄움 (시트, 투표, 해설까지 4명 필요)

## 남은 일
- 실제 폰에서 단서 시트, 투표 칸, 해설 카드 확인 (리뷰 때)
- R1 미션 영상, 단체 사진의 새 그림은 #197. 머지 전에는 예전 공용 사진 그림이 나온다
- 해설 "범인", "투표 결과" 카드의 인물 그림은 이번 범위 밖
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 28 · 출력 11.7k · 캐시 쓰기 21.3k · 캐시 읽기 8.2M |
| 메시지 | 13 (메인 13, 서브에이전트 0) |
| 모델 | claude-opus-5-5 13 |
| 사용률 | 5시간 0% → 2% · 주간 0% → 3% |
| 많이 쓴 도구 | Bash 10, Edit 7, Write 2, Read 1, Skill 1 |
| skill | worklog 1 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/feat-194-attach-images","issue":194,"sessions":1,"messages":13,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":28,"output":11706,"cacheWrite":21266,"cacheRead":8193448},"costUSD":null,"where":{"main":{"messages":13,"output":11706},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":13,"output":11706}},"tools":{"Bash":10,"Write":2,"Edit":7,"Read":1,"Skill":1},"skills":{"worklog":1},"agents":{},"rate":{"five_hour":{"from":0,"to":2},"seven_day":{"from":0,"to":3}}} -->
