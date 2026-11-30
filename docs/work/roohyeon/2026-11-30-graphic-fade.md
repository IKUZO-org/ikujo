# 그래픽 위 글 바탕 그라데이션을 위로 갈수록 점점 옅게

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @roohyeon |
| 브랜치 | roohyeon/fix-225-graphic-fade |
| 이슈 | #225 |
| 문서 번호 | S-09, S-12, DESIGN.md §3 (#183) |

## 할 일
버튼 위 글 묶음 바탕 그라데이션이 위로 갈수록 점점 옅어지게 바꾼다.

## 한 일
- `src/app/globals.css` `--graphic-fade`: 96px 동안 투명 → `--color-bg` 로 곧게(linear) 바뀌던 것을, 128px 동안 8단계(0, 6, 20, 40, 62, 82, 95, 100%)로 천천히 바뀌게 했다 (ease-in-out 모양, `color-mix`). 위 끝 경계가 보이지 않는다
- `--graphic-fade-height` 를 96px → 128px. 글 묶음 위 여백(`pt-(--graphic-fade-height)`)도 같이 늘어 글이 32px 아래로 간다. 글 바로 뒤는 `--color-bg` 그대로라 대비는 그대로
- 작업 전에 develop 을 받아 최신에서 브랜치를 땄다. 사용자가 끈 로컬 창 4개를 다시 띄웠다 (개발 서버, 로컬 Supabase 는 켜져 있었음)

## 프롬프트 요약
1. 로컬 창 4개를 다시 켜고, 버튼 위 글 부분 그라데이션을 점점 옅게 바꿔 달라
2. 지금 화면에 보여 달라 (창 4개를 라운드 1까지 넘김)
3. PR 을 올려 달라

## 사용한 skill
- worklog: 이 기록
- 에이전트, MCP: 없음
- 도구: Playwright(파이썬, 설치된 Chrome)로 라운드 1 화면 캡처와 계산된 배경 확인, GitHub CLI 로 이슈 생성

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 29개 파일, 235개 테스트 통과
- Playwright(390×844, 로컬 Supabase, `PHASE_TIME=short`): 라운드 1 거실 그림 아래가 경계 없이 서서히 어두워짐. 계산된 `background-image` 에 단계별 색이 들어감
- 해설 화면, 실제 폰 확인은 안 돌림

## 남은 일
- 없음

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 28 · 출력 6.9k · 캐시 쓰기 10.1k · 캐시 읽기 3.1M |
| 메시지 | 12 (메인 12, 서브에이전트 0) |
| 모델 | claude-opus-5-5 12 |
| 사용률 | 5시간 0% → 4% · 주간 0% → 1% |
| 많이 쓴 도구 | Bash 8, TaskStop 2, Edit 1, Read 1 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"roohyeon/fix-225-graphic-fade","issue":225,"sessions":1,"messages":12,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":28,"output":6873,"cacheWrite":10122,"cacheRead":3113916},"costUSD":null,"where":{"main":{"messages":12,"output":6873},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":12,"output":6873}},"tools":{"Edit":1,"Bash":8,"Read":1,"TaskStop":2},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":4},"seven_day":{"from":0,"to":1}}} -->
