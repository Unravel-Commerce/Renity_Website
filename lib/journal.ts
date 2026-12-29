export interface ArticleSection {
  heading: string;
  body: string;
  // Wide photo above the heading.
  photo?: { src: string; alt: string; position?: string };
  // Numbered list, for things done in order.
  steps?: readonly string[];
  // Bulleted list.
  points?: readonly string[];
  // List with a bold label on each line, such as the days of a week.
  labeled?: readonly { label: string; text: string }[];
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
  // One short sentence for the cards on the front page and the journal page.
  summary: string;
  // The answer itself, in two or three sentences.
  answer: string;
  // Photo at the top of the article and on the cards that link to it.
  cover: { src: string; alt: string; position?: string };
  sections: readonly ArticleSection[];
  // Pages that back up the facts. Empty when the article states none.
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
    slug: "decide-what-to-eat-for-dinner",
    metaTitle: "How to Decide What to Eat for Dinner",
    metaDescription:
      "Stuck on what's for dinner? Three questions that settle it tonight, a fair way to choose when nobody agrees, and how to stop deciding every single day.",
    heading: "How to decide what to eat for dinner",
    summary:
      "Three questions that settle tonight's dinner, and a way to stop deciding every day.",
    answer:
      "Don't start with what you feel like. Start with how much time you have, then what needs to be eaten soon, and choose between the few dinners that are left. To avoid the question tomorrow, decide several dinners at once with the people you live with. Renity is made for that, and you can join the waitlist for iPhone and Android.",
    cover: {
      src: "/assets/feature_plan.png",
      alt: "Couple choosing the week's dinners at a kitchen table",
    },
    sections: [
      {
        heading: "Settle tonight's dinner with three questions",
        body: "“What do you feel like?” is hard to answer, because it could be anything. These questions are easier, and each one rules something out:",
        steps: [
          "How long until you need to eat? If it's 45 minutes, anything that needs an hour in the oven is out",
          "What in the fridge won't last much longer? Build dinner around that",
          "Who's eating? Leave out what one of them won't touch, and save the big pot for a day when everyone's home",
        ],
      },
      {
        heading: "Or decide once, for the whole week",
        body: "The tiring part is getting the same question every day, often alone. Renity is a meal planner that the whole household shares, made for both iPhone and Android. Join the waitlist, and we'll let you know when you can download it.",
        points: [
          "Say what you have at home and what you'd like, such as “something quick”, and Renity suggests a few recipes",
          "Put the dinners you choose in a week plan that everyone sees and can change",
          "Choose who's cooking, and they get a notification",
          "The shopping list is made from the dinners in the plan",
        ],
        image: {
          src: "/assets/journal/renity-week-plan.jpg",
          alt: "The week planner in Renity, with dinners planned for each day",
          width: 1080,
          height: 1925,
        },
        aboutRenity: true,
      },
      {
        heading: "An example: it's 5:30, and everyone leaves in an hour",
        photo: {
          src: "/assets/journal/pasta-with-greens.jpg",
          alt: "A bowl of pasta with cheese and leafy greens",
        },
        body: "You have eggs, pasta, some cheese, chicken in the freezer and half a bag of spinach that's starting to wilt. Ask the three questions, and there's one dinner left:",
        labeled: [
          { label: "How long?", text: "An hour, including eating. The frozen chicken is out." },
          { label: "What won't last?", text: "The spinach. It goes in tonight." },
          { label: "Who's eating?", text: "Four people, and one doesn't like eggs. No omelet." },
          { label: "Dinner", text: "Pasta with spinach and cheese." },
        ],
      },
      {
        heading: "When nobody agrees",
        body: "“I don't mind” isn't something you can cook. So make the choice smaller, and share it:",
        points: [
          "Try five, three, one: one person names five dinners you could make tonight, the other keeps three, and the first person picks one of those",
          "Give each person a day when they decide. The others can suggest, but not veto",
          "With young kids, an adult picks two dinners and a child chooses between them",
        ],
      },
      {
        heading: "Write down the dinners you already like",
        body: "It's hard to remember what you like when you're hungry. Make the list once, on a calm day, and choose from it when you're not:",
        steps: [
          "Each person writes down three dinners they'd happily eat again",
          "Put them in one list, sorted by time: under 30 minutes, about an hour, and longer",
          "Mark the ones you can make from the pantry and freezer alone. Those are for days when nobody has shopped",
          "When someone gets tired of a dinner, they suggest the one that replaces it",
        ],
      },
      {
        heading: "When you're too tired to choose",
        photo: {
          src: "/assets/journal/open-fridge.jpg",
          alt: "Person taking food out of an open fridge",
        },
        body: "Agree on one dinner that's always the answer when nobody has the energy, such as eggs on toast or a frozen pizza. Whoever does the shopping makes sure you always have it at home. Then you've already decided, and nobody has to feel bad about it.",
      },
    ],
    sources: [],
    feature: "shared-meal-planner",
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "cut-grocery-bill-without-eating-worse",
    metaTitle: "How to Lower Your Grocery Bill Without Eating Worse",
    metaDescription:
      "Spend less on food without living on noodles. Plan around what you already have, see an example week where dinners share ingredients, and waste less.",
    heading: "How to lower your grocery bill without eating worse",
    summary:
      "Plan around the food you already have, with an example week where dinners share ingredients.",
    answer:
      "Start with the food you already have, plan the week's dinners around it, and buy only what those dinners need. That way you save on food you'd otherwise throw away, not on what you eat. Renity makes the shopping list from the dinners you plan, and you can join the waitlist for iPhone and Android.",
    cover: {
      src: "/assets/feature_cook.png",
      alt: "Person frying chopped vegetables in a cast-iron pan",
    },
    sections: [
      {
        heading: "Plan around what you already have",
        body: "The average American family of four spends almost $3,000 a year on food that never gets eaten, according to the US Environmental Protection Agency. That's the easiest part of the bill to lower, because nobody will miss it. So before you hunt for cheaper food, use up what you've bought:",
        steps: [
          "Look in the fridge, freezer and pantry, and note what needs to be eaten first",
          "Count how many dinners you'll really eat at home this week",
          "Choose dinners that use up what you found, then dinners that share ingredients",
          "Check what's on sale at your store, and swap a dinner if something fits",
          "Next to each item, write how many dinners it's for, so you don't buy too much",
        ],
      },
      {
        heading: "Let the plan write the list",
        body: "The tedious part is going through several recipes to work out how much of everything you need. Renity puts it together in one list for you. It's a meal planner for the whole household with the shopping list built in, made for both iPhone and Android. Join the waitlist, and we'll let you know when you can download it.",
        points: [
          "Plan the week's dinners, and get one shopping list that shows how much of each ingredient to buy",
          "Say what you have at home, and Renity suggests a few recipes",
          "Everyone in the household sees the same list, so it's easier to avoid buying things twice",
        ],
        image: {
          src: "/assets/journal/renity-list-with-amounts.jpg",
          alt: "A shopping list in Renity that shows how much to buy, such as 455 grams of ground beef",
          width: 1080,
          height: 1923,
        },
        aboutRenity: true,
      },
      {
        heading: "One chicken, one cabbage, five dinners",
        photo: {
          src: "/assets/journal/roast-chicken-vegetables.jpg",
          alt: "Roast chicken with vegetables in an oven dish",
        },
        body: "This is what a week can look like when dinners share ingredients. The chicken, the cabbage, the carrots and the potatoes each turn up twice. Swap in what your family likes:",
        labeled: [
          { label: "Monday", text: "Roast chicken with carrots and potatoes" },
          { label: "Tuesday", text: "Tacos with the rest of the chicken and half the cabbage" },
          { label: "Wednesday", text: "Lentil soup with the rest of the carrots" },
          { label: "Thursday", text: "Fried rice with eggs and the other half of the cabbage" },
          { label: "Friday", text: "Baked potatoes, topped with whatever needs to be eaten" },
        ],
      },
      {
        heading: "Spend less on the same good food",
        photo: {
          src: "/assets/journal/shopping-cart-phone.jpg",
          alt: "Person with a full shopping cart checking their phone in the store",
        },
        body: "None of these mean eating worse:",
        points: [
          "Make a dinner or two with beans, lentils or eggs, which often cost less than meat",
          "Use frozen vegetables when fresh ones would go bad before you get to them",
          "Buy whole vegetables instead of pre-cut when you have time to chop",
          "Compare the price per pound or ounce, not per package",
          "Skip two-for-one deals unless you'll eat both",
        ],
      },
      {
        heading: "Give leftovers a day of their own",
        body: "Leftovers get thrown away when nobody has planned to eat them. Put them in the week like any other dinner. The US Department of Agriculture says cooked leftovers keep for three to four days in the fridge. If you won't get to them in time, freeze them.",
      },
    ],
    sources: [
      {
        label: "EPA: Preventing Wasted Food at Home",
        href: "https://www.epa.gov/recycle/preventing-wasted-food-home",
      },
      {
        label: "USDA: Leftovers and Food Safety",
        href: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety",
      },
    ],
    feature: "shared-shopping-list",
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "plan-dinners-busy-week-with-kids",
    metaTitle: "How to Plan Dinners for a Busy Week With Kids",
    metaDescription:
      "Practice, homework and no time to shop? Match each dinner to the evening it's for. Here's how, with an example week and a backup for when the plan falls apart.",
    heading: "How to plan dinners for a busy week with kids",
    summary:
      "Match each dinner to the evening it's for, with a backup for when the plan falls apart.",
    answer:
      "Look at the calendar before you look at recipes. Match each dinner to the time you really have that evening, and agree on who cooks when. Renity keeps that plan where the whole household can see it, and you can join the waitlist for iPhone and Android.",
    cover: {
      src: "/assets/feature_sync.png",
      alt: "Family with three kids passing dishes around the dinner table",
    },
    sections: [
      {
        heading: "Start with the calendar, not the recipes",
        body: "Sit down together once a week, before anyone goes shopping, so the plan isn't one person's job:",
        steps: [
          "Find the tight evenings first: practice, homework, late meetings",
          "Plan those dinners before the others. They need something quick, or something that's already cooked",
          "Cook double on a calm evening, and save half for a tight one",
          "Agree on who cooks when. Whoever gets home first is often the easiest choice",
          "Leave one evening open, because something always changes",
        ],
      },
      {
        heading: "Keep the plan where everyone can see it",
        body: "A plan on the fridge door works well, until you're at the store or still at work. Renity is a meal planner that the whole household shares, made for both iPhone and Android. Join the waitlist, and we'll let you know when you can download it.",
        points: [
          "Everyone sees the same week and can change it",
          "Choose who's cooking, and they get a notification",
          "The shopping list is made from the dinners in the plan",
          "Cook mode shows one step at a time, so it's easier for someone else to take over",
        ],
        image: {
          src: "/assets/journal/renity-week-plan.jpg",
          alt: "The week planner in Renity, with dinners planned for each day",
          width: 1080,
          height: 1925,
        },
        aboutRenity: true,
      },
      {
        heading: "One week, two practices and a pile of homework",
        photo: {
          src: "/assets/journal/pot-of-chili.jpg",
          alt: "Ground meat going into a pot of chili on the stove",
        },
        body: "Don't look at the dishes. Look at how each dinner fits the evening it's for:",
        labeled: [
          { label: "Monday, plenty of time", text: "A big pot of chili, enough for two dinners" },
          { label: "Tuesday, practice at six", text: "Quesadillas before you leave" },
          { label: "Wednesday, homework", text: "Sausages and vegetables on one sheet pan, in the oven while you help" },
          { label: "Thursday, practice again", text: "The rest of Monday's chili" },
          { label: "Friday, everyone's tired", text: "Frozen pizza and some cut-up vegetables" },
        ],
      },
      {
        heading: "Let the kids take part",
        photo: {
          src: "/assets/journal/cooking-with-child.jpg",
          alt: "Adult and child preparing vegetables together at a kitchen counter",
        },
        body: "Small jobs agreed in advance are easier than asking for help at the last minute:",
        points: [
          "Let each child choose one dinner, from two or three you're happy to make",
          "Give younger kids the same job every time, such as washing the vegetables",
          "Give a teenager one fixed evening, and let them decide what to make",
        ],
      },
      {
        heading: "When the plan falls apart",
        body: "Some weeks it will, and that's fine. Keep two dinners at home that need no shopping, such as pasta with a jar of sauce, or eggs on toast. Then move the dinner you skipped to another evening. If you've already cooked it, the US Department of Agriculture says it keeps for three to four days in the fridge.",
      },
    ],
    sources: [
      {
        label: "USDA: Leftovers and Food Safety",
        href: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/leftovers-and-food-safety",
      },
    ],
    feature: "shared-meal-planner",
    published: "2026-12-29",
    updated: "2026-12-29",
  },
  {
    slug: "share-grocery-list-iphone-android",
    metaTitle: "How to Share a Grocery List Between iPhone and Android",
    metaDescription:
      "One of you has an iPhone and the other has Android? Here's how to share one grocery list with Google Keep, why Apple Reminders is harder, and what to do in the store.",
    heading: "How to share a grocery list between iPhone and Android",
    summary:
      "Share one list with Google Keep, and see why Apple Reminders is harder.",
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
        photo: {
          src: "/assets/journal/couple-shopping-phone.jpg",
          alt: "Two people looking at one phone while they shop for groceries",
        },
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
