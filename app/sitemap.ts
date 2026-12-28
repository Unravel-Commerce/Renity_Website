import type { MetadataRoute } from "next";
import { FEATURE_PAGES, featurePath } from "../lib/features";
import { absoluteUrl } from "../lib/seo";

// Real dates of the last content change. Update them when a page changes:
// search engines ignore lastmod once it stops matching reality.
const PAGES = [
  { path: "/", updated: "2026-12-28" },
  { path: "/contact", updated: "2026-05-30" },
  { path: "/delete-account", updated: "2026-12-27" },
  { path: "/privacy", updated: "2026-12-27" },
  { path: "/terms", updated: "2026-09-23" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const features = FEATURE_PAGES.map(({ slug, updated }) => ({
    path: featurePath(slug),
    updated,
  }));

  return [...PAGES, ...features].map(({ path, updated }) => ({
    url: absoluteUrl(path),
    lastModified: updated,
  }));
}
