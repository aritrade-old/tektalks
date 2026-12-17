import type { SiteKey } from "@/components/portfolio/ConceptSites";
import type { VisualKey } from "@/components/portfolio/ConceptVisuals";

/**
 * Concept projects for /portfolio. Client work is covered by NDAs, so every
 * project here uses a fictional brand to show the standard and the kind of
 * outcome each build is designed for. Keep "designedTo" as goals, never as
 * results achieved for a real client.
 */
export type ConceptProject = {
  id: string;
  brand: string;
  sector: string;
  title: string;
  summary: string;
  built: string[];
  designedTo: string;
  stack: string[];
  visual: VisualKey;
};

export type PortfolioCategory = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  projects: ConceptProject[];
};

export const portfolioCategories: PortfolioCategory[] = [
  {
    id: "websites",
    eyebrow: "Websites & landing pages",
    title: "Websites built to turn visitors into booked calls and sales.",
    description:
      "Fast, search-ready sites where every section has one job: move the visitor one step closer to buying.",
    projects: [
      {
        id: "brightsmile",
        brand: "BrightSmile Dental",
        sector: "Healthcare · Local services",
        title: "Clinic website with 60-second online booking",
        summary:
          "A conversion-first clinic site: instant time-slot booking, transparent prices, review proof above the fold and SMS confirmations.",
        built: ["Booking flow", "Local SEO pages", "Review widgets", "SMS reminders"],
        designedTo: "Turn more phone-hesitant visitors into booked appointments and cut no-shows.",
        stack: ["Next.js", "Cal.com", "Twilio"],
        visual: "site-clinic",
      },
      {
        id: "ledgerly",
        brand: "Ledgerly",
        sector: "B2B SaaS · Fintech",
        title: "SaaS launch site with trial and demo funnels",
        summary:
          "A product-led landing page with a live product preview, two clear paths (trial or demo) and pricing built to reduce sales friction.",
        built: ["Product storytelling", "Trial + demo funnels", "Pricing page", "Analytics events"],
        designedTo: "Lift trial sign-ups and qualified demo requests from the same traffic.",
        stack: ["Next.js", "Framer Motion", "HubSpot"],
        visual: "site-saas",
      },
      {
        id: "ember-oak",
        brand: "Ember & Oak",
        sector: "D2C · E-commerce",
        title: "Online store for a small-batch coffee roaster",
        summary:
          "A warm, story-led store with subscriptions, one-page checkout and product pages written to rank for buying-intent searches.",
        built: ["Shop + subscriptions", "One-page checkout", "Product SEO", "Abandoned-cart emails"],
        designedTo: "Grow repeat revenue through subscriptions and recover abandoned carts.",
        stack: ["Shopify", "Klaviyo"],
        visual: "site-commerce",
      },
      {
        id: "aurelia",
        brand: "Aurelia Residences",
        sector: "Luxury real estate",
        title: "Pre-launch site for a waterfront residential tower",
        summary:
          "A cinematic, high-end presence for a 48-residence tower: floor plans, amenity storytelling and a private-viewing enquiry flow routed straight to the sales team.",
        built: ["Cinematic hero", "Residence + floor-plan pages", "Viewing enquiry flow", "CRM lead routing"],
        designedTo: "Attract qualified buyers and fill the sales gallery's viewing calendar before launch.",
        stack: ["Next.js", "Sanity CMS", "HubSpot"],
        visual: "site-aurelia",
      },
      {
        id: "velvet-vow",
        brand: "Velvet & Vow",
        sector: "Event management",
        title: "Wedding & events planner site that books consultations",
        summary:
          "A moody, editorial site for a full-service planner: packages with clear starting prices, a portfolio of past events and a date-check form that qualifies budget and guest count.",
        built: ["Editorial design", "Package pages", "Date-check enquiry form", "Instagram + Pinterest SEO"],
        designedTo: "Attract couples and companies with the right budget and turn them into booked consultations.",
        stack: ["Next.js", "Sanity CMS", "HoneyBook"],
        visual: "site-events",
      },
      {
        id: "osteria-brava",
        brand: "Osteria Brava",
        sector: "HoReCa · Restaurant",
        title: "Restaurant site with direct reservations and private dining",
        summary:
          "A warm, food-first site with a built-in table booker, a weekly menu the team updates themselves and a private-dining enquiry flow for groups.",
        built: ["Reservation widget", "Editable menu", "Private dining funnel", "Google Business + local SEO"],
        designedTo: "Fill more tables directly, without commission-heavy booking apps, and grow group bookings.",
        stack: ["Next.js", "Resy / OpenTable", "Sanity CMS"],
        visual: "site-restaurant",
      },
      {
        id: "hotel-solenne",
        brand: "Hotel Solenne",
        sector: "HoReCa · Boutique hotel",
        title: "Boutique hotel site built to win direct bookings",
        summary:
          "A calm, photography-led site with a booking bar on every page, room pages that sell the view and a best-rate-direct promise to pull guests away from travel agencies.",
        built: ["Booking engine integration", "Room + suite pages", "Experiences upsell", "Multilingual SEO"],
        designedTo: "Shift bookings from online travel agencies to direct, and raise spend per stay.",
        stack: ["Next.js", "Cloudbeds", "Klaviyo"],
        visual: "site-hotel",
      },
      {
        id: "hearth-crumb",
        brand: "Hearth & Crumb",
        sector: "HoReCa · Café & bakery chain",
        title: "Café chain site with order-ahead and catering",
        summary:
          "A friendly multi-location site where customers order ahead for pickup, find the nearest bakery and book office catering, all from their phone.",
        built: ["Order-ahead menu", "Location finder", "Catering enquiries", "Loyalty sign-ups"],
        designedTo: "Grow pickup orders and recurring catering revenue across every location.",
        stack: ["Next.js", "Square Online", "Google Maps"],
        visual: "site-bakery",
      },
    ],
  },
  {
    id: "ai-automation",
    eyebrow: "AI agents & n8n automation",
    title: "Multi-agent workflows that do the busywork in minutes.",
    description:
      "AI agents that research, qualify, write and route, connected to the tools you already use, with a human approving anything that matters.",
    projects: [
      {
        id: "lead-to-meeting",
        brand: "Northpeak Logistics",
        sector: "B2B services",
        title: "Inbound lead → qualified meeting, automatically",
        summary:
          "Every new lead is enriched, scored by a qualifier agent and answered by a writer agent with a booking link. Sales gets a WhatsApp alert with the summary.",
        built: ["n8n workflow", "Qualifier + writer agents", "CRM + calendar sync", "WhatsApp alerts"],
        designedTo: "Reply to every lead in under 5 minutes, day or night, and book more first calls.",
        stack: ["n8n", "Claude / OpenAI", "HubSpot", "WhatsApp API"],
        visual: "flow-leads",
      },
      {
        id: "content-engine",
        brand: "Atlas Analytics",
        sector: "B2B SaaS",
        title: "Multi-agent content engine with human approval",
        summary:
          "Research, brand-voice, writer and fact-check agents produce a week of LinkedIn, blog and email content from one brief, then wait for approval in Slack.",
        built: ["4 cooperating agents", "Brand-voice guide", "Slack approvals", "Auto-scheduling"],
        designedTo: "Publish consistently every week with a fraction of the writing time.",
        stack: ["n8n", "Claude", "Slack", "Buffer"],
        visual: "flow-content",
      },
      {
        id: "support-triage",
        brand: "Kitecart",
        sector: "E-commerce",
        title: "AI support triage across email, chat and WhatsApp",
        summary:
          "A router agent reads every ticket, answers common questions from the help docs, applies refund rules and escalates the rest with priority.",
        built: ["Router + answer agents", "Policy checks", "Helpdesk sync", "Escalation queue"],
        designedTo: "Resolve routine tickets instantly so the team focuses on the hard ones.",
        stack: ["n8n", "OpenAI", "Gorgias", "WhatsApp API"],
        visual: "flow-support",
      },
    ],
  },
  {
    id: "video-editing",
    eyebrow: "Video editing",
    title: "Long recordings turned into short videos people finish.",
    description:
      "Tight cuts, burned-in captions, hooks in the first second and formats for every platform.",
    projects: [
      {
        id: "founder-reels",
        brand: "Vela Fitness",
        sector: "Consumer brand",
        title: "Founder talking-head → weekly reels",
        summary:
          "Raw phone footage becomes punchy 9:16 reels: dead air removed, jump cuts, animated captions, B-roll and a hook in the first second.",
        built: ["Dead-air removal", "Animated captions", "B-roll + sound design", "Thumbnails"],
        designedTo: "Raise watch time and turn followers into enquiries.",
        stack: ["Premiere Pro", "After Effects", "CapCut"],
        visual: "edit-reel",
      },
      {
        id: "podcast-clips",
        brand: "The Scale Room",
        sector: "B2B podcast",
        title: "One podcast episode → six social clips",
        summary:
          "Each hour-long episode is mined for its strongest moments and cut into captioned clips for LinkedIn, YouTube Shorts and Instagram.",
        built: ["Highlight selection", "Multi-format exports", "Captions", "Episode trailers"],
        designedTo: "Get more reach from every episode without recording more.",
        stack: ["Descript", "Premiere Pro"],
        visual: "edit-podcast",
      },
    ],
  },
  {
    id: "social-media",
    eyebrow: "Social media management",
    title: "Content that builds trust before the first sales call.",
    description:
      "Strategy, design, writing and scheduling across LinkedIn, Instagram and YouTube, planned a month ahead.",
    projects: [
      {
        id: "carousels",
        brand: "Northlane Studio",
        sector: "Creative agency",
        title: "Educational carousel series",
        summary:
          "Swipeable carousels that teach one useful idea each, designed in the brand's style and ending with a clear next step.",
        built: ["Carousel templates", "Copywriting", "Brand design system", "CTA testing"],
        designedTo: "Grow saves, shares and profile visits that turn into enquiries.",
        stack: ["Figma", "Canva", "Meta Business Suite"],
        visual: "social-carousel",
      },
      {
        id: "calendar",
        brand: "Atlas Analytics",
        sector: "B2B SaaS",
        title: "Always-on content calendar",
        summary:
          "A month of planned posts across LinkedIn, Instagram, YouTube and the blog, mixing founder posts, case studies, polls and short video.",
        built: ["Monthly content plan", "Founder ghostwriting", "Scheduling", "Monthly report"],
        designedTo: "Stay visible every week without the founder spending hours on it.",
        stack: ["Notion", "Buffer", "LinkedIn"],
        visual: "social-calendar",
      },
    ],
  },
  {
    id: "seo",
    eyebrow: "SEO & advanced SEO",
    title: "Search visibility that compounds month after month.",
    description:
      "Technical fixes first, then content and programmatic pages built around what your buyers actually search for.",
    projects: [
      {
        id: "technical-seo",
        brand: "Ledgerly",
        sector: "B2B SaaS",
        title: "Technical SEO audit and fix sprint",
        summary:
          "A full crawl, Core Web Vitals work, schema markup and internal linking, delivered as a prioritised fix list and then implemented.",
        built: ["Site crawl + audit", "Core Web Vitals", "Schema markup", "Internal linking"],
        designedTo: "Remove what stops pages ranking and grow organic traffic from existing content.",
        stack: ["Screaming Frog", "Search Console", "PageSpeed Insights"],
        visual: "seo-audit",
      },
      {
        id: "topical-authority",
        brand: "Paywise",
        sector: "B2B SaaS · HR tech",
        title: "Topical authority + programmatic SEO",
        summary:
          "A topic map around one money keyword, with supporting articles and 50 programmatic state pages, all linked back to the product page.",
        built: ["Keyword + topic map", "Content briefs", "Programmatic pages", "Link building"],
        designedTo: "Rank for high-intent searches and turn organic traffic into demo requests.",
        stack: ["Ahrefs", "Next.js", "Search Console"],
        visual: "seo-topical",
      },
    ],
  },
];

export const personalCategory: PortfolioCategory = {
  id: "personal",
  eyebrow: "Personal & gift websites",
  title: "Websites made for one person, and one moment.",
  description:
    "Proposals, anniversaries, weddings and long-distance love: a private website with your story, photos, music and words, sent as a single link.",
  projects: [
    {
      id: "proposal",
      brand: "Maya & Leo",
      sector: "Proposal",
      title: "A proposal told as a story, ending with the question",
      summary:
        "Chapters of how they met, a wall of reasons, and a final screen that asks the question with two buttons: 'Yes' and 'Obviously yes'.",
      built: ["Story chapters", "Photo memories", "Reasons-I-love-you wall", "The big question"],
      designedTo: "Make the question unforgettable, and give them something to reread for years.",
      stack: ["Next.js", "Private link", "Password option"],
      visual: "site-proposal",
    },
    {
      id: "anniversary",
      brand: "Sofia & Daniel",
      sector: "Anniversary gift",
      title: "Ten years of us: an anniversary keepsake",
      summary:
        "A scrapbook-style site with polaroid memories, a year-by-year timeline, 'our song' and a handwritten-style letter.",
      built: ["Memory timeline", "Photo polaroids", "Our song player", "Love letter"],
      designedTo: "Turn ten years of photos and inside jokes into a gift that feels personal, not bought.",
      stack: ["Next.js", "Private link"],
      visual: "site-anniversary",
    },
    {
      id: "wedding",
      brand: "Priya & Arjun",
      sector: "Wedding invitation",
      title: "Wedding website with every event and online RSVP",
      summary:
        "A floral invitation with a live countdown, all four celebrations, travel and stay details, and an RSVP that collects guest numbers and dietary needs.",
      built: ["Digital invitation", "Event schedule", "Travel & stay guide", "RSVP + guest list"],
      designedTo: "Replace dozens of WhatsApp questions with one beautiful link, and get every RSVP in one place.",
      stack: ["Next.js", "Google Sheets RSVP", "WhatsApp sharing"],
      visual: "site-wedding",
    },
    {
      id: "open-when",
      brand: "Ava & Noah",
      sector: "Long-distance gift",
      title: "'Open when…' letters for a long-distance partner",
      summary:
        "A starry site with a flight-path countdown to the next visit, six sealed letters for different moods and a goodnight voice note.",
      built: ["Countdown to reunion", "Sealed letters", "Voice notes", "Private access"],
      designedTo: "Help someone feel close on the days the distance feels longest.",
      stack: ["Next.js", "Private link", "Audio"],
      visual: "site-openwhen",
    },
  ],
};

export const personalFeatured: { site: SiteKey; label: string }[] = [
  { site: "proposal", label: "Proposal" },
  { site: "anniversary", label: "Anniversary" },
  { site: "wedding", label: "Wedding invite" },
  { site: "openwhen", label: "Long distance" },
];

/** Scenes for the autoplaying showreel at the top of /portfolio. */
export const showreelScenes: { visual: VisualKey; label: string; caption: string }[] = [
  { visual: "site-saas", label: "Websites", caption: "SaaS launch site with trial and demo funnels" },
  { visual: "flow-leads", label: "AI automation", caption: "Lead → qualified meeting in under 5 minutes" },
  { visual: "edit-reel", label: "Video editing", caption: "14 minutes of footage → a 58-second reel" },
  { visual: "social-carousel", label: "Social media", caption: "Carousels that teach, then convert" },
  { visual: "seo-topical", label: "Advanced SEO", caption: "Topical authority + programmatic pages" },
  { visual: "site-clinic", label: "Websites", caption: "Clinic site with 60-second booking" },
  { visual: "flow-content", label: "AI agents", caption: "Four agents, one week of content" },
];

/** Flagship concepts shown as full case studies at the top of /portfolio. */
export type FeaturedCaseStudy = {
  id: string;
  site: SiteKey;
  brand: string;
  sector: string;
  headline: string;
  challenge: string;
  approach: string[];
  deliverables: string[];
  improves: string[];
  accent: string;
};

export const featuredCaseStudies: FeaturedCaseStudy[] = [
  {
    id: "ledgerly",
    site: "ledgerly",
    brand: "Ledgerly",
    sector: "B2B SaaS · Fintech",
    headline: "A launch site that sells a finance product to CFOs in one scroll.",
    challenge:
      "A strong product with a weak story: visitors could not see what it did, trial and demo paths competed, and pricing raised more questions than it answered.",
    approach: [
      "Lead with the outcome (a one-day close) and prove it with a live product view",
      "Separate self-serve trial and sales-led demo paths, each with its own follow-up",
      "Pricing built around team size, with security answers right where buyers ask them",
    ],
    deliverables: ["Website + design system", "Trial & demo funnels", "SEO landing pages", "Lead routing to CRM", "Launch video"],
    improves: ["Trial sign-ups", "Qualified demo requests", "Sales cycle length"],
    accent: "from-violet-500/30 to-fuchsia-500/10",
  },
  {
    id: "brightsmile",
    site: "brightsmile",
    brand: "BrightSmile Dental",
    sector: "Healthcare · Local business",
    headline: "A clinic site that turns 'near me' searches into booked chairs.",
    challenge:
      "Patients found the clinic on Google but called competitors: no online booking, no prices and reviews buried three clicks deep.",
    approach: [
      "Booking in 60 seconds from any page, with live slots and SMS reminders",
      "Upfront treatment prices and 380 reviews brought above the fold",
      "Local SEO pages for every treatment and neighbourhood served",
    ],
    deliverables: ["Website + booking flow", "Local SEO", "Google Business Profile", "Review automation", "Monthly social content"],
    improves: ["Online bookings", "Map-pack visibility", "No-show rate"],
    accent: "from-teal-400/30 to-emerald-400/10",
  },
  {
    id: "ember",
    site: "ember",
    brand: "Ember & Oak",
    sector: "D2C · E-commerce",
    headline: "A coffee store built to turn one-off buyers into subscribers.",
    challenge:
      "Loyal customers loved the coffee but bought once a quarter. The store had no subscriptions, a five-step checkout and no follow-up after a purchase.",
    approach: [
      "Story-led product pages that sell flavour and freshness, written to rank",
      "Subscribe-and-save at every step, with skip, swap and pause built in",
      "Post-purchase, win-back and abandoned-cart email flows",
    ],
    deliverables: ["Shopify store", "Subscriptions", "Email & SMS flows", "Product photography direction", "Reels editing"],
    improves: ["Repeat purchase rate", "Subscriber revenue", "Cart recovery"],
    accent: "from-orange-400/30 to-amber-300/10",
  },
  {
    id: "brava",
    site: "brava",
    brand: "Osteria Brava",
    sector: "HoReCa · Restaurant",
    headline: "A restaurant site that fills tables without paying booking apps.",
    challenge:
      "Great food and full weekends, but empty weeknights. Most bookings came through third-party apps that charge per cover, and group enquiries got lost in the inbox.",
    approach: [
      "A reservation widget above the fold, with live times on every page",
      "A weekly menu the kitchen updates themselves, written to rank for local searches",
      "A private-dining funnel that captures date, group size and budget up front",
    ],
    deliverables: ["Website + booking", "Local SEO + Google Business", "Menu CMS", "Instagram reels", "Email list + offers"],
    improves: ["Direct reservations", "Weeknight covers", "Private-dining revenue"],
    accent: "from-red-500/30 to-orange-400/10",
  },
];
