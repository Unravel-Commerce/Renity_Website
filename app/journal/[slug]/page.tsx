import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../components/seo/JsonLd";
import DownloadCTA from "../../../components/sections/DownloadCTA";
import JoinWaitlistButton from "../../../components/sections/JoinWaitlistButton";
import Breadcrumb from "../../../components/ui/Breadcrumb";
import SectionWrapper from "../../../components/ui/SectionWrapper";
import { featurePath, getFeaturePage } from "../../../lib/features";
import {
  ARTICLES,
  articlePath,
  getArticle,
  latestArticles,
} from "../../../lib/journal";
import { pageMetadata } from "../../../lib/seo";
import { articleSchema, breadcrumbSchema } from "../../../lib/structured-data";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs in lib/journal.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.metaTitle,
    description: article.metaDescription,
    path: articlePath(article.slug),
  });
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  dateStyle: "long",
  timeZone: "UTC",
});

const listClasses =
  "mt-4 space-y-2 pl-5 text-base leading-relaxed text-renity-text/80 marker:text-renity-primary sm:text-lg";
const linkClasses =
  "font-medium text-renity-primary underline underline-offset-4 hover:brightness-75";

export default async function ArticlePage({ params }: ArticlePageProps) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const path = articlePath(article.slug);
  const feature = getFeaturePage(article.feature);
  const others = latestArticles(ARTICLES.length)
    .filter(({ slug }) => slug !== article.slug)
    .slice(0, 2);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Journal", path: "/journal" },
    { name: article.heading, path },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), articleSchema(article, path)]} />

      <SectionWrapper background="white">
        <article className="mx-auto max-w-3xl px-4 sm:px-0">
          <Breadcrumb items={trail} />
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-renity-text sm:text-4xl lg:text-5xl">
            {article.heading}
          </h1>
          <p className="mt-4 text-sm text-renity-text/70">
            Updated{" "}
            <time dateTime={article.updated}>
              {dateFormat.format(new Date(article.updated))}
            </time>
          </p>

          <p className="mt-8 rounded-2xl bg-renity-bg-light px-6 py-5 text-lg leading-relaxed text-renity-text">
            {article.answer}
          </p>

          {article.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-xl font-bold text-renity-text sm:text-2xl">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-renity-text/80 sm:text-lg">
                {section.body}
              </p>
              {section.steps && (
                <ol className={`list-decimal ${listClasses}`}>
                  {section.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              )}
              {section.points && (
                <ul className={`list-disc ${listClasses}`}>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {section.image && (
                <Image
                  {...section.image}
                  alt={section.image.alt}
                  sizes="280px"
                  className="mx-auto mt-8 h-auto w-[280px] rounded-3xl border border-renity-border shadow-md"
                />
              )}
              {section.aboutRenity && (
                <div className="mt-8 flex flex-col items-center gap-4 text-center">
                  <JoinWaitlistButton />
                  {feature && (
                    <Link
                      href={featurePath(feature.slug)}
                      className={linkClasses}
                    >
                      See how the {feature.name.toLowerCase()} works
                    </Link>
                  )}
                </div>
              )}
            </section>
          ))}

          {others.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-bold text-renity-text sm:text-2xl">
                More from the journal
              </h2>
              <ul className="mt-4 grid gap-3">
                {others.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={articlePath(other.slug)}
                      className="block rounded-2xl border border-renity-border bg-white px-5 py-4 text-sm font-semibold text-renity-text transition-colors hover:border-renity-primary hover:text-renity-primary"
                    >
                      {other.heading}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-14 border-t border-renity-border pt-6 text-sm text-renity-text/70">
            <h2 className="font-semibold text-renity-text">Sources</h2>
            <ul className="mt-2 space-y-1">
              {article.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} className="underline underline-offset-4 hover:text-renity-primary">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </SectionWrapper>

      <DownloadCTA />
    </>
  );
}
