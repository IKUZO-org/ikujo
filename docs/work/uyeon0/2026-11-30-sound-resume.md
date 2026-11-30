# 다른 앱에 다녀오면 소리 다시 켜기, 속삭임 소리와 진동 빼기

| 항목 | 내용 |
| --- | --- |
| 날짜 | 2026-11-30 |
| 사람 | @uyeon0 |
| 브랜치 | uyeon0/fix-164-sound-resume |
| 이슈 | #164 |
| 문서 번호 | sound.md §0 규칙 6, GH-03, BR-001, NFR-002 |

## 할 일
플레이테스트 3 피드백 18번(돌아오면 소리가 안 남), 19번(속삭임 소리와 진동이 받은 사람을 드러냄).

## 한 일
- `src/lib/sound.ts`: 화면으로 돌아오면(`visibilitychange` visible) 멈춘 AudioContext 를 `resume()` 한다. 탭 감시도 같이 다시 걸어, 제스처 없이 안 열리면(iOS) 다음 탭에 연다. 열리면 탭 감시를 끄고 `applyLayer()` 로 지금 단계 BGM 을 다시 깐다. 돌아올 때의 열기도 `opening` 에 넣어 그 사이 부른 효과음이 열린 뒤 나게 했다. 첫 탭과 돌아올 때 여는 처리를 `open()` 하나로 합쳤다
- 소리 설정이 꺼져 있으면 돌아와도 resume 하지 않는다 (탭으로 열려도 `applyLayer`, `playSound` 가 설정을 보고 틀지 않는다)
- 숨겨질 때 멈추는 코드는 넣지 않았다: 모바일은 브라우저가 이미 멈추고, 깔린 BGM 은 돌아오면 그대로 이어진다. 멈추면 되돌릴 상태만 하나 늘어난다
- `round.tsx` `useClueAlert`: 속삭임(id `w-`)은 GH-03 도 진동도 없다. 새 단서와 같이 오면 단서 진동만 한 번 울린다 (단서만 왔을 때와 같아 속삭임이 드러나지 않는다). 판단은 `sound-cues.ts` `buzzesFor` 로 뺐다
- GH-03 은 sound.md 와 달리 틀지 않는다. 소리 목록의 `gh-03` 에 쓰지 않는다는 주석을 달았고, 파일과 표는 그대로 두었다
- 테스트: `tests/sound-resume.test.ts`(돌아오면 resume 후 탭 감시 해제, 안 열리면 다음 탭에 열기, 소리 꺼짐이면 열지 않기), `tests/sound-cues.test.ts` `buzzesFor`

## 프롬프트 요약
1. 플레이테스트 3 피드백 중 18번(다른 앱에 다녀오면 소리가 안 남), 19번(속삭임 소리가 받은 사람을 드러냄)을 맡는다. 둘 다 소리 구조라 한 이슈로 묶는다
2. 속삭임은 소리뿐 아니라 진동도 뺀다. iOS 는 진동이 없지만 Android 는 울려 같은 이유로 드러난다. 새 단서 진동은 그대로
3. GH-03 소리 파일과 sound.md 는 그대로 두고, 달라진 점은 PR 에 적는다

## 사용한 skill
- worklog: 이 기록
- Orca orchestration: 코드 작업을 워커에게 맡김
- 에이전트 ponytail-review(리뷰), test-pruner(테스트 목록), comment-reviewer(주석 목록)

## 확인
- `npm run typecheck` → 통과
- `npm run lint` → 통과
- `npm test` → 20 파일, 203 테스트 통과
- 실기기(iOS Safari, Android Chrome) 확인은 안 돌림

## 남은 일
- 실기기 확인: 게임 중 다른 앱 다녀오기 → 다음 알림, BGM 이 나는지. iOS 는 돌아온 뒤 한 번 탭해야 날 수 있다
- sound.md GH-03 줄(속삭임 + 진동)이 이번 결정과 다르다. 문서 담당이 고칠지, `gh-03.mp3` 를 남길지 정하기

## 사용량
`node scripts/usage.mjs --md` 로 만든 값 (2026-11-30). 비용은 정가 기준 추정, 사용률 %는 계정 전체 값이라 다른 작업도 섞인다

| 항목 | 값 |
| --- | --- |
| 비용 | 모름 (비용 기록 없음) (세션 1개) |
| 토큰 | 입력 62 · 출력 22.9k · 캐시 쓰기 143.8k · 캐시 읽기 2.1M |
| 메시지 | 29 (메인 21, 서브에이전트 8) |
| 모델 | claude-opus-5-5 29 |
| 사용률 | 5시간 4% → 5% · 주간 22% → 22% |
| 많이 쓴 도구 | Bash 23, SubagentHandback 3, Agent 3, Skill 1 |
| skill | worklog 1 |
| 에이전트 | ponytail-review 1, test-pruner 1, comment-reviewer 1 |

<!-- usage {"branch":"uyeon0/fix-164-sound-resume","issue":164,"sessions":1,"messages":29,"first":"2026-11-30","last":"2026-11-30","tokens":{"input":62,"output":22932,"cacheWrite":143782,"cacheRead":2085435},"costUSD":null,"where":{"main":{"messages":21,"output":16899},"subagent":{"messages":8,"output":6033}},"models":{"claude-opus-5-5":{"messages":29,"output":22932}},"tools":{"Bash":23,"SubagentHandback":3,"Agent":3,"Skill":1},"skills":{"worklog":1},"agents":{"ponytail-review":1,"test-pruner":1,"comment-reviewer":1},"rate":{"five_hour":{"from":4,"to":5},"seven_day":{"from":22,"to":22}}} -->
