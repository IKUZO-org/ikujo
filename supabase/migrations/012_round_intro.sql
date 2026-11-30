-- 012_round_intro: 라운드 전 안내 단계 r1i, r2i, r3i (#184)
-- 라운드마다 안내(모두 준비하거나 1분 지나면 넘어감) 뒤 토론(r1~r3, 라운드 분)이 온다.
-- 공용, 개인 단서는 토론에 들어갈 때 열린다 (서버 game-phase.ts, reads.ts)
alter table public.games drop constraint games_phase_check;
alter table public.games add constraint games_phase_check
  check (phase in (
    'intro', 'secret', 'r1i', 'r1', 'r2i', 'r2', 'r3i', 'r3', 'vote', 'revote', 'reveal', 'ended'
  ));
