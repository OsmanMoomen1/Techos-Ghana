import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout } from "@/components/site/SiteLayout";
import { getHomeContent, type ServiceRow, type TestimonialRow } from "@/lib/content.functions";
import { getIcon } from "@/lib/icons";
import homeBg from "@/assets/home-bg.jpeg.asset.json";
import heroTechBg from "@/assets/hero-tech-bg.jpg";
import labitoLogo from "@/assets/labito.jpeg.asset.json";
import techosFoodLogo from "@/assets/techos-food.jpeg.asset.json";
import dencareLogo from "@/assets/dencare-recycle.jpeg.asset.json";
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
  loader: () => getHomeContent(),
  component: HomePage,
});

function HomePage() {
  const { services, testimonials } = Route.useLoaderData();
  return (
    <SiteLayout>
      <Hero />
      <SolutionsSection services={services} />
      <TestimonialsSection testimonials={testimonials} />
      <TrustedBy />
      <CTA />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <img
        src={heroTechBg}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-background/90" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-28">
        <div>
          <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-primary">
            <span className="h-2 w-2 bg-primary" aria-hidden /> Welcome / Techos Ghana
          </span>
          <h1 className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl">
            Uplifting Ghana's Digital Future with AI and Software Services.
          </h1>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.15em] text-primary">Software / Web / Mobile / AI</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Techos Ghana designs and build software, websites, and mobile apps that help businesses move faster, more efficient and reach more customers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild variant="default" size="xl">
              <Link to="/contact" hash="contact-form">
                Start your project <ArrowRight />
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl">
              <Link to="/portfolio">See our work</Link>
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="overflow-hidden bg-secondary">
            <img
              src={homeBg.url}
              alt="Techos Ghana engineering team at work"
              width={1200}
              height={1200}
              className="h-[22rem] w-full object-cover sm:h-[30rem]"
            />
          </div>
          <div className="relative -mt-10 ml-4 mr-4 border border-border bg-card p-6 shadow-card-soft sm:-mt-14 sm:ml-10">
            <Quote className="h-6 w-6 text-primary" aria-hidden />
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Behind every complex problem is a simple, innovative solution waiting to be discovered. We take the time to
              understand your challenges and build technology that creates real impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function SolutionsSection({ services }: { services: ServiceRow[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">Our solutions</span>
          <h2 className="mt-3 font-display text-3xl font-bold leading-tight sm:text-4xl">
            When you look at challenges differently, better solutions follow
          </h2>
        </div>
        <Button asChild variant="default"><Link to="/services">All services <ArrowRight /></Link></Button>
      </div>

      <div className="mt-14 grid gap-6 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-4">
        {services.slice(0, 4).map((s, i) => {
          const Icon = getIcon(s.icon);
          return (
            <Link
              key={s.slug}
              to="/services"
              className="group relative flex flex-col border border-border bg-card p-7 shadow-lg transition-all duration-500 [transform-style:preserve-3d] hover:-translate-y-2 hover:shadow-2xl hover:[transform:rotateX(4deg)_rotateY(-4deg)_translateZ(24px)]"
            >
              <span className="absolute right-6 top-5 font-display text-5xl font-bold text-muted/20 [transform:translateZ(12px)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={`relative mt-2 grid h-12 w-12 place-items-center text-white [transform:translateZ(28px)] ${s.accent === "blue" ? "bg-primary" : "bg-brand-red"}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="relative mt-6 font-display text-lg font-semibold [transform:translateZ(20px)]">{s.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground [transform:translateZ(16px)]">{s.description}</p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary opacity-0 transition-smooth group-hover:opacity-100 [transform:translateZ(24px)]">
                Learn more <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function TestimonialsSection({ testimonials }: { testimonials: TestimonialRow[] }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    if (testimonials.length < 2) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [testimonials]);
  const t = testimonials[idx];
  if (!t) return null;

  return (
    <section className="border-y border-border bg-muted/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">What clients say</span>
        <blockquote className="mt-6 max-w-4xl font-display text-2xl font-medium leading-snug sm:text-3xl">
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

const trustedLogos = [
  { name: "Dencare Recycle", src: dencareLogo.url },
  { name: "Techos Food", src: techosFoodLogo.url },
  { name: "Labito Pest Control Services", src: labitoLogo.url },
];

function TrustedBy() {
  return (
    <section className="border-b border-border bg-background py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
          Trusted by some of the biggest companies in Ghana
        </p>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-16 gap-y-10">
          {trustedLogos.map((l) => (
            <li key={l.name} className="flex flex-col items-center gap-3">
              <img
                src={l.src}
                alt={`${l.name} logo`}
                loading="lazy"
                width={160}
                height={160}
                className="h-20 w-auto object-contain transition-smooth hover:scale-105"
              />
              <span className="text-center text-xs font-semibold text-muted-foreground">{l.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="overflow-hidden border border-border bg-card p-10 shadow-card-soft sm:p-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary">
              What's holding your business back?
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
              Have a project? <span className="text-primary">Let's talk.</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Tell us what you're building. We'll reply with next steps, a timeline, and a clear price.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Button asChild variant="default" size="xl"><Link to="/contact" hash="contact-form">Contact us <ArrowRight /></Link></Button>
            <Button asChild variant="outline" size="xl"><Link to="/services">Browse services</Link></Button>
          </div>
        </div>
      </div>
    </section>
  );
}
