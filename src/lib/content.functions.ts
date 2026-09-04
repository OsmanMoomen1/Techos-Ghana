import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export type ServiceRow = Database["public"]["Tables"]["services"]["Row"];
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type TestimonialRow = Database["public"]["Tables"]["testimonials"]["Row"];
export type SettingsRow = Database["public"]["Tables"]["site_settings"]["Row"];

export const getSiteSettings = createServerFn({ method: "GET" }).handler(async () => {
  const { createPublicClient } = await import("./supabase-public.server");
  const { data } = await createPublicClient()
    .from("site_settings")
    .select("*")
    .limit(1)
    .maybeSingle();
  return data ?? null;
});

export const getServices = createServerFn({ method: "GET" }).handler(async () => {
  const { createPublicClient } = await import("./supabase-public.server");
  const { data } = await createPublicClient()
    .from("services")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
});

export const getProducts = createServerFn({ method: "GET" }).handler(async () => {
  const { createPublicClient } = await import("./supabase-public.server");
  const { data } = await createPublicClient()
    .from("products")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
});

export const getTestimonials = createServerFn({ method: "GET" }).handler(async () => {
  const { createPublicClient } = await import("./supabase-public.server");
  const { data } = await createPublicClient()
    .from("testimonials")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
});

export const getHomeContent = createServerFn({ method: "GET" }).handler(async () => {
  const { createPublicClient } = await import("./supabase-public.server");
  const client = createPublicClient();
  const [services, testimonials] = await Promise.all([
    client.from("services").select("*").order("sort_order", { ascending: true }),
    client.from("testimonials").select("*").order("sort_order", { ascending: true }),
  ]);
  return { services: services.data ?? [], testimonials: testimonials.data ?? [] };
});

const messageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().max(30).optional().or(z.literal("")),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(10).max(2000),
});

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => messageSchema.parse(data))
  .handler(async ({ data }) => {
    const { createPublicClient } = await import("./supabase-public.server");
    const { error } = await createPublicClient().from("contact_messages").insert({
      name: data.name,
      email: data.email,
      phone: data.phone || null,
      subject: data.subject,
      message: data.message,
    });
    if (error) throw new Error("Could not send your message. Please try again.");
    return { ok: true as const };
  });
