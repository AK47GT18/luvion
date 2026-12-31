import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/about", priority: 0.85 },
    { path: "/services", priority: 0.9 },
    { path: "/motorcycle", priority: 0.95 },
    { path: "/kabaza-management", priority: 0.9 },
    { path: "/book-a-ride", priority: 0.9 },
    { path: "/contact", priority: 0.85 },
    { path: "/privacy", priority: 0.3 },
    { path: "/terms", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route.priority,
  }));
}
