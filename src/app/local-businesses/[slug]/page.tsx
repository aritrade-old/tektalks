import { notFound } from "next/navigation";

import { FinalCTA } from "@/components/sections/FinalCTA";
import {
  ConsultationSteps,
  DeviceShowcase,
  FootfallOnline,
  IndustryCards,
  LocalFAQ,
  WhatsAppLink,
} from "@/components/local/LocalSections";
import { CtaLink } from "@/components/shared/CtaLink";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { localIndustries, localIndustryBySlug } from "@/config/local";
import { bookingCta } from "@/config/navigation";
import { createPageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return localIndustries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = localIndustryBySlug(slug);
  if (!i) return {};
  return createPageMetadata({
    title: `Growth for ${i.name}`,
    description: `${i.hero} RevEx builds the catalogue and website, social media and video, and WhatsApp automation that bring ${i.people} to ${i.examples.toLowerCase()}. Free 15–20 minute growth consultation.`,
    path: `/local-businesses/${i.slug}`,
  });
}

export default async function LocalIndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = localIndustryBySlug(slug);
  if (!i) notFound();

  return (
    <>
      <PageHero eyebrow={`For ${i.short.toLowerCase()}`} title={i.hero} description={i.intro}>
        <CtaLink href={bookingCta.href} size="lg">
          Book a free growth consultation
        </CtaLink>
        <WhatsAppLink text={`Hi RevEx, I run a business (${i.short.toLowerCase()}) and I'd like a free growth consultation.`} />
      </PageHero>

      <section className="py-24 sm:py-28" aria-labelledby="plan-heading">
        <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHeading
              id="plan-heading"
              eyebrow="The plan"
              title={`What we put in place for ${i.short.toLowerCase()}.`}
              description="Every business is different, so the consultation decides the order. These are the pieces that usually move the needle most."
            />
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {i.plan.map((p, n) => (
                <div key={p.title} className="rounded-2xl border border-border bg-white p-6">
                  <span className="font-mono text-sm text-electric-600">0{n + 1}</span>
                  <h3 className="mt-3 font-semibold text-navy">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-ink">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:sticky lg:top-32">
            <DeviceShowcase site={i.site} />
            <p className="mt-6 text-sm text-slate-ink">Concept build for a fictional business, showing the standard you can expect.</p>
          </div>
        </div>
      </section>

      <FootfallOnline footfall={i.footfall} online={i.online} people={i.people} />

      <section className="py-24 sm:py-28" aria-labelledby="measure-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            id="measure-heading"
            eyebrow="What we measure"
            title="Growth you can see in your diary and your till."
            description="We agree the numbers that matter to you up front and report on them every month."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {i.measure.map((m) => (
              <li key={m} className="rounded-2xl border border-border bg-mist p-6 font-medium text-navy">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dark relative isolate overflow-hidden bg-navy py-24 text-white sm:py-28" aria-labelledby="steps-heading">
        <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0 -z-10" />
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading id="steps-heading" tone="dark" eyebrow="How it works" title="Starts with a free 15–20 minute consultation." />
          <div className="mt-12">
            <ConsultationSteps />
          </div>
        </div>
      </section>

      <LocalFAQ />

      <section className="py-24 sm:py-28" aria-labelledby="other-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading id="other-heading" eyebrow="Other local businesses" title="We also grow…" />
          <div className="mt-10">
            <IndustryCards exclude={i.slug} />
          </div>
        </div>
      </section>

      <FinalCTA
        title={`Let's fill your diary with new ${i.people}.`}
        description={`A free 15–20 minute call about your business. We'll show you where your next ${i.people} can come from, and how we'd bring them in.`}
      />
    </>
  );
}
