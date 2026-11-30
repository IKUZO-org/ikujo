# 방 코드 복사 토스트 위치, 눌림 효과

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @uyeon0 |
| 브랜치 | uyeon0/fix-172-copy-toast |
| 이슈 | #172 |
| 문서 번호 | S-05 대기실, DESIGN.md §6 Toast |

## 할 일
대기실 방 코드 칸 글을 "눌러서 복사"로 두고 누르면 눌림 모션만, 복사 토스트는 화면 맨 위 상단 바 아래로 옮긴다.

## 한 일
- `room-view.tsx`: 칸 글은 "눌러서 복사" 고정, 실패할 때만 실패 문구. 누르는 동안 칸을 조금 어둡게(DESIGN §6 `Button` 눌림과 같은 `brightness-90`, `--duration-fast`). 토스트를 `side="top"` 으로. 감싸던 div 제거
- `game.tsx` `Toast`: `side="below"` 를 `"top"` 으로 바꿈 (상단 바 h-13 + 안전 영역 아래에 fixed). 기본 `"above"`(라운드 토스트)는 그대로
- 안드로이드는 앱 토스트를 띄우지 않는 동작(#145) 그대로

## 프롬프트 요약
1. 플레이테스트 3 피드백 1번: 복사하면 칸 글이 "복사했어요"로 바뀌고 토스트가 목록 위에 겹침
2. PO 확인: 토스트는 상단 바 바로 아래, 칸 글은 "눌러서 복사" 그대로, 누르면 눌림 효과만
3. 눌림 효과는 크기를 줄이지 않고 DESIGN 의 "눌림: 조금 어둡게" 로
4. 토스트가 "방 코드" 라벨을 잠깐 가리는 것은 그대로 둠 (DESIGN §6 "상단 바 바로 아래" 자리, 3초 뒤 사라지고 숫자는 안 가림)
5. 네 이슈(#168, #169, #172, #174)를 워커에게 동시에 맡기고, 화면은 워커 스크린샷으로 확인


## 사용한 skill
- Orca orchestration: 코드 작업을 워커에게 맡김
- worklog: 이 기록
- 에이전트 ponytail-review(지적 2개 반영: 필요 없어진 div 빼기 반영. 효과 하나만 두라는 지적으로 brightness 를 뺐다가, 정연 결정으로 크기 대신 brightness 를 씀), test-pruner(바뀐 테스트 없음), comment-reviewer(지적 없음)

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 23개 파일, 214개 통과
- 390×844, 360×640 스크린샷(Chrome CDP, 8장) → 칸 글 "눌러서 복사" 유지, 다시 눌러도 토스트, 3초 뒤 사라짐, 깨짐 없음. 토스트가 방 코드 칸 윗부분 "방 코드" 라벨을 3초 동안 반쯤 가림 (숫자는 안 가림)
- 눌림 효과 다시 찍기(390×844, 2장) → 누르는 동안 `filter: brightness(0.9)`, 크기 변화 없음. 

## 남은 일
- 실기기(iOS 노치, Android)에서 토스트 자리와 눌림 효과가 느껴지는지 확인 (어두운 칸이라 "조금 어둡게"가 잘 안 보일 수 있음)

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 98 · 출력 19.7k · 캐시 쓰기 140.6k · 캐시 읽기 3.4M |
| 메시지 | 44 (메인 33, 서브에이전트 11) |
| 모델 | claude-opus-5-5 44 |
| 사용률 | 5시간 13% → 24% · 주간 24% → 25% |
| 많이 쓴 도구 | Bash 34, SubagentHandback 3, Agent 3, Read 3, Skill 1 |
| skill | worklog 1 |
| 에이전트 | ponytail-review 1, test-pruner 1, comment-reviewer 1 |

<!-- usage {"branch":"uyeon0/fix-172-copy-toast","issue":172,"sessions":1,"messages":44,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":98,"output":19732,"cacheWrite":140576,"cacheRead":3381438},"costUSD":null,"where":{"main":{"messages":33,"output":14080},"subagent":{"messages":11,"output":5652}},"models":{"claude-opus-5-5":{"messages":44,"output":19732}},"tools":{"Bash":34,"SubagentHandback":3,"Agent":3,"Skill":1,"Read":3},"skills":{"worklog":1},"agents":{"ponytail-review":1,"test-pruner":1,"comment-reviewer":1},"rate":{"five_hour":{"from":13,"to":24},"seven_day":{"from":24,"to":25}}} -->
