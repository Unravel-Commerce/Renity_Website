import Image from "next/image";
import Link from "next/link";
import { articlePath, type Article } from "../../lib/journal";

interface ArticleCardProps {
  article: Article;
  headingLevel: "h2" | "h3";
}

export default function ArticleCard({
  article,
  headingLevel: Heading,
}: ArticleCardProps) {
  return (
    <Link
      href={articlePath(article.slug)}
      className="group block overflow-hidden rounded-2xl border border-renity-border bg-white transition-colors hover:border-renity-primary sm:grid sm:grid-cols-[2fr_3fr]"
    >
      <div className="relative aspect-[16/9] sm:aspect-auto sm:min-h-52">
        <Image
          src={article.cover.src}
          alt={article.cover.alt}
          fill
          sizes="(min-width: 640px) 360px, 100vw"
          className="object-cover"
          style={{ objectPosition: article.cover.position }}
        />
      </div>
      <div className="px-6 py-6 sm:self-center">
        <Heading className="text-lg font-bold leading-snug text-renity-text group-hover:text-renity-primary sm:text-xl">
          {article.heading}
        </Heading>
        <p className="mt-2 text-base leading-relaxed text-renity-text/70">
          {article.metaDescription}
        </p>
      </div>
    </Link>
  );
}
