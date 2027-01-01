import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import OneRepMaxCalculator from "@/components/calculators/OneRepMaxCalculator";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "One-Rep Max (1RM) Calculator",
  description: `Free online 1RM calculator using the Epley formula on ${siteConfig.name}. Estimate your max lift and training percentages safely.`,
  alternates: {
    canonical: "/calculators/one-rep-max",
  },
  openGraph: {
    title: `One-Rep Max (1RM) Calculator | ${siteConfig.name}`,
    description: `Estimate your one-rep max from a submaximal set using the Epley formula.`,
    url: `${siteConfig.url}/calculators/one-rep-max`,
  },
};

export default function OneRepMaxCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${siteConfig.name} One-Rep Max Calculator`,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    url: `${siteConfig.url}/calculators/one-rep-max`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black pb-20 pt-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.15),transparent_30%)]" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/calculators"
            className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-green-400"
          >
            <ArrowLeft className="h-4 w-4" />
            All Calculators
          </Link>

          <header className="mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              One-Rep Max (1RM) Calculator
            </h1>
            <p className="mt-3 text-base leading-7 text-gray-400">
              Estimate your maximum single-rep lift using the Epley formula
              without having to attempt a risky true max lift.
            </p>
          </header>

          <OneRepMaxCalculator />

          <section className="mt-10 space-y-4 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-sm leading-7 text-gray-300 sm:p-8">
            <h2 className="text-xl font-bold text-white">Formula &amp; Safety</h2>
            <p>
              The Epley formula is{" "}
              <strong className="text-white">
                1RM = weight × (1 + reps ÷ 30)
              </strong>
              . It tends to be most accurate between 2 and 10 clean repetitions.
              Always warm up properly and use a spotter when lifting heavy.
            </p>
            <p>
              Pair this with our guide on{" "}
              <Link
                href="/guides/how-to-track-workouts-for-consistent-progress"
                className="text-cyan-400 hover:underline"
              >
                How to Track Workouts for Consistent Progress
              </Link>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}