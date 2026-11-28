import { describe, expect, it } from "vitest";
import { publicCluesFor } from "@/lib/scenario/public-clues";
import { scenarioSchema } from "@/lib/scenario/schema";
import raw from "../scenarios/live-death.json";

const scenario = scenarioSchema.parse(raw);
const core = new Set(["fav", "villain", "athlete", "writer"]);
const ids = (round: 1 | 2 | 3, present: Set<string>) =>
  publicCluesFor(scenario, round, present).map((c) => c.id);

describe("publicCluesFor", () => {
  it("R3 는 범인이 누구든 네 개 다 연다 (D-034, 과거는 판마다 같다)", () => {
    const all = ["c-r3-01", "c-r3-02", "c-r3-03", "c-r3-04"];
    expect(ids(3, core)).toEqual(all);
    expect(ids(3, new Set([...core, "influencer", "medic"]))).toEqual(all);
  });

  it("needs 인물이 이 판에 없으면 그 공용 단서는 열리지 않는다 (구멍 A)", () => {
    const four = ids(1, core);
    const six = ids(1, new Set([...core, "influencer", "medic"]));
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
