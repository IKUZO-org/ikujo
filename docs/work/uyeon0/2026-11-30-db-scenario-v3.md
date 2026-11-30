# DB 테스트 기대값을 시나리오 3판 규칙에 맞추기

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @uyeon0 |
| 브랜치 | uyeon0/test-163-db-scenario-v3 |
| 이슈 | #163 |
| 문서 번호 | PRD D-033, D-034, §28.14 |

## 할 일
시나리오 3판 뒤 `npm run test:db` 에서 실패하던 3개를 지금 규칙에 맞춘다. `src/` 는 고치지 않는다.

## 한 일
- `tests/db/phase.test.ts` r1: 판 인물 구성 두 가지(needs 인물 없음, influencer 있음)로 나눠 돌린다. 기대값은 needs 없는 r1 공용 단서 + 그 판에서 열려야 할 단서(`c-r1-15`)를 직접 적는다. 기대값을 `publicCluesFor` 로 계산하면 구현을 그대로 베끼게 되어 리뷰 뒤 직접 적는 쪽으로 바꿨다
- `tests/db/phase.test.ts` r3: 이름을 "범인과 상관없이 r3 공용 단서 4개"로 바꾸고, 범인이 다른 두 판으로 돌린다. 4개라는 규칙을 `toHaveLength(4)` 로 보이게 했다. 응답에 범인 플레이어 id와 인물 id가 없는지 확인한다
- `tests/db/reveal.test.ts`: 투표 중 나감의 엔딩 문장을 `scenario.reveal.endings.aired_off` 에서 읽는다
- `newGame` 에 인물 구성 인자를 더했다 (기본값은 예전과 같음)
- db 테스트 수가 51개에서 53개로 늘었다 (r1, r3 각각 케이스 하나씩)

## 프롬프트 요약
1. #152 를 확인하다 `test:db` 3개가 `develop` 에서도 실패하는 것을 찾았다. 코드가 아니라 시나리오 3판 뒤 테스트 기대값이 어긋난 것이라 테스트만 고친다
2. 이슈부터 만든다. 문서 번호는 hatch 원본에서 확인하고 판 번호 없이 적는다
3. 기대값은 시나리오에서 읽되 구현을 베끼지 않게, r3 는 4개라는 규칙이 보이게 한다

## 사용한 skill
- worklog: 이 기록
- Orca orchestration: 테스트 작업을 워커에게 맡김
- ponytail-review: 변경 리뷰 (r1 기대값이 구현 함수를 베낀다, r3 범인 하나로는 "상관없이"가 증명되지 않는다는 지적 반영)
- test-pruner: 지울 테스트 없음 (반영 안 함, 목록만)
- comment-reviewer: 고칠 주석 없음 (반영 안 함, 목록만)

## 확인
- 고치기 전 `npm run test:db` → 51개 중 3개 실패 (r1 needs 단서 `c-r1-15`, `c-r1-16`, r3 4개, 엔딩 "방송 중단")
- `npm run test:db` → 53개 통과
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 199개 통과

## 남은 일
- medic(`c-r1-16`)이 있는 판은 시험하지 않았다. influencer 경우와 같은 경로라 넣지 않았다

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 68 · 출력 14.7k · 캐시 쓰기 134.9k · 캐시 읽기 1.8M |
| 메시지 | 31 (메인 19, 서브에이전트 12) |
| 모델 | claude-opus-5-5 31 |
| 사용률 | 5시간 3% → 5% · 주간 22% → 22% |
| 많이 쓴 도구 | Bash 22, SubagentHandback 3, Agent 3, Skill 1 |
| skill | worklog 1 |
| 에이전트 | ponytail-review 1, test-pruner 1, comment-reviewer 1 |

<!-- usage {"branch":"uyeon0/test-163-db-scenario-v3","issue":163,"sessions":1,"messages":31,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":68,"output":14684,"cacheWrite":134851,"cacheRead":1811450},"costUSD":null,"where":{"main":{"messages":19,"output":8706},"subagent":{"messages":12,"output":5978}},"models":{"claude-opus-5-5":{"messages":31,"output":14684}},"tools":{"Bash":22,"SubagentHandback":3,"Agent":3,"Skill":1},"skills":{"worklog":1},"agents":{"ponytail-review":1,"test-pruner":1,"comment-reviewer":1},"rate":{"five_hour":{"from":3,"to":5},"seven_day":{"from":22,"to":22}}} -->
