import { describe, expect, test } from "bun:test";
import { lastItem } from "./last";

describe("lastItem", () => {
  test("returns the last element of the array", () => {
    expect(lastItem(["a", "b", "c"])).toBe("c");
  });

  test("does not throw when the result is used like a string (Sentry repro)", () => {
    // Sentry: TypeError: Cannot read properties of undefined (reading 'toUpperCase')
    // This reproduces the crash site: calling .toUpperCase() on the returned value.
    const names = ["alice", "bob", "carol"];
    expect(() => lastItem(names).toUpperCase()).not.toThrow();
    expect(lastItem(names).toUpperCase()).toBe("CAROL");
  });
});
