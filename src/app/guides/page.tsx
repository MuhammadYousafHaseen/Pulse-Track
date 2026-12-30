import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GUIDE_ARTICLES } from "@/lib/guides-data";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Fitness & Nutrition Guides",
  description: `Practical, original guides on workout tracking, calorie logging, hydration, and recovery from ${siteConfig.name}.`,
  alternates: {
    canonical: "/guides",
  },
  openGraph: {
    title: `Fitness & Nutrition Guides | ${siteConfig.name}`,
    description: `Read practical training, nutrition, and recovery guides designed to help you get more out of ${siteConfig.name}.`,
    url: `${siteConfig.url}/guides`,
  },
};

export default function GuidesPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black pb-20 pt-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.15),transparent_30%)]" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <header className="mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-green-400 backdrop-blur-xl">
              <BookOpen className="h-3.5 w-3.5" />
              Public Guides &amp; Resources
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Fitness &amp; Tracking Guides
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
              Straightforward, practical articles on logging workouts, building
              realistic calorie and hydration habits, and interpreting your
              progress trends safely.
            </p>
          </header>

          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GUIDE_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl transition hover:border-green-500/40"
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

                <h2 className="text-xl font-bold leading-snug text-white">
                  <Link
                    href={`/guides/${article.slug}`}
                    className="transition hover:text-green-400"
                  >
                    {article.title}
                  </Link>
                </h2>

                <p className="mt-3 flex-1 text-sm leading-6 text-gray-400">
                  {article.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-blue-500/10 pt-4 text-sm">
                  <span className="text-xs text-gray-500">
                    By {article.author}
                  </span>
                  <Link
                    href={`/guides/${article.slug}`}
                    className="inline-flex items-center gap-1 font-medium text-green-400 hover:underline"
                  >
                    Read guide
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </section>

          <div className="mt-12 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-sm text-gray-300 sm:p-8">
            <h2 className="text-lg font-semibold text-white">
              How Our Estimates Work
            </h2>
            <p className="mt-2 leading-7 text-gray-400">
              Want to see how {siteConfig.name} calculates BMI, daily hydration
              baselines, calorie estimates, and goal progress? Read our{" "}
              <Link
                href="/methodology"
                className="text-cyan-400 hover:underline"
              >
                Methodology &amp; Review Criteria
              </Link>{" "}
              and{" "}
              <Link
                href="/disclaimer"
                className="text-cyan-400 hover:underline"
              >
                Health &amp; Fitness Disclaimer
              </Link>
              .
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}