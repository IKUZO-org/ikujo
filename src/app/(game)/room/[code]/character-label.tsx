// 사람을 가리키는 칸의 인물 표기 (#173, D-028): 1줄 이름, 2줄 작은 글씨 역할. 넘치면 말줄임
import type { GameState } from "@/server/rooms/core";

export function CharacterLabel({ c }: { c: GameState["characters"][number] | undefined }) {
  return (
    <span className="flex w-full min-w-0 flex-col items-center">
      <span className="w-full truncate text-(length:--text-md) font-bold">{c?.name ?? ""}</span>
      <span className="w-full truncate text-(length:--text-sm) font-normal text-(--color-text-muted)">
        {c?.role ?? ""}
      </span>
    </span>
  );
}
