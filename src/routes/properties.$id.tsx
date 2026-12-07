import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { ChevronLeft, ChevronRight, CalendarDays, Check, ShieldCheck, BedDouble, Bath, Car, Maximize, Lock, MapPin, Sparkles } from "lucide-react";
import { getProperty, formatDate } from "@/data/properties";
import { AvailableBadge, VerifiedBadge } from "@/components/site/PropertyBits";
import { PointMap } from "@/components/site/AreaMap";

export const Route = createFileRoute("/properties/$id")({
  loader: ({ params }) => {
    const p = getProperty(params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Ashglow Properties` },
          { name: "description", content: loaderData.description.slice(0, 155) },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.description.slice(0, 155) },
        ]
      : [{ title: "Property not found | Ashglow" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="p-20 text-center"><h1 className="text-4xl">Property not found</h1><Link to="/properties" className="mt-4 inline-block text-link">Back to listings</Link></div>
  ),
  component: Detail,
});

const input = "w-full rounded-md border border-border bg-input px-4 py-3 outline-none focus:border-primary";

function Detail() {
  const p = Route.useLoaderData();
  const [i, setI] = useState(0);
  const n = p.images.length;
  const feats = [
    { icon: BedDouble, t: `${p.beds} bedrooms` },
    { icon: Bath, t: `${p.baths} bathrooms` },
    ...(p.size ? [{ icon: Maximize, t: `${p.size} m²` }] : []),
    { icon: Car, t: p.parking },
    ...p.features.map((t, k) => ({ icon: [Sparkles, Check, ShieldCheck][k % 3]!, t })),
  ];
  return (
    <div className="mx-auto max-w-[1500px] px-6 py-6">
      <div className="mb-4 flex items-center gap-3 text-sm text-muted-foreground">
        <Link to="/properties" className="flex items-center gap-1 text-link"><ChevronLeft className="h-4 w-4" />Back to listings</Link>
        <span className="h-4 w-px bg-border" />Properties <ChevronRight className="h-3 w-3" /> <span className="text-foreground">{p.title}</span>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_480px]">
        <div className="space-y-8">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="relative aspect-[16/9]">
              <img src={p.images[i]} alt={p.title} width={1200} height={800} className="h-full w-full object-cover" />
              <div className="absolute left-5 top-4"><VerifiedBadge label="Verified by Ashglow" /></div>
              <span className="absolute right-5 top-4 flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-sm"><CalendarDays className="h-4 w-4" />Last updated {formatDate(p.updated)}</span>
              <button aria-label="Previous photo" onClick={() => setI((i - 1 + n) % n)} className="absolute left-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/80"><ChevronLeft /></button>
              <button aria-label="Next photo" onClick={() => setI((i + 1) % n)} className="absolute right-4 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-background/80"><ChevronRight /></button>
            </div>
            <div className="grid grid-cols-5 gap-3 p-3">
              {p.images.map((src, k) => (
                <button key={k} onClick={() => setI(k)} className={`overflow-hidden rounded-md border-2 ${k === i ? "border-primary" : "border-transparent opacity-80"}`}>
                  <img src={src} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          {p.videos.length > 0 && (
            <section>
              <h2 className="mb-4 text-3xl">Video tour</h2>
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {p.videos.map((v, k) => (
                  <video key={v} src={v} controls playsInline preload="metadata" poster={p.images[0]} aria-label={`Video tour ${k + 1}`} className="aspect-[9/16] max-h-[520px] w-full rounded-xl border border-border bg-black object-contain" />
                ))}
              </div>
            </section>
          )}
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-3 md:border-r md:border-border md:pr-8">
              <h2 className="text-3xl">About this property</h2>
              <p className="flex items-center gap-2 text-primary"><ShieldCheck className="h-5 w-5" />Verified by Ashglow</p>
              <p className="text-muted-foreground">{p.description}</p>
            </div>
            <div>
              <h2 className="mb-4 text-3xl">Features</h2>
              <div className="grid grid-cols-2 gap-x-6 gap-y-3">
                {feats.map((f, k) => <span key={k} className="flex items-center gap-3"><f.icon className="h-5 w-5 text-primary" />{f.t}</span>)}
              </div>
            </div>
          </div>
        </div>

        <aside className="h-fit space-y-5 rounded-xl border border-border bg-card p-6 lg:sticky lg:top-20">
          <h1 className="text-4xl leading-tight">{p.title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <AvailableBadge availability={p.availability} />
            <span className="flex items-center gap-1 text-muted-foreground"><CalendarDays className="h-4 w-4" />Last updated {formatDate(p.updated)}</span>
            <span className="flex items-center gap-1 rounded-full border border-primary px-3 py-1 text-primary"><Check className="h-4 w-4" />Verified</span>
          </div>
          <form
            className="space-y-4"
            onSubmit={(e) => { e.preventDefault(); toast.success("Viewing requested — we'll call you to confirm."); (e.target as HTMLFormElement).reset(); }}
          >
            <h2 className="font-sans text-2xl font-semibold">Request a viewing</h2>
            <label className="block space-y-1 text-sm">Name<input required className={input} placeholder="Tunde Adeyemi" /></label>
            <label className="block space-y-1 text-sm">Phone<input required type="tel" className={input} placeholder="0803 456 7890" /></label>
            <label className="block space-y-1 text-sm">Preferred date<input required type="date" className={input + " [color-scheme:dark]"} /></label>
            <button className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3.5 text-lg font-semibold text-primary-foreground hover:bg-primary/90"><CalendarDays className="h-5 w-5" />Request a viewing</button>
            <p className="flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4" />We use these details only to reply to your enquiry.</p>
          </form>
        </aside>
      </div>

      <div className="mt-8 grid overflow-hidden rounded-xl border border-border bg-card md:grid-cols-[2fr_1fr]">
        <PointMap lat={p.lat} lng={p.lng} />
        <div className="space-y-4 p-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary px-4 py-1.5 text-primary"><MapPin className="h-4 w-4" />Location confirmed by Ashglow</span>
          <p className="flex items-center gap-2 text-xl font-semibold"><MapPin className="h-5 w-5 text-primary" />{p.area}, Lagos</p>
          <p className="text-muted-foreground">{p.locationNote}</p>
        </div>
      </div>
    </div>
  );
}
