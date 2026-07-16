import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { team } from "@/lib/data";
import aboutTeam from "@/assets/about-team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Techos Ghana — Our Story, Mission & Team" },
      { name: "description", content: "Meet the Techos Ghana team. Eight years building software, web, and mobile products for Ghanaian and African businesses." },
      { property: "og:title", content: "About Techos Ghana" },
      { property: "og:description", content: "Our story, mission, and the team behind Techos Ghana." },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Target, title: "", body: "\n" },
  { icon: Eye, title: "\n", body: "To become Ghana's leading technology and digital solutions company, recognized for delivering innovative, reliable, and impactful technology services that transform communities and businesses across Africa and beyond." },
  { icon: Heart, title: "\n", body: "At Techos Ghana, we are passionate about helping businesses and organizations thrive in the digital age. Through innovation, expertise, and strategic technology solutions, we bridge the gap between ideas and success, enabling our clients to achieve their goals with confidence and efficiency." },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About us"
        title="A Ghanaian tech company building for the world."
        description="We're 35 engineers, designers, and strategists based in Ghana. Since our establishment we've shipped products for fintech, government, retail, and education."
      />

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img src={aboutTeam} alt="The Techos Ghana team at our Accra office" width={1200} height={800} loading="lazy" className="rounded-2xl shadow-elegant" />
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Our story</h2>
            <p className="mt-4 text-muted-foreground">
              Techos Ghana is a Ghanaian technology and digital solutions company dedicated to helping businesses, churches, startups, and organizations leverage modern technology for growth and efficiency. We specialize in software development, web and mobile applications, digital marketing, IT consulting, and technology training. Our mission is to deliver innovative, reliable, and scalable digital solutions that empower organizations across Ghana and beyond.
            </p>
            <p className="mt-4 text-muted-foreground">
              We believe great software changes lives — and that the next decade of African
              growth will be built on it. 
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {[].map((f) => (
                <li key={f} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="rounded-2xl border border-border bg-card p-8 shadow-card-soft">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-brand text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-2 text-muted-foreground">{v.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-destructive">Leadership</span>
          <h2 className="mt-2 font-display text-3xl font-bold sm:text-4xl">Meet the team</h2>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.id} className="rounded-2xl border border-border bg-card p-6 text-center shadow-card-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-brand font-display text-2xl font-bold text-white">
                {m.initials}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold">{m.name}</h3>
              <p className="text-sm text-primary">{m.role}</p>
              <p className="mt-2 text-sm text-muted-foreground">{m.bio}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Button asChild variant="hero" size="lg"><Link to="/careers">Join the team</Link></Button>
        </div>
      </section>
    </SiteLayout>
  );
}
