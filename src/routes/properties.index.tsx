import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo } from "react";
import { ShieldCheck, Filter, X, List, Map as MapIcon } from "lucide-react";
import { properties } from "@/data/properties";
import { PropertyRow } from "@/components/site/PropertyBits";
import { AreaMap } from "@/components/site/AreaMap";

type S = { area?: string | undefined; type?: string | undefined; beds?: number | undefined; max?: number | undefined; avail?: boolean | undefined; view?: "list" | "map" | undefined; sort?: "new" | "low" | "high" | undefined };

export const Route = createFileRoute("/properties/")({
  validateSearch: (s: Record<string, unknown>): S => ({
    area: typeof s.area === "string" ? s.area : undefined,
    type: typeof s.type === "string" ? s.type : undefined,
    beds: s.beds ? Number(s.beds) : undefined,
    max: s.max ? Number(s.max) : undefined,
    avail: s.avail === true || s.avail === "true" ? true : undefined,
    view: s.view === "map" ? "map" : undefined,
    sort: s.sort === "low" || s.sort === "high" ? s.sort : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Verified properties for sale in Lagos | Ashglow Properties" },
      { name: "description", content: "Filter verified Lagos listings by area, price, type and bedrooms, in a list or on the map." },
      { property: "og:title", content: "Verified properties in Lagos" },
      { property: "og:description", content: "Every listing checked by Ashglow. Browse by area, price and size." },
    ],
  }),
  component: Listings,
});

const sel = "appearance-none bg-transparent font-semibold outline-none [&>option]:bg-card w-full";

function Listings() {
  const s = Route.useSearch();
  const navigate = useNavigate({ from: "/properties/" });
  const set = (patch: Partial<S>) => navigate({ search: (prev) => ({ ...prev, ...patch }) });

  const items = useMemo(() => {
    let r = properties.filter((p) =>
      (!s.area || p.area === s.area) && (!s.type || p.type === s.type) && (!s.beds || p.beds >= s.beds) && (!s.max || p.price <= s.max) && (!s.avail || p.available));
    if (s.sort === "low") r = [...r].sort((a, b) => a.price - b.price);
    else if (s.sort === "high") r = [...r].sort((a, b) => b.price - a.price);
    else r = [...r].sort((a, b) => b.updated.localeCompare(a.updated));
    return r;
  }, [s]);
  const active = [s.area, s.type, s.beds, s.max, s.avail].filter(Boolean).length;
  const showMap = s.view === "map";

  return (
    <div className="mx-auto max-w-[1500px] px-6 py-4">
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card px-6 py-4">
        <select className={sel + " max-w-40"} value={s.area ?? ""} onChange={(e) => set({ area: e.target.value || undefined })}>
          <option value="">Lagos</option>
          {["Lekki Phase 1", "Lekki Phase 2", "Ikoyi", "Victoria Island", "Ajah"].map((a) => <option key={a}>{a}</option>)}
        </select>
        <select className={sel + " max-w-48"} value={s.max ?? ""} onChange={(e) => set({ max: e.target.value ? Number(e.target.value) : undefined })}>
          <option value="">Price range (NGN)</option>
          <option value="100000000">Up to ₦100m</option>
          <option value="400000000">Up to ₦400m</option>
          <option value="1000000000">Up to ₦1bn</option>
        </select>
        <select className={sel + " max-w-40"} value={s.type ?? ""} onChange={(e) => set({ type: e.target.value || undefined })}>
          <option value="">Type</option>
          {["Apartment", "Flat", "Duplex", "Terrace"].map((t) => <option key={t}>{t}</option>)}
        </select>
        <select className={sel + " max-w-40"} value={s.beds ?? ""} onChange={(e) => set({ beds: e.target.value ? Number(e.target.value) : undefined })}>
          <option value="">Bedrooms</option>
          {[2, 3, 4].map((b) => <option key={b} value={b}>{b}+</option>)}
        </select>
        <button type="button" onClick={() => set({ avail: s.avail ? undefined : true })} className="flex items-center gap-3 border-l border-border pl-6">
          <span className={`relative h-6 w-11 rounded-full transition ${s.avail ? "bg-primary" : "bg-muted"}`}>
            <span className={`absolute top-1 h-4 w-4 rounded-full bg-foreground transition-all ${s.avail ? "left-6" : "left-1"}`} />
          </span>
          Available now
        </button>
        <div className="ml-auto flex overflow-hidden rounded-md border border-border">
          <button onClick={() => set({ view: undefined })} className={`flex items-center gap-2 px-5 py-2 ${!showMap ? "bg-primary text-primary-foreground" : ""}`}><List className="h-4 w-4" />List</button>
          <button onClick={() => set({ view: "map" })} className={`flex items-center gap-2 px-5 py-2 ${showMap ? "bg-primary text-primary-foreground" : ""}`}><MapIcon className="h-4 w-4" />Map</button>
        </div>
      </div>

      <div className="my-6 flex flex-wrap items-center gap-4">
        <ShieldCheck className="h-7 w-7 text-primary" />
        <h1 className="text-4xl">{items.length} verified {items.length === 1 ? "property" : "properties"}</h1>
        {active > 0 && (
          <button onClick={() => navigate({ search: {} })} className="flex items-center gap-2 rounded-full bg-muted px-3 py-1 text-sm">
            <Filter className="h-3.5 w-3.5" /> {active} filter{active > 1 ? "s" : ""} applied <X className="h-3.5 w-3.5" />
          </button>
        )}
        <label className="ml-auto text-sm text-muted-foreground lg:mr-[38%]">
          Sort:{" "}
          <select className="bg-transparent font-semibold text-foreground outline-none [&>option]:bg-card" value={s.sort ?? "new"} onChange={(e) => set({ sort: e.target.value === "new" ? undefined : (e.target.value as S["sort"]) })}>
            <option value="new">Newest updated</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      <div className={`grid gap-6 ${showMap ? "" : "lg:grid-cols-[1.6fr_1fr]"}`}>
        {!showMap && (
          <div className="space-y-4">
            {items.map((p) => <PropertyRow key={p.id} p={p} />)}
            {items.length === 0 && <p className="rounded-xl border border-border p-10 text-center text-muted-foreground">No properties match these filters yet.</p>}
          </div>
        )}
        <div className={showMap ? "h-[75vh]" : "hidden lg:block lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)]"}>
          <AreaMap items={items} />
        </div>
      </div>
    </div>
  );
}
