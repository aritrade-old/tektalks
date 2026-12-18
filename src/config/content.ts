import type { IconName } from "@/components/shared/Icon";

export type ProcessStep = {
  number: string;
  title: string;
  summary: string;
  details: string[];
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Understand",
    summary:
      "A free consultation to understand your business, your customers and where revenue is slipping away.",
    details: [
      "Your offer, customers and goals",
      "Review of website, marketing and sales",
      "Quick wins you can act on straight away",
    ],
  },
  {
    number: "02",
    title: "Plan",
    summary: "A clear growth plan: what we'll take on, in what order, by when and at what price.",
    details: [
      "Prioritised roadmap by revenue impact",
      "Scope, timeline and price agreed up front",
      "Goals and how we'll measure them",
    ],
  },
  {
    number: "03",
    title: "Build",
    summary:
      "We build the foundations: website, SEO fixes, automations and the brand assets your marketing needs.",
    details: [
      "Website design and development",
      "Technical SEO and tracking set-up",
      "AI agents and workflow automation",
    ],
  },
  {
    number: "04",
    title: "Launch",
    summary: "Everything goes live, connected and tested, with you signing off each piece before launch.",
    details: [
      "Testing across devices and tools",
      "Your approval before anything goes live",
      "Handover of logins and documentation",
    ],
  },
  {
    number: "05",
    title: "Grow",
    summary:
      "We keep the engine running: content, social media, video, SEO and outbound working every week.",
    details: [
      "Content, social media and video editing",
      "Ongoing SEO and new pages",
      "Outbound sales and lead follow-up",
    ],
  },
  {
    number: "06",
    title: "Improve",
    summary: "Regular reports on what's working, then we double down on it and fix what isn't.",
    details: [
      "Plain-language monthly reports",
      "Testing new ideas and channels",
      "Shifting effort to what drives revenue",
    ],
  },
];

export const closureNote =
  "Results depend on your offer, pricing and market, so we agree clear goals up front and report progress regularly. You stay in control: nothing goes live without your approval.";

export type Industry = {
  title: string;
  description: string;
  icon: IconName;
};

export const industries: Industry[] = [
  {
    title: "Startups & SaaS",
    description: "Launch sites, product-led funnels and content that turn early traffic into trials and demos.",
    icon: "rocket",
  },
  {
    title: "Local Service Businesses",
    description: "Clinics, salons, trades and studios that need to be found on Google and booked online.",
    icon: "mapPin",
  },
  {
    title: "E-commerce & D2C Brands",
    description: "Online stores, product SEO, short-form video and social content that drive repeat sales.",
    icon: "store",
  },
  {
    title: "Professional Services",
    description: "Law, accounting and consulting firms that win clients on trust, expertise and referrals.",
    icon: "briefcase",
  },
  {
    title: "Agencies & Consultancies",
    description: "Agencies that need their own marketing, outbound and automation handled while they serve clients.",
    icon: "lightbulb",
  },
  {
    title: "Cybersecurity & IT Services",
    description: "Technical offers explained clearly to the buyers who evaluate them, backed by outbound sales.",
    icon: "shield",
  },
  {
    title: "Education & Coaching",
    description: "Courses, coaches and training providers that grow through content, video and automated follow-up.",
    icon: "graduation",
  },
  {
    title: "Real Estate & Hospitality",
    description: "Listings, venues and stays that need great visuals, local search and fast replies to enquiries.",
    icon: "building",
  },
];

export const industriesNote =
  "From local businesses to fast-growing startups, RevEx helps businesses that are great at what they do get the marketing and customers they deserve. Every engagement starts by learning your market first.";

export type Differentiator = {
  title: string;
  body: string;
  icon: IconName;
};

export const differentiators: Differentiator[] = [
  {
    title: "One Partner, Everything Handled",
    body: "No juggling freelancers. One point of contact, one plan and one team accountable for results.",
    icon: "network",
  },
  {
    title: "Revenue First",
    body: "Every website, post and automation is judged by the enquiries and sales it brings in, not by likes.",
    icon: "route",
  },
  {
    title: "Start Free, Scale When Ready",
    body: "Begin with a free consultation, then hand over one service or your whole growth engine.",
    icon: "sliders",
  },
  {
    title: "Clear, Honest Reporting",
    body: "Regular reports in plain language: what we did, what it brought in and what we'll do next.",
    icon: "handshake",
  },
];

export type EngagementModel = {
  label: string;
  title: string;
  idealFor: string;
  includes: string[];
  cta: string;
  engagement: string;
  featured?: boolean;
};

export const engagementModels: EngagementModel[] = [
  {
    label: "Start here",
    title: "30-Day Outbound Pilot",
    idealFor:
      "A fixed-fee, fixed-scope test of one market and one offer, so you see real conversations and reply data before committing long term.",
    includes: [
      "ICP and buyer-persona workshop",
      "Researched list of target accounts and decision-makers",
      "Messaging and call scripts approved by you",
      "Cold calling and email outreach in your buyers' time zone",
      "Qualified discovery calls booked on your calendar",
      "Weekly report and an end-of-pilot review",
    ],
    cta: "Discuss a Pilot",
    engagement: "pilot",
    featured: true,
  },
  {
    label: "Scale",
    title: "Monthly Retainer",
    idealFor:
      "Your dedicated outbound function after the pilot: consistent pipeline without hiring and managing an in-house SDR team.",
    includes: [
      "Everything in the pilot, run continuously",
      "Ongoing list building and messaging tests",
      "Pipeline management and follow-ups",
      "CRM updates and shared reporting",
      "Monthly strategy review",
    ],
    cta: "Discuss a Retainer",
    engagement: "retainer",
  },
  {
    label: "Align incentives",
    title: "Performance Hybrid",
    idealFor:
      "A lower fixed fee plus a performance component tied to qualified meetings or closed revenue, for established offers with a proven sales process.",
    includes: [
      "Reduced fixed monthly fee",
      "Agreed definition of a qualified meeting",
      "Performance-based fee per meeting or per deal",
      "Same execution and reporting as the retainer",
    ],
    cta: "Discuss a Hybrid",
    engagement: "hybrid",
  },
];

export const engagementDisclaimer =
  "Fees are quoted in USD, GBP or EUR and invoiced via Wise or Stripe. Every engagement runs under a written agreement and NDA, with outreach that follows GDPR and CAN-SPAM.";

export const aboutCopy = {
  headline: "Your Revenue Generation Partner, Without the Hiring.",
  paragraphs: [
    "RevEx Consultancy was founded on a simple belief: business owners should spend their time on what they do best, not on fighting with websites, algorithms and marketing tools.",
    "We become your revenue generation partner across sales, marketing and growth. It starts with a free consultation to find where your revenue is leaking, then we take over as much as you want: outbound sales, performance ads, website, SEO, AI automation, content, social media and video editing.",
    "Behind one point of contact sits our own team and a network of vetted development and creative partners, so every piece is handled by a specialist and managed end to end.",
    "Everything we do is measured against one goal: more customers and more revenue for your business.",
  ],
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    question: "What does RevEx Consultancy do?",
    answer:
      "RevEx is your revenue generation partner across sales, marketing and growth. We start with a free consultation to find where your business can earn more, then take sales and marketing off your plate: website design and development, SEO, AI automation, content creation, social media management, video editing and outbound sales, all managed end to end.",
  },
  {
    question: "Does RevEx work with startups and established businesses?",
    answer:
      "Yes. We work with founders and small teams who don't have a marketing department yet, as well as established businesses that want one partner to run their growth instead of managing several freelancers.",
  },
  {
    question: "Do you provide only cold calling, or complete marketing and sales support?",
    answer:
      "Cold calling is one part of what we do. RevEx can run your whole growth engine: outbound sales and lead generation, plus the website, SEO, content, social media, video and automation that make prospects trust you and buy.",
  },
  {
    question: "How do engagements start, and how is pricing structured?",
    answer:
      "Most clients start with a fixed-fee 30-day pilot focused on one market and one offer. After the pilot you can move to a monthly retainer or a hybrid model with a performance component. Fees are quoted in USD, GBP or EUR.",
  },
  {
    question: "Can RevEx help generate B2B enterprise leads?",
    answer:
      "Yes. RevEx researches target organisations, identifies relevant decision-makers and initiates conversations with enterprise and mid-market prospects. We agree target accounts, qualification criteria and reporting up front so you can judge progress every week.",
  },
  {
    question: "Do you cover US, UK and European time zones?",
    answer:
      "Yes. Calls and outreach are run during your buyers' business hours, and we're available for check-ins in your time zone. RevEx is based in India, which keeps costs well below an in-house SDR in the US or UK, and works with clients in the US, UK, Europe, the Middle East and India.",
  },
  {
    question: "How do you qualify prospective customers?",
    answer:
      "We agree qualification criteria with you up front — typically requirement fit, business challenge, decision-making authority, timing and buying intent. Prospects are assessed against those criteria through conversation before any discovery call is arranged.",
  },
  {
    question: "Is the first consultation really free?",
    answer:
      "Yes. The first 20-minute consultation is free and comes with no obligation. We look at your website, marketing and sales process, point out where you're losing leads or revenue, and suggest quick wins you can act on whether or not you work with us.",
  },
  {
    question: "Does RevEx provide technical or website development services?",
    answer:
      "Yes. RevEx is your single point of contact for websites, SEO, AI automation, content, social media and video editing. We manage every project end to end and deliver it with our own team and vetted development partners, so you get one plan, one price and one person accountable for results.",
  },
  {
    question: "What happens on the free consultation?",
    answer:
      "Book a free 20-minute consultation directly on this website. We look at how customers find you today, where leads or revenue are slipping away, and the quick wins worth doing first. If there's a fit, we follow up with a growth plan.",
  },
  {
    question: "How do I start working with RevEx?",
    answer:
      "Book a free consultation or send an enquiry through the contact form. If there's a fit, we send a growth plan with scope, timeline and price, and start with whatever will bring in revenue fastest.",
  },
];
