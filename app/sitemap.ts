import type { MetadataRoute } from "next";
import { FEATURE_PAGES, featurePath } from "../lib/features";
import { GUIDES, guidePath } from "../lib/guides";
import { absoluteUrl } from "../lib/seo";

// Real dates of the last content change. Update them when a page changes:
// search engines ignore lastmod once it stops matching reality.
const PAGES = [
  { path: "/", updated: "2026-12-28" },
  { path: "/contact", updated: "2026-05-30" },
  { path: "/delete-account", updated: "2026-12-27" },
  { path: "/privacy", updated: "2026-12-29" },
  { path: "/terms", updated: "2026-09-23" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const features = FEATURE_PAGES.map(({ slug, updated }) => ({
    path: featurePath(slug),
    updated,
  }));

  const guides = GUIDES.map(({ slug, updated }) => ({
    path: guidePath(slug),
    updated,
  }));
  // The list page changes when a guide does.
  const latest = guides.map(({ updated }) => updated).sort().at(-1);
  const guideList = latest ? [{ path: "/guides", updated: latest }] : [];

  return [...PAGES, ...features, ...guideList, ...guides].map(({ path, updated }) => ({
    url: absoluteUrl(path),
    lastModified: updated,
  }));
}
