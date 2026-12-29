import type { Metadata } from "next";
import JsonLd from "../../components/seo/JsonLd";
import DownloadCTA from "../../components/sections/DownloadCTA";
import ArticleCard from "../../components/ui/ArticleCard";
import Breadcrumb from "../../components/ui/Breadcrumb";
import SectionWrapper from "../../components/ui/SectionWrapper";
import { ARTICLES, latestArticles } from "../../lib/journal";
import { pageMetadata } from "../../lib/seo";
import { breadcrumbSchema } from "../../lib/structured-data";

export const metadata: Metadata = pageMetadata({
  title: "Journal: Meal Planning, Recipes and Shopping Lists",
  description:
    "Practical help with planning dinners, saving recipes and sharing the grocery list with the people you live with.",
  path: "/journal",
});

const TRAIL = [
  { name: "Home", path: "/" },
  { name: "Journal", path: "/journal" },
];

export default function JournalPage() {
  return (
    <>
      <JsonLd data={breadcrumbSchema(TRAIL)} />
      <SectionWrapper background="light" className="flex-1">
        <div className="mx-auto max-w-3xl px-4 sm:px-0">
          <Breadcrumb items={TRAIL} />
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-renity-text sm:text-4xl">
            Journal
          </h1>
          <p className="mt-5 text-base leading-relaxed text-renity-text/70 sm:text-lg">
            Practical help with dinner, recipes and shopping for the people you
            live with. You don&rsquo;t need Renity to use it.
          </p>
          <ul className="mt-10 grid gap-4">
            {latestArticles(ARTICLES.length).map((article) => (
              <li key={article.slug}>
                <ArticleCard article={article} headingLevel="h2" layout="row" />
              </li>
            ))}
          </ul>
        </div>
      </SectionWrapper>
      <DownloadCTA />
    </>
  );
}
