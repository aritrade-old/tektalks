import Link from "next/link";
import { ArrowRight, Bot, Clapperboard, LayoutGrid, MapPin, Store, Smartphone } from "lucide-react";

import { ConceptSite, siteUrls, type SiteKey } from "@/components/portfolio/ConceptSites";
import { Laptop, Phone, ScaledPage } from "@/components/portfolio/Devices";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { localFaq, localIndustries, localPillars, whatsappHref } from "@/config/local";
import { cn } from "@/lib/utils";

const pillarIcons = { catalogue: LayoutGrid, google: MapPin, social: Clapperboard, automation: Bot } as const;

/** A concept site in a laptop with the phone version beside it. */
export function DeviceShowcase({ site, className }: { site: SiteKey; className?: string }) {
  return (
    <div className={cn("relative pb-10", className)}>
      <Laptop url={siteUrls[site]}>
        <ScaledPage width={1280} scroll="loop" duration={26}>
          <ConceptSite site={site} />
        </ScaledPage>
      </Laptop>
      <Phone className="absolute right-0 -bottom-2 w-[26%]">
        <ScaledPage width={390} scroll="loop" duration={30}>
          <ConceptSite site={site} />
        </ScaledPage>
      </Phone>
    </div>
  );
}

export function WhatsAppLink({ text, className, label = "Chat on WhatsApp" }: { text?: string; className?: string; label?: string }) {
  return (
    <a
      href={whatsappHref(text)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex h-13 items-center justify-center gap-2 rounded-full bg-[#25d366] px-7 text-[0.95rem] font-medium whitespace-nowrap text-white transition hover:bg-[#1fbd5a] focus-visible:ring-3 focus-visible:ring-[#25d366]/50 focus-visible:outline-none",
        className,
      )}
    >
      <Smartphone aria-hidden="true" className="size-4" />
      {label}
      <span className="sr-only"> (opens WhatsApp)</span>
    </a>
  );
}

/** Offline footfall and online traction, side by side: the two halves of the consultation. */
export function FootfallOnline({ footfall, online, people }: { footfall: string[]; online: string[]; people: string }) {
  return (
    <section className="bg-mist py-24 sm:py-28" aria-labelledby="footfall-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="footfall-heading"
          eyebrow="We start with your business, not a template"
          title="Your walk-ins and your online traction, looked at together."
          description={`Most local businesses lose ${people} in two places at once. We find both, then fix the ones that cost you the most.`}
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {[
            { icon: Store, title: "In your store", items: footfall },
            { icon: Smartphone, title: "Online", items: online },
          ].map(({ icon: IconComponent, title, items }) => (
            <div key={title} className="rounded-2xl border border-border bg-white p-7">
              <p className="flex items-center gap-3 text-lg font-semibold text-navy">
                <IconComponent aria-hidden="true" className="size-5 text-electric" />
                {title}
              </p>
              <ul className="mt-5 space-y-3 text-slate-ink">
                {items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-electric" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GrowthKit() {
  return (
    <section className="py-24 sm:py-28" aria-labelledby="kit-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="kit-heading"
          eyebrow="Your growth kit"
          title="Everything that brings customers in, run by one team."
          description="We put the right pieces in place for your business and run them every month, so you can focus on what you do best."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {localPillars.map((p) => {
            const IconComponent = pillarIcons[p.key];
            return (
              <div key={p.key} className="rounded-2xl border border-border bg-white p-7">
                <IconComponent aria-hidden="true" className="size-6 text-electric" />
                <h3 className="mt-5 text-lg font-semibold text-navy">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-ink">{p.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function IndustryCards({ exclude }: { exclude?: string }) {
  const list = localIndustries.filter((i) => i.slug !== exclude);
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", list.length > 4 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
      {list.map((i) => (
        <Link
          key={i.slug}
          href={`/local-businesses/${i.slug}`}
          className="group flex flex-col rounded-2xl border border-border bg-white p-7 transition hover:border-electric/50 hover:shadow-[0_20px_50px_-30px_rgb(11_16_32/0.4)]"
        >
          <h3 className="text-lg font-semibold text-navy">{i.name}</h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-ink">{i.examples}</p>
          <p className="mt-5 text-sm leading-relaxed text-navy">{i.hero}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-electric-600">
            See the plan
            <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      ))}
      {!exclude ? (
        <a
          href={whatsappHref("Hi RevEx, I run a local business and I'd like a free growth consultation.")}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between rounded-2xl border border-dashed border-electric/50 bg-mist p-7 transition hover:border-electric"
        >
          <span>
            <span className="block text-lg font-semibold text-navy">Your business not listed?</span>
            <span className="mt-2 block text-sm leading-relaxed text-slate-ink">
              Bakeries, real estate, travel, coaching, interiors, events and more. Every plan starts from your business, so tell us what you do.
            </span>
          </span>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-electric-600">
            Message us on WhatsApp
            <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
          </span>
        </a>
      ) : null}
    </div>
  );
}

export function ConsultationSteps() {
  const steps = [
    ["Book a free call", "Pick a 15–20 minute slot, or message us on WhatsApp."],
    ["We study your business", "How customers find you today, your walk-ins, your Google profile and your online enquiries."],
    ["You get a growth plan", "The two or three changes that would bring in the most new business, with a clear scope and price."],
    ["We run it for you", "Catalogue, website, content and automation, managed every month, with simple reports."],
  ];
  return (
    <ol className="grid gap-5 md:grid-cols-4">
      {steps.map(([title, body], n) => (
        <li key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <span className="font-mono text-sm text-electric-300">0{n + 1}</span>
          <p className="mt-3 font-semibold text-white">{title}</p>
          <p className="mt-2 text-sm leading-relaxed text-steel">{body}</p>
        </li>
      ))}
    </ol>
  );
}

export function LocalFAQ() {
  return (
    <section className="bg-mist py-24 sm:py-28" aria-labelledby="local-faq-heading">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <SectionHeading id="local-faq-heading" eyebrow="FAQ" title="Questions owners ask us." className="lg:sticky lg:top-32 lg:self-start" />
        <Accordion className="rounded-2xl border border-border bg-white px-2 sm:px-4">
          {localFaq.map((f, index) => (
            <AccordionItem key={f.q} value={`local-faq-${index}`} className="border-border px-3">
              <AccordionTrigger className="py-5 text-base font-semibold text-navy hover:no-underline sm:text-[1.05rem]">{f.q}</AccordionTrigger>
              <AccordionContent className="pb-5 text-[0.95rem] leading-relaxed text-slate-ink">
                <p>{f.a}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
