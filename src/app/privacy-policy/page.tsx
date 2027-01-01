import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Read the ${siteConfig.name} Privacy Policy to learn how ${siteConfig.owner} collects, uses, stores, and protects account, fitness, cookie, advertising, and contact information.`,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: `Privacy Policy | ${siteConfig.name}`,
    description: `How ${siteConfig.name} handles personal data, fitness logs, cookies, Google AdSense disclosures, and UK/EU/US privacy rights.`,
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
          {siteConfig.name} is an educational fitness, nutrition, and optional
          workout-tracking web application operated by{" "}
          <strong className="text-white">{siteConfig.owner}</strong> from{" "}
          {siteConfig.address.full}. This policy covers our free public guides
          and calculators, optional authenticated tracking features (workouts,
          nutrition, hydration, weight, and goals), and contact form
          submissions.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Collect">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Account Information:</strong> When
            you choose to create an account, we collect your name, email
            address, authentication credentials (stored as hashed values, never
            plain text), role/status flags, and optional profile details such as
            age, gender, height, and activity level.
          </li>
          <li>
            <strong className="text-white">Fitness &amp; Health Logs:</strong>{" "}
            Exercise sessions, calories burned, meal/nutrition entries, water
            intake, body weight entries, and personal goals you voluntarily
            record inside your account.
          </li>
          <li>
            <strong className="text-white">Contact Submissions:</strong> Name,
            email address, topic, and message text submitted through{" "}
            <Link href="/contact" className="text-cyan-400 hover:underline">
              /contact
            </Link>
            . Submissions are stored in our MongoDB database for support and
            review and are not automatically forwarded via an external SMTP
            email relay.
          </li>
          <li>
            <strong className="text-white">Technical &amp; Usage Data:</strong>{" "}
            Standard server request logs, browser type, device attributes, and
            security telemetry processed by our hosting provider to keep the
            service reliable and prevent abuse.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. How We Use Information">
        <ul className="list-disc space-y-2 pl-5">
          <li>Provide, personalize, and maintain your optional fitness dashboards and progress summaries.</li>
          <li>Authenticate users, enforce account security, and prevent unauthorized or blocked access.</li>
          <li>Review and respond to support requests, bug reports, feedback, and privacy inquiries.</li>
          <li>Improve application performance, reliability, and educational guides.</li>
          <li>Comply with applicable legal obligations under the laws of Pakistan.</li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Cookies, Local Storage, Analytics & Google AdSense">
        <p>
          We use essential session cookies for authentication and a browser{" "}
          <code className="text-cyan-300">localStorage</code> entry (
          <code className="text-cyan-300">pulsetrack_cookie_consent_v1</code>)
          to remember your notice interaction. We do{" "}
          <strong className="text-white">not</strong> currently run Google
          Analytics or third-party behavioral analytics trackers on this site.
        </p>
        <p>
          When <strong className="text-white">Google AdSense</strong> is active
          on public content pages, Google and its third-party advertising
          partners may use cookies, web beacons, or similar identifiers to serve
          ads based on your prior visits to this website or other websites.
          Depending on your location and consent choices, ads may be{" "}
          <strong className="text-white">personalized</strong> or{" "}
          <strong className="text-white">non-personalized</strong>. We do not
          display ads on login, registration, or private account dashboard
          pages.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Learn how Google uses information from sites that use its services:{" "}
            <a
              href="https://policies.google.com/technologies/partner-sites"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              Google Partner Sites Policy
            </a>
            .
          </li>
          <li>
            Manage or opt out of personalized Google advertising:{" "}
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              Google My Ad Center
            </a>
            .
          </li>
          <li>
            Opt out of certain third-party advertising cookies (US/global):{" "}
            <a
              href="https://optout.networkadvertising.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              Network Advertising Initiative Opt-Out
            </a>
            .
          </li>
        </ul>
        <p>
          For full storage details, see our{" "}
          <Link href="/cookie-policy" className="text-cyan-400 hover:underline">
            Cookie Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="5. Data Sharing & Third-Party Infrastructure">
        <p>
          We do not sell your personal health logs or account records as
          standalone data lists. We share limited data only with infrastructure
          providers required to operate the service:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Hosting:</strong> Netlify (serves the
            web application and processes standard HTTP request logs).
          </li>
          <li>
            <strong className="text-white">Database:</strong> MongoDB (stores
            optional user accounts, fitness logs, and contact form messages).
          </li>
          <li>
            <strong className="text-white">Advertising (when enabled):</strong>{" "}
            Google AdSense on eligible public content pages.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="6. Privacy Rights (EU/EEA, UK & US Visitors)">
        <p>
          Depending on where you live, you may have the following rights
          regarding your personal information:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">EU/EEA (GDPR) &amp; UK (UK GDPR):</strong>{" "}
            You may request access, rectification, erasure, restriction of
            processing, data portability, or object to processing where our
            lawful basis is legitimate interest or consent (such as advertising
            cookies). You also have the right to withdraw consent at any time
            and to lodge a complaint with your local data protection supervisory
            authority (such as the UK Information Commissioner&apos;s Office —{" "}
            <a
              href="https://ico.org.uk/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:underline"
            >
              ico.org.uk
            </a>
            ).
          </li>
          <li>
            <strong className="text-white">United States (California CCPA/CPRA &amp; State Laws):</strong>{" "}
            You have the right to know what personal information we collect,
            request deletion or correction, not face discrimination for
            exercising privacy rights, and opt out of the &ldquo;sale&rdquo; or
            &ldquo;sharing&rdquo; of personal information for cross-context
            behavioral advertising (note: we do not sell personal fitness logs;
            advertising-related sharing can be controlled via cookie/ad settings
            linked above).
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="7. Data Retention & Security">
        <p>
          We retain account records, fitness logs, and contact messages for as
          long as needed to operate the platform, respond to inquiries, resolve
          disputes, or meet legal requirements. While we apply reasonable
          technical safeguards (including password hashing and HTTPS), no
          internet transmission or storage system can be guaranteed 100% secure.
        </p>
      </LegalSection>

      <LegalSection title="8. Contact & Privacy Requests">
        <p>
          To request access to, correction of, or deletion of your account or
          contact records, reach out to{" "}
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