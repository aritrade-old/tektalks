const DEFAULT_BOOKING_URL = "https://cal.com/revexconsultancy/20min?overlayCalendar=true";
const DEFAULT_BUSINESS_EMAIL = "revexconsultancy@gmail.com";

function clean(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function withoutTrailingSlash(url: string) {
  return url.replace(/\/+$/, "");
}

function resolveSiteUrl() {
  const explicit = clean(process.env.NEXT_PUBLIC_SITE_URL);
  if (explicit) return withoutTrailingSlash(explicit);
  const vercelProduction =
    clean(process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL) ??
    clean(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    clean(process.env.VERCEL_URL);
  if (vercelProduction) return `https://${withoutTrailingSlash(vercelProduction)}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "RevEx Consultancy",
  shortName: "RevEx",
  logoText: "REVEX",
  logoSubtext: "CONSULTANCY",
  tagline: "We Build Conversations. You Build Customers.",
  positioning: "Your revenue generation partner: sales, marketing & growth.",
  description:
    "RevEx Consultancy is your revenue generation partner across sales, marketing and growth: a free revenue consultation, then outbound sales, performance ads, websites, SEO, AI automation, content, social media and video editing, managed end to end for businesses in the US, UK, Europe and India.",
  url: resolveSiteUrl(),
  bookingUrl: clean(process.env.NEXT_PUBLIC_CAL_BOOKING_URL) ?? DEFAULT_BOOKING_URL,
  linkedinUrl: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  businessEmail: clean(process.env.NEXT_PUBLIC_BUSINESS_EMAIL) ?? DEFAULT_BUSINESS_EMAIL,
  gaId: clean(process.env.NEXT_PUBLIC_GA_ID),
  location: "India",
  serviceGeography: "the US, UK, Europe, the Middle East and India",
  discoveryCallLength: "20-minute",
  copyrightYear: 2026,
  keywords: [
    "outsourced SDR services",
    "B2B appointment setting for SaaS",
    "revenue generation partner",
    "outsourced sales and marketing team",
    "done-for-you marketing agency",
    "website design and SEO services",
    "AI automation agency",
    "social media management and video editing",
    "B2B lead generation agency",
    "B2B appointment setting services",
    "cold calling services for startups",
    "SaaS lead generation",
    "customer acquisition consultancy",
    "go-to-market consulting",
    "B2B sales development",
  ],
} as const;

/**
 * RevEx's own social profiles. Add the link when a profile goes live; the footer and the
 * structured data (sameAs) only show the ones with a link. Managed in RevEx Social.
 */
export const socialProfiles: { label: string; url?: string }[] = [
  { label: "X", url: "https://x.com/consultrevex" },
  { label: "LinkedIn", url: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL) },
  { label: "Instagram", url: "https://www.instagram.com/revexconsultancy/" },
  { label: "Threads", url: "https://www.threads.com/@revexconsultancy" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61597678051619" },
  { label: "Reddit", url: "https://www.reddit.com/user/revexconsultancy/" },
];
export const liveSocialProfiles = socialProfiles.filter(
  (p): p is { label: string; url: string } => Boolean(p.url),
);

export type SiteConfig = typeof siteConfig;
