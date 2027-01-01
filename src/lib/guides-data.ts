export type GuideArticle = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  relatedCalculator?: {
    label: string;
    href: string;
    note: string;
  };
  sources?: Array<{
    label: string;
    url: string;
  }>;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
};

export const GUIDE_ARTICLES: GuideArticle[] = [
  {
    slug: "how-to-lose-fat-safely-for-beginners",
    title: "How to Lose Fat Safely for Beginners (No Crash Diets)",
    seoTitle: "How to Lose Fat Safely for Beginners: Sustainable Guide",
    seoDescription:
      "Learn how to lose body fat steadily without crash diets. Practical steps on calorie deficit, protein intake, walking, strength training, and sleep.",
    excerpt:
      "A realistic, science-aligned guide to steady fat loss using a moderate calorie deficit, daily movement, enough protein, and sleep—without extreme restriction.",
    category: "Fat Loss",
    readTime: "6 min read",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open Daily Calorie Calculator",
      href: "/calculators/calories",
      note: "Estimate your maintenance calories and a moderate fat-loss deficit.",
    },
    sources: [
      {
        label: "CDC — Losing Weight",
        url: "https://www.cdc.gov/healthy-weight-growth/losing-weight/index.html",
      },
      {
        label: "MedlinePlus — Weight Loss",
        url: "https://medlineplus.gov/weightloss.html",
      },
    ],
    sections: [
      {
        heading: "Start With a Moderate Calorie Deficit",
        paragraphs: [
          "Sustainable fat loss happens when you consistently eat slightly fewer calories than your body burns each day. Extreme crash diets often cause fatigue, muscle loss, and quick rebound weight gain.",
          "A moderate deficit of roughly 300 to 500 calories below maintenance helps most adults lose weight gradually while keeping energy levels steady for work, study, and workouts.",
        ],
      },
      {
        heading: "Protect Muscle With Protein and Resistance Training",
        paragraphs: [
          "When losing weight, the goal is to lose body fat while keeping as much muscle as possible.",
        ],
        bullets: [
          "Include a clear protein source at each meal (eggs, chicken, fish, lentils, yogurt, or beans).",
          "Perform full-body strength or bodyweight training 2–3 times per week.",
          "Avoid cutting food groups unnecessarily—focus on portion control and whole foods.",
        ],
      },
      {
        heading: "Build Daily Movement Beyond the Gym",
        paragraphs: [
          "Walking is one of the easiest and most sustainable ways to increase daily energy burn. Adding a 20–30 minute brisk walk after meals or aiming for steady daily steps supports fat loss without taxing recovery.",
        ],
      },
      {
        heading: "Track Weekly Trends, Not Single Days",
        paragraphs: [
          "Body weight naturally fluctuates from day to day due to water retention, salt intake, digestion, and sleep. Weigh yourself under similar conditions and focus on the 2-to-4-week trend rather than one morning reading.",
        ],
      },
    ],
  },
  {
    slug: "20-minute-home-workout-no-equipment",
    title: "20-Minute Home Workout for Beginners (No Equipment Needed)",
    seoTitle: "20-Minute Home Workout for Beginners (No Equipment)",
    seoDescription:
      "Follow this simple 20-minute full-body home workout with zero equipment. Beginner-friendly exercises, rounds, rest times, and warm-up tips.",
    excerpt:
      "A simple full-body routine you can do in your bedroom or living room with zero equipment—ideal for busy schedules and beginners building consistency.",
    category: "Home Workouts",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open Water Intake Calculator",
      href: "/calculators/water-intake",
      note: "Estimate your daily hydration target based on body weight and workout length.",
    },
    sources: [
      {
        label: "health.gov — Physical Activity Guidelines",
        url: "https://health.gov/our-work/nutrition-physical-activity/physical-activity-guidelines",
      },
    ],
    sections: [
      {
        heading: "3-Minute Warm-Up",
        paragraphs: [
          "Never jump straight into hard reps. Spend three minutes warming up your joints and raising your heart rate lightly.",
        ],
        bullets: [
          "Marching in place or light jumping jacks — 60 seconds.",
          "Arm circles (forward and backward) — 45 seconds.",
          "Bodyweight hip hinges and gentle torso twists — 45 seconds.",
          "Easy half-squats — 30 seconds.",
        ],
      },
      {
        heading: "The 15-Minute Main Circuit (3 Rounds)",
        paragraphs: [
          "Perform each movement for 40 seconds with controlled form, then rest for 20 seconds before moving to the next exercise. Rest 60 seconds after each full round.",
        ],
        bullets: [
          "Bodyweight Squats (or sit-to-stands using a sturdy chair).",
          "Incline Push-Ups (hands on a wall, desk, or stable table).",
          "Glute Bridges (lying on your back, squeezing at the top).",
          "Reverse Lunges (step back carefully, alternating legs).",
          "Forearm Plank (or knees-down plank if building core strength).",
        ],
      },
      {
        heading: "2-Minute Cool-Down",
        paragraphs: [
          "Walk slowly for a minute to bring your breathing down, then hold light stretches for your chest, quads, and hamstrings for 20–30 seconds each. Aim for 3 sessions per week with rest days in between.",
        ],
      },
    ],
  },
  {
    slug: "high-protein-pakistani-foods-on-a-budget",
    title: "High-Protein Pakistani Foods on a Budget",
    seoTitle: "High-Protein Pakistani Foods on a Budget (Everyday List)",
    seoDescription:
      "Affordable high-protein foods commonly available in Pakistan—eggs, chicken, lentils, chickpeas, yogurt, and milk—for muscle recovery and fat loss.",
    excerpt:
      "You do not need expensive imported supplements to hit your daily protein goal. Here are practical, affordable protein options found in everyday Pakistani kitchens.",
    category: "Nutrition",
    readTime: "6 min read",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open Daily Calorie Calculator",
      href: "/calculators/calories",
      note: "Find your daily calorie target to pair with these budget protein foods.",
    },
    sources: [
      {
        label: "MedlinePlus — Dietary Proteins",
        url: "https://medlineplus.gov/dietaryproteins.html",
      },
    ],
    sections: [
      {
        heading: "Why Whole Foods Beat Expensive Supplements",
        paragraphs: [
          "Protein powders are convenient, but they are never required to build strength or lose fat. Whole foods provide protein along with vitamins, minerals, and fiber that keep you fuller for longer.",
        ],
      },
      {
        heading: "Affordable Everyday Protein Sources",
        paragraphs: [
          "Combining simple animal and plant sources keeps monthly grocery costs low while covering your daily needs.",
        ],
        bullets: [
          "Eggs: Affordable, quick to cook, and roughly 6 g of protein per large egg.",
          "Chicken Breast or Boneless Thighs: Easy to grill, boil, or cook in light masala.",
          "Daal (Moong, Masoor, Chana): Great budget staple; pair with rice or roti for a balanced meal.",
          "Chana (Boiled Chickpeas / Roasted Chana): High in fiber and protein for snacks or salads.",
          "Dahi (Plain Yogurt) & Milk: Versatile additions to meals, lassi (unsweetened), or smoothies.",
        ],
      },
      {
        heading: "Simple Tip for Higher Protein Meals",
        paragraphs: [
          "Keep oil measured with a spoon when cooking curries or eggs. Two extra tablespoons of cooking oil add over 240 calories without extra protein—controlling oil makes both fat loss and clean muscle gain much easier.",
        ],
      },
    ],
  },
  {
    slug: "how-to-do-squats-and-push-ups-correctly",
    title: "How to Do Squats & Push-Ups Correctly (Common Mistakes)",
    seoTitle: "Squat & Push-Up Form Guide: Avoid Common Mistakes",
    seoDescription:
      "Learn proper squat and push-up form step by step, plus the most common beginner mistakes that reduce results or strain your joints.",
    excerpt:
      "Better form means safer joints and stronger muscles. Use these quick cues to fix the most common squat and push-up mistakes right away.",
    category: "Exercise Form",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open One-Rep Max (1RM) Calculator",
      href: "/calculators/one-rep-max",
      note: "Estimate your strength safely from clean submaximal sets.",
    },
    sections: [
      {
        heading: "Bodyweight Squat Form Cues",
        paragraphs: [
          "Stand with feet roughly shoulder-width apart and toes turned slightly outward. Sit your hips back and down as if lowering onto a chair while keeping your chest tall and heels flat on the floor.",
        ],
        bullets: [
          "Mistake to avoid: Letting knees collapse sharply inward—gently track knees in line with your toes.",
          "Mistake to avoid: Lifting heels off the floor—keep weight balanced across the whole foot.",
          "Progression tip: Start with chair box-squats if full depth feels unstable.",
        ],
      },
      {
        heading: "Push-Up Form Cues",
        paragraphs: [
          "Place hands slightly wider than shoulder-width, brace your core so your body forms a straight line from head to heels, and lower your chest under control until elbows reach roughly a 45-degree angle from your torso.",
        ],
        bullets: [
          "Mistake to avoid: Sagging hips or arching the lower back—squeeze glutes and abs together.",
          "Mistake to avoid: Flaring elbows straight out to 90 degrees—tuck them slightly for shoulder comfort.",
          "Scaling tip: Use incline push-ups on a sturdy table or wall before dropping to the floor.",
        ],
      },
    ],
  },
  {
    slug: "how-to-track-workouts-for-consistent-progress",
    title: "How to Track Workouts for Consistent Strength & Cardio Progress",
    seoTitle: "How to Track Workouts for Consistent Progress",
    seoDescription:
      "A practical guide to logging sets, reps, duration, and perceived effort so your workout history helps you apply gradual progressive overload.",
    excerpt:
      "A practical guide to logging sets, reps, duration, and perceived effort so your workout history actually helps you improve week over week.",
    category: "Training",
    readTime: "5 min read",
    publishedAt: "2026-12-29",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open One-Rep Max (1RM) Calculator",
      href: "/calculators/one-rep-max",
      note: "Estimate your 1RM from a submaximal lift using the Epley formula.",
    },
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
    seoTitle: "Calorie & Macro Logging Basics for Beginners",
    seoDescription:
      "Learn realistic calorie and macronutrient tracking using consistent portions, protein anchors, and weekly averages instead of perfectionism.",
    excerpt:
      "Learn how to build realistic calorie and macronutrient awareness using consistent portions, protein anchors, and weekly averages instead of perfectionism.",
    category: "Nutrition",
    readTime: "6 min read",
    publishedAt: "2026-12-29",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open Daily Calorie Calculator",
      href: "/calculators/calories",
      note: "Estimate your maintenance, fat-loss, and lean-gain calorie targets.",
    },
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
    seoTitle: "Hydration & Recovery Habits for Better Workouts",
    seoDescription:
      "Simple daily hydration targets, sleep cues, and light recovery strategies that help you stay consistent and reduce workout burnout.",
    excerpt:
      "Simple daily hydration targets, sleep cues, and light recovery strategies that help you stay consistent and reduce burnout.",
    category: "Recovery",
    readTime: "4 min read",
    publishedAt: "2026-12-29",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open Water Intake Calculator",
      href: "/calculators/water-intake",
      note: "Estimate a daily hydration baseline adjusted for exercise duration.",
    },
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
  {
    slug: "your-keyword-friendly-url-slug",
    title: "Your Full Display Title",
    seoTitle: "Short Keyword-Rich Title for Google Search",
    seoDescription:
      "Clear 140–155 character summary describing what the reader will learn.",
    excerpt:
      "One or two sentence preview shown on the /guides cards and homepage.",
    category: "Training", // or Fat Loss, Nutrition, Home Workouts, Recovery, Exercise Form
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    author: "Muhammad Yousaf",
    relatedCalculator: {
      label: "Open Daily Calorie Calculator",
      href: "/calculators/calories", // or /bmi, /one-rep-max, /water-intake
      note: "Short line explaining why this calculator helps with the article.",
    },
    sources: [
      {
        label: "CDC / health.gov / MedlinePlus — Page Name",
        url: "https://...",
      },
    ],
    sections: [
      {
        heading: "First Subheading",
        paragraphs: [
          "Write in your own words with practical examples.",
        ],
        bullets: [
          "Optional bullet point 1",
          "Optional bullet point 2",
        ],
      },
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((article) => article.slug === slug);
}