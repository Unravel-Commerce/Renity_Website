import Image from "next/image";
import Link from "next/link";
import { articlePath, type Article } from "../../lib/journal";

interface ArticleCardProps {
  article: Article;
  headingLevel: "h2" | "h3";
  // "row" puts the photo beside the text from tablet size up.
  layout: "row" | "column";
}

const LAYOUTS = {
  row: {
    card: "block sm:grid sm:grid-cols-[2fr_3fr]",
    photo: "aspect-[16/9] sm:aspect-auto sm:min-h-52",
    text: "sm:self-center",
  },
  column: {
    card: "flex h-full flex-col",
    photo: "aspect-[3/2]",
    text: "",
  },
} as const;

export default function ArticleCard({
  article,
  headingLevel: Heading,
  layout,
}: ArticleCardProps) {
  const classes = LAYOUTS[layout];

  return (
    <Link
      href={articlePath(article.slug)}
      className={`group overflow-hidden rounded-2xl border border-renity-border bg-white transition-colors hover:border-renity-primary ${classes.card}`}
    >
      <div className={`relative overflow-hidden ${classes.photo}`}>
        <Image
          src={article.cover.src}
          alt={article.cover.alt}
          fill
          sizes="(min-width: 1024px) 460px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
          style={{ objectPosition: article.cover.position }}
        />
      </div>
      <div className={`px-6 py-6 ${classes.text}`}>
        <Heading className="text-lg font-bold leading-snug text-renity-text group-hover:text-renity-primary sm:text-xl">
          {article.heading}
        </Heading>
        <p className="mt-2 text-base leading-relaxed text-renity-text/70">
          {article.summary}
        </p>
      </div>
    </Link>
  );
}
