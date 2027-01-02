
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Clock,
  HelpCircle,
  Table,
  User,
} from "lucide-react";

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

  const articleImage = article.imageUrl
    ? `${siteConfig.url}${article.imageUrl}`
    : undefined;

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
      images: articleImage
        ? [{ url: articleImage, alt: article.imageAlt || article.title }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.seoDescription,
      images: articleImage ? [articleImage] : undefined,
    },
  };
}

export default async function GuideDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const article = getGuideBySlug(slug);

  if (!article) {
    notFound();
  }

  // Google Structured Data for Article
  const articleJsonLd: {
    "@context": string;
    "@type": string;
    headline: string;
    description: string;
    author: { "@type": string; name: string };
    publisher: { "@type": string; name: string; url: string };
    datePublished: string;
    dateModified: string;
    mainEntityOfPage: string;
    image?: string;
  } = {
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

  if (article.imageUrl) {
    articleJsonLd.image = `${siteConfig.url}${article.imageUrl}`;
  }

  // Google Structured Data for FAQs
  const faqJsonLd = article.faqs
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: article.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      }
    : null;

  // Google Structured Data for Breadcrumbs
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

        {/* STRUCTURED DATA */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(articleJsonLd),
          }}
        />

        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(faqJsonLd),
            }}
          />
        )}

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbJsonLd),
          }}
        />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* BACK TO GUIDES */}
          <Link
            href="/guides"
            className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-green-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Guides
          </Link>

          {/* ARTICLE HEADER */}
          <header className="mb-8">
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
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 transition hover:text-cyan-300"
              >
                <User className="h-4 w-4 text-cyan-400" />
                {article.author}
              </Link>

              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-green-400" />
                {article.readTime}
              </span>

              <span>Published: {article.publishedAt}</span>
              <span>Updated: {article.updatedAt}</span>
            </div>
          </header>

          {/* FEATURED IMAGE */}
          {article.imageUrl && (
            <div className="relative mb-10 aspect-video overflow-hidden rounded-3xl border border-blue-500/20 bg-white/5">
              <Image
                src={article.imageUrl}
                alt={article.imageAlt || article.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 85vw, 900px"
              />
            </div>
          )}

          <article className="space-y-8 rounded-3xl border border-blue-500/20 bg-white/5 p-6 text-gray-300 backdrop-blur-xl sm:p-10">

            {/* CONTENT SECTIONS */}
            {article.sections.map((section, sectionIndex) => (
              <section
                key={`${section.heading}-${sectionIndex}`}
                className="space-y-3 border-b border-blue-500/10 pb-6 last:border-b-0 last:pb-0"
              >
                <h2 className="text-xl font-bold text-white sm:text-2xl">
                  {section.heading}
                </h2>

                {/* PARAGRAPHS */}
                {section.paragraphs?.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-sm leading-7 text-gray-300 sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {/* BULLET POINTS */}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-gray-300 sm:text-base">
                    {section.bullets.map((bullet, index) => (
                      <li key={index}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {/* SECTION-LEVEL TABLE */}
                {section.table && (
                  <div className="mt-5 space-y-3">
                    <div className="flex items-center gap-2">
                      <Table className="h-5 w-5 text-green-400" />

                      <h3 className="text-lg font-bold text-white">
                        {section.table.caption || "Key Reference Data"}
                      </h3>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-blue-500/20 bg-black/40">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-blue-500/20 bg-white/5">
                            {section.table.headers.map((header, index) => (
                              <th
                                key={index}
                                className="px-4 py-3.5 font-semibold text-white"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>

                        <tbody className="divide-y divide-blue-500/10">
                          {section.table.rows.map((row, rowIndex) => (
                            <tr
                              key={rowIndex}
                              className="transition hover:bg-white/5"
                            >
                              {row.map((cell, cellIndex) => (
                                <td
                                  key={cellIndex}
                                  className="px-4 py-3 text-gray-300"
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* ARTICLE-LEVEL DATA TABLE */}
            {article.table && (
              <section className="space-y-3 border-t border-blue-500/10 pt-6">
                <div className="flex items-center gap-2">
                  <Table className="h-5 w-5 text-green-400" />

                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    {article.table.caption || "Key Reference Data"}
                  </h2>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-blue-500/20 bg-black/40">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-blue-500/20 bg-white/5">
                        {article.table.headers.map((header, index) => (
                          <th
                            key={index}
                            className="px-4 py-3.5 font-semibold text-white"
                          >
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-blue-500/10">
                      {article.table.rows.map((row, rowIndex) => (
                        <tr
                          key={rowIndex}
                          className="transition hover:bg-white/5"
                        >
                          {row.map((cell, cellIndex) => (
                            <td
                              key={cellIndex}
                              className="px-4 py-3 text-gray-300"
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* RELATED CALCULATOR BOX */}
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

            {/* FAQ SECTION */}
            {article.faqs && article.faqs.length > 0 && (
              <section className="space-y-4 border-t border-blue-500/10 pt-6">
                <div className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-cyan-400" />

                  <h2 className="text-xl font-bold text-white sm:text-2xl">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="space-y-4">
                  {article.faqs.map((faq, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-blue-500/20 bg-black/30 p-4 sm:p-5"
                    >
                      <h3 className="font-semibold text-white sm:text-base">
                        {faq.question}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-300">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* SOURCES & CITATIONS */}
            {article.sources && article.sources.length > 0 && (
              <div className="border-t border-blue-500/10 pt-5 text-xs text-gray-400">
                <p className="font-semibold uppercase tracking-wider text-gray-300">
                  Sources &amp; Further Reading
                </p>

                <p className="mt-1 text-gray-500">
                  Sources are general public-health or sports-science references
                  and do not constitute individualized medical advice.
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

            {/* AUTHOR & REVIEW STATUS BOX */}
            <div className="rounded-2xl border border-cyan-500/20 bg-black/30 p-4 text-xs leading-6 text-gray-400 sm:p-5">
              <p className="font-semibold text-white">
                Written by {article.author}
              </p>

              <p className="mt-1">
                Independent web developer and educator—not a physician,
                registered dietitian, or licensed medical professional. This
                guide is for general educational purposes only and is not
                medical advice. Read more on our{" "}
                <Link
                  href="/about"
                  className="text-cyan-400 hover:underline"
                >
                  About
                </Link>
                ,{" "}
                <Link
                  href="/methodology"
                  className="text-cyan-400 hover:underline"
                >
                  Editorial Standards
                </Link>
                , and{" "}
                <Link
                  href="/disclaimer"
                  className="text-cyan-400 hover:underline"
                >
                  Health &amp; Fitness Disclaimer
                </Link>{" "}
                pages.
              </p>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </>
  );
}
