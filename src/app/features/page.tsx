import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BookOpen,
  Bot,
  Calculator,
  CalendarCheck,
  CheckCircle2,
  Droplets,
  Dumbbell,
  Flame,
  LineChart,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Utensils,
  Watch,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `Features & Roadmap — ${siteConfig.name}`,
  description:
    "Explore PulseTrack's current workout tracker, nutrition logging, hydration goals, free fitness calculators, and upcoming AI-guided health features.",
  alternates: {
    canonical: "/features",
  },
  openGraph: {
    title: `Features & Upcoming Roadmap | ${siteConfig.name}`,
    description:
      "See everything PulseTrack offers today and what's coming next, including AI health guidance, adaptive planning, and recovery analytics.",
    url: `${siteConfig.url}/features`,
  },
};

const CURRENT_FEATURES = [
  {
    title: "Workout & Exercise Logging",
    description:
      "Record sets, reps, duration, and training notes so you can apply gradual progressive overload week over week instead of guessing.",
    icon: Dumbbell,
    href: "/dashboard",
    cta: "Open Dashboard",
  },
  {
    title: "Calories & Nutrition Tracking",
    description:
      "Log daily meals and track calories against practical maintenance, fat-loss, or lean-gain targets without overcomplicating food prep.",
    icon: Utensils,
    href: "/nutrition",
    cta: "Track Nutrition",
  },
  {
    title: "Hydration & Daily Goals",
    description:
      "Set a realistic daily water goal and monitor how well you stay hydrated across rest days and intense training sessions.",
    icon: Droplets,
    href: "/calculators/water-intake",
    cta: "Water Calculator",
  },
  {
    title: "Body Weight & Progress Trends",
    description:
      "View your long-term weight and performance patterns over time instead of stressing over single-day fluctuations.",
    icon: LineChart,
    href: "/dashboard",
    cta: "View Progress",
  },
  {
    title: "Free Public Calculators (No Login)",
    description:
      "Instant access to BMI, Daily Calorie (TDEE/BMR), One-Rep Max (1RM), and Water Intake calculators with transparent formulas.",
    icon: Calculator,
    href: "/calculators",
    cta: "Open Calculators",
  },
  {
    title: "Evidence-Based Fitness Journal",
    description:
      "27+ original, no-login articles covering beginner routines, home workouts, budget Pakistani nutrition, form cues, and recovery.",
    icon: BookOpen,
    href: "/guides",
    cta: "Read Guides",
  },
  {
    title: "Google Sign-In & Email Auth",
    description:
      "Fast, secure account creation and login using Google OAuth or email/password, with MongoDB persistence for your personal logs.",
    icon: ShieldCheck,
    href: "/auth/register",
    cta: "Create Free Account",
  },
  {
    title: "BMI & Screening Context",
    description:
      "Clear educational notes explaining formulas, limitations, and non-medical disclaimers across every tool and guide.",
    icon: Scale,
    href: "/methodology",
    cta: "Read Methodology",
  },
];

const UPCOMING_FEATURES = [
  {
    title: "AI Personal Health & Fitness Guide",
    badge: "Coming Soon",
    description:
      "An interactive AI assistant that answers workout, recovery, and nutrition questions using your logged history—explaining trends in plain language with safety guardrails.",
    icon: Bot,
  },
  {
    title: "Adaptive Calorie & Macro Coaching",
    badge: "In Planning",
    description:
      "Automatic weekly adjustments to your calorie and protein targets based on your actual 2-week weight trend and logged energy expenditure.",
    icon: Flame,
  },
  {
    title: "Smart Workout Plan Generator",
    badge: "In Planning",
    description:
      "Generate customized 3-day full-body, Push/Pull/Legs, or home no-equipment routines matched to your experience level, schedule, and available gear.",
    icon: CalendarCheck,
  },
  {
    title: "Wearable & Health-App Sync",
    badge: "Roadmap",
    description:
      "Optional syncing for daily steps, resting heart rate, sleep duration, and active calories from popular smartwatches and mobile health apps.",
    icon: Watch,
  },
  {
    title: "Balance, Mobility & Recovery Scores",
    badge: "Roadmap",
    description:
      "Guided 5–10 minute stretching, desk-job mobility routines, and simple weekly recovery check-ins based on sleep and training load.",
    icon: Activity,
  },
  {
    title: "Exercise Library & Form Videos",
    badge: "Roadmap",
    description:
      "A searchable database with a dedicated page for each exercise—muscles worked, step-by-step form cues, common mistakes, and beginner progressions.",
    icon: Smartphone,
  },
];

const EXPERT_SUGGESTIONS = [
  "Consistency beats intensity: schedule 2–3 manageable strength sessions per week rather than burning out on a 6-day routine.",
  "Aim for at least 150 minutes of moderate aerobic activity (like brisk walking) plus 2 muscle-strengthening days each week.",
  "Prioritize sleep (7–9 hours) and daily protein before spending money on advanced supplements.",
  "Use wearable and calculator numbers as weekly trend guides—not rigid daily perfection rules.",
  "Consult a qualified healthcare professional before starting vigorous exercise if you have an existing health condition.",
];

export default function FeaturesPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black pb-20 pt-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.15),transparent_30%)]" />

        <div className="relative mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* HEADER */}
          <header className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-green-400 backdrop-blur-xl">
              <Sparkles className="h-3.5 w-3.5" />
              Platform Overview &amp; Roadmap
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Everything Inside{" "}
              <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-green-400 bg-clip-text text-transparent">
                {siteConfig.name}
              </span>
            </h1>

            <p className="mt-4 text-base leading-7 text-gray-400 sm:text-lg">
              Practical tools you can use right now—with zero clutter—plus a
              look at the AI-guided health, recovery, and coaching features we
              are building next.
            </p>
          </header>

          {/* CURRENT FEATURES */}
          <section className="space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-green-400">
                Available Today
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                Current Features
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {CURRENT_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    className="flex flex-col rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl transition hover:border-green-500/40"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-gray-400">
                      {feature.description}
                    </p>
                    <div className="mt-5 border-t border-blue-500/10 pt-4">
                      <Link
                        href={feature.href}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-green-400 hover:underline"
                      >
                        {feature.cta}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* UPCOMING FEATURES */}
          <section className="space-y-6">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-cyan-400">
                What&apos;s Coming Next
              </p>
              <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                Upcoming Features &amp; AI Roadmap
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400">
                Built around the habits and technologies that help people stay
                consistent long term—never gimmicks.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {UPCOMING_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <article
                    key={item.title}
                    className="flex flex-col rounded-3xl border border-cyan-500/20 bg-white/5 p-6 backdrop-blur-xl"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-gray-400">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          {/* EXPERT PRINCIPLES */}
          <section className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Core Principles Backed by Health &amp; Fitness Guidelines
            </h2>
            <p className="mt-2 text-sm text-gray-400">
              Every tool and upcoming AI feature in {siteConfig.name} is
              designed around these evidence-based fundamentals:
            </p>
            <ul className="mt-5 space-y-3">
              {EXPERT_SUGGESTIONS.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 text-sm leading-6 text-gray-300"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-blue-500/10 pt-5">
              <Link
                href="/auth/register"
                className="rounded-full bg-linear-to-r from-blue-600 to-green-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Start Tracking Free
              </Link>
              <Link
                href="/guides"
                className="text-sm font-medium text-cyan-400 hover:underline"
              >
                Explore All Guides →
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}