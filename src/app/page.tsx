import { About } from "@/components/sections/About";
import { Challenge } from "@/components/sections/Challenge";
import { ContactSection } from "@/components/sections/ContactSection";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { FAQ } from "@/components/sections/FAQ";
import { FounderProfile } from "@/components/sections/FounderProfile";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { OperatingModels } from "@/components/sections/OperatingModels";
import { Partnerships } from "@/components/sections/Partnerships";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TrailerSection } from "@/components/sections/TrailerSection";
import { WhyRevex } from "@/components/sections/WhyRevex";
import { JsonLd } from "@/components/shared/JsonLd";
import { faqs } from "@/config/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "RevEx Consultancy | Revenue Generation Partner: Sales, Marketing & Growth",
  description:
    "RevEx is your revenue generation partner. Start with a free revenue consultation, then get outbound sales, ads, websites, SEO, AI automation, content, social media and video managed end to end.",
  path: "/",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Challenge />
      <OperatingModels />
      <Services />
      <TrailerSection />
      <Process />
      <Industries />
      <Partnerships />
      <FounderProfile />
      <WhyRevex />
      <EngagementModels />
      <About />
      <FAQ />
      <ContactSection />
      <JsonLd data={faqJsonLd} />
    </>
  );
}
