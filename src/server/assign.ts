// 배정 (spec §5, FR-020). 규칙 배정, AI 배정(CAG), 서버 규칙 검사.
// 배정은 먼저 "인물 기준 계획(Plan)"으로 만들고, 검사를 통과하면 플레이어 행으로 바꾼다.
// Plan 모양은 spec §5 의 LLM 출력과 같다: { culprit, victim, seats, clues } 모두 시나리오 안의 ID.
import { z } from "zod";
import {
  charactersFor,
  culpritTraits,
  traitsFor,
  unsupportedCulprits,
  type PlayerCount,
} from "@/lib/scenario/check";
import type { Scenario } from "@/lib/scenario/schema";
import type { NewGame } from "./rooms/store";

export const ROUNDS = ["r1", "r2", "r3"] as const;
export type RoundKey = (typeof ROUNDS)[number];

export type SeatedPlayer = { id: string; seat: number };

/** 라운드별 개인 단서: { 인물 ID: [단서 ID] } */
const roundClues = z.record(z.string(), z.array(z.string()));

/** spec §5-3: LLM 이 돌려주는 JSON (스키마 고정). 규칙 배정도 같은 모양 */
export const planSchema = z.object({
  culprit: z.string(),
  victim: z.string(),
  // 이번 판 범인 특징 (시나리오 3판). 없으면 범인의 기본 특징
  trait: z.string().optional(),
  seats: z.array(z.object({ playerSeat: z.number().int(), character: z.string() })),
  clues: z.object({ r1: roundClues, r2: roundClues, r3: roundClues }).strict(),
});
export type Plan = z.infer<typeof planSchema>;

export type Assignment = Pick<NewGame, "secret" | "assignments">;

// 이 인원에서 고를 수 있는 범인 (BR-003 핵심 인물 + BR-006, OQ-013: 특징 해당 2명 미만이면 제외)
export function culpritCandidates(scenario: Scenario, n: PlayerCount) {
  const blocked = new Set(
    unsupportedCulprits(scenario)
      .filter((u) => u.players === n)
      .map((u) => u.culprit),
  );
  const core = new Set(scenario.characters.filter((c) => c.core).map((c) => c.id));
  return scenario.culprits.filter((c) => core.has(c.character) && !blocked.has(c.character));
}

/**
 * 다시 하기 때 지난 판 범인은 고르지 않는다. 다른 후보가 없으면 그대로 둔다.
 * spec §5-2 "지난 판 범인(같은 무리 연속이면 피하기 `제안`)" 을 따른다
 */
export function avoidPrevious<T extends { character: string }>(
  candidates: T[],
  previous: string | null,
): T[] {
  const rest = candidates.filter((c) => c.character !== previous);
  return rest.length > 0 ? rest : candidates;
}

// 규칙 배정 -------------------------------------------------------------------

/** 규칙만으로 무작위 배정 (BR-002~006). AI 가 실패하거나 느릴 때도 쓴다 (NFR-003) */
export function assignByRule(
  scenario: Scenario,
  players: SeatedPlayer[],
  random: () => number,
  previousCulprit: string | null = null,
): Plan {
  const n = players.length as PlayerCount;
  // 등장인물: 핵심 4 + (n≥5 인플) + (n=6 의료) (BR-002)
  const characters = charactersFor(scenario, n);
  const candidates = avoidPrevious(culpritCandidates(scenario, n), previousCulprit);
  if (candidates.length === 0) throw new Error(`인원 ${n}명에서 고를 수 있는 범인이 없어요`);
  const culprit = pick(candidates, random).character;
  const present = new Set(characters.map((c) => c.id));
  // 특징은 범인의 후보 중 이 판에서 2명 이상에게 해당하는 것에서 고른다 (특징 → 범인을 외워 풀지 못하게).
  // 희생자와 누명을 해당하지 않는 사람으로 둘 수 있는 특징을 먼저 (D-031)
  const traits = traitsFor(scenario, culprit, present);
  const fairTraits = traits.filter((t) => fairTrait(scenario, culprit, t, present));
  const trait = pick(fairTraits.length > 0 ? fairTraits : traits, random);

  // 희생자는 범인이 아닌 핵심 인물 중, 범인 특징에 해당하지 않는 사람을 먼저 (BR-004, D-031).
  // 해당자가 희생자면 유령이 자기를 빼는 것만으로 범인이 한 명으로 좁혀진다
  const holders = traitHolders(scenario, trait);
  const victims = characters.filter((c) => c.core && c.id !== culprit);
  const fair = victims.filter((c) => !holders.includes(c.id));
  const victim = pick(fair.length > 0 ? fair : victims, random).id;

  // 자리 배정(누가 어느 인물)은 무작위 (spec §5-6)
  const shuffled = shuffle(characters, random);
  const seats = players.map((p, i) => ({ playerSeat: p.seat, character: shuffled[i].id }));

  return {
    culprit,
    victim,
    trait,
    seats,
    clues: distributeClues(scenario, present, culprit, victim, holders, random),
  };
}

/**
 * 개인 단서 배분 (spec §5-4 "개인 단서는 그 라운드에 정해진 수만큼, 레드 헤링 포함").
 * "정해진 수"는 문서에 없다 → 임시: 이번 판에 맞는 개인 단서를 전부 쓰고, 단서 하나에 받는 사람 1명
 * (copies 가 있으면 그 수만큼 서로 다른 사람). 같은 group 의 변형 카드는 판마다 하나만 쓴다.
 *   - 맞는 단서: 이번 범인을 가리키는 단서(레드 헤링 아님) + 이 판에 있는 인물을 가리키는 레드 헤링
 *   - 받는 사람: 단서의 for 중 이 판에 있는 인물. r2 부터 희생자(유령)는 빼고, 덜 받은 사람부터
 */
function distributeClues(
  scenario: Scenario,
  present: Set<string>,
  culprit: string,
  victim: string,
  holders: string[],
  random: () => number,
): Plan["clues"] {
  const out = { r1: {}, r2: {}, r3: {} } as Plan["clues"];
  const given = new Map<string, number>();
  // D-034: 범인은 남의 증거(clears)를 꼭 1개 받는다. 숨기면 "증거 없는 사람"이 2명이 되어
  // 증거만 모아서는 못 푼다. 희생자의 증거는 고르지 않는다 (희생자는 누가 봐도 범인이 아니라 가를 게 없다)
  // 누명 쓰는 사람도 범인 특징에 해당하지 않는 사람을 먼저: 증거 없는 두 사람을 유령의 특징이 가른다
  const framable = scenario.clues.filter(
    (c) =>
      c.clears &&
      c.visibility === "private" &&
      fitsGame(c, present, culprit) &&
      !c.clears.includes(victim) &&
      (c.for ?? []).includes(culprit),
  );
  const fairFrames = framable.filter((c) => !c.clears!.some((x) => holders.includes(x)));
  const framed = pick(fairFrames.length > 0 ? fairFrames : framable, random).id;

  // 시나리오 3판: 증거 하나는 R3 에 준다. R2 가 끝나도 증거 없는 사람이 3명 남게.
  // 특징 해당자의 증거를 먼저 미뤄, R2 까지는 특징으로 거른 뒤에도 2명이 남는다
  const deferrable = scenario.clues.filter(
    (c) =>
      c.clears &&
      c.id !== framed &&
      c.round < 3 &&
      fitsGame(c, present, culprit) &&
      !c.clears.includes(victim),
  );
  const fairDefer = deferrable.filter((c) => c.clears!.some((x) => holders.includes(x)));
  const deferred = deferrable.length
    ? pick(fairDefer.length > 0 ? fairDefer : deferrable, random).id
    : null;
  const roundOf = (c: Scenario["clues"][number]) => (c.id === deferred ? 3 : c.round);

  // 변형 묶음(group)은 판마다 하나만
  const fitting = scenario.clues.filter(
    (c) => c.visibility === "private" && fitsGame(c, present, culprit),
  );
  const chosen = new Map<string, string>();
  for (const g of new Set(fitting.flatMap((c) => (c.group ? [c.group] : []))))
    chosen.set(
      g,
      pick(
        fitting.filter((c) => c.group === g),
        random,
      ).id,
    );

  for (const [i, key] of ROUNDS.entries()) {
    const round = i + 1;
    const clues = shuffle(
      fitting.filter((c) => roundOf(c) === round && (!c.group || chosen.get(c.group) === c.id)),
      random,
    );
    for (const clue of clues) {
      let recipients = (clue.for ?? []).filter(
        (ch) => present.has(ch) && !(round >= 2 && ch === victim),
      );
      if (clue.id === framed) recipients = [culprit];
      else if (clue.clears) recipients = recipients.filter((ch) => ch !== culprit);
      for (let k = 0; k < (clue.copies ?? 1) && recipients.length > 0; k++) {
        const least = Math.min(...recipients.map((ch) => given.get(ch) ?? 0));
        const to = pick(
          recipients.filter((ch) => (given.get(ch) ?? 0) === least),
          random,
        );
        given.set(to, least + 1);
        (out[key][to] ??= []).push(clue.id);
        recipients = recipients.filter((ch) => ch !== to);
      }
    }
  }
  return out;
}

/**
 * 이 판에 줘도 되는 단서인가: 레드 헤링은 있는 인물을 가리켜야, 아니면 이번 범인을 가리켜야.
 * 알리바이 증거(clears, D-032)는 그 인물이 이 판에 있고 범인이 아닐 때만
 */
function fitsGame(clue: Scenario["clues"][number], present: Set<string>, culprit: string): boolean {
  if (!(clue.needs ?? []).every((c) => present.has(c))) return false;
  if (clue.innocent) return present.has(clue.innocent) && clue.innocent !== culprit;
  if (clue.clears) return clue.clears.every((c) => present.has(c) && c !== culprit);
  const points = clue.pointsTo ?? [];
  if (clue.redHerring) return points.some((p) => present.has(p));
  // 다른 범인일 때의 증거를 주면 틀린 사실이 된다 `제안` (공정, PRD G-4)
  return points.length === 0 || points.includes(culprit);
}

/** 이 특징에 해당하는 인물 (범인 포함) */
function traitHolders(scenario: Scenario, trait: string): string[] {
  return scenario.traits.find((t) => t.id === trait)?.characters ?? [];
}

/**
 * D-031 을 지킬 수 있는 특징인가: 범인과 해당자를 빼고 2명 이상 남고 그중 핵심 인물이 있다
 * (희생자 1 + 누명 1). 4명 판의 검은 볼캡처럼 셋에게 해당하면 아니다
 */
function fairTrait(scenario: Scenario, culprit: string, trait: string, present: Set<string>) {
  const holders = traitHolders(scenario, trait);
  const rest = scenario.characters.filter(
    (c) => present.has(c.id) && c.id !== culprit && !holders.includes(c.id),
  );
  return rest.length >= 2 && rest.some((c) => c.core);
}

/** 이번 판 특징: Plan 에 없으면 범인의 기본 특징 */
function planTrait(scenario: Scenario, plan: Plan): string {
  return plan.trait ?? scenario.culprits.find((c) => c.character === plan.culprit)!.trait;
}

// 검사 ------------------------------------------------------------------------

/**
 * 서버 규칙 검사 (BR-014). 통과한 배정만 쓴다. 문제를 한국어 목록으로 돌려준다 (빈 목록이면 통과).
 * BR-002 인물 구성, BR-003 범인, BR-004 희생자, BR-006 특징, AC-020-4 없는 ID
 */
export function validateAssignment(
  scenario: Scenario,
  players: SeatedPlayer[],
  input: unknown,
): string[] {
  const parsed = planSchema.safeParse(input);
  if (!parsed.success) return [`형식: ${parsed.error.issues[0].message}`];
  const plan = parsed.data;
  const errors: string[] = [];
  const n = players.length;
  if (n < 4 || n > 6) return [`인원: ${n}`];

  const all = new Map(scenario.characters.map((c) => [c.id, c]));
  const present = new Set(charactersFor(scenario, n as PlayerCount).map((c) => c.id));

  // 자리: 모든 플레이어 자리에 한 번씩, 인물은 이 인원의 등장인물과 정확히 같게 (BR-002)
  const seats = new Set(players.map((p) => p.seat));
  const planSeats = plan.seats.map((s) => s.playerSeat);
  if (
    planSeats.length !== n ||
    new Set(planSeats).size !== n ||
    planSeats.some((s) => !seats.has(s))
  )
    errors.push("자리: 플레이어 자리와 맞지 않음");
  for (const s of plan.seats) if (!all.has(s.character)) errors.push(`없는 인물: ${s.character}`);
  const seated = new Set(plan.seats.map((s) => s.character));
  if (seated.size !== plan.seats.length || [...present].some((c) => !seated.has(c)))
    errors.push("인물: 이 인원의 등장인물과 맞지 않음");

  // 범인: 핵심 인물, 이 판에 있음, 특징 해당 2명 이상 (BR-003, BR-006)
  if (!all.has(plan.culprit)) errors.push(`없는 인물: ${plan.culprit}`);
  else if (!culpritCandidates(scenario, n as PlayerCount).some((c) => c.character === plan.culprit))
    errors.push(`범인: ${plan.culprit} 은 이 인원에서 고를 수 없음`);
  else if (!traitsFor(scenario, plan.culprit, present).includes(planTrait(scenario, plan)))
    errors.push(
      `특징: ${plan.trait} 은 ${plan.culprit} 의 특징 후보(${culpritTraits(
        scenario.culprits.find((c) => c.character === plan.culprit)!,
      ).join(", ")}) 중 이 판에서 2명 이상에게 해당하는 것이어야 함`,
    );
  const trait = all.has(plan.culprit) ? planTrait(scenario, plan) : "";
  if (
    trait &&
    !fairTrait(scenario, plan.culprit, trait, present) &&
    traitsFor(scenario, plan.culprit, present).some((t) =>
      fairTrait(scenario, plan.culprit, t, present),
    )
  )
    errors.push(`특징: ${trait} 은 희생자와 누명을 해당하지 않는 사람으로 둘 수 없음 (D-031)`);

  // 희생자: 범인이 아닌 핵심 인물 (BR-004)
  if (!all.has(plan.victim)) errors.push(`없는 인물: ${plan.victim}`);
  else if (!all.get(plan.victim)!.core || plan.victim === plan.culprit || !present.has(plan.victim))
    errors.push(`희생자: ${plan.victim} 은 범인이 아닌 핵심 인물이어야 함`);
  else {
    // D-031: 특징에 해당하지 않는 핵심 인물이 있으면 그중에서
    const holders = traitHolders(scenario, trait);
    const fair = [...present].filter(
      (c) => all.get(c)?.core && c !== plan.culprit && !holders.includes(c),
    );
    if (fair.length > 0 && holders.includes(plan.victim))
      errors.push(`희생자: ${plan.victim} 은 범인 특징에 해당함 (D-031)`);
  }

  // 단서: 있는 ID, 개인 단서, 그 라운드, 받는 사람이 있는 인물이고 for 에 있음, 한 번만 (AC-020-4)
  // 증거(clears)는 늦게 줄 수 있다 (시나리오 3판). copies 만큼 서로 다른 사람에게. 같은 group 은 하나만
  const clues = new Map(scenario.clues.map((c) => [c.id, c]));
  const used = new Map<string, Set<string>>();
  const groups = new Map<string, string>();
  for (const [i, key] of ROUNDS.entries()) {
    for (const [ch, ids] of Object.entries(plan.clues[key])) {
      if (!present.has(ch)) errors.push(`단서 받는 인물이 이 판에 없음: ${ch}`);
      for (const id of ids) {
        const clue = clues.get(id);
        if (!clue) {
          errors.push(`없는 단서: ${id}`);
          continue;
        }
        const late = !!clue.clears && clue.round < i + 1;
        if (clue.visibility !== "private" || (clue.round !== i + 1 && !late))
          errors.push(`단서 ${id}: ${key} 개인 단서가 아님`);
        if (!(clue.for ?? []).includes(ch)) errors.push(`단서 ${id}: ${ch} 가 받을 수 없음`);
        if (!fitsGame(clue, present, plan.culprit)) errors.push(`단서 ${id}: 이번 판과 맞지 않음`);
        const to = used.get(id) ?? new Set<string>();
        if (to.has(ch) || to.size >= (clue.copies ?? 1)) errors.push(`단서 ${id}: 두 번 줌`);
        to.add(ch);
        used.set(id, to);
        if (clue.group) {
          const other = groups.get(clue.group);
          if (other && other !== id) errors.push(`단서 ${id}: ${clue.group} 묶음에서 둘 이상`);
          groups.set(clue.group, id);
        }
      }
    }
  }
  // D-034: 범인이 받은 남의 증거는 정확히 1개, 희생자 것이 아님
  const culpritClears = Object.values(plan.clues)
    .flatMap((r) => r[plan.culprit] ?? [])
    .map((id) => clues.get(id))
    .filter((c) => c?.clears);
  if (culpritClears.length !== 1 || culpritClears[0]!.clears!.includes(plan.victim))
    errors.push(`범인이 받은 증거: ${culpritClears.length}개 (희생자 것이 아닌 1개여야 함)`);
  else {
    const holders = traitHolders(scenario, trait);
    const owner = culpritClears[0]!.clears![0];
    const fairOwner = scenario.clues.some(
      (c) =>
        c.clears &&
        fitsGame(c, present, plan.culprit) &&
        !c.clears.includes(plan.victim) &&
        !c.clears.some((x) => holders.includes(x)),
    );
    if (fairOwner && holders.includes(owner))
      errors.push(`범인이 받은 증거: ${owner} 는 범인 특징에 해당함 (D-031)`);
  }
  return errors;
}

/** 검사를 통과한 Plan 을 플레이어 행(assignments, game_secrets)으로 */
export function toAssignment(scenario: Scenario, players: SeatedPlayer[], plan: Plan): Assignment {
  const bySeat = new Map(players.map((p) => [p.seat, p.id]));
  const assignments = plan.seats.map((s) => {
    const secret = scenario.secrets.find((x) => x.character === s.character);
    const alibi = scenario.alibis.find((x) => x.character === s.character);
    if (!secret || !alibi) throw new Error(`${s.character} 의 비밀이나 알리바이가 없어요`);
    return {
      playerId: bySeat.get(s.playerSeat)!,
      characterId: s.character,
      secretId: secret.id,
      alibiId: alibi.id,
      isCulprit: s.character === plan.culprit,
      clueIds: Object.fromEntries(
        ROUNDS.map((r) => [r, plan.clues[r][s.character] ?? []]),
      ) as Record<RoundKey, string[]>,
    };
  });
  const playerOf = (ch: string) => assignments.find((a) => a.characterId === ch)!.playerId;
  return {
    secret: {
      culpritPlayerId: playerOf(plan.culprit),
      victimPlayerId: playerOf(plan.victim),
      culpritCharacter: plan.culprit,
      ghostTrait: planTrait(scenario, plan),
      llmRaw: null,
    },
    assignments,
  };
}

function pick<T>(items: T[], random: () => number): T {
  return items[Math.floor(random() * items.length)];
}

function shuffle<T>(items: T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
