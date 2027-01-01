import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, PhoneCall } from "lucide-react";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import ContactForm from "@/components/layout/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with PulseTrack for account support, workout and nutrition tracking feedback, privacy inquiries, or partnership questions.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact ${siteConfig.name}`,
    description:
      "Reach the PulseTrack team directly by email or phone for support, feedback, privacy requests, or business inquiries.",
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <LegalPageLayout
      eyebrow="Support & Contact"
      title="Contact PulseTrack"
      description="Have a question about your account, feedback on a feature, or a privacy request? Send us a message and we will get back to you as soon as possible."
      showLastUpdated={false}
    >
      <LegalSection title="Direct Contact Details">
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-blue-500/15 bg-black/40 p-4">
            <div className="flex items-center gap-2 text-cyan-400">
              <Mail className="h-4 w-4" />
              <span className="text-sm font-semibold">Email</span>
            </div>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 block break-all text-sm text-gray-200 hover:text-cyan-400 hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="rounded-2xl border border-blue-500/15 bg-black/40 p-4">
            <div className="flex items-center gap-2 text-green-400">
              <PhoneCall className="h-4 w-4" />
              <span className="text-sm font-semibold">Phone</span>
            </div>
            <a
              href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
              className="mt-2 block text-sm text-gray-200 hover:text-green-400 hover:underline"
            >
              {siteConfig.phone}
            </a>
          </div>

          <div className="rounded-2xl border border-blue-500/15 bg-black/40 p-4">
            <div className="flex items-center gap-2 text-blue-400">
              <MapPin className="h-4 w-4" />
              <span className="text-sm font-semibold">Mailing Address</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-gray-300">
              {siteConfig.owner}
              <br />
              {siteConfig.address.full}
            </p>
          </div>

          <div className="rounded-2xl border border-blue-500/15 bg-black/40 p-4">
            <div className="flex items-center gap-2 text-green-400">
              <Clock className="h-4 w-4" />
              <span className="text-sm font-semibold">Response Time</span>
            </div>
            <p className="mt-2 text-sm leading-6 text-gray-300">
              We typically respond to inquiries within{" "}
              <strong className="text-white">24–48 business hours</strong>{" "}
              (Monday–Saturday, Pakistan Standard Time).
            </p>
          </div>
        </div>
      </LegalSection>

      <LegalSection title="Send a Message">
        <p className="text-gray-400">
          Fill out the form below to submit your message—we store it securely and review inquiries regularly, or
          email us anytime at{" "}
          <strong className="text-white">{siteConfig.email}</strong>.
        </p>
        <div className="pt-2">
          <ContactForm />
        </div>
      </LegalSection>

      <LegalSection title="Helpful Links Before You Reach Out">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Questions about how your data and cookies are handled:{" "}
            <Link
              href="/privacy-policy"
              className="text-cyan-400 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              href="/cookie-policy"
              className="text-cyan-400 hover:underline"
            >
              Cookie Policy
            </Link>
            .
          </li>
          <li>
            Platform rules and account terms:{" "}
            <Link href="/terms" className="text-cyan-400 hover:underline">
              Terms of Service
            </Link>
            .
          </li>
          <li>
            Important medical &amp; fitness usage notice:{" "}
            <Link href="/disclaimer" className="text-cyan-400 hover:underline">
              Health &amp; Fitness Disclaimer
            </Link>
            .
          </li>
        </ul>
      </LegalSection>
    </LegalPageLayout>
  );
}