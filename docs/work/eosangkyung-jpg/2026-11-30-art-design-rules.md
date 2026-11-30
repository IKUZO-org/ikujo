# ART.md, DESIGN.md 를 만든 그림과 컴포넌트에 맞추기

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @eosangkyung-jpg |
| 브랜치 | eosangkyung-jpg/docs-203-art-design-rules |
| 이슈 | #203 |
| 문서 번호 | FR-081, ART.md §5, §10, §11, DESIGN.md §6 |

## 할 일
2026-11 에 만든 그림, 처리 방식, 컴포넌트를 규칙 문서(담당 상경)에 반영한다.

## 한 일
- ART.md §5: "3색으로 그리는 그림" 추가 (라운드 배경, 배정 대기, 카메라 장면 단서, 속보)
- ART.md §10: 만들 목록을 파일, 쓰는 화면, 상태(이슈 번호) 표로 갱신. 남은 것(유령이 본 장면, 가상 폰 연출) 표시
- ART.md §11: "파일 `제안`" → "파일과 처리". 1024×1536, WebP, 안전 상자(가로 8~92%, 세로 23~77%), 가장자리 처리, `scripts/art/` 도구, 그림별 화면에 넣는 방식
- DESIGN.md §6: `GameImage`, `CardImage` 컴포넌트 추가, 투표 칸에 인물 썸네일과 역할

## 프롬프트 요약
1. 195 말고 더 해야 할 것 → 상황 정리 (메시지, 문서 정리, R3 단서 표시, 해설 카드 그림, PPT)
2. 오늘 할 것부터 다 하기 → 메시지 초안 3통, 이슈 #203, #204, 이 문서 정리

## 사용한 skill
- worklog: 이 기록 형식
- 에이전트, MCP: 없음

## 확인
- 문서만 바꿈. `npm test` → 통과 (코드 변경 없음)
- docs(PRD, spec, data)와 어긋나는 곳: 없음. 다만 DESIGN.md §1, §3, §9 와 ART.md §7 의 "글은 그래픽 아래, 가운데 정렬"은 #183(배경을 화면 전체에 깔고 그라데이션 위에 글), #202(긴 글 왼쪽 정렬)와 어긋난다. 팀 결정이 나면 따로 고친다

## 남은 일
- DESIGN.md §1, §3, §9, ART.md §7 을 #183, #202 결정에 맞추기 (우연과 맞춘 뒤)
- ART.md §10 "유령이 본 장면"은 지영 답을 받으면 갱신
## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 6 · 출력 4.3k · 캐시 쓰기 7.4k · 캐시 읽기 2.1M |
| 메시지 | 3 (메인 3, 서브에이전트 0) |
| 모델 | claude-opus-5-5 3 |
| 사용률 | 5시간 0% → 4% · 주간 0% → 3% |
| 많이 쓴 도구 | Bash 3 |
| skill | 없음 |
| 에이전트 | 없음 |

<!-- usage {"branch":"eosangkyung-jpg/docs-203-art-design-rules","issue":203,"sessions":1,"messages":3,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":6,"output":4339,"cacheWrite":7432,"cacheRead":2064571},"costUSD":null,"where":{"main":{"messages":3,"output":4339},"subagent":{"messages":0,"output":0}},"models":{"claude-opus-5-5":{"messages":3,"output":4339}},"tools":{"Bash":3},"skills":{},"agents":{},"rate":{"five_hour":{"from":0,"to":4},"seven_day":{"from":0,"to":3}}} -->
