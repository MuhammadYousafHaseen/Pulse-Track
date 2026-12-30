import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Read the ${siteConfig.name} Privacy Policy to learn how Muhammad Yousaf collects, uses, stores, and protects account, fitness, and contact information in Pakistan.`,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    description: `How ${siteConfig.name} handles personal data, fitness logs, cookies, and privacy requests.`,
    url: `${siteConfig.url}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Privacy"
      title="Privacy Policy"
      description={`This Privacy Policy explains how ${siteConfig.name} ("we," "our," or "us"), operated by ${siteConfig.owner} in ${siteConfig.address.country}, collects, uses, safeguards, and shares information when you use ${siteConfig.url}.`}
    >
      <LegalSection title="1. Operator & Scope">
        <p>
          {siteConfig.name} is a personal fitness and wellness tracking platform
          operated by <strong className="text-white">{siteConfig.owner}</strong>{" "}
          from {siteConfig.address.full}. This policy covers public pages,
          authenticated fitness tracking features (workouts, nutrition, hydration,
          weight, and goals), and contact submissions sent through our site.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Collect">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Account Information:</strong> Name,
            email address, authentication credentials (stored as hashed values,
            never plain text), role/status flags, and optional profile details
            such as age, gender, height, and activity level.
          </li>
          <li>
            <strong className="text-white">Fitness &amp; Health Logs:</strong>{" "}
            Exercise sessions, calories burned, meal/nutrition entries, water
            intake, body weight entries, and personal goals you voluntarily
            record.
          </li>
          <li>
            <strong className="text-white">Contact Submissions:</strong> Name,
            email address, topic, and message text submitted through{" "}
            <Link href="/contact" className="text-cyan-400 hover:underline">
              /contact
            </Link>{" "}
            and stored in our database for support and moderation.
          </li>
          <li>
            <strong className="text-white">Technical &amp; Usage Data:</strong>{" "}
            Browser type, device attributes, approximate request logs, and
            security telemetry needed to keep the service reliable and prevent
            abuse.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How We Use Information">
        <ul className="list-disc space-y-2 pl-5">
          <li>Provide, personalize, and maintain your fitness dashboards and progress summaries.</li>
          <li>Authenticate users, enforce account security, and prevent unauthorized or blocked access.</li>
          <li>Respond to support tickets, bug reports, feedback, and privacy inquiries.</li>
          <li>Improve application performance, reliability, and editorial guidance.</li>
          <li>Comply with applicable legal obligations under the laws of Pakistan.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Cookies, Local Storage & Advertising">
        <p>
          We use essential session tokens, cookies, and browser storage (such as{" "}
          <code className="text-cyan-300">localStorage</code> or{" "}
          <code className="text-cyan-300">sessionStorage</code>) to keep you
          signed in and preserve UI state. If Google AdSense or analytics tags
          are active on public pages, third-party vendors may also use cookies
          or similar identifiers in accordance with their own policies.
        </p>
        <p>
          For full details on storage categories and ad personalization controls,
          see our dedicated{" "}
          <Link href="/cookie-policy" className="text-cyan-400 hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="5. Data Sharing & Third-Party Infrastructure">
        <p>
          We do not sell your personal health logs as standalone data lists. We
          may share limited data with infrastructure providers required to run
          the service—such as database hosting (MongoDB), deployment hosting,
          and advertising/analytics networks on public pages—subject to
          contractual and security safeguards.
        </p>
      </LegalSection>

      <LegalSection title="6. Data Retention & Security">
        <p>
          We retain account records, fitness logs, and contact messages for as
          long as needed to operate the platform, resolve disputes, or meet
          legal requirements. While we apply reasonable technical safeguards, no
          internet transmission or storage system can be guaranteed 100% secure.
        </p>
      </LegalSection>

      <LegalSection title="7. Your Rights & Contact">
        <p>
          You may request access to, correction of, or deletion of your account
          or contact records by reaching out to{" "}
          <strong className="text-white">{siteConfig.owner}</strong> at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-cyan-400 hover:underline"
          >
            {siteConfig.email}
          </a>{" "}
          or via our{" "}
          <Link href="/contact" className="text-cyan-400 hover:underline">
            Contact page
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPageLayout>
  );
}