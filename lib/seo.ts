import type { Metadata } from "next";

// Central SEO/site facts. Swap SITE_URL when the production domain changes.
export const SITE_URL = "https://renityapp.com";
export const SITE_NAME = "Renity";

export const SITE_TITLE = "Renity — Shared Meal Planner & Recipe App for Families";
export const SITE_DESCRIPTION =
  "Plan the week's meals together, save recipes from any link or photo, and share one shopping list with your household. Coming soon to iPhone and Android.";

export const SITE_TAGLINE =
  "The shared app for saving recipes and planning meals with your household.";

export const ORG = {
  name: "Unravel AS",
  legalName: "Unravel AS",
  orgNumber: "934 054 423",
  city: "Moss",
  country: "Norway",
  email: "renity@unravelcommerce.com",
} as const;

// Brand colors (kept in sync with app/globals.css)
export const BRAND = {
  primary: "#8F7872",
  background: "#f3f2ed",
  text: "#1C1C1E",
  textSecondary: "#8E8E93",
} as const;

// Resolve a path to an absolute URL against SITE_URL.
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  // Use the title as is, without the " — Renity" suffix.
  absoluteTitle?: boolean;
}

// Complete metadata for one page. Next.js replaces nested objects such as
// openGraph instead of merging them, so each page needs the full set.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const image = { width: 1200, height: 630, alt: SITE_TITLE };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
      url: path,
      siteName: SITE_NAME,
      images: [{ url: "/opengraph-image", ...image }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: "/twitter-image", ...image }],
    },
  };
}
