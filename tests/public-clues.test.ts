import { describe, expect, it } from "vitest";
import { publicCluesFor } from "@/lib/scenario/public-clues";
import { scenarioSchema } from "@/lib/scenario/schema";
import raw from "../scenarios/live-death.json";

const scenario = scenarioSchema.parse(raw);
const core = new Set(["fav", "villain", "athlete", "writer"]);
const ids = (round: 1 | 2 | 3, culprit: string | null, present: Set<string>) =>
  publicCluesFor(scenario, round, culprit, present).map((c) => c.id);

describe("publicCluesFor", () => {
  it("R3 는 이번 범인을 가리키는 것만 (BR-009)", () => {
    expect(ids(3, "athlete", core)).toEqual(["c-r3-03"]);
    expect(ids(3, null, core)).toEqual([]);
  });

  it("needs 인물이 이 판에 없으면 그 공용 단서는 열리지 않는다 (구멍 A)", () => {
    const four = ids(1, null, core);
    const six = ids(1, null, new Set([...core, "influencer", "medic"]));
    const needy = scenario.clues.filter(
      (c) => c.round === 1 && c.visibility === "public" && c.needs,
    );
    expect(needy.length).toBeGreaterThan(0);
    for (const c of needy) {
      expect(four).not.toContain(c.id);
      expect(six).toContain(c.id);
    }
  });
});
