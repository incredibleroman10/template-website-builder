import { Link } from "@tanstack/react-router";
import { formatNaira, type Property } from "@/data/properties";

const B = { w: 3.39, e: 3.62, s: 6.40, n: 6.49 };

const labels = [
  { t: "Ikoyi", lat: 6.459, lng: 3.44 },
  { t: "Victoria Island", lat: 6.424, lng: 3.418 },
  { t: "Lekki Phase 1", lat: 6.441, lng: 3.475 },
  { t: "Lekki Phase 2", lat: 6.431, lng: 3.528 },
  { t: "Ajah", lat: 6.462, lng: 3.583 },
];
const pos = (lat: number, lng: number) => ({ left: `${((lng - B.w) / (B.e - B.w)) * 100}%`, top: `${((B.n - lat) / (B.n - B.s)) * 100}%` });

export function AreaMap({ items }: { items: Property[] }) {
  return (
    <div className="relative h-full min-h-[500px] overflow-hidden rounded-xl border border-border bg-link/30">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0,0 H100 V40 C80,48 60,30 45,38 C35,44 25,35 18,42 C10,48 5,40 0,45 Z" className="fill-muted" />
        <path d="M14,62 C30,55 50,58 70,50 C82,46 92,48 100,46 V100 H14 C10,85 12,70 14,62 Z" className="fill-muted" />
        <path d="M14,92 C40,80 70,70 100,62" className="fill-none stroke-primary" strokeWidth="0.8" />
      </svg>
      <span className="absolute bottom-[30%] left-[3%] font-serif italic tracking-widest text-foreground/60">Lagos Lagoon</span>
      {labels.map((l) => (
        <span key={l.t} className="absolute -translate-x-1/2 text-sm font-semibold text-foreground/70" style={pos(l.lat - 0.008, l.lng)}>{l.t}</span>
      ))}
      {items.map((p) => (
        <Link
          key={p.id}
          to="/properties/$id"
          params={{ id: p.id }}
          className="absolute -translate-x-1/2 -translate-y-full rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-lg transition hover:scale-110"
          style={pos(p.lat, p.lng)}
        >
          {formatNaira(p.price)}
        </Link>
      ))}
    </div>
  );
}

export function PointMap({ lat, lng }: { lat: number; lng: number }) {
  const d = 0.012;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d * 2},${lat - d},${lng + d * 2},${lat + d}&layer=mapnik&marker=${lat},${lng}`;
  return <iframe title="Property location" src={src} className="h-full min-h-56 w-full" loading="lazy" />;
}
