import { Compass, Search, Users } from "lucide-react";

import { FinalCTA } from "@/components/sections/FinalCTA";
import { Industries } from "@/components/sections/Industries";
import { CtaLink } from "@/components/shared/CtaLink";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { bookingCta } from "@/config/navigation";
import { industriesNote } from "@/config/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Industries — Startups, Local Businesses, E-commerce & Services",
  description:
    "RevEx Consultancy runs done-for-you marketing and growth for startups, SaaS, local service businesses, e-commerce brands, professional services, agencies, IT services, education and hospitality.",
  path: "/industries",
});

const approach = [
  {
    icon: Search,
    title: "Learn the market first",
    body: "Each engagement starts by studying your category, competitors and customers, and how they search and buy.",
  },
  {
    icon: Users,
    title: "Find where customers are",
    body: "We work out which channels your customers use, from Google and Instagram to LinkedIn and email.",
  },
  {
    icon: Compass,
    title: "Speak their language",
    body: "Your website, content and outreach are built around the problems you solve for that audience.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Growth for businesses that are{" "}
            <span className="text-gradient-electric">great at what they do.</span>
          </>
        }
        description={industriesNote}
      >
        <CtaLink href={bookingCta.href} size="lg">
          {bookingCta.label}
        </CtaLink>
      </PageHero>
      <Industries showHeading={false} className="pt-16 sm:pt-20" />
      <section className="bg-mist py-24 sm:py-28" aria-labelledby="industry-approach-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            id="industry-approach-heading"
            eyebrow="How we enter a new sector"
            title="Every market is different. The discipline is the same."
            description="We don't claim deep history in every sector. We apply the same research-led approach to each, so your marketing fits your market."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {approach.map(({ icon: IconComponent, title, body }) => (
              <div key={title} className="rounded-2xl border border-border bg-white p-7">
                <IconComponent aria-hidden="true" className="size-6 text-electric" />
                <h3 className="mt-5 text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 leading-relaxed text-slate-ink">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA title="Is your business on this list?" description="Tell us what you offer and who you want to reach. We'll show you where your next customers could come from." />
    </>
  );
}
