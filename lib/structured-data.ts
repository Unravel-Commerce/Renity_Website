import { SITE_URL, SITE_NAME, SITE_DESCRIPTION, ORG, absoluteUrl } from "./seo";
import { type FaqItem } from "./faq";
import { type Article } from "./journal";

const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const APP_ID = `${SITE_URL}/#app`;

export function organizationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: ORG.name,
    legalName: ORG.legalName,
    url: SITE_URL,
    logo: absoluteUrl("/Renity_Logo_Primery_BGC.png"),
    email: ORG.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: ORG.city,
      addressCountry: "NO",
    },
    contactPoint: {
      "@type": "ContactPoint",
      email: ORG.email,
      contactType: "customer support",
    },
  };
}

export function websiteSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function softwareApplicationSchema(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    "@id": APP_ID,
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, Android",
    publisher: { "@id": ORG_ID },
    featureList: [
      "Shared recipe collection",
      "Recipe import from web links and photos",
      "Shared weekly meal planner",
      "AI-assisted step-by-step cook mode",
      "Shopping lists made from the meal plan",
      "Voice control for recipes and shopping lists",
      "Real-time household sync",
    ],
  };
}

export function breadcrumbSchema(
  items: readonly { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleSchema(
  article: Article,
  path: string
): Record<string, unknown> {
  const image = article.sections.find((section) => section.image)?.image;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.heading,
    description: article.metaDescription,
    mainEntityOfPage: absoluteUrl(path),
    datePublished: article.published,
    dateModified: article.updated,
    inLanguage: "en",
    ...(image && { image: absoluteUrl(image.src) }),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}

export function faqSchema(items: readonly FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
