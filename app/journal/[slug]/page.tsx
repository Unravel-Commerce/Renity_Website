import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../components/seo/JsonLd";
import DownloadCTA from "../../../components/sections/DownloadCTA";
import JoinWaitlistButton from "../../../components/sections/JoinWaitlistButton";
import ArticleCard from "../../../components/ui/ArticleCard";
import Breadcrumb from "../../../components/ui/Breadcrumb";
import SectionWrapper from "../../../components/ui/SectionWrapper";
import { featurePath, getFeaturePage } from "../../../lib/features";
import {
  type ArticleSection,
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

const linkClasses =
  "font-medium text-renity-primary underline underline-offset-4 hover:brightness-75";

const textClasses =
  "text-base leading-relaxed text-renity-text/80 sm:text-lg";
const listClasses = `mt-4 space-y-2 ${textClasses}`;

function SectionText({ section }: { section: ArticleSection }) {
  return (
    <>
      <h2 className="text-xl font-bold text-renity-text sm:text-2xl">
        {section.heading}
      </h2>
      <p className={`mt-3 ${textClasses}`}>{section.body}</p>
      {section.steps && (
        <ol className={`list-decimal pl-6 ${listClasses}`}>
          {section.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      )}
      {section.points && (
        <ul className={`list-disc pl-6 ${listClasses}`}>
          {section.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      )}
      {section.labeled && (
        <ul className={listClasses}>
          {section.labeled.map(({ label, text }) => (
            <li key={label}>
              <strong className="font-semibold text-renity-text">
                {label}
                {label.endsWith("?") ? "" : ":"}
              </strong>{" "}
              {text}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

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

          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-3xl">
            <Image
              src={article.cover.src}
              alt={article.cover.alt}
              fill
              preload
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
              style={{ objectPosition: article.cover.position }}
            />
          </div>

          <p className={`mt-8 ${textClasses}`}>
            {article.answer}
          </p>

          {article.sections.map((section) =>
            section.aboutRenity ? (
              <section
                key={section.heading}
                className="mt-12 grid items-center gap-8 md:grid-cols-[1fr_220px] md:gap-12"
              >
                <div>
                  <SectionText section={section} />
                  <div className="mt-8 flex flex-col items-start gap-4">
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
                </div>
                {section.image && (
                  <Image
                    {...section.image}
                    alt={section.image.alt}
                    sizes="220px"
                    className="mx-auto h-auto w-[220px] rounded-3xl border border-renity-border shadow-md"
                  />
                )}
              </section>
            ) : (
              <section key={section.heading} className="mt-12">
                {section.photo && (
                  <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-3xl">
                    <Image
                      src={section.photo.src}
                      alt={section.photo.alt}
                      fill
                      sizes="(min-width: 768px) 768px, 100vw"
                      className="object-cover"
                      style={{ objectPosition: section.photo.position }}
                    />
                  </div>
                )}
                <SectionText section={section} />
              </section>
            ),
          )}

          {others.length > 0 && (
            <section className="mt-14">
              <h2 className="text-xl font-bold text-renity-text sm:text-2xl">
                More from the journal
              </h2>
              <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                {others.map((other) => (
                  <li key={other.slug}>
                    <ArticleCard
                      article={other}
                      headingLevel="h3"
                      layout="column"
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {article.sources.length > 0 && (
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
          )}
        </article>
      </SectionWrapper>

      <DownloadCTA />
    </>
  );
}
