import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calculator, Clock, User } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { GUIDE_ARTICLES, getGuideBySlug } from "@/lib/guides-data";
import { siteConfig } from "@/lib/site-config";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return GUIDE_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getGuideBySlug(slug);

  if (!article) {
    return {
      title: "Guide Not Found",
    };
  }

  return {
    title: article.seoTitle,
    description: article.seoDescription,
    alternates: {
      canonical: `/guides/${article.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${article.seoTitle} | ${siteConfig.name}`,
      description: article.seoDescription,
      url: `${siteConfig.url}/guides/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [article.author],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.seoDescription,
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getGuideBySlug(slug);

  if (!article) {
    notFound();
  }

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.seoTitle,
    description: article.seoDescription,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    mainEntityOfPage: `${siteConfig.url}/guides/${article.slug}`,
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
        name: "Guides",
        item: `${siteConfig.url}/guides`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: `${siteConfig.url}/guides/${article.slug}`,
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/guides"
            className="mb-8 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-green-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Guides
          </Link>

          <header className="mb-10">
            <span className="inline-flex rounded-full border border-blue-500/20 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-green-400">
              {article.category}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              {article.title}
            </h1>

            <p className="mt-4 text-base leading-7 text-gray-400 sm:text-lg">
              {article.excerpt}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-cyan-400" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-green-400" />
                {article.readTime}
              </span>
              <span>Updated: {article.updatedAt}</span>
            </div>
          </header>

          <article className="space-y-8 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-gray-300 backdrop-blur-xl sm:p-10">
            {article.sections.map((section) => (
              <section
                key={section.heading}
                className="space-y-3 border-b border-blue-500/10 pb-6 last:border-b-0 last:pb-0"
              >
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-7 text-gray-300 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-gray-300 sm:text-base">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {article.relatedCalculator && (
              <div className="rounded-2xl border border-green-500/30 bg-green-500/5 p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <Calculator className="mt-0.5 h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-semibold text-white">
                        Try the Related Free Tool
                      </p>
                      <p className="mt-1 text-sm text-gray-400">
                        {article.relatedCalculator.note}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={article.relatedCalculator.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-linear-to-r from-blue-600 to-green-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    {article.relatedCalculator.label}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {article.sources && article.sources.length > 0 && (
              <div className="border-t border-blue-500/10 pt-5 text-xs text-gray-400">
                <p className="font-semibold uppercase tracking-wider text-gray-300">
                  Sources &amp; Further Reading
                </p>
                <ul className="mt-2 space-y-1">
                  {article.sources.map((src) => (
                    <li key={src.url}>
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-cyan-400 hover:underline"
                      >
                        {src.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-blue-500/20 bg-black/40 p-4 text-xs leading-6 text-gray-400">
              This guide is for general educational purposes only and is not
              medical advice. Consult a qualified healthcare professional before
              changing your exercise or nutrition plan. See our{" "}
              <Link
                href="/disclaimer"
                className="text-cyan-400 hover:underline"
              >
                Health &amp; Fitness Disclaimer
              </Link>{" "}
              and{" "}
              <Link
                href="/methodology"
                className="text-cyan-400 hover:underline"
              >
                Methodology
              </Link>
              .
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}