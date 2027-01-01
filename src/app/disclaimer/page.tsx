import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Health & Fitness Disclaimer",
  description: `Important medical, nutrition, calculator-estimation, and exercise disclaimers for ${siteConfig.name}.`,
  alternates: {
    canonical: "/disclaimer",
  },
  openGraph: {
    title: `Health & Fitness Disclaimer | ${siteConfig.name}`,
    description: `Informational-only notice for workouts, calories, BMI, and progress summaries on ${siteConfig.name}.`,
    url: `${siteConfig.url}/disclaimer`,
  },
};

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      eyebrow="Important Notice"
      title="Health & Fitness Disclaimer"
      description={`Information, guides, calculators, and progress summaries on ${siteConfig.name} are provided for general educational and self-tracking purposes only.`}
    >
      <LegalSection title="1. Not Medical Advice or Professional Review">
        <p>
          {siteConfig.name}, operated by{" "}
          <strong className="text-white">{siteConfig.owner}</strong> in{" "}
          {siteConfig.address.country}, does not provide medical, clinical,
          diagnostic, or licensed dietetic advice.
        </p>
        <p>
          PulseTrack guides and calculators are{" "}
          <strong className="text-white">
            not authored or reviewed by physicians, registered dietitians, or
            other licensed medical professionals
          </strong>{" "}
          unless explicitly stated. Always consult a qualified healthcare
          professional before starting a new exercise program, changing your
          diet, or acting on weight or health metrics.
        </p>
      </LegalSection>

      <LegalSection title="2. Calculator Estimates & Formula Limitations">
        <p>
          Calories burned, macro breakdowns, hydration targets, BMI readings,
          one-rep max estimates, streaks, and automated reviews are mathematical
          estimates based on user-entered inputs and general population
          formulas. Individual metabolism, body composition, injury history,
          medications, and recovery needs vary widely. Never rely on calculator
          outputs as a medical diagnosis or exact prescription.
        </p>
      </LegalSection>

      <LegalSection title="3. Assumption of Risk">
        <p>
          Physical training carries inherent risks, including strain or injury.
          Warm up properly, stop immediately if you experience dizziness, chest
          pain, or sharp discomfort, and seek emergency care when needed.
        </p>
      </LegalSection>

      <LegalSection title="4. Related Links">
        <p>
          See our{" "}
          <Link href="/privacy-policy" className="text-cyan-400 hover:underline">
            Privacy Policy
          </Link>
          ,{" "}
          <Link href="/terms" className="text-cyan-400 hover:underline">
            Terms &amp; Conditions
          </Link>
          ,{" "}
          <Link href="/methodology" className="text-cyan-400 hover:underline">
            Editorial Standards
          </Link>
          , and{" "}
          <Link href="/contact" className="text-cyan-400 hover:underline">
            Contact page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}