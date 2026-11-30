# 상단 바 내 인물 이름, 게임 중 닉네임 대신 인물 이름과 역할

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @uyeon0 |
| 브랜치 | uyeon0/feat-171-character-name |
| 이슈 | #171, #173 |
| 문서 번호 | PRD D-028, §28.3, §13, BR-001, AC-030, spec S-10, S-11, S-12, data §3 |

## 할 일
- #171 상단 바 왼쪽 사건 제목 자리에 내 인물 이름만 보여 준다
- #173 투표, 재투표, 속삭임 대상은 닉네임 대신 인물 이름과 역할, 해설은 "인물 (닉네임)"

## 한 일
- `src/lib/scenario/character-name.ts`: 인물 표기를 이름(마지막 공백 뒤)과 역할(앞 전체)로 나누는 함수 하나. PRD D-028, §28.3 화면 표기가 "직업 + 이름" 이라 이 규칙에 기댄다. 띄어쓴 이름은 잘못 나뉘는 한계를 이 파일 주석에 적음
- `src/lib/scenario/check.ts`: 모든 인물이 이름과 역할로 나뉘는지 검사
- 서버: store `listAssignedPlayerIds` 를 `listAssignedCharacters`(player_id, character_id 만 읽음)로 바꾸고, `GameState.characters` 에 플레이어별 인물 id, 이름, 역할만 싣는다. 비밀, 단서, 범인 여부는 넣지 않는다 (`core.ts`, `store.ts`, `supabase-store.ts`, 테스트 fake)
- 상단 바(`phase-bar.tsx`, `room-view.tsx`, `page.tsx`): 사건 제목 대신 내 인물 이름. 오프닝과 배정 전에는 비우고, 인물 카드 단계에서는 카드를 연 뒤나 확인 완료 뒤부터, 그 뒤 단계에서는 늘 보인다. 새로 고침하면 카드를 열었는지는 잊고 확인 완료로만 본다
- `character-label.tsx`(새): 1줄 이름, 2줄 작은 글씨 역할, 넘치면 말줄임. `vote.tsx`, `ghost.tsx` 속삭임 대상에 씀
- `reveal.tsx`: "역할 이름 (닉네임)" 순서, 범인 이탈 문구도 같은 표기
- `character-card.tsx`: 작은 글씨 "당신은 역할" + 큰 이름. `ghost-covers.tsx`: 속보, 유령 목소리 문장은 이름만
- 테스트: 이름 나누기 예시 3개(· 있는 역할, · 없는 역할, 공백 없는 이름), 공용 응답의 인물 표가 id, 이름, 역할만이고 범인, 비밀, 단서가 없는지(vote 단계까지). 유령 테스트는 인물 표를 빼고 범인을 보게 고침

## 프롬프트 요약
1. 플레이테스트 3 피드백 2, 12번(#171)과 21번(#173)을 한 브랜치에서 한다. 이름과 역할을 나누는 방법이 같아서다
2. 나누는 방법은 ponytail-review 의견을 받아 정함: 시나리오와 문서는 그대로 두고 함수 하나로 나눈다, 역할은 앞부분 전체를 쓴다, 서버가 표를 만들 때 한 번 나눈다
3. 인물 카드는 작은 역할 + 큰 이름, 속보와 유령 목소리 문장은 이름만
4. 상단 바 이름은 인물 카드를 열어 본 뒤부터 (테스트는 넣지 않음)
5. 나누기 테스트는 시나리오를 베끼지 않고 예시로, 주석 2곳 정리(상단 바 머리 주석의 내력, 띄어쓴 이름 주석은 한 곳에만)
6. 코드는 워커에게 맡기고 diff 는 메인 세션이 검토 (상단 바 이름이 오프닝에서 미리 보이던 조건을 고침)
7. 화면은 워커 스크린샷으로 확인 (오프닝, 인물 카드, 라운드, 속보와 유령 가림막, 속삭임 대상, 투표, 해설을 390×844, 360×640 에서)

## 사용한 skill
- Orca orchestration: 코드 작업을 워커에게 맡김
- worklog: 이 기록
- 에이전트 ponytail-review: 나누는 방법 설계 검토, 변경 리뷰 (지적 2개 모두 처리: 인물 카드 중복 호출 반영, 상단 바 표시 시점은 정연 결정으로 반영)
- 에이전트 test-pruner: 지울 것 없음. 나누기 테스트를 예시로 바꾸는 지적 반영, 상단 바 빈 상태 테스트는 넣지 않음
- 에이전트 comment-reviewer: 지적 2곳 반영

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 23개 파일, 215개 통과
- `npm run test:db` → 9개 파일, 53개 통과
- 화면(360×640, 390×844) 스크린샷(4명 짧은 판, 14장) → 오프닝과 카드 열기 전 상단 바 빈칸, 카드를 연 뒤 "당신은 역할" + 큰 이름과 상단 바 이름, 속보와 유령 목소리는 이름만, 속삭임 대상과 투표 칸은 이름 + 작은 역할(360에서 안 잘림), 해설은 "역할 이름 (닉네임)". 해설의 투표 결과, 맞힌 사람 카드는 스크립트 투표가 안 들어가 못 봄 (같은 표기 함수)

## 남은 일
- 해설의 투표 결과, 맞힌 사람 카드 표기는 머지 뒤 develop 프리뷰에서 확인
- #171 의 "다른 사람의 인물은 보내지 않는다" 두 칸은 #173 의 인물 표로 바뀜. 누가 어떤 인물인지는 BR-001 의 비밀에 들지 않는다
- PRD §13(상단 사건 제목), data §3(assignments 본인만)과 달라짐. 문서는 고치지 않음

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 214 · 출력 49.6k · 캐시 쓰기 240.7k · 캐시 읽기 13.1M |
| 메시지 | 98 (메인 88, 서브에이전트 10) |
| 모델 | claude-opus-5-5 98 |
| 사용률 | 5시간 15% → 25% · 주간 24% → 26% |
| 많이 쓴 도구 | Bash 78, Read 11, SubagentHandback 3, Agent 3, Write 2, Skill 1 |
| skill | worklog 1 |
| 에이전트 | ponytail-review 1, test-pruner 1, comment-reviewer 1 |

<!-- usage {"branch":"uyeon0/feat-171-character-name","issue":171,"sessions":1,"messages":98,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":214,"output":49607,"cacheWrite":240736,"cacheRead":13114271},"costUSD":null,"where":{"main":{"messages":88,"output":43733},"subagent":{"messages":10,"output":5874}},"models":{"claude-opus-5-5":{"messages":98,"output":49607}},"tools":{"Bash":78,"SubagentHandback":3,"Write":2,"Agent":3,"Skill":1,"Read":11},"skills":{"worklog":1},"agents":{"ponytail-review":1,"test-pruner":1,"comment-reviewer":1},"rate":{"five_hour":{"from":15,"to":25},"seven_day":{"from":24,"to":26}}} -->
