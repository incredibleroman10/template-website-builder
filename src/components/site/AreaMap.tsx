import { Link } from "@tanstack/react-router";
import { formatNaira, type Property } from "@/data/properties";

const B = { w: 3.39, e: 3.61, s: 6.41, n: 6.49 };

export function AreaMap({ items }: { items: Property[] }) {
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${B.w},${B.s},${B.e},${B.n}&layer=mapnik`;
  return (
    <div className="relative h-full min-h-[500px] overflow-hidden rounded-xl border border-border">
      <iframe title="Map of listings" src={src} className="pointer-events-none absolute inset-0 h-full w-full" loading="lazy" />
      {items.map((p) => (
        <Link
          key={p.id}
          to="/properties/$id"
          params={{ id: p.id }}
          className="absolute -translate-x-1/2 -translate-y-full rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground shadow-lg hover:scale-110"
          style={{ left: `${((p.lng - B.w) / (B.e - B.w)) * 100}%`, top: `${((B.n - p.lat) / (B.n - B.s)) * 100}%` }}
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
