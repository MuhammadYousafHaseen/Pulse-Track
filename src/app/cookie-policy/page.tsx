import type { Metadata } from "next";
import Link from "next/link";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Learn how ${siteConfig.name} uses cookies, local storage, session tokens, and advertising technologies.`,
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
          Cookies are small text files stored by your browser. Modern web
          applications also use <code className="text-cyan-300">localStorage</code>,{" "}
          <code className="text-cyan-300">sessionStorage</code>, and encrypted
          session tokens to remember authentication states and interface
          preferences.
        </p>
      </LegalSection>

      <LegalSection title="2. Categories We Use">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Strictly Necessary / Auth:</strong>{" "}
            Used for NextAuth session handling, route protection, CSRF/security
            integrity, and core navigation. These cannot be disabled if you use
            authenticated dashboards.
          </li>
          <li>
            <strong className="text-white">Functional Preferences:</strong>{" "}
            Remember UI states, form convenience settings, and display choices.
          </li>
          <li>
            <strong className="text-white">Analytics &amp; Advertising:</strong>{" "}
            When enabled, services such as Google AdSense may use cookies or
            identifiers to measure ad performance, prevent fraud, and—where
            permitted—personalize ads.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Managing Cookies & Ad Personalization">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Clear or block cookies and site storage directly inside your
            browser settings (note that signing in to dashboards requires
            session cookies).
          </li>
          <li>
            Manage Google ad personalization preferences through Google&apos;s
            Ad Settings controls when ads are served.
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