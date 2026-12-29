import { type FaqItem } from "./faq";

export interface FeatureSection {
  heading: string;
  body: string;
  points?: readonly string[];
}

export interface FeaturePage {
  slug: string;
  // Short name used in links, breadcrumbs and the footer.
  name: string;
  // <title> and meta description: what searchers see on Google.
  metaTitle: string;
  metaDescription: string;
  heading: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  sections: readonly FeatureSection[];
  faq: readonly FaqItem[];
  related: readonly string[];
  // Real date of the last content change (used by the sitemap).
  updated: string;
}

// One page per search intent. Keep every claim true to the shipping app.
export const FEATURE_PAGES: readonly FeaturePage[] = [
  {
    slug: "shared-meal-planner",
    name: "Shared meal planner",
    metaTitle: "Shared Meal Planner App for Families & Couples",
    metaDescription:
      "Plan the week's meals together. Renity gives your household one shared meal plan, shows who's cooking, and turns the week into a shopping list.",
    heading: "A shared meal planner for the whole household",
    intro:
      "Deciding what's for dinner shouldn't be one person's job. In Renity, everyone you live with sees the same weekly meal plan, can add to it, and knows whose turn it is to cook.",
    imageSrc: "/assets/feature_plan.png",
    imageAlt: "Couple planning the week's meals together at a kitchen table",
    sections: [
      {
        heading: "One weekly plan that everyone can see",
        body: "Most meal plans live in one person's head, or on a note that only they update. Renity keeps the plan in one shared place. When someone moves Tuesday's pasta to Thursday, the change shows up for everybody else.",
        points: [
          "Add recipes to each day of the week",
          "Check today's meals at a glance",
          "Start your week on Monday, Saturday or Sunday",
        ],
      },
      {
        heading: "Agree on who's cooking",
        body: "Assign a cook to a meal and they get a notification, so nobody has to ask at five o'clock. It works for couples who take turns, parents with teenagers who can cook, and housemates who share dinners.",
      },
      {
        heading: "From meal plan to shopping list",
        body: "Once the week is planned, Renity can turn a single day or the full week into one shopping list. Matching ingredients are combined, so three recipes with onions become one line, not three.",
      },
      {
        heading: "How to plan a week of meals together",
        body: "A plan only works if it fits the week you actually have. This simple routine takes a few minutes:",
        points: [
          "Look at the week first, and mark the evenings when nobody has time to cook",
          "Let each person pick one meal, so everyone has something to look forward to",
          "Put quick recipes on busy days, and save new ones for the weekend",
          "Leave one evening open for leftovers",
          "Decide who cooks and who shops before the week begins",
        ],
      },
    ],
    faq: [
      {
        question: "How many people can share a meal plan?",
        answer:
          "The Personal plan covers up to 2 members and the Family plan covers up to 5 members in one household.",
      },
      {
        question: "Does everyone need their own subscription?",
        answer:
          "No. The household's subscription is handled by its admin, and the other members get access through that plan.",
      },
      {
        question: "Can I decide who is allowed to change the plan?",
        answer:
          "Yes. Household members have roles. Editors can change things, while viewers can see the household's recipes and meal plans without editing them.",
      },
    ],
    related: ["shared-shopping-list", "recipe-organizer", "cook-mode"],
    updated: "2026-12-28",
  },
  {
    slug: "recipe-organizer",
    name: "Recipe organizer",
    metaTitle: "Recipe Organizer App: Save Recipes From Links & Photos",
    metaDescription:
      "Keep every recipe in one place. Paste a link, photograph a cookbook page, or say it out loud, and Renity turns it into a clear recipe you can share.",
    heading: "A recipe organizer for every recipe you love",
    intro:
      "Your favorites are spread across browser tabs, screenshots, cookbooks and family group chats. Renity brings them into one recipe collection that your household can cook from.",
    imageSrc: "/assets/feature_cookbook.png",
    imageAlt: "Open recipe book with ingredients on a rustic kitchen counter",
    sections: [
      {
        heading: "Save a recipe from a website",
        body: "Paste the link and Renity picks out the ingredients, amounts and steps, without the long story above the recipe. It can take a minute or two. You can leave the app in the meantime and get a notification when the recipe is ready to review.",
      },
      {
        heading: "Turn cookbook pages into digital recipes",
        body: "Take a photo of a page in a cookbook and Renity turns it into a recipe you can search, scale and plan with. It's a good way to keep the recipes you use most close at hand while the book stays on the shelf.",
      },
      {
        heading: "Add your own recipes",
        body: "Type in a recipe yourself, or describe it out loud and let Renity write it down. That's handy for the family dishes nobody ever put on paper. You can edit every recipe afterwards and add your own photo.",
      },
      {
        heading: "Share recipes with the people you cook with",
        body: "Share a recipe with your household, or send it by email to someone outside it. From there, a recipe is ready to use:",
        points: [
          "Add it to the weekly meal plan",
          "Send its ingredients to a shopping list",
          "Open it in cook mode and follow it step by step",
        ],
      },
    ],
    faq: [
      {
        question: "Which websites can I import recipes from?",
        answer:
          "You can paste the link to a recipe on any public web page. Results vary between websites, so Renity lets you review and correct the recipe before you save it.",
      },
      {
        question: "How many recipes can I save?",
        answer:
          "The Personal plan includes 50 recipes and 15 imports a month. The Family plan includes unlimited recipes and 100 imports a month.",
      },
      {
        question: "Can I edit a recipe after importing it?",
        answer:
          "Yes. You can change the ingredients, steps, servings and photo of any recipe you add.",
      },
    ],
    related: ["cook-mode", "shared-meal-planner", "voice"],
    updated: "2026-12-28",
  },
  {
    slug: "shared-shopping-list",
    name: "Shared shopping list",
    metaTitle: "Shared Shopping List App With Meal Planning",
    metaDescription:
      "Turn your meal plan into a shared grocery list. Renity combines ingredients, sorts them by category, and shows items checked off as you shop.",
    heading: "A shared shopping list made from your meal plan",
    intro:
      "Stop writing the same grocery list every week. Renity builds it from the meals you've planned and shares it with your household, so whoever is at the store knows exactly what to buy.",
    imageSrc: "/assets/feature_shopping.jpg",
    imagePosition: "50% 20%",
    imageAlt: "Person grocery shopping with a list on their phone",
    sections: [
      {
        heading: "Built from the meals you've planned",
        body: "Pick a day or a full week and Renity collects the ingredients from every planned recipe. You can also add the ingredients of a single recipe, or change the number of servings before the list is made.",
      },
      {
        heading: "No duplicates, and sorted for the store",
        body: "Two recipes that both need milk become one line with the total amount. Items are grouped by category, so you can finish the vegetables before you move on to the dairy.",
        points: [
          "Matching ingredients are added together",
          "Units are converted, in metric or imperial",
          "Items are sorted by category",
        ],
      },
      {
        heading: "One list for everyone",
        body: "Share the list with your household and see items checked off as someone shops. You can assign the shopping to one person too, and they get a notification.",
      },
      {
        heading: "Add the extras by hand or by voice",
        body: "A grocery list is never only dinner ingredients. Type in the coffee and the dish soap, or tap the microphone and say “add two avocados and a liter of milk”.",
      },
    ],
    faq: [
      {
        question: "Can two people use the same shopping list at once?",
        answer:
          "Yes. A list shared with your household updates in real time, so you can split up in the store and see what the other person has already picked up.",
      },
      {
        question: "Can I make a list without a meal plan?",
        answer:
          "Yes. You can start an empty list and add items yourself, or bring in the ingredients from any of your recipes.",
      },
      {
        question: "Does it work with both metric and imperial units?",
        answer: "Yes. Choose the system you prefer in the app's settings.",
      },
    ],
    related: ["shared-meal-planner", "voice", "recipe-organizer"],
    updated: "2026-12-29",
  },
  {
    slug: "cook-mode",
    name: "Cook mode",
    metaTitle: "Step-by-Step Cooking App With Timers & Scaled Servings",
    metaDescription:
      "Follow any saved recipe one step at a time. Renity's cook mode adds timers, scales the ingredients, and helps you cook several dishes at once.",
    heading: "Step-by-step cooking, from the recipes you already love",
    intro:
      "Scrolling up and down a recipe with flour on your hands is nobody's favorite part of cooking. Cook mode turns your own recipes into a clear guide you follow one step at a time.",
    imageSrc: "/assets/feature_cook.png",
    imageAlt: "Person cooking step by step with a timer and recipe nearby",
    sections: [
      {
        heading: "One step at a time",
        body: "Renity uses AI to turn a recipe into a guide and puts the steps in an efficient order. Each step shows the ingredients you need for it, so you don't have to jump back to the top to check the amounts.",
      },
      {
        heading: "Timers where you need them",
        body: "When a step says to simmer for 20 minutes, you start the timer right there. With notifications turned on, it lets you know when time is up, even if you've put the phone down.",
      },
      {
        heading: "Cook for two, or for eight",
        body: "Change the number of servings before you start and the ingredient amounts change with it. You don't have to work out what two thirds of an egg means halfway through.",
      },
      {
        heading: "Cook several recipes at once",
        body: "Getting the main course and the sides ready at the same time is the hard part of a bigger dinner. Choose the recipes and Renity makes one combined guide that fits the work together, such as preparing the salad while the potatoes boil.",
      },
    ],
    faq: [
      {
        question: "Does cook mode work with my own recipes?",
        answer:
          "Yes. It works with the recipes in your collection, whether you typed them in, imported them from a link or photographed them from a cookbook.",
      },
      {
        question: "Can I stop and continue later?",
        answer:
          "Yes, when you cook a single recipe. Renity saves your progress so you can pick up where you left off. Sessions with several recipes can't be saved.",
      },
      {
        question: "Can I trust the AI guide?",
        answer:
          "The guide is made from your own recipe, but AI can make mistakes. Check the result against the recipe, especially if you cook for someone with allergies.",
      },
    ],
    related: ["recipe-organizer", "shared-meal-planner", "shared-shopping-list"],
    updated: "2026-12-28",
  },
  {
    slug: "voice",
    name: "Voice recipes and lists",
    metaTitle: "Voice Shopping List & Recipe App",
    metaDescription:
      "Say it and it's done. Add groceries, dictate a recipe, or get dinner ideas from what you have at home, all by talking to Renity.",
    heading: "Recipes and shopping lists, by voice",
    intro:
      "The best moment to add milk to the list is when you pour the last of it, and your hands are usually full. In Renity, you tap the microphone and say what you want.",
    imageSrc: "/assets/feature_voice.jpg",
    imageAlt: "Woman speaking into her phone while out with a coffee",
    imagePosition: "60% 40%",
    sections: [
      {
        heading: "Dinner ideas from what you have at home",
        body: "Tell Renity what's in the fridge, such as “I have salmon and rice, give me dinner ideas”, and it suggests a few recipes. You can add wishes too, like something quick or a meal for two. Pick the one you like and save it.",
      },
      {
        heading: "Update your shopping list by talking",
        body: "Say several changes in one go and Renity adds, updates or removes the items for you.",
        points: [
          "“Add two avocados and a liter of milk”",
          "“One more bread”",
          "“Remove the pineapple”",
        ],
      },
      {
        heading: "Dictate a recipe you know by heart",
        body: "Describe the dish the way you'd explain it to a friend, and Renity writes it down with ingredients and steps. It's an easy way to save a parent's or grandparent's recipe that was never written down.",
      },
      {
        heading: "Change a recipe without typing",
        body: "Say “make it for 6 people” or “I don't use banana, remove it”. The ingredients and the steps are updated together, and you review the changes before you save them.",
      },
    ],
    faq: [
      {
        question: "Is Renity always listening?",
        answer:
          "No. Recording only happens while you are actively using the voice feature, and voice clips are not stored. The microphone is optional, and everything can also be done by hand.",
      },
      {
        question: "Who processes the voice recording?",
        answer:
          "Voice clips are sent to an AI service to carry out your request. The privacy policy explains which providers Renity uses and how your data is handled.",
      },
    ],
    related: ["shared-shopping-list", "recipe-organizer", "cook-mode"],
    updated: "2026-12-28",
  },
];

export function getFeaturePage(slug: string): FeaturePage | undefined {
  return FEATURE_PAGES.find((page) => page.slug === slug);
}

export function featurePath(slug: string): string {
  return `/features/${slug}`;
}
