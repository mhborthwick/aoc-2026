import { it, expect, vi } from "vitest";
import { solution } from "./solution.ts";

vi.mock("../shared/getValuesFromFile", () => ({
  getValuesFromFile: vi.fn().mockResolvedValue(["vbgyor"]),
}));

it("equals 30", async () => {
  const s = await solution();
  expect(s).toBe(30);
});
