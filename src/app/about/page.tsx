import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Code2,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About ${siteConfig.name} — Creator & Editorial Mission`,
  description: `Learn who builds ${siteConfig.name}, why our guides and calculators are free and public, and how we keep our fitness content honest and transparent.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${siteConfig.name}`,
    description: `Meet the independent creator behind ${siteConfig.name}, our editorial standards, and our non-medical disclaimer.`,
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black pb-20 pt-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.15),transparent_30%)]" />

        <div className="relative mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          <header>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-green-400 backdrop-blur-xl">
              <ShieldCheck className="h-3.5 w-3.5" />
              About &amp; Transparency
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              About {siteConfig.name}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
              {siteConfig.name} is an independent, free-to-use fitness journal,
              calculator hub, and optional workout-tracking web app built to
              make everyday health habits simpler and more transparent.
            </p>
          </header>

          {/* WHO BUILDS IT */}
          <section className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-cyan-400">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Who Builds {siteConfig.name}
                </h2>
                <p className="text-xs text-gray-400">
                  Independent Creator, Educator &amp; Developer
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm leading-7 text-gray-300 sm:text-base">
              <p>
                {siteConfig.name} is designed, written, and maintained by{" "}
                <strong className="text-white">Muhammad Yousaf</strong>—a
                Computer Science student at the Virtual University of Pakistan,
                a school teacher, and an independent web developer working with
                Next.js and modern web technologies.
              </p>
              <p>
                I started {siteConfig.name} because many fitness sites hide
                basic calculators behind paywalls, flood beginners with
                unrealistic promises, or push expensive supplements over simple
                consistency. The goal here is the opposite: practical, no-login
                guides and straightforward tools that anyone can use on a phone
                or laptop.
              </p>
            </div>
          </section>

          {/* WHAT WE DO & STANDARDS */}
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <article className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-cyan-400">
                <BookOpen className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-white">
                How Content Is Created
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                Articles are written in plain language for beginners and busy
                people, drawing on public-health and sports-science references
                such as the CDC, NHS, WHO, ACSM, MedlinePlus, and health.gov—with
                clickable sources and published/updated dates on every guide.
              </p>
            </article>

            <article className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-400">
                <Calculator className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-white">
                Transparent Formulas
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                Every calculator (BMI, Daily Calories/TDEE, One-Rep Max, and
                Water Intake) explains the exact formula used and its
                limitations on our{" "}
                <Link
                  href="/methodology"
                  className="text-cyan-400 hover:underline"
                >
                  Editorial Standards &amp; Methodology
                </Link>{" "}
                page.
              </p>
            </article>

            <article className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-cyan-400">
                <Code2 className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-white">
                Built Openly &amp; Privacy-First
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                You never need an account to read guides or use calculators.
                Creating a free account is completely optional and is only for
                saving your personal workout, calorie, and hydration logs.
              </p>
            </article>

            <article className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-green-500/20 bg-green-500/10 text-green-400">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold text-white">
                Not Medical Advice or Clinical Review
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-400">
                I am a developer and educator—not a doctor, dietitian, or
                certified medical professional. PulseTrack guides and calculators
                are <strong className="text-white">not authored or reviewed by licensed physicians, dietitians, or medical professionals</strong>{" "}
                unless explicitly stated. Read our{" "}
                <Link
                  href="/disclaimer"
                  className="text-cyan-400 hover:underline"
                >
                  Health Disclaimer
                </Link>
                .
              </p>
            </article>
          </section>

          {/* CONTACT CTA */}
          <section className="rounded-3xl border border-blue-500/20 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-cyan-400" />
                <div>
                  <h2 className="text-lg font-bold text-white">
                    Spot an Error or Have a Suggestion?
                  </h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Feedback, corrections, and topic requests are always welcome.
                  </p>
                </div>
              </div>

              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-blue-600 to-green-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                Contact Me
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}