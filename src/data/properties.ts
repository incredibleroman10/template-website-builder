import lekki from "@/assets/prop-lekki.jpg";
import ikoyi from "@/assets/prop-ikoyi.jpg";
import ajah from "@/assets/prop-ajah.jpg";
import lekki2 from "@/assets/prop-lekki2.jpg";
import bedroom from "@/assets/room-bedroom.jpg";
import kitchen from "@/assets/room-kitchen.jpg";
import court from "@/assets/dev-court.jpg";

export type Property = {
  id: string;
  title: string;
  area: string;
  type: "Apartment" | "Flat" | "Duplex" | "Terrace";
  price: number;
  beds: number;
  baths: number;
  size: number;
  parking: number;
  updated: string;
  available: boolean;
  lat: number;
  lng: number;
  images: string[];
  description: string;
  features: string[];
  locationNote: string;
};

export const properties: Property[] = [
  {
    id: "lekki-phase-1-3-bed",
    title: "3-bedroom apartment, Lekki Phase 1",
    area: "Lekki Phase 1",
    type: "Apartment",
    price: 85_000_000,
    beds: 3, baths: 3, size: 175, parking: 2,
    updated: "2026-11-02",
    available: true,
    lat: 6.4474, lng: 3.4723,
    images: [lekki, kitchen, bedroom, lekki2, ikoyi],
    description:
      "A well-finished 3-bedroom apartment in Lekki Phase 1, offering a bright living area, fitted kitchen, and a private balcony. Enjoy a secure, serviced building in a prime Lekki location, close to shops, restaurants, and major routes.",
    features: ["Private balcony", "24/7 security", "Serviced building", "Backup power"],
    locationNote: "Prime Lekki location with easy access to Admiralty Way, Freedom Way, and the Lekki–Epe Expressway.",
  },
  {
    id: "ikoyi-serviced-2-bed",
    title: "Serviced 2-bedroom flat, Ikoyi",
    area: "Ikoyi",
    type: "Flat",
    price: 68_000_000,
    beds: 2, baths: 2, size: 120, parking: 1,
    updated: "2026-10-31",
    available: true,
    lat: 6.4541, lng: 3.4339,
    images: [ikoyi, kitchen, bedroom, lekki],
    description:
      "A calm, fully serviced 2-bedroom flat surrounded by mature greenery in Ikoyi. Open-plan living and dining, large windows and a quiet, well-managed estate.",
    features: ["Fully serviced", "24/7 security", "Swimming pool", "Backup power"],
    locationNote: "Quiet residential street in Ikoyi, minutes from Falomo and Victoria Island.",
  },
  {
    id: "ajah-4-bed-duplex",
    title: "4-bedroom detached duplex, Ajah",
    area: "Ajah",
    type: "Duplex",
    price: 420_000_000,
    beds: 4, baths: 5, size: 340, parking: 4,
    updated: "2026-10-29",
    available: true,
    lat: 6.4683, lng: 3.5852,
    images: [ajah, kitchen, bedroom, lekki],
    description:
      "A striking contemporary 4-bedroom detached duplex in a gated Ajah estate, with a glass balcony, generous living spaces and a secure compound.",
    features: ["Gated estate", "Boys' quarters", "24/7 security", "Backup power"],
    locationNote: "Gated estate off the Lekki–Epe Expressway with quick access to Ajah and Sangotedo.",
  },
  {
    id: "lekki-phase-2-3-bed",
    title: "3-bedroom apartment, Lekki Phase 2",
    area: "Lekki Phase 2",
    type: "Apartment",
    price: 350_000_000,
    beds: 3, baths: 3, size: 200, parking: 2,
    updated: "2026-10-27",
    available: true,
    lat: 6.4385, lng: 3.5245,
    images: [lekki2, lekki, kitchen, bedroom],
    description:
      "A spacious 3-bedroom apartment in a new, low-density block in Lekki Phase 2, with balconies on every level and landscaped grounds.",
    features: ["Private balcony", "Elevator", "24/7 security", "Backup power"],
    locationNote: "New residential corridor in Lekki Phase 2, close to schools and shopping.",
  },
  {
    id: "victoria-island-4-bed",
    title: "4-bedroom terrace, Victoria Island",
    area: "Victoria Island",
    type: "Terrace",
    price: 680_000_000,
    beds: 4, baths: 4, size: 300, parking: 3,
    updated: "2026-10-20",
    available: false,
    lat: 6.4281, lng: 3.4219,
    images: [lekki, bedroom, kitchen, ikoyi],
    description:
      "A premium 4-bedroom terrace in the heart of Victoria Island, finished to a high standard with a rooftop terrace and private parking.",
    features: ["Rooftop terrace", "Smart home", "24/7 security", "Backup power"],
    locationNote: "Central Victoria Island, walking distance to offices, restaurants and the waterfront.",
  },
];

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

export const formatNaira = (n: number) => "₦" + n.toLocaleString("en-NG");
export const formatDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
export const getProperty = (id: string) => properties.find((p) => p.id === id);
