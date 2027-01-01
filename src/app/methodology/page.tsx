import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Editorial Standards, Methodology & Review Criteria",
  description: `How ${siteConfig.name} researches guides, fact-checks content, handles corrections, and calculates BMI, hydration, calorie, and workout metrics.`,
  alternates: {
    canonical: "/methodology",
  },
  openGraph: {
    title: `Editorial Standards & Methodology | ${siteConfig.name}`,
    description: `Transparent editorial workflow, source hierarchy, correction policy, and calculator formulas behind ${siteConfig.name}.`,
    url: `${siteConfig.url}/methodology`,
  },
};

export default function MethodologyPage() {
  return (
    <LegalPageLayout
      eyebrow="Transparency & Standards"
      title="Editorial Standards & Methodology"
      description={`This page explains how ${siteConfig.name} researches, writes, updates, and corrects educational guides—and how our calculators and tracking formulas work.`}
    >
      <LegalSection title="1. Self-Reported Tracking Data">
        <p>
          Every dashboard metric on {siteConfig.name} is driven directly by the
          information you enter (exercise duration, sets, reps, calories burned,
          meals, water intake, height, and weight). Accuracy depends on the
          consistency and accuracy of your entries.
        </p>
      </LegalSection>

      <LegalSection title="2. Body Mass Index (BMI)">
        <p>
          Where BMI is shown, it uses the standard formula:{" "}
          <strong className="text-white">
            weight (kg) ÷ [height (m)]²
          </strong>
          . BMI is a broad population-level screening metric and does not
          distinguish between muscle mass, bone density, and body fat.
        </p>
      </LegalSection>

      <LegalSection title="3. Calorie & Macro Totals">
        <p>
          Daily calorie intake, macronutrient splits, and workout calorie burn
          reflect summed values from your logged meals and workouts. Food
          labels, portion estimates, and exercise burn figures naturally vary
          between individuals.
        </p>
      </LegalSection>

      <LegalSection title="4. Hydration Targets & Goal Progress">
        <p>
          Default hydration goals (such as 2,000 ml per day) serve as a general
          starting point you can adjust based on climate, body size, and
          training sweat loss. Goal progress percentages reflect the ratio
          between your logged progress and the target you set.
        </p>
      </LegalSection>

      <LegalSection title="5. Editorial Standards & Research Process">
        <p>
          Articles published in our{" "}
          <Link href="/guides" className="text-cyan-400 hover:underline">
            Guides hub
          </Link>{" "}
          are authored and maintained by{" "}
          <strong className="text-white">{siteConfig.owner}</strong> for general
          education and sustainable habit-building. We do not publish
          crash-diet advice, guaranteed weight-loss promises, or paid product
          endorsements disguised as guides.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Source hierarchy:</strong> Claims are
            grounded in established public-health and sports-science
            organisations such as the CDC, NHS, WHO, ACSM, MedlinePlus, NIDDK,
            ISSN, and health.gov where applicable.
          </li>
          <li>
            <strong className="text-white">Fact-checking:</strong> Numbers,
            guidelines, and formulas are checked against the cited official
            pages before publication, with clickable links listed at the bottom
            of each guide.
          </li>
          <li>
            <strong className="text-white">No clinical review claim:</strong>{" "}
            PulseTrack guides and calculators are{" "}
            <strong className="text-white">
              not authored or reviewed by licensed physicians, registered
              dietitians, or other licensed medical professionals
            </strong>{" "}
            unless explicitly stated. Always consult a qualified healthcare
            professional for personal medical advice.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Update Cadence & Content Correction Policy">
        <p>
          Each guide displays both its <strong className="text-white">Published</strong>{" "}
          and <strong className="text-white">Updated</strong> dates so readers
          can see when content was last reviewed.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">How to report an error:</strong> If
            you spot an inaccurate figure, broken source link, or calculation
            issue, contact{" "}
            <strong className="text-white">{siteConfig.owner}</strong> via{" "}
            <Link href="/contact" className="text-cyan-400 hover:underline">
              /contact
            </Link>{" "}
            or email{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-cyan-400 hover:underline"
            >
              {siteConfig.email}
            </a>
            .
          </li>
          <li>
            <strong className="text-white">How corrections are handled:</strong>{" "}
            Reported errors are checked against the cited primary source. When a
            material change is made to facts, formulas, or recommendations, the
            guide is updated and its{" "}
            <code className="text-cyan-300">updatedAt</code> date is revised.
          </li>
        </ul>
      </LegalSection>
    </LegalPageLayout>
  );
}