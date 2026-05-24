import { describe, expect, it } from "vitest";
import { getWorkById, getWorkIds, getWorks } from "../index";

describe("works catalog", () => {
  it("returns listed web games", () => {
    expect(getWorks()).toHaveLength(6);
    expect(getWorkIds()).toEqual([
      "duduclub",
      "star-mail",
      "cat-cafe-mystery",
      "summer-recipe",
      "rainy-library",
      "moonlight-station"
    ]);
  });

  it("keeps play URLs as catalog metadata", () => {
    const work = getWorkById("duduclub");

    expect(work?.title).toBe("두근두근 클럽");
    expect(work?.playUrl).toBeNull();
    expect(work?.statusLabel).toBe("업로드 예정");
  });
});
