import type { MetadataRoute } from "next";
import { getArticles, getServices } from "@/lib/queries";
import { SITE_URL } from "@/lib/utils";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, articles] = await Promise.all([getServices(), getArticles()]);
  const fixed = ["", "/about", "/services", "/departments", "/team", "/health-insights", "/contact"];
  return [
    ...fixed.map((p) => ({ url: SITE_URL + p })),
    ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}` })),
    ...articles.map((a) => ({ url: `${SITE_URL}/health-insights/${a.slug}` })),
  ];
}
