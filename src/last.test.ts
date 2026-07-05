import { expect, test } from "bun:test";
import { lastItem } from "./last";

test("lastItem returns the last element of the array", () => {
  expect(lastItem(["a", "b", "c"])).toBe("c");
});

test("lastItem result behaves like the last element (Sentry: Cannot read properties of undefined (reading 'toUpperCase'))", () => {
  const arr = ["alpha", "beta", "gamma"];
  expect(lastItem(arr).toUpperCase()).toBe("GAMMA");
});
