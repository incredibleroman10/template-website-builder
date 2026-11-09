import { properties } from "./properties";
import type { ShowcaseSlide } from "@/components/site/Showcase";

const firstSentence = (text: string) => {
  const [head] = text.split(". ");
  return head ? `${head}.` : text;
};

const photoSlide = (id: string, imageIndex = 0): ShowcaseSlide => {
  const p = properties.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown property id: ${id}`);
  return {
    kind: "image",
    src: p.images[imageIndex] ?? p.images[0]!,
    kicker: `${p.area}, Lagos`,
    title: p.title,
    text: firstSentence(p.description),
    propertyId: p.id,
    price: p.price,
    duration: 6500,
  };
};

/** Slides shown in the landing-page slideshow: one clip, then verified homes. */
export const showcaseSlides: ShowcaseSlide[] = [
  photoSlide("lekki-phase-1-3-bed"),
  photoSlide("ikoyi-serviced-2-bed"),
  photoSlide("ajah-4-bed-duplex"),
  photoSlide("victoria-island-4-bed"),
];
