import { Link } from "@tanstack/react-router";
import { BedDouble, Bath, Maximize, MapPin, Check, ChevronRight } from "lucide-react";
import { formatDate, formatNaira, type Property } from "@/data/properties";

export function VerifiedBadge({ label = "Verified" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
      <Check className="h-3.5 w-3.5" /> {label}
    </span>
  );
}

export function AvailableBadge({ available }: { available: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm ${available ? "bg-success-soft text-success" : "bg-muted text-muted-foreground"}`}>
      <span className={`h-2 w-2 rounded-full ${available ? "bg-success" : "bg-muted-foreground"}`} />
      {available ? "Available" : "Under offer"}
    </span>
  );
}

export function Specs({ p }: { p: Property }) {
  const items = [
    { icon: MapPin, text: `${p.area}, Lagos`, cls: "text-primary" },
    { icon: BedDouble, text: p.beds },
    { icon: Bath, text: p.baths },
    { icon: Maximize, text: `${p.size} m²` },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {i > 0 && <span className="mr-1.5 h-4 w-px bg-border" />}
          <it.icon className={`h-4 w-4 ${it.cls ?? ""}`} /> {it.text}
        </span>
      ))}
    </div>
  );
}

export function PropertyCard({ p }: { p: Property }) {
  return (
    <Link to="/properties/$id" params={{ id: p.id }} className="group overflow-hidden rounded-xl border border-border bg-card transition hover:border-primary/60">
      <div className="relative aspect-[16/7] overflow-hidden">
        <img src={p.images[0]} alt={p.title} loading="lazy" width={1200} height={800} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div className="absolute left-4 top-4"><VerifiedBadge /></div>
      </div>
      <div className="space-y-3 p-5">
        <h3 className="text-2xl">{p.title}</h3>
        <Specs p={p} />
        <div className="flex items-center justify-between border-t border-border pt-3">
          <span className="text-xl font-bold text-primary">{formatNaira(p.price)}</span>
          <span className="text-xs text-muted-foreground">Last updated {formatDate(p.updated)}</span>
        </div>
      </div>
    </Link>
  );
}

export function PropertyRow({ p }: { p: Property }) {
  return (
    <Link to="/properties/$id" params={{ id: p.id }} className="group flex flex-col gap-5 rounded-xl border border-border bg-card p-3 transition hover:border-primary/60 sm:flex-row">
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg sm:w-80 sm:shrink-0">
        <img src={p.images[0]} alt={p.title} loading="lazy" width={1200} height={800} className="h-full w-full object-cover" />
        <div className="absolute left-3 top-3"><VerifiedBadge /></div>
      </div>
      <div className="flex flex-1 items-center gap-4 pr-3">
        <div className="flex-1 space-y-4">
          <h3 className="text-2xl">{formatNaira(p.price)} · {p.area}</h3>
          <Specs p={p} />
          <div className="flex items-center justify-between border-t border-border pt-4">
            <AvailableBadge available={p.available} />
            <span className="text-sm text-muted-foreground">Last updated {formatDate(p.updated)}</span>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
      </div>
    </Link>
  );
}

export function SectionTitle({ title, link }: { title: string; link?: { to: "/developments" | "/services" | "/properties"; label: string } }) {
  return (
    <div className="mb-4 flex items-center gap-6">
      <h2 className="text-3xl">{title}</h2>
      <div className="h-px flex-1 bg-primary/40" />
      {link && <Link to={link.to} className="text-sm font-medium text-link hover:underline">{link.label} →</Link>}
    </div>
  );
}
