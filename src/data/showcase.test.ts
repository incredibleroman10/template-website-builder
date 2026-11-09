import { describe, expect, it } from "vitest";
import { properties } from "./properties";
import { showcaseSlides } from "./showcase";

describe("landing-page slideshow", () => {
  it("shows a video slide and at least one picture slide", () => {
    expect(showcaseSlides.some((s) => s.kind === "video")).toBe(true);
    expect(showcaseSlides.filter((s) => s.kind === "image").length).toBeGreaterThan(0);
  });

  it("links every picture slide to a real listing at its listed price", () => {
    const pictureSlides = showcaseSlides.filter((s) => s.kind === "image");
    expect(pictureSlides.length).toBeGreaterThan(0);
    for (const s of pictureSlides) {
      const p = properties.find((x) => x.id === s.propertyId);
      expect(p, `slide for ${s.propertyId} has no listing`).toBeDefined();
      expect(s.price).toBe(p?.price);
      expect(s.src).toBe(p?.images[0]);
    }
  });

  it("gives every slide caption copy", () => {
    for (const s of showcaseSlides) {
      expect(s.kicker.length).toBeGreaterThan(0);
      expect(s.title.length).toBeGreaterThan(0);
      expect(s.text.length).toBeGreaterThan(0);
    }
  });
});
