import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { z } from "zod";

async function assertAdmin(context: { supabase: any; userId: string }) {
  const { data, error } = await context.supabase.rpc("has_role", {
    _user_id: context.userId,
    _role: "admin",
  });
  if (error || !data) throw new Error("Forbidden");
}

export const getAdminOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context as any);
    const supabase = (context as any).supabase;
    const [messages, services, products, testimonials, settings] = await Promise.all([
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }),
      supabase.from("services").select("*").order("sort_order", { ascending: true }),
      supabase.from("products").select("*").order("sort_order", { ascending: true }),
      supabase.from("testimonials").select("*").order("sort_order", { ascending: true }),
      supabase.from("site_settings").select("*").limit(1).maybeSingle(),
    ]);
    return {
      messages: messages.data ?? [],
      services: services.data ?? [],
      products: products.data ?? [],
      testimonials: testimonials.data ?? [],
      settings: settings.data ?? null,
    };
  });

export const setMessageRead = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid(), isRead: z.boolean() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const { error } = await (context as any).supabase
      .from("contact_messages")
      .update({ is_read: data.isRead })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const deleteMessage = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const { error } = await (context as any).supabase
      .from("contact_messages")
      .delete()
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

const listField = z
  .string()
  .transform((v) =>
    v
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean),
  );

const optionalUrl = z.string().trim().max(1000).optional().or(z.literal(""));

const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  slug: z.string().trim().min(2).max(80),
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(600).default(""),
  icon: z.string().trim().max(40).default("Code2"),
  features: listField,
  accent: z.enum(["blue", "red"]).default("blue"),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
  image_url: optionalUrl,
  link_url: optionalUrl,
});

export const saveService = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => serviceSchema.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const supabase = (context as any).supabase;
    const { id, image_url, link_url, ...rest } = data;
    const values = { ...rest, image_url: image_url || null, link_url: link_url || null };
    const { error } = id
      ? await supabase.from("services").update(values).eq("id", id)
      : await supabase.from("services").insert(values);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const deleteService = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const { error } = await (context as any).supabase.from("services").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

const productSchema = serviceSchema.extend({
  category: z.enum(["App", "Website"]).default("App"),
  image_url: z.string().trim().max(500).optional().or(z.literal("")),
});

export const saveProduct = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => productSchema.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const supabase = (context as any).supabase;
    const { id, image_url, ...rest } = data;
    const values = { ...rest, image_url: image_url ? image_url : null };
    const { error } = id
      ? await supabase.from("products").update(values).eq("id", id)
      : await supabase.from("products").insert(values);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const deleteProduct = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const { error } = await (context as any).supabase.from("products").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

const testimonialSchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(120),
  role: z.string().trim().max(120).default(""),
  company: z.string().trim().max(120).default(""),
  quote: z.string().trim().max(1000).default(""),
  initials: z.string().trim().max(6).default(""),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});

export const saveTestimonial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => testimonialSchema.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const supabase = (context as any).supabase;
    const { id, ...values } = data;
    const { error } = id
      ? await supabase.from("testimonials").update(values).eq("id", id)
      : await supabase.from("testimonials").insert(values);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const deleteTestimonial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => z.object({ id: z.string().uuid() }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const { error } = await (context as any).supabase.from("testimonials").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

const settingsSchema = z.object({
  name: z.string().trim().max(120).default(""),
  tagline: z.string().trim().max(300).default(""),
  phone: z.string().trim().max(40).default(""),
  whatsapp: z.string().trim().max(40).default(""),
  email: z.string().trim().max(255).default(""),
  address: z.string().trim().max(255).default(""),
  twitter: z.string().trim().max(300).default(""),
  linkedin: z.string().trim().max(300).default(""),
  instagram: z.string().trim().max(300).default(""),
});

export const saveSettings = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d: unknown) => settingsSchema.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as any);
    const { error } = await (context as any).supabase
      .from("site_settings")
      .upsert({ id: true, ...data });
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
