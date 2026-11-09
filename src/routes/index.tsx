import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Search, MapPin, Building, CalendarDays, Home, KeyRound, Layers, ChevronRight } from "lucide-react";
import hero from "@/assets/hero-villa.jpg";
import { properties, developments, formatDate } from "@/data/properties";
import { showcaseSlides } from "@/data/showcase";
import { PropertyCard, SectionTitle } from "@/components/site/PropertyBits";
import { Showcase } from "@/components/site/Showcase";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ashglow Properties — Find a verified home in Lagos" },
      { name: "description", content: "Browse verified apartments, flats and duplexes across Lekki, Ikoyi, Ajah and Victoria Island." },
      { property: "og:title", content: "Find a verified home in Lagos | Ashglow Properties" },
      { property: "og:description", content: "Verified listings, live development progress and trusted property services in Lagos." },
    ],
  }),
  component: Index,
});

export const selectCls = "w-full appearance-none bg-transparent pr-6 font-semibold text-foreground outline-none [&>option]:bg-card";

const services = [
  { icon: Home, title: "Buy a home", text: "Verified listings, due diligence and support" },
  { icon: KeyRound, title: "Rent a home", text: "Quality homes for short or long stays" },
  { icon: Layers, title: "List your property", text: "Get your property verified and in front of serious buyers and renters" },
];

function Index() {
  const navigate = useNavigate();
  const [area, setArea] = useState("");
  const [type, setType] = useState("");
  const [beds, setBeds] = useState("");
  const dev = developments[0]!;
  const fields = [
    { label: "Location", value: area, set: setArea, opts: [["", "Lagos"], ...["Lekki Phase 1", "Lekki Phase 2", "Ikoyi", "Victoria Island", "Ajah"].map((a) => [a, a])] },
    { label: "Property type", value: type, set: setType, opts: [["", "All types"], ["Apartment", "Apartment"], ["Flat", "Flat"], ["Duplex", "Duplex"], ["Terrace", "Terrace"]] },
    { label: "Bedrooms", value: beds, set: setBeds, opts: [["", "Any"], ["2", "2+"], ["3", "3+"], ["4", "4+"]] },
  ];
  return (
    <div>
      <section className="relative overflow-hidden">
        <img src={hero} alt="Modern Lagos villa with pool at dusk" width={1600} height={800} className="absolute inset-y-0 right-0 h-full w-full object-cover md:w-[60%]" />
        <div className="absolute inset-0 bg-hero-fade" />
        <div className="relative mx-auto max-w-[1500px] px-6 py-12 md:py-16">
          <h1 className="max-w-lg text-5xl leading-[1.05] md:text-7xl">Find a verified home in Lagos</h1>
          <form
            onSubmit={(e) => { e.preventDefault(); navigate({ to: "/properties", search: { area: area || undefined, type: type || undefined, beds: beds ? Number(beds) : undefined } }); }}
            className="mt-8 flex max-w-3xl flex-wrap items-center gap-4 rounded-xl border border-border bg-card/90 p-4 backdrop-blur"
          >
            {fields.map((f) => (
              <label key={f.label} className="min-w-36 flex-1 border-r border-border pr-4 text-xs text-muted-foreground">
                {f.label}
                <select value={f.value} onChange={(e) => f.set(e.target.value)} className={selectCls + " mt-1 text-base"}>
                  {f.opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                </select>
              </label>
            ))}
            <button className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary/90">
              <Search className="h-4 w-4" /> Search
            </button>
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-[1500px] space-y-10 px-6 pt-6">
        <section>
          <SectionTitle title="Showroom" link={{ to: "/properties", label: "Browse all homes" }} />
          <Showcase slides={showcaseSlides} />
        </section>

        <div className="grid gap-6 md:grid-cols-3">
          {properties.slice(0, 3).map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>

        <section>
          <SectionTitle title="Current developments" link={{ to: "/developments", label: "View all developments" }} />
          <div className="grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-[280px_1fr_1fr_1.3fr]">
            <img src={dev.image} alt={dev.name} loading="lazy" width={1200} height={800} className="h-full min-h-28 w-full object-cover" />
            <div className="space-y-2 p-6">
              <h3 className="text-2xl">{dev.name}</h3>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-primary" />{dev.area}</span>
                <span className="flex items-center gap-1"><Building className="h-4 w-4" />{dev.units} units</span>
              </div>
            </div>
            <div className="border-border p-6 md:border-x">
              <div className="flex justify-between text-sm text-muted-foreground"><span>Progress</span><span className="text-xl font-bold text-foreground">{dev.progress}%</span></div>
              <div className="mt-3 h-3 rounded-full bg-muted"><div className="h-3 rounded-full bg-primary" style={{ width: `${dev.progress}%` }} /></div>
            </div>
            <div className="p-6">
              <p className="flex items-center gap-2 font-semibold"><CalendarDays className="h-4 w-4 text-primary" />Progress update, {formatDate(dev.updateDate)}</p>
              <p className="mt-1 text-sm text-muted-foreground">{dev.update}</p>
            </div>
          </div>
        </section>

        <section>
          <SectionTitle title="Our services" link={{ to: "/services", label: "View all services" }} />
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((s) => (
              <Link key={s.title} to="/services" className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 hover:border-primary/60">
                <span className="grid h-16 w-16 shrink-0 place-items-center rounded-lg bg-muted"><s.icon className="h-7 w-7 text-primary" /></span>
                <span className="flex-1"><span className="block text-lg font-semibold">{s.title}</span><span className="text-sm text-muted-foreground">{s.text}</span></span>
                <ChevronRight className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
