import { describe, expect, test } from "bun:test";
import { lastItem } from "./last";

describe("lastItem", () => {
  test("returns the last element of an array", () => {
    expect(lastItem(["a", "b", "c"])).toBe("c");
  });

  test("returns the only element of a single-item array", () => {
    expect(lastItem(["solo"])).toBe("solo");
  });

  test("returned value is usable by callers, matching the Sentry repro (lastItem(arr).toUpperCase())", () => {
    const result = lastItem(["a", "b", "c"]).toUpperCase();
    expect(result).toBe("C");
  });
});
