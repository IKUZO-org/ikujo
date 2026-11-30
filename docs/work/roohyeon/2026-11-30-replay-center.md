# 해설 마지막 "한 판 더 할까요?" 글을 세로 가운데로

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @roohyeon |
| 브랜치 | roohyeon/fix-212-replay-center |
| 이슈 | #212 |
| 문서 번호 | 단계 9, S-12, FR-070, DESIGN.md §3 |

## 할 일
해설 마지막 화면의 "한 판 더 할까요?"와 안내 문구를 아래 버튼 바로 위가 아니라 가운데 영역의 세로 가운데에 둔다.

## 한 일
- `src/components/game.tsx` `GameScreen`: `center` 옵션 추가. 켜면 글 아래에도 빈 칸(`flex-1`)을 두고 위 빈 칸의 최소 높이(`min-h-24`)를 빼서 위아래 빈 칸이 같이 늘어나 글이 세로 가운데에 온다. 기본값은 꺼짐이라 다른 화면은 그대로
- `src/app/(game)/room/[code]/reveal.tsx`: 해설 마지막 화면(`at === last`)의 `GameScreen` 에 `center` 를 켰다. 방장("다시 하면 같은 방에서 범인과 단서를 새로 정해요"), 참가자("방장이 다시 하기를 고르면 새 판이 시작돼요") 둘 다 적용

## 프롬프트 요약
1. 해설 마지막 "한 판 더 할까요? / 다시 하면 같은 방에서 범인과 단서를 새로 정해요" 부분을 세로 가운데 정렬로 바꿔 달라. 이슈를 올리고 고쳐 달라

## 사용한 skill
- worklog: 이 기록 (#209 에서 정한 형식대로)
- 에이전트, MCP: 없음
- 도구: Playwright(파이썬, 설치된 Chrome)로 4인 방을 해설 마지막 화면까지 자동 진행해 배치 측정, GitHub CLI 로 이슈 생성

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과 (경고 없음)
- `npm test` → 28개 파일, 234개 테스트 통과
- Playwright(로컬 Supabase, `PHASE_TIME=short`, 4인 한 판 끝까지): 해설 마지막 화면에서 글 묶음 위아래 빈 칸이 같음. 방장 위 251px / 아래 251px, 참가자 위 281px / 아래 281px. 폭 360, 390, 430 모두 같음
- 실제 폰 기기 확인은 안 돌림

## 남은 일
- 없음

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 22 · 출력 4.6k · 캐시 쓰기 8.3k · 캐시 읽기 2.0M |
| 메시지 | 11 (메인 11, 서브에이전트 0) |
| 모델 | claude-opus-5-5 11 |
| 사용률 | 5시간 0% → 2% · 주간 0% → 0% |
| 많이 쓴 도구 | Bash 7, Edit 5, Read 2 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"roohyeon/fix-212-replay-center","issue":212,"sessions":1,"messages":11,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":22,"output":4641,"cacheWrite":8289,"cacheRead":2049825},"costUSD":null,"where":{"main":{"messages":11,"output":4641},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":11,"output":4641}},"tools":{"Read":2,"Edit":5,"Bash":7},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":2},"seven_day":{"from":0,"to":0}}} -->
