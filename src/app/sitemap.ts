import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.advaithakitchen.com").replace(/\/$/, "");

  const routes = [
    { path: "", changefreq: "monthly" as const, priority: 1.0 },
    { path: "/menu", changefreq: "weekly" as const, priority: 0.9 },
    { path: "/signature-dishes", changefreq: "monthly" as const, priority: 0.8 },
    { path: "/about", changefreq: "monthly" as const, priority: 0.7 },
    { path: "/contact", changefreq: "monthly" as const, priority: 0.7 },
    { path: "/reservations", changefreq: "monthly" as const, priority: 0.6 },
    { path: "/reviews", changefreq: "monthly" as const, priority: 0.6 },
    { path: "/catering", changefreq: "monthly" as const, priority: 0.6 },
    { path: "/gallery", changefreq: "monthly" as const, priority: 0.5 },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date("2026-06-02"),
    changeFrequency: route.changefreq,
    priority: route.priority,
  }));
}
