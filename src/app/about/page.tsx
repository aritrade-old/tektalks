import { About } from "@/components/sections/About";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FounderProfile } from "@/components/sections/FounderProfile";
import { WhyRevex } from "@/components/sections/WhyRevex";
import { CtaLink } from "@/components/shared/CtaLink";
import { JsonLd } from "@/components/shared/JsonLd";
import { PageHero } from "@/components/shared/PageHero";
import { bookingCta } from "@/config/navigation";
import { founder } from "@/config/founder";
import { siteConfig } from "@/config/site";
import { absoluteUrl, createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About RevEx — Your Outsourced Marketing & Growth Team",
  description:
    "RevEx Consultancy, founded by Aritra De, is an outsourced marketing and growth team: a free consultation, then websites, SEO, AI automation, content, social media, video and outbound sales, managed end to end.",
  path: "/about",
});

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: absoluteUrl("/about"),
  name: `About ${siteConfig.name}`,
  about: { "@id": `${siteConfig.url}/#organization` },
  mainEntity: {
    "@type": "Person",
    name: founder.name,
    jobTitle: founder.designation,
    worksFor: { "@id": `${siteConfig.url}/#organization` },
    ...(founder.photo ? { image: absoluteUrl(founder.photo) } : {}),
    ...(founder.linkedinUrl ? { sameAs: [founder.linkedinUrl] } : {}),
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About RevEx"
        title={
          <>
            You do what you do best. <span className="text-gradient-electric">We bring the customers.</span>
          </>
        }
        description="RevEx Consultancy is an outsourced marketing and growth team for businesses in the US, UK, Europe and India: one partner for your website, SEO, automation, content, social media, video and outbound sales."
      >
        <CtaLink href={bookingCta.href} size="lg">
          {bookingCta.label}
        </CtaLink>
      </PageHero>
      <About variant="full" />
      <FounderProfile />
      <WhyRevex />
      <FinalCTA />
      <JsonLd data={aboutJsonLd} />
    </>
  );
}
