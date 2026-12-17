import { EngagementModels } from "@/components/sections/EngagementModels";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { OperatingModels } from "@/components/sections/OperatingModels";
import { Services } from "@/components/sections/Services";
import { WhyRevex } from "@/components/sections/WhyRevex";
import { CtaLink } from "@/components/shared/CtaLink";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { bookingCta } from "@/config/navigation";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Services — Websites, SEO, AI Automation, Content, Video & Outbound",
  description:
    "Done-for-you marketing and growth services: website design and development, SEO, AI agents and n8n automation, content and social media, video editing, and outbound sales, managed end to end by RevEx.",
  path: "/services",
});

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "RevEx Consultancy services",
  url: absoluteUrl("/services"),
  itemListElement: services.map((service, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.summary,
      url: absoluteUrl(`/services#${service.id}`),
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: ["United States", "United Kingdom", "Europe", "India"],
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Your whole growth engine,{" "}
            <span className="text-gradient-electric">handled.</span>
          </>
        }
        description="Websites, SEO, AI automation, content, social media, video and outbound sales, run end to end by one team. Start with a free consultation, then hand over as much or as little as you like."
      >
        <CtaLink href={bookingCta.href} size="lg">
          {bookingCta.label}
        </CtaLink>
        <CtaLink href="#engagement" size="lg" variant="outlineDark" icon="none">
          See outbound pricing
        </CtaLink>
      </PageHero>
      <OperatingModels />
      <Services detailed showHeading={false} className="pt-16 sm:pt-20" />
      <WhyRevex />
      <div id="engagement" className="scroll-mt-20">
        <EngagementModels />
      </div>
      <FinalCTA />
      <JsonLd data={servicesJsonLd} />
    </>
  );
}
