import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { services, testimonials, projects, blogPosts } from "@/lib/data";
import heroBg from "@/assets/hero-bg.jpg";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Techos Ghana — Custom Software, Web & Mobile in Accra" },
      { name: "description", content: "Techos Ghana is Accra's full-service technology partner: software, websites, mobile apps, cloud, cybersecurity, marketing & training." },
      { property: "og:title", content: "Techos Ghana — Engineering Ghana's digital future" },
      { property: "og:description", content: "Full-service technology partner: software, web, mobile, cloud, cybersecurity, marketing, training." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <Stats />
      <ServicesPreview />
      <PortfolioPreview />
      <TestimonialsSection />
      <BlogPreview />
      <CTA />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={heroBg}
        alt=""
        width={1920}
        height={1080}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-hero" />

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-36">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Based in Accra, building for the world
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Engineering Ghana's <span className="text-gradient-brand">digital future.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">
            We design and build software, websites, and mobile apps that help Ghanaian
            businesses move faster, reach more customers, and ship with confidence.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">
                Start your project <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/portfolio">See our work</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const stats = [
  { value: "120+", label: "Projects delivered" },
  { value: "50k+", label: "Users served" },
  { value: "8", label: "Years in business" },
  { value: "98%", label: "Client retention" },
];

function Stats() {
  return (
    <section className="border-y border-border bg-secondary/50 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl font-bold text-gradient-brand sm:text-4xl">{s.value}</div>
            <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ServicesPreview() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">What we do</span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Eight services. One technology partner.</h2>
        </div>
        <Button asChild variant="outline"><Link to="/services">All services <ArrowRight /></Link></Button>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.slug}
              to="/services"
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant"
            >
              <div className={`grid h-12 w-12 place-items-center rounded-xl text-white ${s.accent === "blue" ? "bg-gradient-blue" : "bg-gradient-red"}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{s.description}</p>
              <ArrowRight className="absolute right-5 top-5 h-4 w-4 text-muted-foreground opacity-0 transition-smooth group-hover:opacity-100 group-hover:text-primary" />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function PortfolioPreview() {
  return (
    <section className="bg-secondary/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-destructive">Featured work</span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Selected projects</h2>
          </div>
          <Button asChild variant="outline"><Link to="/portfolio">View all <ArrowRight /></Link></Button>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <article key={p.id} className="group overflow-hidden rounded-2xl border border-border bg-card shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.image} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-smooth group-hover:scale-105" />
              </div>
              <div className="p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                <h3 className="mt-1 font-display text-lg font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = testimonials[idx];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-gradient-hero p-10 text-white shadow-elegant sm:p-16">
        <span className="text-sm font-semibold uppercase tracking-wider text-white/70">Client love</span>
        <blockquote className="mt-4 max-w-4xl font-display text-2xl font-medium leading-snug sm:text-3xl lg:text-4xl">
          "{t.quote}"
        </blockquote>
        <div className="mt-8 flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-white/15 font-display font-bold backdrop-blur">
            {t.initials}
          </div>
          <div>
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-white/70">{t.role} · {t.company}</div>
          </div>
        </div>
        <div className="mt-8 flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-white" : "w-4 bg-white/30 hover:bg-white/50"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogPreview() {
  const featured = blogPosts.slice(0, 3);
  return (
    <section className="bg-secondary/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">From the blog</span>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Insights & stories</h2>
          </div>
          <Button asChild variant="outline"><Link to="/blog">Read the blog <ArrowRight /></Link></Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featured.map((p) => (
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
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-border bg-card p-10 shadow-card-soft sm:p-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Have a project in mind? <span className="text-gradient-brand">Let's build it.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Free 30-minute discovery call. We'll help you scope, estimate, and de-risk.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {["No-obligation consultation", "Transparent pricing", "Ghanaian team, world-class delivery"].map((f) => (
                <li key={f} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> {f}</li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-3">
            <Button asChild variant="hero" size="xl"><Link to="/contact">Book a discovery call <ArrowRight /></Link></Button>
            <Button asChild variant="outline" size="xl"><Link to="/services">Browse our services</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
