import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  BarChart3,
  Droplets,
  Dumbbell,
  Goal,
  Salad,
  Weight,
} from "lucide-react";

import LegalPageLayout, {
  LegalSection,
} from "@/components/layout/LegalPageLayout";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about PulseTrack, our mission to make personal workout, nutrition, hydration, weight, and goal tracking simple and accessible for everyday individuals.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About ${siteConfig.name}`,
    description:
      "Learn about PulseTrack, our mission, core fitness tracking features, and commitment to transparent, user-first health tracking.",
    url: `${siteConfig.url}/about`,
  },
};

const capabilities = [
  {
    icon: Dumbbell,
    title: "Workout & Exercise Logging",
    text: "Record exercises, sets, reps, duration, and estimated calories burned across strength training, cardio, and general fitness sessions.",
  },
  {
    icon: Salad,
    title: "Nutrition & Calorie Tracking",
    text: "Log daily meals and keep an eye on calories, protein, carbohydrates, and fats to align your diet with your fitness targets.",
  },
  {
    icon: Droplets,
    title: "Daily Hydration Tracking",
    text: "Track water intake against a personalized daily hydration target to stay consistent throughout the day.",
  },
  {
    icon: Weight,
    title: "Weight & BMI Progress",
    text: "Monitor body weight entries over time alongside calculated BMI so you can spot realistic, steady trends.",
  },
  {
    icon: Goal,
    title: "Personal Fitness Goals",
    text: "Create structured goals for weight loss, muscle gain, or maintaining fitness, and review progress as you log activity.",
  },
  {
    icon: BarChart3,
    title: "Visual Progress Analytics",
    text: "Review clear charts and summaries inside your private dashboard to understand consistency, streaks, and weekly trends.",
  },
];

export default function AboutPage() {
  return (
    <LegalPageLayout
      eyebrow={`About ${siteConfig.name}`}
      title="Built to Make Everyday Fitness Tracking Simple"
      description={`${siteConfig.name} helps individuals stay consistent with workouts, nutrition, hydration, body metrics, and personal health goals in one straightforward dashboard.`}
      showLastUpdated={false}
    >
      <LegalSection title="Our Mission">
        <p>
          Building healthier habits rarely fails from a lack of motivation — it
          usually stalls when tracking feels scattered across notebooks,
          spreadsheets, and complicated apps. Our mission with{" "}
          <strong className="text-white">{siteConfig.name}</strong> is to bring
          the essentials of personal fitness tracking together in a fast,
          focused web platform that anyone can understand and use every day.
        </p>
        <p>
          Whether you are starting your first routine or logging structured
          training weeks, {siteConfig.name} gives you clear visibility into what
          you actually did, ate, drank, and achieved — so your progress is based
          on real logs rather than guesswork.
        </p>
      </LegalSection>

      <LegalSection title="Who PulseTrack Is For">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong className="text-white">Beginners</strong> looking for a
            simple exercise log and daily hydration/calorie habits without
            overwhelming setup.
          </li>
          <li>
            <strong className="text-white">Gym &amp; strength enthusiasts</strong>{" "}
            tracking sets, reps, workout history, and consistency over time.
          </li>
          <li>
            <strong className="text-white">Weight management users</strong>{" "}
            balancing daily calories, macros, water intake, and weight trends.
          </li>
          <li>
            <strong className="text-white">Busy individuals</strong> who want
            one clean place on desktop or mobile to check goals in seconds.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="What You Can Track">
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {capabilities.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-blue-500/15 bg-black/40 p-4"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-green-500">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-gray-400">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </LegalSection>

      <LegalSection title="Pricing &amp; Future Development">
        <p>
          {siteConfig.name} is currently{" "}
          <strong className="text-white">free to use</strong> for individual
          accounts. We are actively developing optional advanced tracking and
          analytics features planned as future premium upgrades for users who
          want deeper insights. Core tracking tools remain straightforward and
          accessible.
        </p>
      </LegalSection>

      <LegalSection title="Health Transparency">
        <p>
          {siteConfig.name} is a personal fitness logging and informational tool,
          not a medical device or healthcare provider. It does not diagnose,
          treat, or prevent any medical condition. Always consult a qualified
          physician or licensed fitness professional before starting a new
          exercise or nutrition program. Read our full{" "}
          <Link
            href="/disclaimer"
            className="text-green-400 underline-offset-4 hover:underline"
          >
            Health &amp; Fitness Disclaimer
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="Who Runs PulseTrack">
        <p>
          {siteConfig.name} is independently built and operated by{" "}
          <strong className="text-white">{siteConfig.owner}</strong>, based in{" "}
          {siteConfig.address.full}. We believe in transparent policies and
          direct support for every user.
        </p>
        <div className="mt-3 rounded-2xl border border-green-500/20 bg-black/40 p-4 text-sm">
          <p className="flex items-center gap-2 font-medium text-green-400">
            <Activity className="h-4 w-4" />
            Reach Out Anytime
          </p>
          <p className="mt-2 text-gray-300">
            Email:{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-cyan-400 hover:underline"
            >
              {siteConfig.email}
            </a>
          </p>
          <p className="mt-1 text-gray-300">Phone: {siteConfig.phone}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-3 pt-1">
          <Link
            href="/auth/register"
            className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-green-500 px-6 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Create Free Account
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full border border-blue-500/30 bg-white/5 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Contact Us
          </Link>
          <Link
            href="/privacy-policy"
            className="inline-flex items-center rounded-full border border-blue-500/20 px-6 py-2.5 text-sm font-medium text-gray-300 transition hover:text-cyan-400"
          >
            Privacy Policy
          </Link>
        </div>
      </LegalSection>
    </LegalPageLayout>
  );
}
