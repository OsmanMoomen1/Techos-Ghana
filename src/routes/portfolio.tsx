import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CheckCircle2, ExternalLink } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { productCategories } from "@/lib/data";
import { getProducts } from "@/lib/content.functions";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";
import homeBg from "@/assets/home-bg.jpeg.asset.json";

export const Route = createFileRoute("/portfolio")({
  head: () => ({
    meta: [
      { title: "Portfolio — Products & Solutions | Techos Ghana" },
      { name: "description", content: "Explore Techos Ghana's products and ready-to-deploy solutions: Techos Food, Techos Ride, School, Hotel, Church, Hostel & Business Management Systems, and IT Equipment." },
      { property: "og:title", content: "Portfolio — Products & Solutions | Techos Ghana" },
      { property: "og:description", content: "Ready-to-deploy apps, management systems, and IT hardware built for Ghanaian businesses, schools, churches, and organizations." },
    ],
  }),
  loader: () => getProducts(),
  component: PortfolioPage,
});

function PortfolioPage() {
  const products = Route.useLoaderData();
  const [filter, setFilter] = useState<(typeof productCategories)[number]>("All");
  const items = useMemo(
    () => (filter === "All" ? products : products.filter((p) => p.category === filter)),
    [filter, products],
  );

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Portfolio"
        title="Products & solutions we build."
        description="From everyday apps to specialized management systems and IT equipment explore the products that power Ghanaian businesses, schools, churches, and organizations."
        backgroundImage={homeBg.url}
      />

      <section id="portfolio-list" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2">
          {productCategories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-smooth",
                filter === c
                  ? "border-transparent bg-primary text-white shadow-elegant"
                  : "border-border bg-card text-muted-foreground hover:border-primary hover:text-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => {
            const Icon = getIcon(p.icon);
            return (
              <article key={p.slug} className="group relative overflow-hidden rounded-2xl border border-border bg-card shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
                {p.link_url ? (
                  <a
                    href={p.link_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${p.title} website`}
                    className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                ) : null}
                {p.image_url ? (
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={p.image_url}
                      alt={p.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
                  </div>
                ) : null}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white ${p.accent === "blue" ? "bg-gradient-blue" : "bg-gradient-red"}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
                      {p.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-muted-foreground">
                        <CheckCircle2 className={`h-4 w-4 ${p.accent === "blue" ? "text-primary" : "text-destructive"}`} /> {f}
                      </li>
                    ))}
                  </ul>
                  {p.link_url ? (
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                      Visit website <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </span>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </SiteLayout>
  );
}
