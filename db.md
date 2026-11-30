전체는 [docs/data.md](docs/data.md) (데이터 구성 5판, 원본은 팀 Hatch)

# 「LAST ONE」 데이터 요약 (한 장)

저장소는 Supabase (Postgres + Auth + Realtime). 시나리오는 DB가 아니라 레포 안 `scenarios/*.json`. (data §0)

## 원칙 (data §0)
- 비밀은 서버와 그 사람만. 다른 사람의 배정, 범인, 개별 투표는 RLS로 막는다
- 단계는 `games.phase` 한 곳이 진실이다. 폰은 읽기만 한다
- 손님도 같은 규칙. 로그인이 없어 모두 Supabase 익명 세션의 `auth.uid()`로 같은 RLS를 탄다

## 표 (data §1~2, 마이그레이션 `001`, `010`)
| 표 | 무엇을 담나 | 누가 읽고 쓰나 |
| --- | --- | --- |
| rooms | 방 코드, 상태(lobby, playing, ended), 방장 | 읽기: 그 방 참가자. 쓰기: 서버 |
| players | 참가자(닉네임, 자리, 나간 시각 left_at) | 읽기: 같은 방 참가자(칸 제한). 쓰기: 서버 |
| games | 판, 단계(phase), 타이머, 결과(outcome), 끝난 이유 | 읽기: 그 방 참가자. 쓰기: 서버 |
| game_secrets | 범인, 희생자, 범인 인물, 유령 특징, AI 응답 원문 | 정책 없음. 서버(service role)만 |
| assignments | 자리마다 인물, 비밀, 알리바이, 개인 단서, 범인 여부 | 읽기: 본인 것만. 쓰기: 서버 |
| revealed_clues | 공용으로 열린 단서 | 읽기: 그 판 참가자. 쓰기: 서버 |
| readies | 확인, 준비 완료 표시 | 읽기: 그 판 참가자. 쓰기: 서버 |
| votes | 투표 | 읽기: 본인 것만. 집계는 서버 함수 `tally` |
| ghost_actions | 유령 속삭임, 출몰 | 읽기: 속삭임은 보낸 사람과 받은 사람, 출몰은 그 판 참가자. 쓰기: 서버 |
| reveals | 해설, 맞춤 해설 | 읽기: 참가자이고 reveal 단계 이후. 쓰기: 서버 |
| events | 분석용 기록(닉네임, 글 내용은 안 넣음) | 정책 없음. 서버만 |

- 지운 표: profiles, completions (로그인이 없어서, `010`). 완료 체크(FR-090)를 다시 다루면 새로 설계한다 (data §2)

## RLS 정책 요약 (`002_rls.sql`)
- 모든 표에 RLS를 켠다. **읽기 정책만** 두고 쓰기 정책은 없다. 쓰기는 Server Action이 service role로만 한다
- 도우미 함수(security definer): `my_player`, `is_room_member`, `is_game_member`, `is_me`

| 표 | 정책 이름 | 읽을 수 있는 조건 |
| --- | --- | --- |
| rooms | 그 방 참가자 | `is_room_member(id)` |
| players | 같은 방 참가자 | `is_room_member(room_id)`. 칸은 열 단위 권한으로 id, room_id, nickname, seat, left_at만 |
| games | 그 방 참가자 | `is_room_member(room_id)` |
| assignments | 본인 배정만 | `is_me(player_id)` |
| revealed_clues | 그 판 참가자 | `is_game_member(game_id)` |
| readies | 그 판 참가자 | `is_game_member(game_id)` |
| votes | 본인 투표만 | `is_me(voter_player_id)` |
| ghost_actions | 속삭임은 당사자, 출몰은 참가자 | whisper는 보낸 사람 또는 받은 사람, haunt는 그 판 참가자 |
| reveals | 참가자, reveal 이후 | 그 판 참가자이고 `games.phase`가 reveal 또는 ended |
| game_secrets, events | (정책 없음) | 아무도 못 읽음. 서버만 |

- 권한도 두 겹으로 막는다: `anon`, `authenticated`의 insert, update, delete, truncate 등을 회수 (`002`). TRUNCATE는 RLS가 안 막아서 권한으로만 막을 수 있다
- `011`: service role에만 표 읽기, 쓰기를 준다. 브라우저는 표를 직접 읽지 않고 실시간 채널만 쓰므로 anon, authenticated에 표 권한을 주지 않는다
- `tally`, `join_room` 함수는 service role만 실행할 수 있다 (`003`, `004`)

## 비밀 처리 (data §2, §3)
- 범인, 희생자는 읽기 권한이 넓은 `games`에 두지 않고 `game_secrets`에 둔다. 정책이 없어 서버만 읽는다
- reveal 단계에서 `reveals`로 옮겨 공개한다
- `assignments.is_culprit`은 본인만 읽는다 (본인 화면 "당신이 범인입니다")
- 투표 집계는 `tally(game_id, round)` 서버 함수만 한다. 공용 화면에는 완료 인원 수만 나간다
- 테스트 기준: 플레이어 A 세션으로 B의 assignments, game_secrets, votes를 읽으면 0줄

## 실시간 (data §5)
| 채널 | 보내는 것 | 누가 보냄 |
| --- | --- | --- |
| `room:{roomId}` broadcast | `phase`(단계, 끝나는 시각), `count`(준비, 투표 수), `haunt`, `event`, `players` | 서버(Server Action 끝에서) |
| 개인 | 보내지 않음. 신호를 받으면 `getMine`로 다시 읽는다 | — |

- 신호를 놓쳐도 되게 만든다: 화면을 열 때, 신호를 받을 때, 타이머가 0일 때 `getRoomState`를 다시 읽는다

## 마이그레이션 (`supabase/migrations/`)
| 파일 | 무엇을 바꿨나 |
| --- | --- |
| `001_core.sql` | 표와 인덱스 만들기 |
| `002_rls.sql` | 도우미 함수, 모든 표 RLS, 읽기 정책, 쓰기 권한 회수 |
| `003_functions.sql` | `tally`: 이 판, 이 라운드의 최다 득표자 목록 (서버만 실행) |
| `004_join_room.sql` | `join_room`: 코드로 방 입장 (member, rejoined, joined, not_found, started, full 등) |
| `005_ghost.sql` | 유령 속삭임은 라운드당 1번 (고유 인덱스) |
| `006_tally_excludes_left.sql` | `tally`가 나간 사람(left_at)의 표를 세지 않음 |
| `007_rejoined_at.sql` | 나갔다 돌아온 시각 `rejoined_at`을 남김. `join_room` 다시 정의 |
| `008_ended_reason.sql` | `games.ended_reason`에 `cancelled`, `stale` 추가 |
| `009_cleanup.sql` | 하루 한 번 정리 함수 `cleanup_stale_and_old` + pg_cron 등록 |
| `010_drop_profiles.sql` | 쓰지 않는 profiles, completions 표 삭제 |
| `011_table_grants.sql` | service role에 표와 시퀀스 권한, 앞으로 만들 표의 기본 권한 |
| `012_round_intro.sql` | 단계에 라운드 안내 r1i, r2i, r3i 추가 |

## 데이터 보관 (data §6, `009_cleanup.sql`)
| 데이터 | 보관 |
| --- | --- |
| 끝난 방, 판, 배정, 투표 | 30일 뒤 삭제 (D-019) |
| 손님 익명 사용자 | 판 기록과 같이 30일 뒤 삭제 (D-026) |
| 끝나지 않은 방, 판 | 24시간 단계가 안 바뀌면 ended로 바꾸고 `ended_reason=stale`, 그때부터 30일 (D-027) |
| ghost_actions.body | data 문서는 "판이 끝나면 지움"(제안). 실제 구현은 방을 지울 때(30일 뒤) 같이 지운다 (`009` 주석) |
| events | 개인 식별 없이 보관 |

- 정리 작업은 매일 18:00 UTC(한국 03:00)에 돈다. 앱에서 부르지 않아 어떤 앱 역할에도 실행 권한이 없다
