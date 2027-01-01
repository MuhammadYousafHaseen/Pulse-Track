import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BmiCalculator from "@/components/calculators/BmiCalculator";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "BMI Calculator (Body Mass Index)",
  description: `Free online BMI calculator on ${siteConfig.name}. Check your Body Mass Index in metric (kg/cm) or imperial (lb/ft-in) units with formula details, example, and limitations.`,
  alternates: {
    canonical: "/calculators/bmi",
  },
  openGraph: {
    title: `BMI Calculator | ${siteConfig.name}`,
    description: `Calculate your Body Mass Index (BMI) in metric or imperial units and learn what it means.`,
    url: `${siteConfig.url}/calculators/bmi`,
  },
};

export default function BmiCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${siteConfig.name} BMI Calculator`,
    description:
      "Free online Body Mass Index (BMI) calculator supporting metric (kg/cm) and imperial (lb/ft-in) units.",
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    url: `${siteConfig.url}/calculators/bmi`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteConfig.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Calculators",
        item: `${siteConfig.url}/calculators`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "BMI Calculator",
        item: `${siteConfig.url}/calculators/bmi`,
      },
    ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
              BMI Calculator
            </h1>
            <p className="mt-3 text-base leading-7 text-gray-400">
              Calculate your Body Mass Index (BMI) using metric (kg, cm) or
              imperial (lb, ft/in) units.
            </p>
          </header>

          <BmiCalculator />

          <section className="mt-10 space-y-4 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-sm leading-7 text-gray-300 sm:p-8">
            <h2 className="text-xl font-bold text-white">Formula, Example &amp; Limits</h2>
            <p>
              <strong className="text-white">Metric formula:</strong> weight (kg) ÷
              [height (m)]².
              <br />
              <strong className="text-white">Imperial formula:</strong> [weight (lb) ÷
              (height in inches)²] × 703.
            </p>
            <div className="rounded-2xl border border-blue-500/15 bg-black/30 p-4">
              <p className="font-semibold text-cyan-400">Worked Example</p>
              <p className="mt-1 text-gray-300">
                An adult weighing <strong>70 kg</strong> at <strong>175 cm</strong> (1.75 m):
                70 ÷ (1.75 × 1.75) = <strong>22.9</strong> (Normal weight).
                <br />
                Imperial equivalent (<strong>154 lb</strong>, <strong>5 ft 9 in</strong> = 69 in):
                (154 ÷ 69²) × 703 ≈ <strong>22.7</strong>.
              </p>
            </div>
            <p>
              BMI is a simple screening tool for adults, not a direct measure of
              body fat, muscle mass, or overall health. Athletes and muscular
              individuals often score higher despite low body fat, and
              interpretation may differ by age, sex, and ethnic background.
            </p>
            <p>
              Read our guide:{" "}
              <Link
                href="/guides/bmi-explained-and-its-limits"
                className="text-cyan-400 hover:underline"
              >
                BMI Explained and Its Limits
              </Link>
              , plus our{" "}
              <Link href="/methodology" className="text-cyan-400 hover:underline">
                Editorial Standards &amp; Methodology
              </Link>{" "}
              and{" "}
              <Link href="/disclaimer" className="text-cyan-400 hover:underline">
                Health &amp; Fitness Disclaimer
              </Link>
              . This tool is for educational purposes only and is not medical advice.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}