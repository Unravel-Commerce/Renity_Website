"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

interface CardSliderProps {
  // Read out by screen readers, e.g. "Latest articles".
  label: string;
  intro: ReactNode;
  // Shown next to the arrows, e.g. a "See all" link.
  action: ReactNode;
  // The cards, each wrapped in <CardSlide>.
  children: ReactNode;
}

const ARROWS = [
  { direction: -1, label: "Previous", path: "M15 19l-7-7 7-7" },
  { direction: 1, label: "Next", path: "M9 5l7 7-7 7" },
] as const;

export default function CardSlider({
  label,
  intro,
  action,
  children,
}: CardSliderProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(true);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const update = () => {
      setAtStart(list.scrollLeft < 10);
      setAtEnd(list.scrollLeft > list.scrollWidth - list.clientWidth - 10);
    };
    // Also runs once right away, when observing starts.
    const observer = new ResizeObserver(update);
    observer.observe(list);
    list.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      list.removeEventListener("scroll", update);
    };
  }, []);

  // One card at a time; the snap points do the fine-tuning.
  const move = useCallback((direction: number) => {
    const list = listRef.current;
    const card = list?.firstElementChild;
    if (!list || !card) return;
    list.scrollBy({ left: direction * card.getBoundingClientRect().width });
  }, []);

  const fits = atStart && atEnd;

  return (
    <>
      <div className="flex flex-col gap-4 px-4 sm:px-0 md:flex-row md:items-end md:justify-between md:gap-8">
        <div>{intro}</div>
        <div className="flex shrink-0 items-center gap-6">
          {action}
          {!fits && (
            <div className="hidden gap-2 md:flex">
              {ARROWS.map((arrow) => (
                <button
                  key={arrow.label}
                  type="button"
                  onClick={() => move(arrow.direction)}
                  disabled={arrow.direction < 0 ? atStart : atEnd}
                  aria-label={arrow.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-renity-border bg-white text-renity-text transition-colors enabled:hover:border-renity-primary enabled:hover:text-renity-primary disabled:opacity-40"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                    <path d={arrow.path} />
                  </svg>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      <ul
        ref={listRef}
        aria-label={label}
        className="mt-8 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 scrollbar-none motion-safe:scroll-smooth sm:scroll-px-0 sm:gap-6 sm:px-0 md:mt-10"
      >
        {children}
      </ul>
    </>
  );
}

// One card on phones with the next one peeking in, two on tablets, three on desktop.
export function CardSlide({ children }: { children: ReactNode }) {
  return (
    <li className="w-[82%] shrink-0 snap-start sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-3rem)/3)]">
      {children}
    </li>
  );
}
