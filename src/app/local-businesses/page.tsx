import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  ConsultationSteps,
  DeviceShowcase,
  FootfallOnline,
  GrowthKit,
  IndustryCards,
  LocalFAQ,
  WhatsAppLink,
} from "@/components/local/LocalSections";
import { CtaLink } from "@/components/shared/CtaLink";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { bookingCta } from "@/config/navigation";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Growth for Local Businesses — Footfall, Online Orders & Bookings",
  description:
    "RevEx helps cafés, gyms, boutiques, clinics and salons grow revenue: a digital catalogue and website, Google and social media, video, and AI automation on WhatsApp. Start with a free 15–20 minute growth consultation.",
  path: "/local-businesses",
  keywords: [
    "website for local business India",
    "digital catalogue for shop",
    "WhatsApp automation for business",
    "social media marketing for cafe",
    "gym marketing agency",
    "clinic website and appointment booking",
    "salon marketing",
    "local business growth consultant",
  ],
});

export default function LocalBusinessesPage() {
  return (
    <>
      <PageHero
        eyebrow="For local businesses"
        title={
          <>
            You run the business. <span className="text-gradient-electric">We bring in the customers.</span>
          </>
        }
        description="Your Google reviews prove customers love you. We turn that reputation into steady revenue: more people finding you, walking in, ordering and booking, through a digital catalogue and website, social media and video, and AI automation on WhatsApp."
      >
        <CtaLink href={bookingCta.href} size="lg">
          Book a free growth consultation
        </CtaLink>
        <WhatsAppLink />
      </PageHero>

      <section className="py-24 sm:py-28" aria-labelledby="industries-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            id="industries-heading"
            eyebrow="Built for your kind of business"
            title="See what we'd do for a business like yours."
            description="Every plan starts from how your customers choose and buy. Pick your business to see the plan and an example site."
          />
          <div className="mt-12">
            <IndustryCards />
          </div>
        </div>
      </section>

      <FootfallOnline
        people="customers"
        footfall={["Quiet days you can't seem to fill", "New customers only through word of mouth", "Regulars who drift away without a reason to return"]}
        online={["A Google listing with great reviews and nothing else", "Enquiries on WhatsApp and Instagram answered hours later", "No prices, menu or catalogue for people to browse"]}
      />

      <GrowthKit />

      <section className="bg-mist py-24 sm:py-28" aria-labelledby="example-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeading
            id="example-heading"
            eyebrow="Example"
            title="A neighbourhood café, online the way it deserves."
            description="Menu with prices, the Google rating up front, events, and ordering or booking in one WhatsApp message. A concept build for a fictional café, showing the standard you can expect."
          />
          <DeviceShowcase site="monsoon" />
        </div>
      </section>

      <section className="dark relative isolate overflow-hidden bg-navy py-24 text-white sm:py-28" aria-labelledby="steps-heading">
        <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            id="steps-heading"
            tone="dark"
            eyebrow="How it works"
            title="Starts with a free 15–20 minute consultation."
            description="No cost, no obligation. You keep the plan either way."
          />
          <div className="mt-12">
            <ConsultationSteps />
          </div>
        </div>
      </section>

      <LocalFAQ />

      <FinalCTA
        title="Where will your next hundred customers come from?"
        description="Tell us about your business in a free 15–20 minute call. We'll show you where new customers can come from, and how we'd bring them in."
      />
    </>
  );
}
