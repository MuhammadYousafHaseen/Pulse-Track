export const siteConfig = {
  name: "PulseTrack",
  tagline: "Train Smarter. Live Stronger.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://pulsetrackofficial.netlify.app/"
  ).replace(/\/+$/, ""),
  email: "muhammadyousafhaseen@gmail.com",
  owner: "Muhammad Yousaf",
  phone: "+92 321 8971071",
  address: {
    city: "Arifwala",
    postalCode: "57450",
    district: "Pakpattan",
    division: "Sahiwal",
    province: "Punjab",
    country: "Pakistan",
    full: "Arifwala, Postal Code 57450, District Pakpattan, Division Sahiwal, Punjab, Pakistan",
  },
  description:
    "PulseTrack is a personal fitness and workout tracking platform. Log exercises, calories, nutrition, hydration, body weight, and fitness goals with clear progress analytics.",
  ogImage: "/images/dashboard-ui.png",
  lastUpdated: "December 29, 2026",
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || "",
} as const;