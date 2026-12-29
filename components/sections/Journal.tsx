import Link from "next/link";
import ArticleCard from "../ui/ArticleCard";
import SectionWrapper from "../ui/SectionWrapper";
import { latestArticles } from "../../lib/journal";

export default function Journal() {
  return (
    <SectionWrapper id="journal" background="light">
      <div className="grid gap-8 px-4 sm:px-0 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-12 xl:gap-16">
        <div>
          <span className="inline-flex items-center rounded-full bg-renity-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-renity-primary">
            Journal
          </span>
          <h2 className="mt-4 text-2xl font-bold leading-tight text-renity-text sm:text-3xl md:text-4xl">
            Making everyday dinners easier
          </h2>
          <p className="mt-3 max-w-md text-base text-renity-text-secondary">
            Practical help with planning, shopping and cooking for the people
            you live with.
          </p>
          <Link
            href="/journal"
            className="mt-4 inline-block text-sm font-semibold text-renity-primary transition-colors hover:text-renity-text"
          >
            Read the journal
          </Link>
        </div>
        <ul className="grid gap-4">
          {latestArticles(3).map((article) => (
            <li key={article.slug}>
              <ArticleCard article={article} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </div>
    </SectionWrapper>
  );
}
