import type { MetadataRoute } from "next";

const BASE = "https://djaouad.is-a.dev";

/**
 * The site is a single page, so the sitemap has a single entry.
 *
 * The five content routes (work, pricing, benchmark, audit, contact) were
 * merged into `/` as anchored sections. Keeping them here would advertise URLs
 * that now return 404.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${BASE}/`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}