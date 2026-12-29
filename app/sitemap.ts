import type { MetadataRoute } from "next";
import { FEATURE_PAGES, featurePath } from "../lib/features";
import { ARTICLES, articlePath } from "../lib/journal";
import { absoluteUrl } from "../lib/seo";

// Real dates of the last content change. Update them when a page changes:
// search engines ignore lastmod once it stops matching reality.
const PAGES = [
  { path: "/", updated: "2026-12-29" },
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

  const articles = ARTICLES.map(({ slug, updated }) => ({
    path: articlePath(slug),
    updated,
  }));
  // The list page changes when a article does.
  const latest = articles.map(({ updated }) => updated).sort().at(-1);
  const journalPage = latest ? [{ path: "/journal", updated: latest }] : [];

  return [...PAGES, ...features, ...journalPage, ...articles].map(({ path, updated }) => ({
    url: absoluteUrl(path),
    lastModified: updated,
  }));
}
