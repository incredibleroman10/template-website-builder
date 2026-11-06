import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { CalendarDays, Lock } from "lucide-react";

const input = "w-full rounded-md border border-border bg-input px-4 py-3 outline-none focus:border-primary";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact & request a viewing | Ashglow Properties" },
    { name: "description", content: "Request a viewing or ask a question about any Ashglow property in Lagos." },
    { property: "og:title", content: "Contact Ashglow Properties" },
    { property: "og:description", content: "Request a viewing of a verified Lagos home." },
  ] }),
  component: () => (
    <div className="mx-auto max-w-xl px-6 py-12">
      <h1 className="mb-6 text-5xl">Request a viewing</h1>
      <form
        className="space-y-4 rounded-xl border border-border bg-card p-6"
        onSubmit={(e) => { e.preventDefault(); toast.success("Thanks — we'll be in touch shortly."); (e.target as HTMLFormElement).reset(); }}
      >
        <label className="block space-y-1 text-sm">Name<input required className={input} /></label>
        <label className="block space-y-1 text-sm">Phone<input required type="tel" className={input} /></label>
        <label className="block space-y-1 text-sm">Preferred date<input type="date" className={input + " [color-scheme:dark]"} /></label>
        <label className="block space-y-1 text-sm">Message<textarea rows={4} className={input} placeholder="Which property are you interested in?" /></label>
        <button className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3.5 font-semibold text-primary-foreground"><CalendarDays className="h-5 w-5" />Send request</button>
        <p className="flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4" />We use these details only to reply to your enquiry.</p>
      </form>
    </div>
  ),
});
