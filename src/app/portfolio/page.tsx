import { Lock } from "lucide-react";

import { ClientProject } from "@/components/portfolio/ClientProject";
import { FeaturedCaseStudies } from "@/components/portfolio/FeaturedCaseStudies";
import { PersonalSites } from "@/components/portfolio/PersonalSites";
import { Trailer } from "@/components/portfolio/Trailer";
import { WorkGallery } from "@/components/portfolio/WorkGallery";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { CtaLink } from "@/components/shared/CtaLink";
import { PageHero } from "@/components/shared/PageHero";
import { bookingCta } from "@/config/navigation";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Portfolio — Websites, AI Agents, Video, Social & SEO",
  description:
    "Concept work showing what RevEx builds: conversion-focused websites, multi-agent n8n automations, video editing, social media content and advanced SEO, each designed to grow revenue.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            A glimpse of what we build to{" "}
            <span className="text-gradient-electric">grow your revenue.</span>
          </>
        }
        description="Websites, AI agents, video, social and SEO. Most client work is protected by NDAs, so alongside a recent client build you'll find concept work: real craft, fictional brands, built to show the standard you can expect."
      >
        <CtaLink href={bookingCta.href} size="lg">
          {bookingCta.label}
        </CtaLink>
        <CtaLink href="#client-work" size="lg" variant="outlineDark" icon="none">
          Browse the work
        </CtaLink>
      </PageHero>

      <section className="dark relative bg-navy pb-24 text-white sm:pb-32" aria-label="Capabilities trailer">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Trailer />
        </div>
      </section>

      <ClientProject />

      <FeaturedCaseStudies />

      <WorkGallery />

      <PersonalSites />

      <section className="bg-white py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-5 rounded-3xl border border-border bg-mist/60 p-8 sm:flex-row sm:items-center sm:p-10">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy text-white">
            <Lock aria-hidden="true" className="size-5" />
          </span>
          <div className="flex-1">
            <h2 className="text-xl font-semibold tracking-[-0.02em] text-navy">Want to see work like yours?</h2>
            <p className="mt-2 leading-relaxed text-slate-ink">
              Apart from J.M. Tyre Services, brands on this page are fictional. On a call we can walk you through
              relevant past work privately, within our NDA commitments.
            </p>
          </div>
          <CtaLink href={bookingCta.href} className="shrink-0">
            Request a walkthrough
          </CtaLink>
        </div>
      </section>

      <FinalCTA
        title="Let's build the thing that grows your revenue next."
        description="Tell us what you sell and who you sell to. We'll show you what we'd build first and why."
      />
    </>
  );
}
