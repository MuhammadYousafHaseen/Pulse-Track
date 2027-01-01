import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calculator, Droplets, Flame, Dumbbell, Scale } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Free Fitness & Health Calculators",
  description: `Use free, public fitness calculators on ${siteConfig.name} including BMI, daily calorie needs, one-rep max, and water intake.`,
  alternates: {
    canonical: "/calculators",
  },
  openGraph: {
    title: `Free Fitness Calculators | ${siteConfig.name}`,
    description: `Simple, transparent calculators for BMI, calories, hydration, and strength training.`,
    url: `${siteConfig.url}/calculators`,
  },
};

const CALCULATORS = [
  {
    href: "/calculators/bmi",
    title: "BMI Calculator",
    description:
      "Calculate your Body Mass Index using height and weight, with context on what BMI measures and its limitations.",
    icon: Scale,
    status: "Live",
  },
  {
    href: "/calculators/calories",
    title: "Daily Calorie Calculator",
    description:
      "Estimate maintenance, fat-loss, and lean-gain calorie targets using the Mifflin-St Jeor equation.",
    icon: Flame,
    status: "Live",
  },
  {
    href: "/calculators/one-rep-max",
    title: "One-Rep Max (1RM) Calculator",
    description:
      "Estimate your 1RM from a submaximal lift using the Epley formula to plan progressive overload.",
    icon: Dumbbell,
    status: "Live",
  },
  {
    href: "/calculators/water-intake",
    title: "Water Intake Calculator",
    description:
      "Estimate a practical daily hydration baseline adjusted for body weight and workout duration.",
    icon: Droplets,
    status: "Live",
  },
];

export default function CalculatorsHubPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black pb-20 pt-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.15),transparent_30%)]" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <header className="mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-green-400 backdrop-blur-xl">
              <Calculator className="h-3.5 w-3.5" />
              Free Public Tools
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Fitness &amp; Health Calculators
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
              Straightforward, no-login calculators to estimate key fitness
              metrics. Pair them with our{" "}
              <Link href="/guides" className="text-cyan-400 hover:underline">
                Guides
              </Link>{" "}
              and track your trends inside your {siteConfig.name} dashboard.
            </p>
          </header>

          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CALCULATORS.map((calc) => {
              const Icon = calc.icon;
              return (
                <article
                  key={calc.href}
                  className="flex flex-col rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl transition hover:border-green-500/40"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-cyan-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
                      {calc.status}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-white">{calc.title}</h2>
                  <p className="mt-2 flex-1 text-sm leading-6 text-gray-400">
                    {calc.description}
                  </p>

                  <div className="mt-6 border-t border-blue-500/10 pt-4">
                    <Link
                      href={calc.href}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-green-400 hover:underline"
                    >
                      Open calculator
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}