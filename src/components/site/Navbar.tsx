import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logoAsset from "@/assets/techos-logo.jpg.asset.json";

const nav = [
  { to: "/", label: "Home", hash: undefined },
  { to: "/about", label: "About", hash: "story" },
  { to: "/services", label: "Services", hash: "services-list" },
  { to: "/portfolio", label: "Portfolio", hash: "portfolio-list" },
  { to: "/contact", label: "Contact", hash: "contact-form" },
] as const;


export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center" onClick={() => setOpen(false)} aria-label="Techos Ghana home">
          <img src={logoAsset.url} alt="Techos Ghana" className="h-10 w-auto" />
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              hash={item.hash}
              className={cn(
                "border-b-2 border-transparent py-1 font-mono text-xs uppercase tracking-[0.15em] text-foreground transition-smooth hover:text-primary",
              )}
              activeProps={{ className: "!border-primary text-primary" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {item.label}
            </Link>
          ))}

        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="default" size="sm">
            <Link to="/contact" hash="contact-form">Get a quote</Link>
          </Button>
        </div>


        <button
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-10 w-10 place-items-center rounded-md text-foreground lg:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                hash={item.hash}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-base font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                activeProps={{ className: "text-primary bg-accent" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild variant="default" className="mt-2 w-full">
              <Link to="/contact" hash="contact-form" onClick={() => setOpen(false)}>
                Get a quote
              </Link>
            </Button>

          </nav>
        </div>
      )}
    </header>
  );
}
