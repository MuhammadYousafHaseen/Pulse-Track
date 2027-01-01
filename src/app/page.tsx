import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/layout/HeroSection";
import FeaturesSection from "@/components/layout/FeaturesSection";
import DashboardPreviewSection from "@/components/layout/DashboardPreviewSection";
import FitnessProgramsSection from "@/components/layout/FitnessProgramsSection";
import StatsSection from "@/components/layout/StatsSection";
import TestimonialsSection from "@/components/layout/TestimonialsSection";
import CTASection from "@/components/layout/CTASection";
import { GUIDE_ARTICLES } from "@/lib/guides-data";

const CALCULATOR_LINKS = [
  {
    title: "Daily Calorie (TDEE)",
    description: "Estimate maintenance energy and a moderate deficit.",
    href: "/calculators/calories",
  },
  {
    title: "BMI Calculator",
    description: "Check Body Mass Index with clear limitations.",
    href: "/calculators/bmi",
  },
  {
    title: "One-Rep Max (1RM)",
    description: "Estimate strength benchmarks from submaximal sets.",
    href: "/calculators/one-rep-max",
  },
  {
    title: "Water Intake",
    description: "Set a practical daily hydration baseline.",
    href: "/calculators/water-intake",
  },
];

export default function HomePage() {
  const guidesWithImages = GUIDE_ARTICLES.filter((article) => article.imageUrl);
  const featuredGuides = (
    guidesWithImages.length > 0 ? guidesWithImages : GUIDE_ARTICLES
  ).slice(0, 6);

  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black text-white">
        <HeroSection />

        {/* FREE PUBLIC CALCULATORS */}
        <section
          id="calculators"
          className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Calculator className="h-5 w-5 text-cyan-400" />
              <h2 className="text-2xl font-bold sm:text-3xl">
                Free Calculators
              </h2>
            </div>
            <Link
              href="/methodology"
              className="text-sm text-cyan-400 hover:underline"
            >
              Formula methodology
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CALCULATOR_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-blue-500/20 bg-white/5 p-5 transition hover:border-green-400/40 hover:bg-white/10"
              >
                <h3 className="font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-gray-400">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>

        <FeaturesSection />
        <DashboardPreviewSection />

        {/* LATEST GUIDES WITH FEATURED IMAGES */}
        <section
          id="guides"
          className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-green-400" />
              <h2 className="text-2xl font-bold sm:text-3xl">Latest Guides</h2>
            </div>
            <Link
              href="/guides"
              className="inline-flex items-center gap-1 text-sm text-cyan-400 hover:underline"
            >
              All guides
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="group overflow-hidden rounded-3xl border border-blue-500/20 bg-white/5 transition hover:border-cyan-400/40"
              >
                {guide.imageUrl && (
                  <div className="relative aspect-video w-full overflow-hidden bg-black/40">
                    <Image
                      src={guide.imageUrl}
                      alt={guide.imageAlt || guide.title}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-green-400">
                    <span>{guide.category}</span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-400">{guide.readTime}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-white group-hover:text-cyan-300">
                    {guide.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-gray-400">
                    {guide.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <FitnessProgramsSection />
        <StatsSection />
        <TestimonialsSection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}