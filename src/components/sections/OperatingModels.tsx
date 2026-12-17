import {
  Bot,
  Check,
  Clapperboard,
  Globe,
  Megaphone,
  PhoneCall,
  Search,
  Share2,
} from "lucide-react";

import { CtaLink } from "@/components/shared/CtaLink";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { bookingCta } from "@/config/navigation";

const consultationIncludes = [
  "A review of your website, marketing and sales process",
  "Where you're losing leads and revenue today",
  "Quick wins you can act on straight away",
  "A prioritised growth plan, yours to keep",
];

const doneForYou = [
  { icon: Globe, label: "Website design & development" },
  { icon: Search, label: "SEO & advanced SEO" },
  { icon: Bot, label: "AI agents & business automation" },
  { icon: Megaphone, label: "Content creation" },
  { icon: Share2, label: "Social media management" },
  { icon: Clapperboard, label: "Video editing" },
  { icon: PhoneCall, label: "Outbound sales & lead generation" },
];

const steps = [
  { title: "Free consultation", body: "We find the biggest revenue opportunities in your business." },
  { title: "Your growth plan", body: "A clear scope, timeline and price for what we'll take on." },
  { title: "We run it end to end", body: "One point of contact, our team and vetted partners deliver, you get regular reports." },
];

/** The two ways to work with RevEx: a free revenue consultation, then done-for-you growth. */
export function OperatingModels() {
  return (
    <section id="how-we-work" className="scroll-mt-20 bg-white py-24 sm:py-32" aria-labelledby="models-overview-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          id="models-overview-heading"
          eyebrow="How we work"
          title="You run your business. We bring in the customers."
          description="Start with a free consultation. If there's a fit, hand us the marketing, from your website to your social feed, and we'll run it end to end so you can focus on what you do best."
          align="center"
          className="mb-14"
        />

        <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal as="article" className="flex flex-col rounded-3xl border border-border bg-mist/50 p-8 sm:p-10">
            <div className="flex items-center justify-between">
              <span className="eyebrow text-electric-600">Step 01</span>
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Free</span>
            </div>
            <h3 className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-navy sm:text-3xl">
              Revenue opportunity consultation
            </h3>
            <p className="mt-3 leading-relaxed text-slate-ink">
              We partner with you to find where more revenue is hiding: the leads you&apos;re missing, the
              customers who aren&apos;t converting and the work that should be automated.
            </p>
            <ul className="mt-6 flex-1 space-y-3">
              {consultationIncludes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-navy/85">
                  <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-electric/10">
                    <Check aria-hidden="true" className="size-3 text-electric" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-slate-ink">No cost and no obligation.</p>
            <CtaLink href={bookingCta.href} className="mt-6 w-full">
              Book a free consultation
            </CtaLink>
          </Reveal>

          <Reveal
            as="article"
            delay={0.06}
            className="dark relative flex flex-col overflow-hidden rounded-3xl border border-electric/50 bg-navy p-8 text-white shadow-[0_40px_80px_-40px_rgb(56_103_255/0.6)] sm:p-10"
          >
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
            <div aria-hidden="true" className="glow-electric absolute -top-24 -right-24 size-72 opacity-60" />
            <div className="relative flex items-center justify-between">
              <span className="eyebrow text-electric-300">Step 02</span>
              <span className="rounded-full border border-electric/40 bg-electric/15 px-3 py-1 text-xs font-medium text-electric-300">
                Paid · done for you
              </span>
            </div>
            <h3 className="relative mt-5 text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
              Your outsourced marketing &amp; growth team
            </h3>
            <p className="relative mt-3 leading-relaxed text-steel">
              Offload branding and marketing to us. We manage everything end to end with our team and vetted
              development partners, so you get every tool you need to grow without hiring an in-house team.
            </p>
            <ul className="relative mt-6 grid gap-2.5 sm:grid-cols-2">
              {doneForYou.map(({ icon: IconComponent, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white/90"
                >
                  <IconComponent aria-hidden="true" className="size-4 shrink-0 text-electric-300" />
                  {label}
                </li>
              ))}
            </ul>
            <div className="relative mt-8 flex flex-col gap-3 sm:flex-row">
              <CtaLink href="/contact?engagement=growth" className="flex-1">
                Get a growth plan
              </CtaLink>
              <CtaLink href="/portfolio" variant="outlineDark" icon="none" className="flex-1">
                See example work
              </CtaLink>
            </div>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">
                {index + 1}
              </span>
              <div>
                <p className="font-semibold text-navy">{step.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-ink">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
