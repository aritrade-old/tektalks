import { z } from "zod";

export const serviceOptions = [
  "Website Design & Development",
  "SEO & Advanced SEO",
  "AI Agents & Automation",
  "Content & Social Media",
  "Video Editing",
  "B2B Lead Generation",
  "Cold Calling & Outbound Sales",
  "Lead Qualification",
  "Discovery Call Generation",
  "Customer Acquisition",
  "GTM & Strategic Partnerships",
  "Personal & Gift Websites",
  "Other",
] as const;

export const engagementOptions = [
  "Free Consultation",
  "Done-for-You Growth",
  "30-Day Pilot",
  "Monthly Retainer",
  "Performance Hybrid",
  "Not Sure Yet",
] as const;

export const industryOptions = [
  "Cybersecurity & Information Security",
  "SaaS & Enterprise Software",
  "Website Development & Digital Agencies",
  "Technology Consulting",
  "IT Services & Managed Services",
  "B2B Startup",
  "Local Business",
  "E-commerce / D2C",
  "Professional Services",
  "Emerging Technology",
  "Other",
] as const;

export const geographyOptions = [
  "North America",
  "United Kingdom & Europe",
  "Middle East",
  "Asia-Pacific",
  "India",
  "Global / Multiple Regions",
  "Other",
] as const;

const optionalUrl = z
  .string()
  .trim()
  .max(200, "Website URL is too long")
  .transform((value) => {
    if (!value) return "";
    return /^https?:\/\//i.test(value) ? value : `https://${value}`;
  })
  .refine((value) => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.hostname.includes(".");
    } catch {
      return false;
    }
  }, "Enter a valid website URL, for example example.com");

/** An optional select: "" (nothing picked) or one of the listed options. */
function optionalChoice<T extends readonly [string, ...string[]]>(options: T) {
  return z.union([z.literal(""), z.enum(options)]).optional().default("");
}

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(160, "Email is too long")
    .pipe(z.email("Enter a valid email address")),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company name")
    .max(120, "Company name is too long"),
  website: optionalUrl,
  designation: z.string().trim().max(100, "Designation is too long").optional().default(""),
  industry: optionalChoice(industryOptions),
  geography: optionalChoice(geographyOptions),
  services: z.array(z.enum(serviceOptions)).max(serviceOptions.length).optional().default([]),
  engagement: optionalChoice(engagementOptions),
  requirements: z
    .string()
    .trim()
    .min(10, "Tell us a little about what you sell and who you want to reach")
    .max(3000, "Please keep this under 3000 characters"),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;

/** Fields that are checked on the server only and never shown to humans. */
export const antiSpamSchema = z.object({
  companyFax: z.string().max(200).optional().default(""),
  startedAt: z.number().int().nonnegative(),
});

const utmValue = z.string().trim().max(120).optional();

export const attributionSchema = z
  .object({
    utm_source: utmValue,
    utm_medium: utmValue,
    utm_campaign: utmValue,
    utm_content: utmValue,
    utm_term: utmValue,
  })
  .strip()
  .optional();

export const contactRequestSchema = contactFormSchema.extend({
  ...antiSpamSchema.shape,
  attribution: attributionSchema,
});

export const MIN_FORM_FILL_MS = 3000;
