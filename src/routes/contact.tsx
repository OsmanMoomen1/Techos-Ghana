import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { submitContactMessage } from "@/lib/content.functions";
import { useState } from "react";
import { z } from "zod";
import { Mail, Phone, MapPin, MessageCircle, Send } from "lucide-react";
import { toast } from "sonner";
import { SiteLayout } from "@/components/site/SiteLayout";
import { PageHeader } from "@/components/site/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useSiteSettings } from "@/hooks/use-site-settings";
import contactBg from "@/assets/contact-bg.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Techos Ghana — Let's Talk" },
      { name: "description", content: "Get in touch with Techos Ghana. Office in Accra, available by phone, email, and contact form." },
      { property: "og:title", content: "Contact Techos Ghana" },
      { property: "og:description", content: "Reach our team in Accra by phone, email, or contact form." },
    ],
  }),
  component: ContactPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  subject: z.string().trim().min(3, "Subject is too short").max(150),
  message: z.string().trim().min(10, "Tell us a bit more").max(2000),
});

type Form = z.infer<typeof schema>;

function ContactPage() {
  const company = useSiteSettings();
  const [form, setForm] = useState<Form>({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const send = useServerFn(submitContactMessage);

  const update = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const errs: Partial<Record<keyof Form, string>> = {};
      result.error.issues.forEach((i) => {
        const k = i.path[0] as keyof Form;
        if (!errs[k]) errs[k] = i.message;
      });
      setErrors(errs);
      toast.error("Please fix the errors and try again.");
      return;
    }
    setSubmitting(true);
    try {
      await send({ data: result.data });
      toast.success("Thanks! We'll get back to you within one business day.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      toast.error("Sorry, your message could not be sent. Please try again or call us.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Contact"
        title="Let's build something great together."
        description="Tell us about your project. We typically reply within one business day."
        backgroundImage={contactBg}
      />

      <section id="contact-form" className="mx-auto max-w-7xl scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <ContactCard icon={MapPin} title="Office" body={company.address} variant="red" />
            <ContactCard icon={Phone} title="Phone" body={company.phone} href={`tel:${company.phone}`} />
            <ContactCard icon={MessageCircle} title="WhatsApp" body={company.whatsapp} href={company.whatsappLink} />
            <ContactCard icon={Mail} title="Email" body={company.email} href={`mailto:${company.email}`} />

            <div className="overflow-hidden rounded-2xl border border-border shadow-card-soft">
              <iframe
                title="Techos Ghana office location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(`${company.address} Ghana`)}&output=embed`}
                loading="lazy"
                className="h-72 w-full"
              />
            </div>
          </div>

          <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-border bg-card p-8 shadow-card-soft">
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <p className="mt-1 text-sm text-muted-foreground">All fields are required.</p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Full name " id="name" error={errors.name}>
                <Input id="name" value={form.name} onChange={update("name")} aria-invalid={!!errors.name} required />
              </Field>
              <Field label="Email " id="email" error={errors.email}>
                <Input id="email" type="email" value={form.email} onChange={update("email")} aria-invalid={!!errors.email} required />
              </Field>
              <Field label="Phone" id="phone" error={errors.phone}>
                <Input id="phone" type="tel" value={form.phone} onChange={update("phone")} aria-invalid={!!errors.phone} />
              </Field>
              <Field label="Subject " id="subject" error={errors.subject}>
                <Input id="subject" value={form.subject} onChange={update("subject")} aria-invalid={!!errors.subject} required />
              </Field>
            </div>

            <div className="mt-5">
              <Field label="How can we help?" id="message" error={errors.message}>
                <Textarea id="message" rows={6} value={form.message} onChange={update("message")} aria-invalid={!!errors.message} required />
              </Field>
            </div>

            <Button type="submit" variant="red" size="lg" disabled={submitting} className="mt-6 w-full sm:w-auto">
              {submitting ? "Sending..." : <>Send message <Send /></>}
            </Button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </div>
  );
}

function ContactCard({ icon: Icon, title, body, href, variant = "blue" }: { icon: typeof Mail; title: string; body: string; href?: string; variant?: "blue" | "red" }) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-card-soft transition-smooth hover:-translate-y-0.5 hover:shadow-elegant">
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white ${variant === "red" ? "bg-brand-red" : "bg-primary"}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="font-display font-semibold">{title}</div>
        <div className="text-sm text-muted-foreground">{body}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{inner}</a> : inner;
}
