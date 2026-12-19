export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Local Businesses", href: "/local-businesses" },
  { label: "Industries", href: "/industries" },
  { label: "Our Approach", href: "/approach" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: NavItem[] = mainNav;

export const footerServices: NavItem[] = [
  { label: "Website Design & Development", href: "/services#website-development" },
  { label: "SEO & Advanced SEO", href: "/services#seo" },
  { label: "AI Agents & Automation", href: "/services#ai-automation" },
  { label: "Content & Social Media", href: "/services#content-social" },
  { label: "Video Editing", href: "/services#video-editing" },
  { label: "Outbound Sales", href: "/services#outbound-sales" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export const bookingCta = {
  label: "Book a Free Consultation",
  href: "/book-a-call",
} as const;
