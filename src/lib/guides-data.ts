export type GuideArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
};

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "how-to-track-workouts-for-consistent-progress",
    title: "How to Track Workouts for Consistent Strength & Cardio Progress",
    excerpt:
      "A practical guide to logging sets, reps, duration, and perceived effort so your workout history actually helps you improve week over week.",
    category: "Training",
    readTime: "5 min read",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    author: "Muhammad Yousaf",
    sections: [
      {
        heading: "Why Logging Beats Guessing",
        paragraphs: [
          "Most people plateau not because they lack motivation, but because they repeat the same workload without realizing it. Recording your sets, reps, duration, and notes turns vague effort into measurable feedback.",
          "When you look back at two or four weeks of logs, small improvements—one extra rep, five more minutes of steady cardio, or steadier rest intervals—become obvious.",
        ],
      },
      {
        heading: "What to Record After Every Session",
        paragraphs: [
          "Keep your log simple enough that you actually finish it before leaving the gym or finishing a home workout.",
        ],
        bullets: [
          "Exercise name and category (strength, cardio, mobility, or conditioning).",
          "Sets and reps for resistance movements, or total duration for cardio.",
          "Short notes on form, fatigue, or whether the weight felt easy or near your limit.",
          "Approximate calories burned if you track energy balance alongside training.",
        ],
      },
      {
        heading: "Applying Gradual Overload",
        paragraphs: [
          "Increase only one variable at a time. Add a single rep per set before jumping up in weight, or extend a cardio session by a few minutes while keeping intensity comfortable. Consistent, modest increases protect joints and support long-term adherence.",
        ],
      },
    ],
  },
  {
    slug: "calorie-logging-basics-without-obsessing",
    title: "Calorie & Macro Logging Basics Without Overcomplicating Meals",
    excerpt:
      "Learn how to build realistic calorie and macronutrient awareness using consistent portions, protein anchors, and weekly averages instead of perfectionism.",
    category: "Nutrition",
    readTime: "6 min read",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    author: "Muhammad Yousaf",
    sections: [
      {
        heading: "Focus on Weekly Trends, Not Single Days",
        paragraphs: [
          "Daily calorie intake naturally fluctuates with schedules, social meals, and appetite. Looking at a 7-day rolling average alongside body-weight trends gives a far more accurate picture than stressing over one high or low day.",
        ],
      },
      {
        heading: "Build Meals Around Practical Habits",
        paragraphs: [
          "You do not need to weigh every leaf of lettuce forever. Logging consistently for a few weeks teaches you standard portion sizes for the foods you actually eat.",
        ],
        bullets: [
          "Anchor each meal with a clear protein source to support recovery and fullness.",
          "Log cooking oils, sauces, and sweetened drinks—these small additions add up quickly.",
          "Keep a short list of repeatable meals so logging takes under two minutes a day.",
        ],
      },
      {
        heading: "Remember That Labels Are Estimates",
        paragraphs: [
          "Nutrition labels and calorie databases allow reasonable variance. Treat logged calories as directional data paired with energy levels, workout performance, and gradual weight change—not medical precision.",
        ],
      },
    ],
  },
  {
    slug: "hydration-and-recovery-habits",
    title: "Hydration & Recovery Habits That Support Better Workouts",
    excerpt:
      "Simple daily hydration targets, sleep cues, and light recovery strategies that help you stay consistent and reduce burnout.",
    category: "Recovery",
    readTime: "4 min read",
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    author: "Muhammad Yousaf",
    sections: [
      {
        heading: "Hydration Beyond a Single Fixed Number",
        paragraphs: [
          "Starting around 2,000 ml (2 liters) per day is a practical baseline for many adults, but actual fluid needs shift with body size, heat, humidity, and sweat loss during exercise. Tracking water intake makes it easy to spot days when you fall behind.",
        ],
      },
      {
        heading: "Signs You Need More Recovery",
        paragraphs: [
          "Training creates the stimulus; recovery is where adaptation happens. Watch for recurring patterns across your logs.",
        ],
        bullets: [
          "Drops in workout performance across two or more consecutive sessions.",
          "Persistent soreness, sluggishness, or noticeably higher fatigue on routine sets.",
          "Poor sleep quality that reduces focus and coordination.",
        ],
      },
      {
        heading: "Low-Effort Ways to Recover Better",
        paragraphs: [
          "Aim for consistent sleep and wake times, keep light walking or mobility on rest days, and space intense sessions so the same muscle group gets adequate time before heavy work again.",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((article) => article.slug === slug);
}