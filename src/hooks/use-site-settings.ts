import { useQuery } from "@tanstack/react-query";
import { getSiteSettings } from "@/lib/content.functions";
import { company } from "@/lib/data";

/** Live contact/social details from the dashboard, falling back to built-in defaults. */
export function useSiteSettings() {
  const { data } = useQuery({
    queryKey: ["site-settings"],
    queryFn: () => getSiteSettings(),
    staleTime: 60_000,
  });

  const whatsapp = data?.whatsapp || company.whatsapp;
  return {
    ...company,
    name: data?.name || company.name,
    tagline: data?.tagline || company.tagline,
    phone: data?.phone || company.phone,
    email: data?.email || company.email,
    address: data?.address || company.address,
    whatsapp,
    whatsappLink: `https://wa.me/${whatsapp.replace(/[^0-9]/g, "").replace(/^0/, "233")}`,
    social: {
      ...company.social,
      twitter: data?.twitter || company.social.twitter,
      linkedin: data?.linkedin || company.social.linkedin,
      instagram: data?.instagram || company.social.instagram,
    },
  };
}
