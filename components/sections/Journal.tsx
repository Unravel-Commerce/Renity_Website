import Link from "next/link";
import ArticleCard from "../ui/ArticleCard";
import CardSlider, { CardSlide } from "../ui/CardSlider";
import SectionWrapper from "../ui/SectionWrapper";
import { latestArticles } from "../../lib/journal";

// Older articles are on /journal.
const MAX_ARTICLES = 6;

export default function Journal() {
  return (
    <SectionWrapper id="journal" background="white">
      <CardSlider
        label="Latest articles"
        intro={
          <>
            <span className="inline-flex items-center rounded-full bg-renity-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-renity-primary">
              Journal
            </span>
            <h2 className="mt-4 text-2xl font-bold leading-tight text-renity-text sm:text-3xl md:text-4xl">
              Making everyday dinners easier
            </h2>
            <p className="mt-3 max-w-2xl text-base text-renity-text-secondary">
              Practical help with planning, shopping and cooking for the people
              you live with.
            </p>
          </>
        }
        action={
          <Link
            href="/journal"
            className="text-sm font-semibold text-renity-primary transition-colors hover:text-renity-text"
          >
            See all articles
          </Link>
        }
      >
        {latestArticles(MAX_ARTICLES).map((article) => (
          <CardSlide key={article.slug}>
            <ArticleCard article={article} headingLevel="h3" layout="column" />
          </CardSlide>
        ))}
      </CardSlider>
    </SectionWrapper>
  );
}
