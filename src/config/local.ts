import type { SiteKey } from "@/components/portfolio/ConceptSites";

/**
 * "For local businesses": the page our Google Maps outreach links to, and one page per
 * business type. The pitch the CRM sends each business links to its type's page, so the
 * wording here should match it: footfall + online traction, a digital catalogue and
 * website, social media & video, and AI automation on WhatsApp, then a free 15–20 minute
 * growth consultation.
 */

export const localWhatsApp = {
  number: "919147116011",
  display: "+91 91471 16011",
  message: "Hi RevEx, I'd like a free growth consultation for my business.",
};
export const whatsappHref = (text = localWhatsApp.message) =>
  `https://wa.me/${localWhatsApp.number}?text=${encodeURIComponent(text)}`;

export const localPillars = [
  {
    key: "catalogue",
    title: "Digital catalogue & website",
    body: "Your menu, plans, collection or treatments with prices, photos and timings, on a fast site that shows up when people search near you.",
  },
  {
    key: "google",
    title: "Google & local search",
    body: "A complete Google Business Profile, reviews put to work, and pages that rank for the searches your customers make every day.",
  },
  {
    key: "social",
    title: "Social media & video",
    body: "A steady rhythm of reels, posts and short videos that keep you top of mind and bring people through the door.",
  },
  {
    key: "automation",
    title: "AI automation on WhatsApp",
    body: "Instant replies to enquiries, bookings and orders on WhatsApp, reminders, and follow-ups that turn interest into visits.",
  },
] as const;

export type LocalIndustry = {
  slug: string;
  name: string;
  short: string;
  people: string;
  examples: string;
  site: SiteKey;
  hero: string;
  intro: string;
  footfall: string[];
  online: string[];
  plan: { title: string; body: string }[];
  measure: string[];
};

export const localIndustries: LocalIndustry[] = [
  {
    slug: "cafes-restaurants",
    name: "Cafés, restaurants & bakeries",
    short: "Cafés & restaurants",
    people: "guests",
    examples: "Cafés, restaurants, bakeries, cloud kitchens",
    site: "monsoon",
    hero: "Fuller tables on weekdays, not just weekends.",
    intro:
      "Your food already earns great reviews. We make sure the people searching for a place to eat nearby find you, see your menu and order or book in one message.",
    footfall: ["Weekday afternoons are quiet", "Regulars come back, but new guests are slow to find you", "Walk-ins don't know about events or specials"],
    online: ["Menu is only a photo on Google", "Orders lost to aggregator commissions", "Table and catering enquiries answered late"],
    plan: [
      { title: "Menu that sells", body: "A digital menu and website with prices, photos, specials and timings, linked from Google and Instagram." },
      { title: "Food & ambience reels", body: "Weekly reels of your dishes, people and events that fill slow days and launch new items." },
      { title: "WhatsApp ordering & bookings", body: "AI that answers table, takeaway and catering enquiries instantly and confirms them on WhatsApp." },
      { title: "Bring regulars back", body: "Offers and event reminders to past guests, so one visit becomes a habit." },
    ],
    measure: ["Direct orders and table bookings", "Calls and direction requests from Google", "Weekday covers", "Repeat guests"],
  },
  {
    slug: "gyms-fitness",
    name: "Gyms & fitness studios",
    short: "Gyms & fitness",
    people: "members",
    examples: "Gyms, CrossFit boxes, yoga and dance studios",
    site: "forge",
    hero: "More trials booked, more trials turned into members.",
    intro:
      "People choose a gym in a few minutes of searching. We show them your plans, trainers and real transformations, then book their free trial and follow up until they join.",
    footfall: ["Enquiries walk in, ask the price and never return", "Renewals slip when members go quiet", "January rush, then a slow year"],
    online: ["No plans or prices online", "Trial enquiries on Instagram go unanswered", "Transformations never get shown"],
    plan: [
      { title: "Plans online", body: "A website with membership plans, trainers, class timings and a free-trial booking button." },
      { title: "Transformation content", body: "Workout and member-story reels with your coaches that build trust before the first visit." },
      { title: "Trial-to-member automation", body: "AI books trial sessions on WhatsApp, sends reminders and follows up until they sign up." },
      { title: "Renewal nudges", body: "Timely renewal reminders and win-back offers for members who go quiet." },
    ],
    measure: ["Trial bookings", "Trial-to-member conversion", "Renewals", "Cost per new member"],
  },
  {
    slug: "boutiques-fashion",
    name: "Boutiques, saree & jewellery stores",
    short: "Boutiques & fashion",
    people: "customers",
    examples: "Boutiques, saree and ethnic-wear stores, jewellers, furniture showrooms",
    site: "kesariya",
    hero: "Sell your collection beyond the people who walk past.",
    intro:
      "Customers love what they see in your store. We put your collection online with prices, show it off on social media, and let anyone order or book a video-call viewing on WhatsApp.",
    footfall: ["Footfall depends on the season and the street", "New arrivals go unnoticed until someone visits", "Out-of-town customers can't shop with you"],
    online: ["Collection only lives in WhatsApp forwards", "Price enquiries take hours to answer", "No way to browse by occasion or budget"],
    plan: [
      { title: "Digital catalogue", body: "Your collection by fabric, occasion and price, easy to browse and share, with every piece one tap from WhatsApp." },
      { title: "Styling & launch videos", body: "Drape, styling and new-arrival videos that build a following and bring them in for festive and wedding seasons." },
      { title: "WhatsApp sales assistant", body: "AI that answers price and availability questions, shares the catalogue and books video-call or store visits." },
      { title: "Seasonal campaigns", body: "Festive, wedding and sale campaigns timed to when your customers shop." },
    ],
    measure: ["Catalogue enquiries", "Orders and video-call viewings", "Store visits", "Sales outside your city"],
  },
  {
    slug: "clinics",
    name: "Clinics & healthcare",
    short: "Clinics",
    people: "patients",
    examples: "Skin, dental, physiotherapy and specialist clinics",
    site: "dermalume",
    hero: "A steady diary of appointments, without the phone ringing all day.",
    intro:
      "Patients research before they book. We give them clear treatments, prices and doctor profiles, explain your care in short videos, and let them book and get reminders on WhatsApp.",
    footfall: ["Empty slots mid-week", "No-shows and late cancellations", "Patients don't return for follow-ups"],
    online: ["Treatments and prices aren't explained anywhere", "Bookings only by phone during clinic hours", "Few patients leave reviews"],
    plan: [
      { title: "Treatments & doctors online", body: "A website with treatments, prices, doctors and results, built to rank for local searches." },
      { title: "Explainer videos", body: "Short videos from your doctors answering the questions patients ask most." },
      { title: "Booking & reminders", body: "AI that books appointments on WhatsApp, sends reminders and recalls patients for follow-ups and check-ups." },
      { title: "Reviews on autopilot", body: "A gentle review request after each visit, so your reputation grows with your diary." },
    ],
    measure: ["New patient bookings", "No-show rate", "Follow-up and recall visits", "Google reviews"],
  },
  {
    slug: "salons-spas",
    name: "Salons, spas & beauty studios",
    short: "Salons & spas",
    people: "clients",
    examples: "Salons, spas, beauty and nail studios, bridal make-up artists",
    site: "mirrormane",
    hero: "Every chair booked, every client coming back.",
    intro:
      "Clients pick a salon by its looks: the work, the prices and how easy it is to book. We show your best transformations, publish your price list and let clients book a stylist in seconds.",
    footfall: ["Weekdays quiet, weekends overbooked", "Clients drift to whoever has an offer", "Bridal and package enquiries get lost"],
    online: ["No price list or services online", "Instagram shows little of your actual work", "Bookings only by calling"],
    plan: [
      { title: "Services & booking", body: "A website with services, prices and stylists, and online booking with WhatsApp reminders." },
      { title: "Before-and-after reels", body: "Transformation reels and stylist spotlights that win new clients from Instagram." },
      { title: "WhatsApp assistant", body: "AI that answers price and availability questions, books appointments and handles bridal enquiries." },
      { title: "Rebooking & packages", body: "Reminders when a client is due for their next visit, plus packages that fill weekdays." },
    ],
    measure: ["Online bookings", "Weekday occupancy", "Repeat visits", "Bridal and package enquiries"],
  },
];

export const localIndustryBySlug = (slug: string) => localIndustries.find((i) => i.slug === slug);

export const localFaq = [
  {
    q: "What happens in the free consultation?",
    a: "A 15–20 minute call about your business: how customers find you today, your walk-ins and your online enquiries. You leave with the two or three changes that would bring in the most new business, whether or not we work together.",
  },
  {
    q: "We already have an Instagram page. Do we still need a website?",
    a: "Instagram is great for being seen, but people searching on Google can't browse it properly, and it can't take bookings or show a full price list. The website and catalogue turn that attention into orders and visits.",
  },
  {
    q: "Do we have to manage any of this ourselves?",
    a: "No. We run it end to end: the website, content, Google profile and WhatsApp automation. You approve what goes out and keep doing what you do best.",
  },
  {
    q: "How much does it cost?",
    a: "It depends on what your business needs, so we share a clear scope and a fixed price after the consultation. You can start with one piece, like the catalogue and website, and add the rest as it pays for itself in new customers.",
  },
];
