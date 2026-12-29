export interface ArticleSection {
  heading: string;
  body: string;
  // Numbered list, for things done in order.
  steps?: readonly string[];
  // Bulleted list.
  points?: readonly string[];
  image?: { src: string; alt: string; width: number; height: number };
  // The section that presents Renity: adds the waitlist button and feature link.
  aboutRenity?: boolean;
}

export interface Article {
  slug: string;
  // <title> and meta description: what searchers see on Google.
  metaTitle: string;
  metaDescription: string;
  heading: string;
  // The answer itself, in two or three sentences.
  answer: string;
  // Photo on the cards on the front page and the journal page.
  cover: { src: string; alt: string; position?: string };
  sections: readonly ArticleSection[];
  // Pages that back up the facts.
  sources: readonly { label: string; href: string }[];
  // Slug in lib/features.ts. The feature page links back to the article.
  feature: string;
  published: string;
  // Real date of the last content change (used by the sitemap).
  updated: string;
}

// One article per question. It must help people who never install Renity.
export const ARTICLES: readonly Article[] = [
  {
    slug: "share-grocery-list-iphone-android",
    metaTitle: "How to Share a Grocery List Between iPhone and Android",
    metaDescription:
      "One of you has an iPhone and the other has Android? Here's how to share one grocery list with Google Keep, why Apple Reminders is harder, and what to do in the store.",
    heading: "How to share a grocery list between iPhone and Android",
    answer:
      "Use an app that exists on both phones. For a plain list, Google Keep is enough: make a list, add the other person as a collaborator, and you both edit the same note. If you'd rather have the list made from the dinners you plan, that's what Renity is for. You can join the waitlist for iPhone and Android.",
    cover: {
      src: "/assets/feature_shopping.jpg",
      alt: "Person grocery shopping with a list on their phone",
      position: "50% 20%",
    },
    sections: [
      {
        heading: "Share a list with Google Keep",
        body: "You each need the Google Keep app and a Google Account. Only one of you has to do this:",
        steps: [
          "Open Google Keep, make a new list and call it something like “Groceries”",
          "Open the action menu in the note and choose Collaborators (Collaborator on Android)",
          "Type the other person's email address and choose it",
          "Tap Done on iPhone, or Save on Android",
          "Ask the other person to open Keep and check that the list is there",
        ],
      },
      {
        heading: "The alternative: a list that comes from your dinners",
        body: "A notes app shares the list, but you still have to work out what goes on it. Renity is a meal planner for the whole household with the shopping list built in, made for both iPhone and Android. Join the waitlist, and we'll let you know when you can download it.",
        points: [
          "Plan the week's dinners, and Renity makes the list from the recipes",
          "Ingredients that appear in several recipes are added together",
          "Items are sorted by category, so you don't walk back and forth in the store",
          "Everyone in the household shares the list and sees what's checked off",
        ],
        image: {
          src: "/assets/journal/renity-shopping-list.jpg",
          alt: "A shopping list in Renity, sorted by category, with two items checked off",
          width: 886,
          height: 1580,
        },
        aboutRenity: true,
      },
      {
        heading: "Know who owns the list in Keep",
        body: "Everyone you add can edit the list. But if the person who made it deletes it, it disappears for everybody. Keep one list and clear it after each trip, instead of making a new one every week.",
      },
      {
        heading: "Why Apple Reminders is harder",
        body: "Reminders works well when everyone has an iPhone, but there's no Reminders app for Android. A person with Android would need an Apple Account and would have to open the list in a browser at iCloud.com. Apple also says that some shared lists might not show up there. That's not something you want to find out in the dairy aisle.",
      },
      {
        heading: "Make the list work in the store",
        body: "Most trouble with a shared list has nothing to do with the phones. A few habits help:",
        points: [
          "Add things the moment you run out, not right before you leave",
          "Write the amount, so nobody has to call and ask",
          "Group things the way your store is laid out, with vegetables first and frozen food last",
          "Check items off as you go, especially if two of you are in the store",
          "Agree on who's shopping, so you don't both come home with milk",
        ],
      },
    ],
    sources: [
      {
        label: "Google Keep Help: Share notes, lists & drawings",
        href: "https://support.google.com/keep/answer/6101196",
      },
      {
        label: "Apple Support: Share a reminder list on iCloud.com",
        href: "https://support.apple.com/guide/icloud/share-a-reminder-list-mm4bb3fa6e/icloud",
      },
    ],
    feature: "shared-shopping-list",
    published: "2026-12-29",
    updated: "2026-12-29",
  },
];

export function articlePath(slug: string): string {
  return `/journal/${slug}`;
}

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

// Newest first.
export function latestArticles(count: number): readonly Article[] {
  return [...ARTICLES]
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, count);
}

export function articlesForFeature(featureSlug: string): readonly Article[] {
  return ARTICLES.filter((article) => article.feature === featureSlug);
}
