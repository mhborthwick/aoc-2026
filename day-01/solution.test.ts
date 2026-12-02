import { it, expect, vi } from "vitest";
import { solution } from "./solution.ts";

vi.mock("../shared/getValuesFromFile", () => ({
  getValuesFromFile: vi
    .fn()
    .mockResolvedValue(["1", "1", "1", "2", "2", "3", "3", "4", "5", "6"]),
}));

it("multiplies the 3 most common IDs", async () => {
  const s = await solution();
  expect(s.result).toBe(1 * 2 * 3);
});

it("multiplies the 3 least common IDs", async () => {
  const s = await solution();
  expect(s.result2).toBe(4 * 5 * 6);
});
