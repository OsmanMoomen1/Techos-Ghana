import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getServices } from "@/lib/content.functions";
import { getIcon } from "@/lib/icons";
import servicesBg from "@/assets/services-bg.jpeg.asset.json";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Software, Web, Mobile & IT Equipment | Techos Ghana" },
      { name: "description", content: "Software development, websites, mobile apps, IT consulting, digital marketing, tech training, management systems, and IT equipment from Ghana." },
      { property: "og:title", content: "Services — Techos Ghana" },
      { property: "og:description", content: "End-to-end technology services to power your business: from custom software to management systems and IT equipment." },
    ],
  }),
  loader: () => getServices(),
  component: ServicesPage,
});

function ServicesPage() {
  const services = Route.useLoaderData();
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const term = q.toLowerCase().trim();
    if (!term) return services;
    return services.filter(
      (s) =>
        s.title.toLowerCase().includes(term) ||
        s.description.toLowerCase().includes(term) ||
        s.features.some((f) => f.toLowerCase().includes(term)),
    );
  }, [q, services]);

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Services"
        title="Turn ideas into products with ease."
        description="One Ghanaian partner for software, web, mobile, marketing, training, management systems, and IT equipment. Pick a service or combine them\u00a0 we'll meet you where you are."
        backgroundImage={servicesBg.url}
      />

      <section id="services-list" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-lg">
          <label htmlFor="service-search" className="sr-only">Search services</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="service-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search services (e.g. mobile, SEO, POS)..."
              className="h-12 pl-9"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-12 text-center text-muted-foreground">No services match "{q}".</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((s) => {
              const Icon = getIcon(s.icon);
              return (
                <article
                  key={s.slug}
                  className="group relative overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant"
                >
                  <div className="flex items-start gap-5">
                    <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl text-white ${s.accent === "blue" ? "bg-gradient-blue" : "bg-gradient-red"}`}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-xl font-semibold">{s.title}</h2>
                      <p className="mt-2 text-muted-foreground">{s.description}</p>
                      <ul className="mt-4 space-y-1.5 text-sm">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-center gap-2 text-muted-foreground">
                            <CheckCircle2 className={`h-4 w-4 ${s.accent === "blue" ? "text-primary" : "text-destructive"}`} /> {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-16 text-center">
          <Button asChild variant="red" size="lg"><Link to="/contact">Discuss your project <ArrowRight /></Link></Button>
        </div>
      </section>
    </SiteLayout>
  );
}
