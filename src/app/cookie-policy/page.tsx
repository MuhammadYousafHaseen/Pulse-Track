import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Learn how ${siteConfig.name} uses essential cookies, local storage, and Google AdSense advertising technologies.`,
  alternates: {
    canonical: "/cookie-policy",
  },
  openGraph: {
    title: `Cookie Policy | ${siteConfig.name}`,
    description: `Cookie, local storage, and ad personalization disclosures for ${siteConfig.name}.`,
    url: `${siteConfig.url}/cookie-policy`,
  },
};

export default function CookiePolicyPage() {
  return (
    <LegalPageLayout
      eyebrow="Storage & Preferences"
      title="Cookie Policy"
      description={`This Cookie Policy explains how ${siteConfig.name} (operated by ${siteConfig.owner} in ${siteConfig.address.country}) uses cookies and browser storage technologies.`}
    >
      <LegalSection title="1. What Are Cookies & Browser Storage?">
        <p>
          Cookies are small text files stored by your browser. Web applications
          also use <code className="text-cyan-300">localStorage</code> and
          encrypted session tokens to keep signed-in users authenticated and
          record interface notice state.
        </p>
      </LegalSection>

      <LegalSection title="2. Categories We Use">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Strictly Necessary / Auth:</strong>{" "}
            NextAuth session cookies used for authentication, route protection,
            CSRF/security integrity, and core navigation when you sign in.
            Public guides and calculators do not require these cookies.
          </li>
          <li>
            <strong className="text-white">Consent Notice Storage:</strong>{" "}
            The <code className="text-cyan-300">localStorage</code> key{" "}
            <code className="text-cyan-300">pulsetrack_cookie_consent_v1</code>{" "}
            stores whether you selected{" "}
            <code className="text-cyan-300">accepted</code>,{" "}
            <code className="text-cyan-300">essential</code>, or{" "}
            <code className="text-cyan-300">dismissed</code> on our notice
            banner.
          </li>
          <li>
            <strong className="text-white">Advertising Cookies (Google AdSense):</strong>{" "}
            When AdSense is enabled on public content pages, Google and its
            partners may use cookies or similar identifiers to measure ad
            performance, prevent fraud, and—where permitted—serve personalized
            or non-personalized ads.
          </li>
          <li>
            <strong className="text-white">Analytics:</strong> We do{" "}
            <strong className="text-white">not</strong> currently use Google
            Analytics or third-party behavioral analytics cookies.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Managing Cookies & Withdrawing Consent">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Browser controls:</strong> You can
            clear or block cookies and{" "}
            <code className="text-cyan-300">localStorage</code> (including{" "}
            <code className="text-cyan-300">pulsetrack_cookie_consent_v1</code>)
            in your browser settings at any time. Clearing that key will cause
            the notice banner to appear again on your next visit. Note that
            signing in to dashboards requires session cookies.
          </li>
          <li>
            <strong className="text-white">Google Ad Settings:</strong> Manage
            or opt out of personalized Google advertising via{" "}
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
            <strong className="text-white">EU/EEA &amp; UK Consent:</strong>{" "}
            Where required by regional advertising rules, Google-certified
            consent management tools (CMP) will allow you to review, grant, or
            withdraw advertising consent directly from the consent dialog.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="4. Related Policies & Contact">
        <p>
          For full data-handling details, review our{" "}
          <Link href="/privacy-policy" className="text-cyan-400 hover:underline">
            Privacy Policy
          </Link>{" "}
          or contact{" "}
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