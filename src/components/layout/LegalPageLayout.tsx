import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/site-config";

type LegalPageLayoutProps = {
  eyebrow: string;
  title: string;
  description: string;
  showLastUpdated?: boolean;
  children: React.ReactNode;
};

export default function LegalPageLayout({
  eyebrow,
  title,
  description,
  showLastUpdated = true,
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <Navbar />

      <main className="relative flex-1 overflow-hidden bg-black pb-20 pt-28 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.15),transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(34,197,94,0.15),transparent_30%)]" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-green-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

          <header className="mb-10">
            <div className="mb-4 inline-flex rounded-full border border-blue-500/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-green-400 backdrop-blur-xl">
              {eyebrow}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              {title}
            </h1>

            <p className="mt-4 max-w-3xl text-base leading-7 text-gray-400 sm:text-lg">
              {description}
            </p>

            {showLastUpdated && (
              <p className="mt-4 text-sm text-gray-500">
                Last updated:{" "}
                <span className="text-gray-300">{siteConfig.lastUpdated}</span>
              </p>
            )}
          </header>

          <article className="space-y-8 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-gray-300 backdrop-blur-xl sm:p-10">
            {children}
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}

type LegalSectionProps = {
  title: string;
  children: React.ReactNode;
};

export function LegalSection({ title, children }: LegalSectionProps) {
  return (
    <section className="space-y-3 border-b border-blue-500/10 pb-6 last:border-b-0 last:pb-0">
      <h2 className="text-xl font-bold text-white sm:text-2xl">{title}</h2>
      <div className="space-y-3 text-sm leading-7 text-gray-300 sm:text-base">
        {children}
      </div>
    </section>
  );
}
