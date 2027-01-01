export type GuideArticle = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  imageUrl?: string;         // Featured image path
  imageAlt?: string;         // Alt text for accessibility and SEO
  relatedCalculator?: {
    label: string;
    href: string;
    note: string;
  };
  sources?: Array<{
    label: string;
    url: string;
  }>;
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  // Rich features for AdSense / SEO depth:
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
};

// Keep your existing GUIDE_ARTICLES array below this interface...
export const GUIDE_ARTICLES: GuideArticle[] = [
  // (Your 27 existing articles go here)
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDE_ARTICLES.find((article) => article.slug === slug);
}