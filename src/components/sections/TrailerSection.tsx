import { CtaLink } from "@/components/shared/CtaLink";
import { Trailer } from "@/components/portfolio/Trailer";

/** Home-page band with the capabilities trailer and a link to the full portfolio. */
export function TrailerSection() {
  return (
    <section className="dark relative isolate overflow-hidden bg-navy py-24 text-white sm:py-32" aria-labelledby="trailer-heading">
      <div aria-hidden="true" className="bg-grid mask-fade-b absolute inset-0 -z-10" />
      <div aria-hidden="true" className="glow-electric absolute top-1/3 left-1/2 -z-10 size-[50rem] -translate-x-1/2 opacity-40" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-electric-300">
              <span aria-hidden="true" className="h-px w-6 bg-electric-300/60" />
              What we build
            </p>
            <h2 id="trailer-heading" className="mt-5 text-3xl leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-5xl">
              Thirty seconds of what your business could have.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-steel">
              Websites, AI agents, video, social and SEO, all aimed at one number: your revenue.
            </p>
          </div>
          <CtaLink href="/portfolio" variant="outlineDark" icon="arrow" className="shrink-0">
            See the full portfolio
          </CtaLink>
        </div>
        <Trailer />
      </div>
    </section>
  );
}
