import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Ashglow Properties" },
    { name: "description", content: "Ashglow Properties verifies every home we list across Lagos." },
    { property: "og:title", content: "About Ashglow Properties" },
    { property: "og:description", content: "Why we verify every listing in Lagos." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-3xl space-y-6 px-6 py-12">
      <h1 className="text-5xl">About Ashglow</h1>
      <p className="text-lg text-muted-foreground">Ashglow Properties is part of Ashglow Group. We make buying and renting in Lagos simpler and safer by verifying every property we list — the title, the location, the condition and the price.</p>
      <div className="grid gap-4 sm:grid-cols-3">
        {[["100%", "Listings verified"], ["5", "Lagos areas"], ["24", "Units in development"]].map(([n, l]) => (
          <div key={l} className="rounded-xl border border-border bg-card p-6"><p className="font-serif text-4xl text-primary">{n}</p><p className="text-muted-foreground">{l}</p></div>
        ))}
      </div>
    </div>
  ),
});
