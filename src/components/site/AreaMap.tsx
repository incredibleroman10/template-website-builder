import { Link } from "@tanstack/react-router";
import { type Property } from "@/data/properties";

const B = { w: 3.39, e: 3.62, s: 6.40, n: 6.49 };

const labels = [
  { t: "Ikoyi", lat: 6.4541, lng: 3.4339 },
  { t: "Victoria Island", lat: 6.4281, lng: 3.4219 },
  { t: "Lekki Phase 1", lat: 6.447, lng: 3.4723 },
  { t: "Lekki Phase 2", lat: 6.4385, lng: 3.5245 },
  { t: "Ajah", lat: 6.468, lng: 3.5852 },
  { t: "Ikate", lat: 6.4335, lng: 3.4905 },
];
const pos = (lat: number, lng: number) => ({ left: `${((lng - B.w) / (B.e - B.w)) * 100}%`, top: `${((B.n - lat) / (B.n - B.s)) * 100}%` });

export function AreaMap({ items }: { items: Property[] }) {
  return (
    <div className="relative h-full min-h-[560px] overflow-hidden rounded-xl border border-border bg-link/30">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d="M0,0 H100 V12 C80,20 60,10 40,16 C25,20 10,14 0,18 Z" className="fill-muted" />
        <path d="M8,48 C30,40 55,44 75,40 C88,37 95,40 100,38 V100 H8 C4,80 5,60 8,48 Z" className="fill-muted" />
        <path d="M10,85 C40,75 70,66 100,58" className="fill-none stroke-primary" strokeWidth="0.6" />
      </svg>
      <span className="absolute top-[24%] left-[6%] font-serif italic tracking-widest text-foreground/60">Lagos Lagoon</span>
      {labels.map((l) => (
        <span key={l.t} className="absolute -translate-x-1/2 text-sm font-semibold text-foreground/70" style={pos(l.lat - 0.004, l.lng)}>{l.t}</span>
      ))}
      {items.map((p) => (
        <Link
          key={p.id}
          to="/properties/$id"
          params={{ id: p.id }}
          aria-label={p.title}
          title={p.title}
          className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-primary shadow-lg transition hover:scale-125"
          style={pos(p.lat, p.lng)}
        />
      ))}
    </div>
  );
}

export function PointMap({ lat, lng }: { lat: number; lng: number }) {
  const d = 0.012;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d * 2},${lat - d},${lng + d * 2},${lat + d}&layer=mapnik&marker=${lat},${lng}`;
  return <iframe title="Property location" src={src} className="h-full min-h-56 w-full" loading="lazy" />;
}
