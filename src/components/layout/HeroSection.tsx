
"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import { GUIDE_ARTICLES } from "@/lib/guides-data";

import {
  ArrowRight,
  BookOpen,
  Calculator,
  ShieldCheck,
} from "lucide-react";

export default function HeroSection() {
  const totalGuides = GUIDE_ARTICLES.length;

  return (
    <section className="relative overflow-hidden bg-black pb-24 pt-36 text-white">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_25%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.18),transparent_25%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          {/* BADGE */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-white/5 px-4 py-2 text-sm text-green-400 backdrop-blur-xl">
            <BookOpen className="h-4 w-4" />
            Free Fitness Guides &amp; Calculators
          </div>

          {/* HEADING */}
          <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Practical Fitness Education,
            <span className="bg-linear-to-r from-blue-500 via-cyan-400 to-green-400 bg-clip-text text-transparent">
              {" "}Free Calculators{" "}
            </span>
            &amp; Optional Tracking
          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-400">
            PulseTrack is an educational fitness, nutrition, and workout-tracking
            web app offering free evidence-based guides and calculators—plus
            optional tools to log workouts, calories, hydration, weight, and
            personal goals.
          </p>

          {/* BUTTONS */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/guides">
              <Button className="h-12 rounded-full bg-linear-to-r from-blue-600 to-green-500 px-8 text-base font-semibold text-white hover:opacity-90">
                Read Guides
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>

            <Link href="/calculators">
              <Button
                variant="outline"
                className="h-12 rounded-full border-blue-500/30 bg-white/5 px-8 text-base text-white backdrop-blur-xl hover:bg-white/10"
              >
                <Calculator className="mr-2 h-4 w-4" />
                Use Free Calculators
              </Button>
            </Link>
          </div>

          {/* DYNAMIC FACT HIGHLIGHTS */}
          <div className="mt-14 flex flex-wrap justify-center gap-8 sm:gap-12">
            <div className="text-center">
              <h3 className="text-3xl font-bold text-green-400">
                {totalGuides}
              </h3>
              <p className="text-sm text-gray-400">
                Educational Guides
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-cyan-400">4</h3>
              <p className="text-sm text-gray-400">
                Free Calculators
              </p>
            </div>

            <div className="text-center">
              <h3 className="text-3xl font-bold text-blue-400">Free</h3>
              <p className="text-sm text-gray-400">
                No Account Needed for Guides
              </p>
            </div>
          </div>

          {/* EDUCATIONAL DISCLAIMER */}
          <p className="mx-auto mt-8 flex max-w-xl items-center justify-center gap-2 text-xs text-gray-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-cyan-400/80" />
            <span>
              General educational information only — not medical advice. Consult
              a qualified healthcare professional for personal guidance.
            </span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
