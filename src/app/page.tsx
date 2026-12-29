import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import HeroSection from "@/components/layout/HeroSection";
import FeaturesSection from "@/components/layout/FeaturesSection";
import StatsSection from "@/components/layout/StatsSection";
import DashboardPreviewSection from "@/components/layout/DashboardPreviewSection";
import FitnessProgramsSection from "@/components/layout/FitnessProgramsSection";
import TestimonialsSection from "@/components/layout/TestimonialsSection";
import CTASection from "@/components/layout/CTASection";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} — Workout Tracker, Exercise Log & Fitness Progress App`,
  },
  description:
    "Track daily workouts, exercises, sets, reps, calories, macros, hydration, weight progress, and fitness goals in one simple personal fitness dashboard.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteConfig.name} — Workout Tracker, Exercise Log & Fitness Progress App`,
    description:
      "Track daily workouts, exercises, sets, reps, calories, macros, hydration, weight progress, and fitness goals in one simple personal fitness dashboard.",
    url: siteConfig.url,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1400,
        height: 900,
        alt: `${siteConfig.name} workout and nutrition tracking dashboard`,
      },
    ],
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <DashboardPreviewSection />
        <FitnessProgramsSection />
        <TestimonialsSection />
        <CTASection />
      </main>

      <Footer />
    </>
  );
}