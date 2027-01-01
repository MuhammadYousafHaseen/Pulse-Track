import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Home, Mail } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-black px-4 pb-20 pt-32 text-white sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.15),transparent_30%)]" />

        <div className="relative mx-auto max-w-2xl rounded-3xl border border-blue-500/20 bg-white/5 p-8 text-center backdrop-blur-xl sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Error 404
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Page Not Found
          </h1>
          <p className="mt-4 text-sm leading-7 text-gray-400 sm:text-base">
            The page you are looking for may have been moved, renamed, or no
            longer exists. Explore our free fitness guides and calculators below.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-blue-600 to-green-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              <BookOpen className="h-4 w-4 text-green-400" />
              Browse Guides
            </Link>
            <Link
              href="/calculators"
              className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
            >
              <Calculator className="h-4 w-4 text-cyan-400" />
              Calculators
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-5 border-t border-white/10 pt-6 text-xs text-gray-400">
            <Link
              href="/about"
              className="inline-flex items-center gap-1 hover:text-cyan-400"
            >
              About PulseTrack
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 hover:text-green-400"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact Support
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}