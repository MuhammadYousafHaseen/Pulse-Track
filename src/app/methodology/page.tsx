import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Methodology & Review Criteria",
  description: `How ${siteConfig.name} calculates BMI, hydration baselines, calorie tracking totals, and workout progress summaries.`,
  alternates: {
    canonical: "/methodology",
  },
  openGraph: {
    title: `Methodology & Review Criteria | ${siteConfig.name}`,
    description: `Transparent formulas, assumptions, and limitations behind ${siteConfig.name}'s fitness tracking features.`,
    url: `${siteConfig.url}/methodology`,
  },
};

export default function MethodologyPage() {
  return (
    <LegalPageLayout
      eyebrow="Transparency & Standards"
      title="Methodology & Review Criteria"
      description={`This page explains how ${siteConfig.name} summarizes your logged workouts, calories, hydration, body weight, and goals—and where the limitations lie.`}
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

      <LegalSection title="5. Editorial Standards for Guides">
        <p>
          Articles published in our{" "}
          <Link href="/guides" className="text-cyan-400 hover:underline">
            Guides hub
          </Link>{" "}
          are written for general education and sustainable habit-building. We
          avoid extreme crash-diet advice and encourage consulting qualified
          healthcare professionals for personalized medical guidance.
        </p>
      </LegalSection>

      <LegalSection title="6. Feedback & Corrections">
        <p>
          If you spot an error in a guide or calculation, let{" "}
          <strong className="text-white">{siteConfig.owner}</strong> know via{" "}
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
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}