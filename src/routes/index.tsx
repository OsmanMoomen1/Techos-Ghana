import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { services, testimonials } from "@/lib/data";
import homeBg from "@/assets/home-bg.jpeg.asset.json";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Techos Ghana — Custom Software, Web & Mobile in Ghana" },
      { name: "description", content: "Techos Ghana is Ghana's full-service technology partner: software, websites, mobile apps, management systems, IT equipment, marketing & training." },
      { property: "og:title", content: "Techos Ghana — Engineering Ghana's digital future" },
      { property: "og:description", content: "Full-service technology partner: software, web, mobile, management systems, IT equipment, marketing, training." },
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
      <TestimonialsSection />
      <CTA />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={homeBg.url}
        alt=""
        width={1920}
        height={1080}
        className="absolute inset-0 -z-10 h-full w-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-brand-navy/70" />

      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Software, websites, and mobile apps built in Ghana.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Techos Ghana designs and ships technology for businesses, schools, churches, and organizations across Ghana — from custom software to management systems and IT equipment.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact" hash="contact-form">
                Start your project <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="border-white bg-white text-primary hover:bg-white/90">
              <Link to="/portfolio">See our work</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

const stats = [
  { value: "20+", label: "Team members" },
  { value: "6+", label: "Industries served" },
  { value: "24/7", label: "Support available" },
  { value: "100%", label: "Local delivery" },
];

function Stats() {
  return (
    <section className="border-y border-border bg-secondary/50 py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-3xl font-bold text-primary sm:text-4xl">{s.value}</div>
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
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">Services</span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">What we do.</h2>
        </div>
        <Button asChild variant="outline"><Link to="/services">All services <ArrowRight /></Link></Button>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.slice(0, 4).map((s) => {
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

function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = testimonials[idx];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card p-10 shadow-card-soft sm:p-14">
        <span className="text-sm font-semibold uppercase tracking-wider text-primary">What clients say</span>
        <blockquote className="mt-4 max-w-4xl font-display text-2xl font-medium leading-snug sm:text-3xl">
          "{t.quote}"
        </blockquote>
        <div className="mt-8 flex items-center gap-4">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">
            {t.initials}
          </div>
          <div>
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-muted-foreground">{t.role} · {t.company}</div>
          </div>
        </div>
        <div className="mt-8 flex gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-8 bg-primary" : "w-4 bg-border hover:bg-muted-foreground/40"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-2xl border border-border bg-card p-10 shadow-card-soft sm:p-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Have a project? <span className="text-primary">Let's talk.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Tell us what you're building. We'll reply with next steps, a timeline, and a clear price.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Button asChild variant="hero" size="xl"><Link to="/contact" hash="contact-form">Contact us <ArrowRight /></Link></Button>
            <Button asChild variant="outline" size="xl"><Link to="/services">Browse services</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
