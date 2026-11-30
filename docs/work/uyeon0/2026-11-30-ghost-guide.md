# 유령 안내 시트

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @uyeon0 |
| 브랜치 | uyeon0/feat-174-ghost-guide |
| 이슈 | #174 |
| 문서 번호 | FR-050~053, AC-053, OQ-005, S-10, DESIGN.md §6 Sheet |

## 할 일
유령이 된 사람에게 할 수 있는 것을 알려 주는 안내 시트를 "유령으로 계속" 뒤 한 번 띄우고, 다시 열 수 있게 한다 (플레이테스트 3, 13번).

## 한 일
- `ghost.tsx`: `GuideSheet`(DESIGN §6 `Sheet`) 추가. 덮는 화면(녹화 끊김)이 닫힌 뒤 한 번 자동으로 띄우고, sessionStorage `last-one:ghost-guide:<게임>` 에 기억. "유령은 뭘 하나요?" 글 버튼(44px)으로 다시 열기. 문구는 이슈 `제안` 그대로, 범인이 누구인지 드러나는 말 없음
- `room-view.tsx`: `Ghost` 에 `covered={ghostCover !== null}` 전달
- `components/game.tsx`: 공용 `Sheet` 에 `max-h-dvh overflow-y-auto` (작은 화면에서 시트 안 스크롤)

## 프롬프트 요약
1. 플레이테스트 3 피드백 13번: 유령이 된 사람이 무엇을 해야 할지 모름
2. "유령으로 계속" 뒤 한 번 띄우고 다시 열 수 있게. 모양은 DESIGN `Sheet` 그대로
3. comment-reviewer 지적 중 2곳("(편의용)", "`제안` 문구")을 고치고, "spec S-10 에 없음" 주석은 그대로 둠
4. 네 이슈(#168, #169, #172, #174)를 워커에게 동시에 맡기고, 화면은 워커 스크린샷으로 확인


## 사용한 skill
- Orca orchestration: 코드 작업을 워커에게 맡김
- worklog: 이 기록
- 에이전트 ponytail-review(지적 없음), test-pruner(바뀐 테스트 없음), comment-reviewer(3곳 중 2곳 반영, "spec S-10 에 없음" 은 그대로)

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 23개 파일, 214개 통과
- 390×844, 360×640 스크린샷(짧은 판 4명, 9장) → 녹화 끊김 뒤 안내 자동, 닫은 뒤 버튼으로 다시 열기, 새로 고침 뒤 자동으로 안 뜸, 다른 폰에는 안 뜸, 360×640 에서 시트가 화면 안에 다 들어감

## 남은 일
- 시트를 닫은 직후 내 유령 정보를 받는 동안 "불러오는 중"과 꺼진 버튼이 잠깐 보임 (원래 있던 로딩, 이번 범위 밖)

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 96 · 출력 20.3k · 캐시 쓰기 138.8k · 캐시 읽기 3.8M |
| 메시지 | 44 (메인 36, 서브에이전트 8) |
| 모델 | claude-opus-5-5 44 |
| 사용률 | 5시간 13% → 21% · 주간 24% → 25% |
| 많이 쓴 도구 | Bash 32, Read 6, SubagentHandback 3, Agent 3, Skill 1, Write 1 |
| skill | worklog 1 |
| 에이전트 | ponytail-review 1, test-pruner 1, comment-reviewer 1 |

<!-- usage {"branch":"uyeon0/feat-174-ghost-guide","issue":174,"sessions":1,"messages":44,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":96,"output":20250,"cacheWrite":138847,"cacheRead":3817216},"costUSD":null,"where":{"main":{"messages":36,"output":16443},"subagent":{"messages":8,"output":3807}},"models":{"claude-opus-5-5":{"messages":44,"output":20250}},"tools":{"Bash":32,"SubagentHandback":3,"Agent":3,"Skill":1,"Write":1,"Read":6},"skills":{"worklog":1},"agents":{"ponytail-review":1,"test-pruner":1,"comment-reviewer":1},"rate":{"five_hour":{"from":13,"to":21},"seven_day":{"from":24,"to":25}}} -->
