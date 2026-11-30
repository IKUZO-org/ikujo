전체는 [CONTRIBUTING.md](CONTRIBUTING.md)

# 「LAST ONE」 협업 규칙 요약 (한 장)

```
이슈 → develop 에서 내 브랜치 → 작업 + 작업 기록 → PR(→ develop) → 검사 3개 초록 + 승인 1명 → Squash 머지
                                                    ↓ (PO가 출시를 정할 때만)
                                         출시 PR develop → main → Merge commit
```

## 브랜치
| 브랜치 | 무엇 | 누가 합치나 |
| --- | --- | --- |
| `develop` | 개발이 모이는 곳. 기본 브랜치. 모든 작업 PR의 대상 | 리뷰 승인 후 PR 올린 사람이 Squash 머지 |
| `main` | 실제로 출시한 것만 | PO가 출시 PR로만 |
| `<아이디>/<종류>-<이슈번호>-<주제>` | 내 작업. `develop`에서 딴다 | 머지 뒤 자동 삭제 |

- `main`, `develop`에 바로 커밋, push하지 않는다. force push 금지

## 이슈 먼저
- 코드를 고치기 전에 이슈가 있어야 한다. 템플릿 "할 일" 또는 "버그"로 만든다
- 제목: `[T번호][단계 N] 한 줄`, `[T번호][버그] 한 줄`, `[T번호][세팅] 한 줄`, `[T번호][문서] 한 줄`
- `[T번호]`는 팀 Hatch 과제 체크리스트 번호다. 번호가 없으면 PR 검사 `issue`가 막는다
- 본문: 관련 문서 번호(FR, BR, AC, S-), 할 일, 끝났다고 보는 기준. 맡은 사람은 Assignees에 자기를 넣는다

## 브랜치 이름 규칙
- 아이디는 깃허브 아이디 소문자. 종류는 `feat`, `fix`, `docs`, `chore`, `test`
- 예: `hyeon/feat-12-room-lobby`, `jeong/fix-30-vote-tie`

## 커밋
- `<종류>: <한 줄 요약> (#이슈)` (예: `feat: 방 코드로 입장 (#12)`)
- `.env*`, 키, 개인정보는 커밋하지 않는다 ([SECURITY.md](SECURITY.md))

## PR
- 대상은 `develop`. 제목은 커밋 규칙과 같다. 본문 첫 줄 `Closes #이슈번호` 필수
- 작업 기록: `docs/work/<깃허브아이디 소문자>/<YYYY-MM-DD>-<주제>.md`, PR마다 하나 ([템플릿](docs/work/_template.md))
- 필수 칸: `## 할 일`, `## 프롬프트 요약`, `## 사용한 skill`, `## 확인`, `## 사용량`

| PR 검사 | 무엇을 보나 | 어디서 |
| --- | --- | --- |
| `issue` | 본문의 `Closes #N`이 열린 이슈(PR 아님)를 가리키고 제목이 `[T번호]`로 시작 | `scripts/check-issue.sh` |
| `worklog` | PR 올린 사람 폴더에 작업 기록이 있고 필수 칸(사용량 표식 포함)이 있다 | `scripts/check-worklog.sh` |
| `secrets` | 이 PR 커밋에 비밀 값이 없다 (gitleaks) | `.github/workflows/pr-check.yml` |
| `release` | main으로 오는 PR이 이 레포의 develop에서 온 것인지 | `.github/workflows/pr-check.yml` |

- 작업 PR(→ develop)은 `issue`, `worklog`, `secrets`. 출시 PR(→ main)은 `release`, `secrets`
- 봇 PR은 `issue`, `worklog`를 건너뛴다

## 리뷰와 머지
- 리뷰: 다른 사람 1명 승인. 리뷰 대화가 모두 해결돼야 머지된다
- 작업 PR → develop: **Squash 머지**. 이슈가 자동으로 닫히고 브랜치가 지워진다

## 출시
- PO만 `develop` → `main` 출시 PR을 만든다. 제목 `release: YYYY-MM-DD`, 본문에 이번에 들어간 PR 목록
- **Merge commit**으로 합친다 (Squash하면 두 브랜치 기록이 어긋난다)

## 레포 보호 설정 (바꿀 때는 PO)
| 브랜치 | 보호 |
| --- | --- |
| `develop` | PR 필수, 승인 1, 필수 검사 `issue`, `worklog`, `secrets`, 관리자도 예외 없음, 대화 해결 필수 |
| `main` | PR 필수, 승인 1, 필수 검사 `release`, `secrets`, 관리자도 예외 없음, 대화 해결 필수 |

- 머지 방식: Squash와 Merge commit만 켬, Rebase 끔. 머지 뒤 브랜치 자동 삭제

## Claude를 쓰는 규칙
`.claude/settings.json`의 deny 목록:
| 막은 것 | 패턴 |
| --- | --- |
| `.env` 읽기 | `Read(**/.env)`, `.env.local`, `.env.*.local`, `.env.production`, `.env.development`, `cat .env`, `cat .env.local` |
| force push | `git push --force`, `git push -f` |
| main, develop에 직접 push | `git push origin main`, `git push origin develop`, `HEAD:main`, `HEAD:develop` |
| PR 머지 | `gh pr merge` |

- worklog skill (`.claude/skills/worklog/SKILL.md`): 커밋이나 PR 전에 쓴다. 프롬프트는 요약만, 키와 개인정보는 `[가림]`. 사용량은 `node scripts/usage.mjs --md` 결과를 그대로 붙인다
- 문서끼리 어긋나면 docs(PRD, 명세, 데이터)가 이긴다. docs 사본은 원본이 팀 Hatch라 여기서 고치지 않는다
