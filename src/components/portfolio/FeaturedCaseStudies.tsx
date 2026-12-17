import { ArrowUpRight, Check } from "lucide-react";

import { ConceptSite, siteUrls } from "@/components/portfolio/ConceptSites";
import { Laptop, Phone, ScaledPage } from "@/components/portfolio/Devices";
import { CtaLink } from "@/components/shared/CtaLink";
import { featuredCaseStudies } from "@/config/portfolio";
import { cn } from "@/lib/utils";

/** Flagship concept builds: full sites in a laptop and phone, scrolling on their own. */
export function FeaturedCaseStudies() {
  return (
    <section id="featured" className="dark relative scroll-mt-32 overflow-hidden bg-navy py-24 text-white sm:py-32" aria-labelledby="featured-heading">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-medium tracking-[0.2em] text-electric-300 uppercase">Featured concept builds</p>
          <h2 id="featured-heading" className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
            Full websites, designed end to end. Not just mockups.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/65">
            Each of these is a complete, scrolling site for a fictional brand, with the funnel, SEO and follow-up
            behind it planned the way we would for you.
          </p>
        </div>

        <div className="mt-20 space-y-32">
          {featuredCaseStudies.map((study, index) => (
            <article key={study.id} className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
              {/* Devices */}
              <div className={cn("relative", index % 2 === 1 && "lg:order-2")}>
                <div className={cn("absolute -inset-10 rounded-full bg-gradient-to-br opacity-80 blur-3xl", study.accent)} />
                <div className="relative pr-[14%]">
                  <Laptop url={siteUrls[study.site]}>
                    <ScaledPage width={1280} scroll="loop" duration={26}>
                      <ConceptSite site={study.site} />
                    </ScaledPage>
                  </Laptop>
                  <Phone className="absolute right-0 -bottom-8 w-[26%]">
                    <ScaledPage width={390} scroll="loop" duration={30}>
                      <ConceptSite site={study.site} />
                    </ScaledPage>
                  </Phone>
                </div>
              </div>

              {/* Story */}
              <div className={cn(index % 2 === 1 && "lg:order-1")}>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium tracking-wide text-white/50 tabular-nums">0{index + 1}</span>
                  <span className="h-px w-10 bg-white/20" />
                  <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">Concept · {study.sector}</span>
                </div>
                <h3 className="mt-5 text-3xl font-semibold tracking-[-0.025em] sm:text-[2.1rem] sm:leading-tight">
                  <span className="text-electric-300">{study.brand}.</span> {study.headline}
                </h3>

                <p className="mt-6 text-[0.7rem] font-semibold tracking-[0.2em] text-white/45 uppercase">The challenge</p>
                <p className="mt-2 leading-relaxed text-white/70">{study.challenge}</p>

                <p className="mt-6 text-[0.7rem] font-semibold tracking-[0.2em] text-white/45 uppercase">What we&apos;d build</p>
                <ul className="mt-3 space-y-2.5">
                  {study.approach.map((item) => (
                    <li key={item} className="flex gap-3 text-white/85">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-electric-300" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {study.deliverables.map((d) => (
                    <span key={d} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-xs text-white/80">
                      {d}
                    </span>
                  ))}
                </div>

                <div className="mt-7 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                  <p className="text-[0.7rem] font-semibold tracking-[0.2em] text-white/45 uppercase">Built to improve</p>
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {study.improves.map((metric) => (
                      <p key={metric} className="flex items-start gap-1.5 text-sm leading-snug font-medium text-white">
                        <ArrowUpRight aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-emerald-300" />
                        {metric}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-28 flex flex-col items-center gap-4 text-center">
          <p className="text-white/60">Want a site like this for your business?</p>
          <CtaLink href="/contact?engagement=growth" size="lg">
            Get my growth plan
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
