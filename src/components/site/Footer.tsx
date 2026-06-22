import { Link } from "@tanstack/react-router";
import { Facebook, Linkedin, Twitter, Instagram, Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { company } from "@/lib/data";

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email");
      return;
    }
    toast.success("Subscribed! Check your inbox for confirmation.");
    setEmail("");
  };

  return (
    <footer className="border-t border-border/60 bg-brand-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-brand font-display font-bold">
                T
              </span>
              <span className="font-display text-lg font-bold">Techos Ghana</span>
            </Link>
            <p className="mt-4 max-w-md text-sm text-white/70">
              {company.tagline} We build software, websites, and digital products that move
              Ghanaian businesses forward.
            </p>

            <form onSubmit={handleSubscribe} className="mt-6 flex max-w-md gap-2">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email address"
                className="border-white/20 bg-white/10 text-white placeholder:text-white/50"
              />
              <Button type="submit" variant="red" aria-label="Subscribe">
                <Send className="h-4 w-4" />
              </Button>
            </form>
            <p className="mt-2 text-xs text-white/50">
              Monthly newsletter. Insights on tech, no spam.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-white/70">
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li><Link to="/portfolio" className="hover:text-white">Portfolio</Link></li>
              <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
              <li><Link to="/careers" className="hover:text-white">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{company.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a href={`tel:${company.phone}`} className="hover:text-white">{company.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a>
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href={company.social.twitter} aria-label="Twitter" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-white/20"><Twitter className="h-4 w-4" /></a>
              <a href={company.social.linkedin} aria-label="LinkedIn" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-white/20"><Linkedin className="h-4 w-4" /></a>
              <a href={company.social.facebook} aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-white/20"><Facebook className="h-4 w-4" /></a>
              <a href={company.social.instagram} aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-md bg-white/10 hover:bg-white/20"><Instagram className="h-4 w-4" /></a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Techos Ghana. All rights reserved.</p>
          <p>Made with care in Accra.</p>
        </div>
      </div>
    </footer>
  );
}
