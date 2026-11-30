# 유령 안내에 "유령은 대화하면 안 된다" 넣기

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @roohyeon |
| 브랜치 | roohyeon/fix-227-ghost-no-talk |
| 이슈 | #227 |
| 문서 번호 | 단계 8, S-10, FR-050~053 |

## 할 일
유령 설명에 유령은 대화하면 안 된다는 규칙을 넣는다.

## 한 일
- `src/app/(game)/room/[code]/ghost.tsx`: 유령 폰 "유령이 할 수 있는 것" 시트 맨 위에 "말하지 않기 — 유령은 말할 수 없어요. 다른 사람과 대화하지 말고 속삭이기와 출몰하기로만 알려요" 를 넣었다
- `src/app/(game)/room/[code]/ghost-covers.tsx`: 나머지 폰의 R2 긴급 속보 안내 앞에 "유령과는 대화할 수 없어요." 를 붙였다
- docs(PRD, spec)에는 "유령은 말하지 않는다"가 글로 적혀 있지 않다. 사용자 요청으로 안내 글만 넣고 코드 주석에 남겼다
- 작업 전에 develop 을 받아(이미 최신) 최신에서 브랜치를 땄다. 사용자가 #226 을 다시 올려 달라고 해서 확인했더니 열려 있고 충돌 없음, develop 최신 위라 다시 올리지 않았다

## 프롬프트 요약
1. 유령 설명에 유령은 대화를 해선 안 된다는 것을 넣어 달라
2. git pull 로 최신을 받고, #226 을 다시 PR 로 올려 달라 (열려 있고 충돌 없어 그대로 둠)
3. PR 을 올려 달라

## 사용한 skill
- worklog: 이 기록
- 에이전트, MCP: 없음
- 도구: Playwright(파이썬, 설치된 Chrome)로 4인 방을 R2 까지 진행해 유령 안내 시트와 속보 화면 캡처, GitHub CLI 로 이슈 생성과 PR 상태 확인

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 29개 파일, 235개 테스트 통과
- Playwright(390×844, 로컬 Supabase, `PHASE_TIME=short`): 유령 폰 안내 시트 맨 위에 "말하지 않기" 줄, 다른 폰 긴급 속보에 "유령과는 대화할 수 없어요." 가 보임
- 실제 폰 확인은 안 돌림

## 남은 일
- docs(PRD FR-053 또는 spec S-10)에 "유령은 말하지 않고 속삭이기, 출몰하기로만 알린다"를 적을지 PO 확인 (docs 는 Hatch 원본 사본이라 여기서 고치지 않음)

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 18 · 출력 5.4k · 캐시 쓰기 9.2k · 캐시 읽기 2.2M |
| 메시지 | 8 (메인 8, 서브에이전트 0) |
| 모델 | claude-opus-5-5 8 |
| 사용률 | 5시간 0% → 5% · 주간 0% → 1% |
| 많이 쓴 도구 | Bash 5, Edit 2, Read 2 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"roohyeon/fix-227-ghost-no-talk","issue":227,"sessions":1,"messages":8,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":18,"output":5428,"cacheWrite":9160,"cacheRead":2215854},"costUSD":null,"where":{"main":{"messages":8,"output":5428},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":8,"output":5428}},"tools":{"Bash":5,"Edit":2,"Read":2},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":5},"seven_day":{"from":0,"to":1}}} -->
