import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CalorieCalculator from "@/components/calculators/CalorieCalculator";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Daily Calorie Calculator (TDEE & BMR)",
  description: `Free online daily calorie and TDEE calculator using the Mifflin-St Jeor equation on ${siteConfig.name}.`,
  alternates: {
    canonical: "/calculators/calories",
  },
  openGraph: {
    title: `Daily Calorie Calculator | ${siteConfig.name}`,
    description: `Estimate your BMR, maintenance calories, fat-loss deficit, and lean-gain surplus.`,
    url: `${siteConfig.url}/calculators/calories`,
  },
};

export default function CalorieCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${siteConfig.name} Daily Calorie Calculator`,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    url: `${siteConfig.url}/calculators/calories`,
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
              Daily Calorie Calculator
            </h1>
            <p className="mt-3 text-base leading-7 text-gray-400">
              Estimate your Basal Metabolic Rate (BMR) and Total Daily Energy
              Expenditure (TDEE) using the Mifflin-St Jeor equation.
            </p>
          </header>

          <CalorieCalculator />

          <section className="mt-10 space-y-4 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-sm leading-7 text-gray-300 sm:p-8">
            <h2 className="text-xl font-bold text-white">How to Use This Estimate</h2>
            <p>
              Treat these numbers as a starting point, not an exact prescription.
              Track your daily intake alongside a 2-week average of your body
              weight and adjust gradually by 100–200 kcal if needed.
            </p>
            <p>
              Read our guide on{" "}
              <Link
                href="/guides/calorie-logging-basics-without-obsessing"
                className="text-cyan-400 hover:underline"
              >
                Calorie &amp; Macro Logging Basics
              </Link>{" "}
              and review our{" "}
              <Link href="/disclaimer" className="text-cyan-400 hover:underline">
                Health &amp; Fitness Disclaimer
              </Link>
              . Not medical advice.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}