import { Link } from "@tanstack/react-router";
import { CalendarDays, Building2 } from "lucide-react";
import { announceViewingRequest } from "@/lib/viewing";

const nav = [
  { to: "/properties", label: "Properties" },
  { to: "/developments", label: "Developments" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1500px] items-center gap-8 px-6">
        <Link to="/" className="flex items-center gap-2 border-r border-border pr-8">
          <Building2 className="h-7 w-7 text-primary" />
          <span className="font-serif text-2xl">Ashglow Properties</span>
        </Link>
        <nav className="hidden flex-1 items-center gap-10 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="relative py-5 text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "!text-foreground font-semibold after:absolute after:inset-x-0 after:bottom-0 after:h-1 after:rounded-full after:bg-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/contact"
          search={{ purpose: "viewing" }}
          onClick={announceViewingRequest}
          className="ml-auto inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          <CalendarDays className="h-4 w-4" /> Request a viewing
        </Link>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border">
      <div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground">
        <span className="font-serif text-lg text-foreground">Ashglow Properties</span>
        <span>Verified homes across Lagos · © 2026 Ashglow Group</span>
      </div>
    </footer>
  );
}
