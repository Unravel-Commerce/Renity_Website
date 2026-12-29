import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../../components/seo/JsonLd";
import DownloadCTA from "../../../components/sections/DownloadCTA";
import JoinWaitlistButton from "../../../components/sections/JoinWaitlistButton";
import Accordion from "../../../components/ui/Accordion";
import Breadcrumb from "../../../components/ui/Breadcrumb";
import SectionWrapper from "../../../components/ui/SectionWrapper";
import {
  FEATURE_PAGES,
  featurePath,
  getFeaturePage,
} from "../../../lib/features";
import { articlePath, articlesForFeature } from "../../../lib/journal";
import { pageMetadata } from "../../../lib/seo";
import { breadcrumbSchema, faqSchema } from "../../../lib/structured-data";

interface FeaturePageProps {
  params: Promise<{ slug: string }>;
}

// Only the slugs in lib/features.ts exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURE_PAGES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: FeaturePageProps): Promise<Metadata> {
  const page = getFeaturePage((await params).slug);
  if (!page) return {};
  return pageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: featurePath(page.slug),
  });
}

export default async function FeatureDetailPage({ params }: FeaturePageProps) {
  const page = getFeaturePage((await params).slug);
  if (!page) notFound();

  const related = page.related
    .map(getFeaturePage)
    .filter((item) => item !== undefined);
  const articles = articlesForFeature(page.slug);
  const trail = [
    { name: "Home", path: "/" },
    { name: page.name, path: featurePath(page.slug) },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          faqSchema(page.faq),
        ]}
      />

      <SectionWrapper background="light">
        <div className="px-4 sm:px-0">
          <Breadcrumb items={trail} />

          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h1 className="text-3xl font-bold leading-tight tracking-tight text-renity-text sm:text-4xl lg:text-5xl">
                {page.heading}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-renity-text/70 sm:text-lg">
                {page.intro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <JoinWaitlistButton />
                <span className="text-sm text-renity-text/70">
                  Coming soon to iPhone and Android
                </span>
              </div>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-md">
              <Image
                src={page.imageSrc}
                alt={page.imageAlt}
                fill
                loading="eager"
                fetchPriority="high"
                className="object-cover"
                style={
                  page.imagePosition
                    ? { objectPosition: page.imagePosition }
                    : undefined
                }
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper background="white">
        <div className="grid gap-x-16 gap-y-12 px-4 sm:px-0 lg:grid-cols-2">
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-xl font-bold text-renity-text sm:text-2xl">
                {section.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-renity-text/70">
                {section.body}
              </p>
              {section.points && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-renity-text/70 marker:text-renity-primary">
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper background="light">
        <div className="mx-auto max-w-3xl px-4 sm:px-0">
          <h2 className="mb-8 text-2xl font-bold text-renity-text sm:text-3xl">
            Common questions
          </h2>
          <Accordion items={page.faq} />

          {articles.length > 0 && (
            <>
              <h2 className="mb-4 mt-16 text-xl font-bold text-renity-text sm:text-2xl">
                From the journal
              </h2>
              <ul className="grid gap-3">
                {articles.map((article) => (
                  <li key={article.slug}>
                    <Link
                      href={articlePath(article.slug)}
                      className="block rounded-2xl border border-renity-border bg-white px-5 py-4 text-sm font-semibold text-renity-text transition-colors hover:border-renity-primary hover:text-renity-primary"
                    >
                      {article.heading}
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          )}

          <h2 className="mb-4 mt-16 text-xl font-bold text-renity-text sm:text-2xl">
            More from Renity
          </h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <Link
                  href={featurePath(item.slug)}
                  className="block h-full rounded-2xl border border-renity-border bg-white px-5 py-4 text-sm font-semibold text-renity-text transition-colors hover:border-renity-primary hover:text-renity-primary"
                >
                  {item.name}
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
