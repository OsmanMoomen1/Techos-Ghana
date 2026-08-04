import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Target, Eye, Heart } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import aboutTeam from "@/assets/about-team.jpg";
import aboutBg from "@/assets/about-bg.jpeg.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Techos Ghana — Our Story & Mission" },
      { name: "description", content: "Techos Ghana: a Ghanaian technology and digital solutions company empowering businesses, churches, and organizations through innovation." },
      { property: "og:title", content: "About Techos Ghana" },
      { property: "og:description", content: "Our story and mission at Techos Ghana." },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    icon: Target,
    title: "Mission",
    body: "To empower businesses, organizations, churches, and individuals through innovative technology solutions, digital transformation, and professional IT services that drive growth, efficiency, security, and sustainable development.",
  },
  {
    icon: Eye,
    title: "Vision",
    body: "To become Ghana's leading technology and digital solutions company, recognized for delivering innovative, reliable, and impactful technology services that transform communities and businesses across Africa and beyond.",
  },
  {
    icon: Heart,
    title: "Values",
    body: "At Techos Ghana, we are passionate about helping businesses and organizations thrive in the digital age. Through innovation, expertise, and strategic technology solutions, we bridge the gap between ideas and success, enabling our clients to achieve their goals with confidence and efficiency.",
  },
];

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="About us"
        title="A Ghanaian tech company building for the world."
        description="Get to know Techos Ghana"
        backgroundImage={aboutBg.url}
      />

      <section id="story" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <img src={aboutTeam} alt="The Techos Ghana team at our Accra office" width={1200} height={800} loading="lazy" className="rounded-2xl shadow-elegant" />
          <div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Why TechosGh</h2>
            <p className="mt-4 text-muted-foreground">
              Techos Ghana is a Ghanaian technology and digital solutions company dedicated to helping businesses, churches, startups, and organizations leverage modern technology for growth and efficiency. We specialize in software development, web and mobile applications, digital marketing, IT consulting, and technology training etc. Our mission is to deliver innovative, reliable, and scalable digital solutions that empower organizations across Ghana and beyond.
            </p>
            <p className="mt-4 text-muted-foreground">
              We believe great software changes lives&nbsp; and that the next decade of African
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
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="rounded-2xl border border-border bg-card p-8 shadow-card-soft">
                  <div className={`grid h-12 w-12 place-items-center rounded-xl text-white ${i === 1 ? "bg-brand-red" : "bg-primary"}`}>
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

    </SiteLayout>
  );
}
