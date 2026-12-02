import { it, expect, vi } from "vitest";
import { solution } from "./solution.ts";

vi.mock("../shared/getValuesFromFile", () => ({
  getValuesFromFile: vi
    .fn()
    .mockResolvedValue(["1", "1", "1", "2", "2", "3", "3", "4", "5"]),
}));

it("multiplies the top 3 most common IDs", async () => {
  expect(await solution()).toBe(6);
});
