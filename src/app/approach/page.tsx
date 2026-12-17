import { Check } from "lucide-react";

import { FinalCTA } from "@/components/sections/FinalCTA";
import { Process } from "@/components/sections/Process";
import { CtaLink } from "@/components/shared/CtaLink";
import { PageHero } from "@/components/shared/PageHero";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { bookingCta } from "@/config/navigation";
import { processSteps } from "@/config/content";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our Approach — From Free Consultation to Growing Revenue",
  description:
    "How RevEx works: understand, plan, build, launch, grow and improve. A clear process from a free consultation to a done-for-you marketing and growth engine.",
  path: "/approach",
});

const responsibilities = {
  revex: [
    "Free consultation and growth plan",
    "Website, SEO and automation builds",
    "Content, social media and video editing",
    "Outbound sales and lead follow-up, if included",
    "Regular reporting and improvements",
  ],
  client: [
    "Knowledge of your business, customers and offers",
    "Quick feedback and approvals",
    "Access to accounts and brand assets",
    "Handling the enquiries and sales we bring in",
    "Delivering great service to your customers",
  ],
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our approach"
        title={
          <>
            A clear path from free consultation to{" "}
            <span className="text-gradient-electric">growing revenue.</span>
          </>
        }
        description="Six steps, applied consistently across every engagement. Explore each stage below to see what RevEx does and what you can expect."
      >
        <CtaLink href={bookingCta.href} size="lg">
          {bookingCta.label}
        </CtaLink>
      </PageHero>

      <Process />

      <section className="bg-white py-24 sm:py-32" aria-labelledby="steps-detail-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            id="steps-detail-heading"
            eyebrow="Step by step"
            title="What happens at each stage."
          />
          <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <Reveal as="li" key={step.number} delay={(index % 3) * 0.05} className="rounded-2xl border border-border bg-mist/50 p-7">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-semibold text-navy">{step.title}</span>
                  <span className="font-mono text-sm text-electric-600">{step.number}</span>
                </div>
                <p className="mt-3 leading-relaxed text-slate-ink">{step.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5">
                  {step.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-sm text-navy/85">
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-electric" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-mist py-24 sm:py-28" aria-labelledby="collab-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            id="collab-heading"
            eyebrow="A collaborative model"
            title="Growth is a team effort."
            description="We handle the marketing and growth work end to end. You stay close to it and keep doing what you do best. Here is how responsibilities are typically shared."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {[
              { title: "RevEx typically handles", items: responsibilities.revex, accent: true },
              { title: "Your team typically handles", items: responsibilities.client, accent: false },
            ].map((column) => (
              <div
                key={column.title}
                className={column.accent ? "dark rounded-2xl bg-navy p-8 text-white" : "rounded-2xl border border-border bg-white p-8"}
              >
                <h3 className={column.accent ? "text-lg font-semibold text-white" : "text-lg font-semibold text-navy"}>
                  {column.title}
                </h3>
                <ul className="mt-5 space-y-3">
                  {column.items.map((item) => (
                    <li key={item} className={column.accent ? "flex items-start gap-3 text-sm text-white/85" : "flex items-start gap-3 text-sm text-navy/85"}>
                      <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-electric" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
