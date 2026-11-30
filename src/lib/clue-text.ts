// 단서 글을 카드 모양으로 나눈다 (#182). 시나리오 글은 바꾸지 않고 지금 글의 모양만 읽는다.
// 첫 줄이 "[제목]" 으로 시작하면 제목, 같은 줄 남은 글은 본문 첫 줄.
// "22:10 ..." 이나 "22:02~22:09 ..." 처럼 시간으로 시작하는 줄은 타임라인 줄. 순서는 글 그대로 둔다

export type ClueLine = { time: string; text: string } | { time: null; text: string };
export type ClueParts = { title: string | null; lines: ClueLine[] };

const TITLE = /^\[([^\]]+)\]\s*(.*)$/;
const TIME = /^(\d{2}:\d{2}(?:~\d{2}:\d{2})?)[\s,]+(.+)$/;

export function splitClue(text: string): ClueParts {
  const raw = text.split("\n");
  const head = raw[0]?.match(TITLE);
  const title = head ? head[1].trim() : null;
  if (head) raw[0] = head[2];
  const lines = raw
    .map((l) => l.trim())
    .filter((l) => l !== "")
    .map((l): ClueLine => {
      const m = l.match(TIME);
      return m ? { time: m[1], text: m[2] } : { time: null, text: l };
    });
  return { title, lines };
}

/**
 * 시간 줄끼리, 본문 줄끼리 이어 묶는다. 시간 줄 묶음 하나가 타임라인 하나.
 * 앞 줄과 종류(시간 있음/없음)가 같으면 그 묶음에 붙이고, 다르면 새 묶음을 연다
 */
export function groupLines(lines: ClueLine[]): ClueLine[][] {
  const blocks: ClueLine[][] = [];
  for (const l of lines) {
    const last = blocks.at(-1);
    if (last && (last[0].time === null) === (l.time === null)) last.push(l);
    else blocks.push([l]);
  }
  return blocks;
}
