import { Link } from "@tanstack/react-router";
import { Phone, Menu, X, Truck } from "lucide-react";
import { useState } from "react";

const TEL = "+18257604242";
const TEL_DISPLAY = "(825) 760-4242";

export function Header() {
  const [open, setOpen] = useState(false);
  const nav = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
      <div className="container-x flex h-16 md:h-20 items-center gap-4">
        <Link to="/" className="flex items-center gap-2 min-w-0">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-[var(--navy)] text-white">
            <Truck className="h-5 w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="font-display font-extrabold text-[var(--navy)] text-sm md:text-base truncate">
              A&amp;R Truck &amp; Trailer
            </div>
            <div className="text-[10px] md:text-xs text-muted-foreground tracking-wider uppercase truncate">
              Repairs Ltd.
            </div>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-8 mx-auto">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-[var(--navy)] font-bold" }}
              inactiveProps={{
                className: "text-foreground/80 hover:text-[var(--navy)]",
              }}
              className="text-sm font-medium transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <a
          href={`tel:${TEL}`}
          className="btn-safety hidden md:inline-flex !py-2.5 !px-4 text-sm"
        >
          <Phone className="h-4 w-4" />
          Call for Roadside Assistance
        </a>

        <a
          href={`tel:${TEL}`}
          className="md:hidden grid place-items-center h-10 w-10 rounded-md bg-[var(--safety)] text-[oklch(0.15_0.04_260)]"
          aria-label="Call now"
        >
          <Phone className="h-5 w-5" />
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden grid place-items-center h-10 w-10 rounded-md border border-border"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-x py-3 flex flex-col">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-foreground/90"
              >
                {n.label}
              </Link>
            ))}
            <a href={`tel:${TEL}`} className="btn-safety mt-2">
              <Phone className="h-4 w-4" /> {TEL_DISPLAY}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
