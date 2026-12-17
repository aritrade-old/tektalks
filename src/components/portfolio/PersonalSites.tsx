import { Gift, Heart, Lock, Music, Smartphone } from "lucide-react";

import { ConceptSite } from "@/components/portfolio/ConceptSites";
import { Phone, ScaledPage } from "@/components/portfolio/Devices";
import { CtaLink } from "@/components/shared/CtaLink";
import { personalCategory, personalFeatured } from "@/config/portfolio";

const promises = [
  { icon: Heart, text: "Your story, written with you" },
  { icon: Music, text: "Photos, music and voice notes" },
  { icon: Lock, text: "Private link, optional password" },
  { icon: Smartphone, text: "Made for the phone they'll open it on" },
];

/** Emotional, one-person websites (proposals, anniversaries, weddings, letters), shown on phones. */
export function PersonalSites() {
  return (
    <section
      id="personal"
      className="dark relative scroll-mt-24 overflow-hidden bg-[#160c1d] py-24 text-white sm:py-32"
      aria-labelledby="personal-heading"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgb(190_60_120/0.35),transparent_60%)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 text-sm font-medium tracking-[0.2em] text-pink-300 uppercase">
            <Gift aria-hidden="true" className="size-4" /> {personalCategory.eyebrow}
          </p>
          <h2 id="personal-heading" className="mt-4 font-serif text-4xl tracking-[-0.01em] italic sm:text-6xl">
            {personalCategory.title}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/65">{personalCategory.description}</p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-8">
          {personalFeatured.map((item, i) => (
            <figure key={item.site} className={i % 2 === 1 ? "lg:mt-14" : undefined}>
              <Phone className="mx-auto w-full max-w-[15rem]">
                <ScaledPage width={390} scroll="loop" duration={22 + i * 3}>
                  <ConceptSite site={item.site} />
                </ScaledPage>
              </Phone>
              <figcaption className="mt-5 text-center">
                <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70">Concept · {item.label}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20 grid gap-5 md:grid-cols-2">
          {personalCategory.projects.map((project) => (
            <article key={project.id} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <p className="text-xs font-medium tracking-wide text-pink-300 uppercase">
                {project.brand} · {project.sector}
              </p>
              <h3 className="mt-2 font-serif text-2xl leading-snug">{project.title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{project.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.built.map((b) => (
                  <span key={b} className="rounded-full bg-white/[0.07] px-3 py-1.5 text-xs text-white/80">
                    {b}
                  </span>
                ))}
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-sm text-white/75 italic">{project.designedTo}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(({ icon: IconComponent, text }) => (
            <p key={text} className="flex items-center gap-3 text-sm text-white/80">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-pink-400/15 text-pink-300">
                <IconComponent aria-hidden="true" className="size-4" />
              </span>
              {text}
            </p>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-3 text-center">
          <p className="text-white/60">Have a moment coming up? Tell us the story, and we&apos;ll build it.</p>
          <CtaLink href="/contact?service=personal" size="lg">
            Plan my personal website
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
