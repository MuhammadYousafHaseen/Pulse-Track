import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site-config";

const PRIVATE_PATHS = [
  "/api/",
  "/auth/",
  "/dashboard",
  "/workouts",
  "/nutrition",
  "/goals",
  "/weight",
  "/admin-dashboard",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: "Mediapartners-Google",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
