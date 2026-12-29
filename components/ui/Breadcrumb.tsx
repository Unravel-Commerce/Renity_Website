import Link from "next/link";

interface BreadcrumbProps {
  // The last item is the current page.
  items: readonly { name: string; path: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm">
      <ol className="flex items-center gap-2 text-renity-text/70">
        {items.map((item, i) =>
          i === items.length - 1 ? (
            <li key={item.path} aria-current="page" className="min-w-0 truncate">
              {item.name}
            </li>
          ) : (
            <li key={item.path} className="flex items-center gap-2">
              <Link href={item.path} className="hover:text-renity-primary">
                {item.name}
              </Link>
              <span aria-hidden="true">/</span>
            </li>
          )
        )}
      </ol>
    </nav>
  );
}
