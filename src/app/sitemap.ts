import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site-config";
import { GUIDE_ARTICLES } from "@/lib/guides-data";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/features", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guides", changeFrequency: "weekly", priority: 0.9 },
  { path: "/calculators", changeFrequency: "weekly", priority: 0.9 },
  { path: "/calculators/bmi", changeFrequency: "monthly", priority: 0.8 },
  { path: "/calculators/calories", changeFrequency: "monthly", priority: 0.8 },
  { path: "/calculators/one-rep-max", changeFrequency: "monthly", priority: 0.8 },
  { path: "/calculators/water-intake", changeFrequency: "monthly", priority: 0.8 },
  { path: "/methodology", changeFrequency: "monthly", priority: 0.7 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.4 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.4 },
  { path: "/cookie-policy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/disclaimer", changeFrequency: "yearly", priority: 0.4 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const defaultLastModified = new Date(siteConfig.lastUpdated);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified: defaultLastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const guideEntries: MetadataRoute.Sitemap = GUIDE_ARTICLES.map((article) => ({
    url: `${siteConfig.url}/guides/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...guideEntries];
}