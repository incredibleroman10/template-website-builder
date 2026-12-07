import { describe, expect, it } from "vitest";
import { properties } from "./properties";

// Listings carry no asking price: Ashglow shares prices only when a visitor asks.
describe("property listings", () => {
  it("holds no price on any property", () => {
    expect(properties.length).toBeGreaterThan(0);
    for (const p of properties) {
      expect("price" in p).toBe(false);
    }
  });

  it("gives every listing at least one photo", () => {
    for (const p of properties) expect(p.images.length).toBeGreaterThan(0);
  });
});
