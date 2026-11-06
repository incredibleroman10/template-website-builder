import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Building, CalendarDays } from "lucide-react";
import { developments, formatDate } from "@/data/properties";

export const Route = createFileRoute("/developments")({
  head: () => ({ meta: [
    { title: "Current developments | Ashglow Properties" },
    { name: "description", content: "Track construction progress on Ashglow developments across Lagos." },
    { property: "og:title", content: "Ashglow developments" },
    { property: "og:description", content: "Live progress updates on our Lagos projects." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-5xl space-y-8 px-6 py-12">
      <h1 className="text-5xl">Current developments</h1>
      {developments.map((d) => (
        <article key={d.id} className="overflow-hidden rounded-xl border border-border bg-card">
          <img src={d.image} alt={d.name} width={1200} height={800} className="aspect-[21/9] w-full object-cover" />
          <div className="space-y-4 p-8">
            <h2 className="text-3xl">{d.name}</h2>
            <div className="flex gap-6 text-muted-foreground"><span className="flex items-center gap-1"><MapPin className="h-4 w-4 text-primary" />{d.area}</span><span className="flex items-center gap-1"><Building className="h-4 w-4" />{d.units} units</span></div>
            <div className="flex justify-between"><span>Progress</span><b>{d.progress}%</b></div>
            <div className="h-3 rounded-full bg-muted"><div className="h-3 rounded-full bg-primary" style={{ width: `${d.progress}%` }} /></div>
            <p className="flex items-center gap-2 font-semibold"><CalendarDays className="h-4 w-4 text-primary" />Update, {formatDate(d.updateDate)}</p>
            <p className="text-muted-foreground">{d.update}</p>
          </div>
        </article>
      ))}
    </div>
  ),
});
