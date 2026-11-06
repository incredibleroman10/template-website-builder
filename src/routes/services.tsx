import { createFileRoute, Link } from "@tanstack/react-router";
import { Home, KeyRound, Layers, FileSearch } from "lucide-react";

const items = [
  { icon: Home, t: "Buy a home", d: "Every listing is inspected, title-checked and priced fairly. We support you from first viewing to keys." },
  { icon: KeyRound, t: "Rent a home", d: "Quality homes for short or long stays, with clear terms and responsive management." },
  { icon: Layers, t: "List your property", d: "Get your property verified and in front of serious buyers and renters." },
  { icon: FileSearch, t: "Due diligence", d: "Independent title searches, survey checks and documentation review before you commit." },
];

export const Route = createFileRoute("/services")({
  head: () => ({ meta: [
    { title: "Property services in Lagos | Ashglow Properties" },
    { name: "description", content: "Buying, renting, listing and due diligence services from Ashglow Properties." },
    { property: "og:title", content: "Ashglow property services" },
    { property: "og:description", content: "Buy, rent or list with verified support in Lagos." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="mb-8 text-5xl">Our services</h1>
      <div className="grid gap-6 md:grid-cols-2">
        {items.map((s) => (
          <div key={s.t} className="space-y-3 rounded-xl border border-border bg-card p-8">
            <s.icon className="h-8 w-8 text-primary" />
            <h2 className="text-2xl">{s.t}</h2>
            <p className="text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
      <Link to="/contact" className="mt-8 inline-block rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">Talk to us</Link>
    </div>
  ),
});
