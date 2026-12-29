import Image from "next/image";

const SCREENS = {
  plan: {
    src: "/assets/journal/app-week-plan.jpg",
    alt: "The week planner in Renity, with dinners planned for each day",
  },
  list: {
    src: "/assets/journal/app-shopping-list.jpg",
    alt: "A shopping list in Renity, sorted by category, with amounts and two items checked off",
  },
} as const;

export type AppScreen = keyof typeof SCREENS;

interface AppScreensProps {
  // The screen in front. It's the only one fully visible on a phone.
  first: AppScreen;
}

// Two phones with real screens from the app, cropped at the bottom.
export default function AppScreens({ first }: AppScreensProps) {
  const order: AppScreen[] = first === "plan" ? ["plan", "list"] : ["list", "plan"];

  return (
    <div className="flex aspect-[4/5] gap-5 overflow-hidden rounded-3xl bg-renity-bg pl-[9%] pt-[9%] sm:aspect-[16/10] sm:justify-center sm:gap-10 sm:pl-0 sm:pt-12">
      {order.map((screen, i) => (
        <div
          key={screen}
          className={`h-fit w-[64%] shrink-0 overflow-hidden rounded-[2rem] border-[5px] border-renity-dark bg-renity-dark shadow-lg sm:w-[36%] sm:rounded-[2.5rem] sm:border-[6px] ${i === 1 ? "mt-12 sm:mt-16" : ""}`}
        >
          <Image
            src={SCREENS[screen].src}
            alt={SCREENS[screen].alt}
            width={720}
            height={1564}
            sizes="(min-width: 768px) 276px, 64vw"
            className="h-auto w-full rounded-[1.7rem] sm:rounded-[2.1rem]"
          />
        </div>
      ))}
    </div>
  );
}
