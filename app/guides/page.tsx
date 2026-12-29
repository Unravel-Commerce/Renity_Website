import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "../../components/seo/JsonLd";
import DownloadCTA from "../../components/sections/DownloadCTA";
import Breadcrumb from "../../components/ui/Breadcrumb";
import SectionWrapper from "../../components/ui/SectionWrapper";
import { GUIDES, guidePath } from "../../lib/guides";
import { pageMetadata } from "../../lib/seo";
import { breadcrumbSchema } from "../../lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Guides to Meal Planning, Recipes and Shopping Lists",
  description:
    "Practical guides to planning dinners, saving recipes and sharing the grocery list with the people you live with.",
  path: "/guides",
});

const TRAIL = [
  { name: "Home", path: "/" },
  { name: "Guides", path: "/guides" },
];

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(TRAIL)} />
      <SectionWrapper background="light" className="flex-1">
        <div className="mx-auto max-w-3xl px-4 sm:px-0">
          <Breadcrumb items={TRAIL} />
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-renity-text sm:text-4xl">
            Guides
          </h1>
          <p className="mt-5 text-base leading-relaxed text-renity-text/70 sm:text-lg">
            Practical help with dinner, recipes and shopping for the people you
            live with. You don&rsquo;t need Renity to use them.
          </p>
          <ul className="mt-10 grid gap-4">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={guidePath(guide.slug)}
                  className="group block rounded-2xl border border-renity-border bg-white px-6 py-5 transition-colors hover:border-renity-primary"
                >
                  <h2 className="text-lg font-bold text-renity-text group-hover:text-renity-primary">
                    {guide.heading}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-renity-text/70">
                    {guide.metaDescription}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>
      <DownloadCTA />
    </>
  );
}
