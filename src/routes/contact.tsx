import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { CalendarDays, Lock } from "lucide-react";

const input = "w-full rounded-md border border-border bg-input px-4 py-3 outline-none focus:border-primary";

type Purpose = "enquiry" | "viewing";

export function ContactForm() {
  const [purpose, setPurpose] = useState<Purpose>("enquiry");
  const [human, setHuman] = useState(false);

  return (
    <div className="mx-auto max-w-xl px-6 py-12">
      <h1 className="mb-6 text-5xl">Contact form</h1>
      <form
        className="space-y-4 rounded-xl border border-border bg-card p-6"
        onSubmit={(e) => {
          e.preventDefault();
          if (!human) {
            toast.error("Please confirm you are human before sending.");
            return;
          }
          toast.success(purpose === "viewing" ? "Thanks — we'll confirm your viewing shortly." : "Thanks — we'll be in touch shortly.");
          (e.target as HTMLFormElement).reset();
          setPurpose("enquiry");
          setHuman(false);
        }}
      >
        <label className="block space-y-1 text-sm">
          What can we help with?
          <select
            className={input + " [color-scheme:dark]"}
            value={purpose}
            onChange={(e) => setPurpose(e.target.value as Purpose)}
          >
            <option value="enquiry">Enquiries</option>
            <option value="viewing">Request a viewing</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm">Name<input required className={input} /></label>
        <label className="block space-y-1 text-sm">Email<input required type="email" className={input} placeholder="you@example.com" /></label>
        <label className="block space-y-1 text-sm">Phone<input required type="tel" className={input} /></label>
        {purpose === "viewing" && (
          <label className="block space-y-1 text-sm">Preferred date<input type="date" className={input + " [color-scheme:dark]"} /></label>
        )}
        <label className="block space-y-1 text-sm">Message<textarea rows={4} className={input} placeholder={purpose === "viewing" ? "Which property would you like to see?" : "How can we help?"} /></label>
        <label className="flex items-center gap-3 text-sm">
          <input required type="checkbox" checked={human} onChange={(e) => setHuman(e.target.checked)} className="h-4 w-4 accent-primary" />
          Verify I am human
        </label>
        <button className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3.5 font-semibold text-primary-foreground"><CalendarDays className="h-5 w-5" />Send request</button>
        <p className="flex items-center gap-2 text-sm text-muted-foreground"><Lock className="h-4 w-4" />We use these details only to reply to your enquiry.</p>
      </form>
    </div>
  );
}

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact form | Ashglow Properties" },
    { name: "description", content: "Send an enquiry or request a viewing of any Ashglow property in Lagos." },
    { property: "og:title", content: "Contact Ashglow Properties" },
    { property: "og:description", content: "Send an enquiry or request a viewing of a verified Lagos home." },
  ] }),
  component: ContactForm,
});
