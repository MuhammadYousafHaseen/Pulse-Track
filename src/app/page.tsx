import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Clock,
  Droplets,
  Dumbbell,
  Flame,
  Scale,
  ShieldCheck,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GUIDE_ARTICLES } from "@/lib/guides-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Free Fitness Guides, Calculators & Workout Tracker`,
  description:
    "Read practical workout and nutrition guides, use free fitness calculators (BMI, calories, 1RM, water intake), and track daily progress with PulseTrack.",
  alternates: {
    canonical: "/",
  },
};

const TOOL_LINKS = [
  {
    href: "/calculators/bmi",
    title: "BMI Calculator",
    desc: "Check Body Mass Index with clear formula notes and limits.",
    icon: Scale,
  },
  {
    href: "/calculators/calories",
    title: "Calorie & TDEE Calculator",
    desc: "Estimate maintenance, fat-loss, and lean-gain calorie targets.",
    icon: Flame,
  },
  {
    href: "/calculators/one-rep-max",
    title: "One-Rep Max (1RM)",
    desc: "Estimate your max lift safely using the Epley formula.",
    icon: Dumbbell,
  },
  {
    href: "/calculators/water-intake",
    title: "Water Intake Calculator",
    desc: "Estimate daily hydration based on weight and workout length.",
    icon: Droplets,
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black pb-20 pt-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),transparent_32%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.14),transparent_32%)]" />

        <div className="relative mx-auto max-w-6xl space-y-20 px-4 sm:px-6 lg:px-8">
          {/* HERO */}
          <section className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-green-400 backdrop-blur-xl">
              <ShieldCheck className="h-3.5 w-3.5" />
              Free Fitness Guides &amp; Tools
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
              Practical Fitness Guides,{" "}
              <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-green-400 bg-clip-text text-transparent">
                Free Calculators
              </span>{" "}
              &amp; Progress Tracking
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
              Explore no-login training and nutrition articles, estimate key
              fitness targets with transparent calculators, and log workouts,
              meals, hydration, and weight inside {siteConfig.name}.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/guides"
                className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-green-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                <BookOpen className="h-4 w-4" />
                Read Fitness Guides
              </Link>
              <Link
                href="/calculators"
                className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:border-green-400/50 hover:bg-white/10"
              >
                <Calculator className="h-4 w-4 text-cyan-400" />
                Open Free Calculators
              </Link>
            </div>
          </section>

          {/* FREE CALCULATORS */}
          <section id="features" className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-cyan-400">
                  Interactive Tools
                </p>
                <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Free Public Calculators
                </h2>
              </div>
              <Link
                href="/calculators"
                className="inline-flex items-center gap-1 text-sm font-medium text-green-400 hover:underline"
              >
                View all calculators
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {TOOL_LINKS.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group flex flex-col rounded-3xl border border-blue-500/20 bg-white/5 p-5 backdrop-blur-xl transition hover:border-green-500/40"
                  >
                    <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-white transition group-hover:text-green-400">
                      {tool.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-6 text-gray-400">
                      {tool.desc}
                    </p>
                  </Link>
                );
              })}
            </div>
          </section>

          {/* LATEST GUIDES */}
          <section className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-green-400">
                  Editorial Journal
                </p>
                <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
                  Latest Fitness &amp; Nutrition Guides
                </h2>
              </div>
              <Link
                href="/guides"
                className="inline-flex items-center gap-1 text-sm font-medium text-cyan-400 hover:underline"
              >
                Browse all guides
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {GUIDE_ARTICLES.map((article) => (
                <article
                  key={article.slug}
                  className="flex flex-col rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl transition hover:border-cyan-400/40"
                >
                  <div className="mb-3 flex items-center justify-between text-xs">
                    <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-medium text-cyan-300">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-gray-400">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold leading-snug text-white">
                    <Link
                      href={`/guides/${article.slug}`}
                      className="transition hover:text-green-400"
                    >
                      {article.title}
                    </Link>
                  </h3>

                  <p className="mt-3 flex-1 text-sm leading-6 text-gray-400">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-blue-500/10 pt-4 text-sm">
                    <span className="text-xs text-gray-500">
                      By {article.author}
                    </span>
                    <Link
                      href={`/guides/${article.slug}`}
                      className="inline-flex items-center gap-1 font-medium text-green-400 hover:underline"
                    >
                      Read
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* TRACKER CTA */}
          <section className="rounded-3xl border border-blue-500/20 bg-white/5 p-8 text-center backdrop-blur-xl sm:p-10">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to Track Your Own Progress?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              Create a free {siteConfig.name} account to log workouts, daily
              calories, water intake, body weight, and personal goals—all in one
              dashboard.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/auth/register"
                className="rounded-full bg-linear-to-r from-blue-600 to-green-500 px-7 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Get Started Free
              </Link>
              <Link
                href="/methodology"
                className="rounded-full border border-blue-500/20 px-7 py-3 text-sm font-medium text-gray-300 transition hover:border-cyan-400/40 hover:text-white"
              >
                How Calculations Work
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}