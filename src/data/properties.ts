import court from "@/assets/dev-court.jpg";
import close1 from "@/assets/asbury/asbury-close-1.jpeg.asset.json";
import close2 from "@/assets/asbury/asbury-close-2.jpeg.asset.json";
import photo3 from "@/assets/asbury/asbury-photo-3.jpeg.asset.json";
import photo4 from "@/assets/asbury/asbury-photo-4.jpeg.asset.json";
import photo5 from "@/assets/asbury/asbury-photo-5.jpeg.asset.json";
import tour1 from "@/assets/asbury/asbury-tour-1.mp4.asset.json";
import tour2 from "@/assets/asbury/asbury-tour-2.mp4.asset.json";
import tour3 from "@/assets/asbury/asbury-tour-3.mp4.asset.json";

export type Availability = "sale" | "rent";

export type Property = {
  id: string;
  title: string;
  area: string;
  type: "Apartment" | "Flat" | "Duplex" | "Terrace";
  beds: number;
  baths: number;
  /** Floor size in m²; left out until the owner confirms it. */
  size?: number;
  parking: string;
  updated: string;
  availability: Availability[];
  lat: number;
  lng: number;
  images: string[];
  videos: string[];
  description: string;
  features: string[];
  locationNote: string;
};

export const AREAS = ["Ikate Lekki"] as const;

const ashburyImages = [close1.url, close2.url, photo3.url, photo4.url, photo5.url];
const ashburyVideos = [tour1.url, tour2.url, tour3.url];
const ashburyShared = {
  area: "Ikate Lekki",
  type: "Duplex" as const,
  baths: 2,
  parking: "Parking available",
  updated: "2026-12-07",
  availability: ["sale", "rent"] as Availability[],
  lat: 6.4335, lng: 3.4905,
  images: ashburyImages,
  videos: ashburyVideos,
  features: ["24hrs power supply", "24hrs internet", "Security"],
  locationNote: "Gated, paved close in Ikate, Lekki, with quick access to the Lekki–Epe Expressway.",
};

export const properties: Property[] = [
  {
    ...ashburyShared,
    id: "ashbury-court-4-bed-duplex",
    title: "4-bedroom duplex, Ashbury Court, Ikate Lekki",
    beds: 4,
    description:
      "A modern 4-bedroom duplex in Ashbury Court, a gated close of white terraced homes in Ikate, Lekki. Enjoy 24-hour power and internet, round-the-clock security and parking on a quiet paved street.",
  },
  {
    ...ashburyShared,
    id: "ashbury-court-2-bed-duplex",
    title: "2-bedroom duplex, Ashbury Court, Ikate Lekki",
    beds: 2,
    description:
      "A modern 2-bedroom duplex in Ashbury Court, a gated close of white terraced homes in Ikate, Lekki. Enjoy 24-hour power and internet, round-the-clock security and parking on a quiet paved street.",
  },
];

export const availabilityLabel = (a: Availability[]) =>
  a.includes("sale") && a.includes("rent") ? "For sale & rent" : a.includes("sale") ? "For sale" : "For rent";

export const developments = [
  {
    id: "ashglow-court-phase-2",
    name: "Ashglow Court, Phase 2",
    area: "Lekki, Lagos",
    units: 24,
    progress: 72,
    updateDate: "2026-10-28",
    update: "Structural work is 72% complete. Block A roofing is done, and interior works are ongoing.",
    image: court,
  },
];

export const formatDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const getProperty = (id: string) => properties.find((p) => p.id === id);
