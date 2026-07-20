import type { MetadataRoute } from "next";
import { services } from "@/content/services";
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.haustechnik-rhein-ahr.de";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/kontakt",
    "/impressum",
    "/datenschutz",
    ...services.map(({ slug }) => `/leistungen/${slug}`),
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
