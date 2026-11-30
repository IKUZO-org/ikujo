// 시나리오 인물 표기("출연자 · 유치원 교사 윤하늘")를 이름과 역할로 나눈다 (PRD D-028, §28.3).
// 마지막 공백 뒤가 이름, 앞 전체가 역할. 이름에 공백이 들어가면 잘못 나뉜다 (check.ts 는 역할이 없는 것만 잡는다)
export function splitCharacterName(full: string): { name: string; role: string } {
  const s = full.trim();
  const at = s.lastIndexOf(" ");
  return at < 0 ? { name: s, role: "" } : { name: s.slice(at + 1), role: s.slice(0, at) };
}
