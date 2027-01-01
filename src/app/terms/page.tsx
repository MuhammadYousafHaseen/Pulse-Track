import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Review the Terms & Conditions governing free guides, calculators, optional accounts, fitness logs, and use of ${siteConfig.name}.`,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: `Terms & Conditions | ${siteConfig.name}`,
    description: `Terms of service for ${siteConfig.name}, operated by ${siteConfig.owner} in ${siteConfig.address.country}.`,
    url: `${siteConfig.url}/terms`,
  },
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Terms of Service"
      title="Terms & Conditions"
      description={`By accessing or using ${siteConfig.name} (${siteConfig.url}), operated by ${siteConfig.owner}, you agree to these Terms & Conditions.`}
    >
      <LegalSection title="1. Public Access & Optional Accounts">
        <p>
          All educational fitness guides and health calculators on{" "}
          {siteConfig.name} are free to access publicly without registration.
          Creating an account is completely optional and is only required if you
          choose to save personal workouts, nutrition logs, hydration entries,
          body weight records, and goals.
        </p>
        <p>
          When creating an account, you are responsible for providing accurate
          details and keeping your login credentials confidential. We reserve
          the right to suspend or block accounts that violate these terms,
          attempt unauthorized access, or abuse platform resources.
        </p>
      </LegalSection>

      <LegalSection title="2. Acceptable Use">
        <ul className="list-disc space-y-2 pl-5">
          <li>Do not scrape, reverse-engineer, overload, or disrupt APIs or routes.</li>
          <li>Do not submit unlawful, defamatory, harmful, or spam content via forms or accounts.</li>
          <li>Use fitness logs and progress summaries for personal tracking purposes.</li>
        </ul>
      </LegalSection>

      <LegalSection title="3. User Content & Intellectual Property">
        <p>
          You retain ownership of the personal workout, nutrition, and goal
          entries you log, while granting {siteConfig.name} a limited license
          to store and display them to you inside the service. Platform code,
          branding, layouts, and original guides belong to{" "}
          <strong className="text-white">{siteConfig.owner}</strong> or their
          respective licensors.
        </p>
      </LegalSection>

      <LegalSection title="4. No Medical Guarantee & Limitation of Liability">
        <p>
          {siteConfig.name} is provided on an &ldquo;as is&rdquo; and
          &ldquo;as available&rdquo; basis. Please read our{" "}
          <Link href="/disclaimer" className="text-cyan-400 hover:underline">
            Health &amp; Fitness Disclaimer
          </Link>
          . To the maximum extent permitted by law, {siteConfig.name} and{" "}
          {siteConfig.owner} are not liable for indirect, incidental, or
          consequential damages arising from your use of the platform.
        </p>
      </LegalSection>

      <LegalSection title="5. Governing Law & Contact">
        <p>
          These terms are governed by the laws of{" "}
          <strong className="text-white">{siteConfig.address.country}</strong>,
          without prejudice to mandatory consumer protections that may apply.
          Questions can be sent to{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-cyan-400 hover:underline"
          >
            {siteConfig.email}
          </a>{" "}
          or via{" "}
          <Link href="/contact" className="text-cyan-400 hover:underline">
            /contact
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}