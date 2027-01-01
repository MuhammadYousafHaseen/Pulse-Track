import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WaterIntakeCalculator from "@/components/calculators/WaterIntakeCalculator";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Daily Water Intake Calculator",
  description: `Estimate your daily hydration target based on body weight and workout duration on ${siteConfig.name}.`,
  alternates: {
    canonical: "/calculators/water-intake",
  },
  openGraph: {
    title: `Daily Water Intake Calculator | ${siteConfig.name}`,
    description: `Simple daily hydration estimator adjusted for exercise duration.`,
    url: `${siteConfig.url}/calculators/water-intake`,
  },
};

export default function WaterIntakeCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${siteConfig.name} Water Intake Calculator`,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    url: `${siteConfig.url}/calculators/water-intake`,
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
              Daily Water Intake Calculator
            </h1>
            <p className="mt-3 text-base leading-7 text-gray-400">
              Estimate a practical daily hydration baseline based on your body
              weight and daily training duration.
            </p>
          </header>

          <WaterIntakeCalculator />

          <section className="mt-10 space-y-4 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-sm leading-7 text-gray-300 sm:p-8">
            <h2 className="text-xl font-bold text-white">Hydration Notes</h2>
            <p>
              Fluid needs vary with hot weather, sweat rate, and diet (water-rich
              foods contribute to total intake). Listen to thirst cues and check
              our guide on{" "}
              <Link
                href="/guides/hydration-and-recovery-habits"
                className="text-cyan-400 hover:underline"
              >
                Hydration &amp; Recovery Habits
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