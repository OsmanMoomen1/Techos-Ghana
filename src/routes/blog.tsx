import { createFileRoute } from "@tanstack/react-router";
import { Search, Clock, User } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Input } from "@/components/ui/input";
import { blogPosts } from "@/lib/data";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog — Tech Insights from Ghana | Techos Ghana" },
      { name: "description", content: "Engineering, design, and strategy insights from Techos Ghana's team. Real lessons from shipping software in Africa." },
      { property: "og:title", content: "Techos Ghana Blog" },
      { property: "og:description", content: "Real lessons from shipping software, websites, and apps in Africa." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => {
    const term = q.toLowerCase().trim();
    if (!term) return blogPosts;
    return blogPosts.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.excerpt.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term) ||
        p.author.toLowerCase().includes(term),
    );
  }, [q]);

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  const rest = filtered.filter((p) => p.slug !== featured?.slug);

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Blog"
        title="Insights from the front lines of African tech."
        description="Hard-won lessons, engineering deep-dives, and strategy notes from the Techos Ghana team."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-lg">
          <label htmlFor="blog-search" className="sr-only">Search posts</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="blog-search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search posts by title, topic, or author..."
              className="h-12 pl-9"
            />
          </div>
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-muted-foreground">No posts match "{q}".</p>
        )}

        {featured && (
          <article className="mb-12 overflow-hidden rounded-3xl bg-gradient-hero p-10 text-white shadow-elegant sm:p-14">
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">
              Featured · {featured.category}
            </span>
            <h2 className="mt-4 max-w-3xl font-display text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {featured.title}
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-white/80">{featured.excerpt}</p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span className="flex items-center gap-1.5"><User className="h-4 w-4" /> {featured.author}</span>
              <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {featured.readMin} min read</span>
              <span>{new Date(featured.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</span>
            </div>
          </article>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <article key={p.slug} className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <span className="self-start rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">{p.category}</span>
              <h3 className="mt-4 font-display text-xl font-semibold leading-snug">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.excerpt}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span>{p.author}</span>
                <span>{p.readMin} min read</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
