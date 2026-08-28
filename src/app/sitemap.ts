import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { serviceDetails } from "@/lib/service-details";
import { guides } from "@/lib/guides";

const lastModified = new Date("2026-01-15T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: site.url, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/sales`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/services`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/mot`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/bodywork`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/repairs`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/about`, lastModified, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/reviews`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${site.url}/contact`, lastModified, changeFrequency: "yearly", priority: 0.9 },
    { url: `${site.url}/guides`, lastModified, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site.url}/privacy`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = serviceDetails.map((service) => ({
    url: `${site.url}/services/${service.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const guideRoutes: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${site.url}/guides/${guide.slug}`,
    lastModified: new Date(guide.dateModified),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...guideRoutes];
}
