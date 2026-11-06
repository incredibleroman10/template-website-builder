import { describe, expect, it } from "vitest";
import { formatNaira } from "./properties";
describe("formatNaira", () => {
  it("formats prices in naira", () => {
    expect(formatNaira(85000000)).toBe("₦85,000,000");
  });
});
