import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import scenario from "../scenarios/live-death.json";
import { CLUE_IMAGES, CLUES_WITHOUT_IMAGE, clueImage } from "../src/lib/clue-image";

describe("clueImage (#157)", () => {
  const all = scenario.clues.map((c) => c.id);
  const without = new Set<string>(CLUES_WITHOUT_IMAGE);

  it("시나리오의 모든 단서가 그림 하나에 이어지거나, 글로만 보여 줄 단서로 적혀 있다", () => {
    for (const id of all) {
      if (without.has(id)) expect(clueImage(id), id).toBeNull();
      else expect(clueImage(id), id).not.toBeNull();
    }
  });

  it("연결표에 시나리오에 없는 단서가 없고, 한 단서가 두 그림에 이어지지 않는다", () => {
    const listed = Object.values(CLUE_IMAGES).flat();
    expect(new Set(listed).size).toBe(listed.length);
    for (const id of [...listed, ...without]) expect(all, id).toContain(id);
  });

  it("그림 파일 25장이 모두 있다", () => {
    const images = Object.keys(CLUE_IMAGES);
    expect(images).toHaveLength(25);
    for (const image of images) {
      expect(existsSync(join("public", "images", `clue-${image}.webp`)), image).toBe(true);
    }
  });

  it("모르는 ID는 null (그림 없이 단서 글만으로 돌아간다)", () => {
    expect(clueImage("c-r9-99")).toBeNull();
  });
});
