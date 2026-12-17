import type { IconName } from "@/components/shared/Icon";

export type Service = {
  id: string;
  number: string;
  title: string;
  summary: string;
  icon: IconName;
  activities: string[];
};

export const services: Service[] = [
  {
    id: "website-development",
    number: "01",
    title: "Website Design & Development",
    summary:
      "Fast, modern websites and online stores built to turn visitors into enquiries, bookings and sales.",
    icon: "browser",
    activities: [
      "Conversion-focused design and copy",
      "Business sites, landing pages and e-commerce",
      "Booking, payments and CRM integrations",
    ],
  },
  {
    id: "seo",
    number: "02",
    title: "SEO & Advanced SEO",
    summary:
      "Get found by the customers already searching for what you sell, from technical fixes to content that ranks.",
    icon: "search",
    activities: [
      "Technical audits and Core Web Vitals",
      "Local SEO and Google Business Profile",
      "Topical authority and programmatic pages",
    ],
  },
  {
    id: "ai-automation",
    number: "03",
    title: "AI Agents & Automation",
    summary:
      "Multi-agent AI and n8n workflows that answer leads instantly, cut admin and keep your tools in sync.",
    icon: "bot",
    activities: [
      "Instant lead replies and follow-ups",
      "CRM, calendar and WhatsApp automations",
      "AI assistants for support and operations",
    ],
  },
  {
    id: "content-social",
    number: "04",
    title: "Content & Social Media",
    summary:
      "A steady flow of posts, carousels and articles that build trust with buyers before they ever call you.",
    icon: "megaphone",
    activities: [
      "Monthly content strategy and calendar",
      "LinkedIn, Instagram and YouTube management",
      "Blog articles and email newsletters",
    ],
  },
  {
    id: "video-editing",
    number: "05",
    title: "Video Editing",
    summary:
      "Short-form reels, ads and podcast clips edited to stop the scroll and keep people watching to the end.",
    icon: "clapperboard",
    activities: [
      "Reels, Shorts and TikTok edits",
      "Captions, B-roll and sound design",
      "Podcast and webinar repurposing",
    ],
  },
  {
    id: "outbound-sales",
    number: "06",
    title: "Outbound Sales & Lead Generation",
    summary:
      "We find your ideal buyers, start the conversations by phone and email, and put qualified calls on your calendar.",
    icon: "phone",
    activities: [
      "Prospect research and targeted lists",
      "Cold calling and email outreach",
      "Qualified discovery calls and follow-ups",
    ],
  },
];

export const challenges = [
  {
    title: "Marketing is a job you don't have time for",
    body: "You're busy running the business, so the website, posts and SEO keep getting pushed to next week.",
  },
  {
    title: "A website that doesn't sell",
    body: "It's slow, dated or hard to use, and visitors leave without ever making an enquiry.",
  },
  {
    title: "Invisible on Google",
    body: "Competitors show up for the searches your customers make every day. You don't.",
  },
  {
    title: "Content in fits and starts",
    body: "A burst of posts, then weeks of silence, so buyers never see a business that's active and trusted.",
  },
  {
    title: "Too many freelancers, no one accountable",
    body: "A designer, a developer, an SEO person and an editor, and nobody owns the result: more customers.",
  },
  {
    title: "Leads slipping through the cracks",
    body: "Slow replies, missed follow-ups and manual admin that should have been automated long ago.",
  },
];

export const pipelineStages = [
  {
    label: "Get Found",
    detail: "SEO, social media and video put your business in front of people already looking for it.",
  },
  {
    label: "Win Trust",
    detail: "A fast, credible website and helpful content show buyers you're the right choice.",
  },
  {
    label: "Capture Leads",
    detail: "Clear calls to action, booking and forms turn visitors into enquiries.",
  },
  {
    label: "Follow Up Fast",
    detail: "AI automation and outbound sales reply in minutes and keep every lead moving.",
  },
  {
    label: "Paying Customers",
    detail: "More enquiries become sales, and regular reports show what's driving revenue.",
  },
];
