// 상단 고정 바 (spec §2 공통 틀, PRD §13, DESIGN.md §6 TopBar): 높이 52px + 위 안전 영역, 3칸.
// 왼쪽: 설정(S-13) 아이콘과 내 인물 이름, 가운데: 지금 단계, 오른쪽: 남은 시간.
// PRD §13 은 사건 제목이지만 내 인물 이름을 둔다 (#171)
// 등장인물 보기 아이콘은 #73(설정) 범위 밖이라 두지 않았다
import { Timer } from "@/components/game";
import { SettingsButton } from "@/components/settings";
import { phaseLabel } from "@/lib/phase-label";

export function PhaseBar({
  characterName,
  phase,
  remainingMs,
  talking = false,
  dead = false,
}: {
  /** 내 인물 이름. 인물이 정해지기 전에는 빈 문자열 */
  characterName: string;
  phase: string | null;
  remainingMs: number | null;
  /** 안내에서 토론으로 바뀌고 토스트가 사라졌는지. 라운드 문구가 "토론 중"으로 바뀐다 (#138, #184) */
  talking?: boolean;
  /** r2 부터 희생자 폰(유령 모드). 라운드 문구가 "사망" (QA #136) */
  dead?: boolean;
}) {
  return (
    <header className="sticky top-0 z-10 shrink-0 bg-(--color-bg) pt-[env(safe-area-inset-top)] text-(--color-text)">
      <div className="grid h-13 grid-cols-[1fr_auto_1fr] items-center gap-(--space-2) border-b border-(--color-border) px-(--space-4)">
        <span className="flex min-w-0 items-center">
          <SettingsButton />
          <span className="truncate text-(length:--text-sm) text-(--color-text-muted)">
            {characterName}
          </span>
        </span>
        <h1 className="text-center text-(length:--text-md) font-bold">
          {phaseLabel(phase, { talking, dead })}
        </h1>
        <span className="flex justify-end">
          <Timer ms={remainingMs} label="남은 시간" />
        </span>
      </div>
    </header>
  );
}
