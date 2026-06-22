import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, MapPin, Sparkles } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { jobs } from "@/lib/data";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Join Techos Ghana" },
      { name: "description", content: "Build your career at Techos Ghana. Open roles in engineering, design, cloud, security, and marketing — based in Accra." },
      { property: "og:title", content: "Careers at Techos Ghana" },
      { property: "og:description", content: "Open roles in engineering, design, cloud, security, and marketing." },
    ],
  }),
  component: CareersPage,
});

const perks = [
  "Competitive salary + performance bonus",
  "Hybrid & remote-friendly roles",
  "Annual learning & conference budget",
  "Health insurance for you and family",
  "Latest hardware, your choice",
  "Generous paid leave",
];

function CareersPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Careers"
        title="Build the future of African tech with us."
        description="We hire engineers, designers, and operators who care about craft and impact. Come grow with one of Ghana's most ambitious tech teams."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">Why Techos</span>
            <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Perks & benefits</h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-2 text-sm">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-destructive" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-gradient-hero p-8 text-white shadow-elegant">
            <h3 className="font-display text-2xl font-bold">No role fits?</h3>
            <p className="mt-2 text-white/80">
              We're always meeting interesting people. Send us your story — if there's a fit
              we'll create the role.
            </p>
            <Button asChild variant="glass" size="lg" className="mt-6">
              <Link to="/contact">Introduce yourself <ArrowRight /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Open roles</h2>
          <div className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card shadow-card-soft">
            {jobs.map((j) => (
              <div key={j.id} className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-blue text-white">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold">{j.title}</h3>
                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span>{j.team}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {j.location}</span>
                      <span>{j.type}</span>
                    </div>
                  </div>
                </div>
                <Button asChild variant="outline" size="sm" className="sm:shrink-0">
                  <Link to="/contact">Apply <ArrowRight /></Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
