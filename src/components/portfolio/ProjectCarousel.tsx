"use client";

import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { ConceptVisual } from "@/components/portfolio/ConceptVisuals";
import type { ConceptProject } from "@/config/portfolio";
import { cn } from "@/lib/utils";

/** Swipeable, snap-scrolling carousel of concept projects with arrows and dots. */
export function ProjectCarousel({ projects, label }: { projects: ConceptProject[]; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = track?.children[index] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () => {
      const slides = Array.from(track.children) as HTMLElement[];
      const left = track.scrollLeft;
      let nearest = 0;
      slides.forEach((slide, i) => {
        if (Math.abs(slide.offsetLeft - track.offsetLeft - left) < Math.abs(slides[nearest].offsetLeft - track.offsetLeft - left)) {
          nearest = i;
        }
      });
      // At the far right edge the last slide may never reach the left: treat it as active.
      if (left + track.clientWidth >= track.scrollWidth - 4) nearest = slides.length - 1;
      setActive(nearest);
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") scrollToIndex(Math.min(active + 1, projects.length - 1));
          if (event.key === "ArrowLeft") scrollToIndex(Math.max(active - 1, 0));
        }}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] focus-visible:outline-none sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, i) => (
          <article
            key={project.id}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${projects.length}: ${project.title}`}
            className="group w-[88%] shrink-0 snap-start overflow-hidden rounded-3xl border border-border bg-white shadow-[0_30px_70px_-45px_rgb(11_16_32/0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_40px_80px_-40px_rgb(201_163_95/0.45)] sm:w-[70%] lg:w-[48%]"
          >
            <div className="relative bg-mist p-3 sm:p-4">
              <div className="transition duration-500 group-hover:scale-[1.015]">
                <ConceptVisual visual={project.visual} />
              </div>
              <span className="absolute top-6 right-6 rounded-full bg-navy/80 px-3 py-1 text-[0.7rem] font-medium tracking-wide text-white backdrop-blur sm:top-7 sm:right-7">
                Concept
              </span>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-medium tracking-wide text-electric-600 uppercase">
                {project.brand} · {project.sector}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-navy sm:text-2xl">{project.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-ink">{project.summary}</p>
              <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                {project.built.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-navy/85">
                    <Check aria-hidden="true" className="size-4 shrink-0 text-electric" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-electric/20 bg-electric/[0.05] p-4">
                <p className="text-[0.7rem] font-semibold tracking-wider text-electric-600 uppercase">Designed to</p>
                <p className="mt-1 text-sm leading-relaxed text-navy">{project.designedTo}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tool) => (
                  <span key={tool} className="rounded-full border border-border px-3 py-1 text-xs text-slate-ink">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="flex gap-2">
          {projects.map((project, i) => (
            <button
              key={project.id}
              type="button"
              onClick={() => scrollToIndex(i)}
              aria-label={`Show ${project.title}`}
              aria-current={active === i}
              className={cn(
                "h-2 rounded-full transition-all",
                active === i ? "w-8 bg-electric" : "w-2 bg-navy/15 hover:bg-navy/30",
              )}
            />
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(Math.max(active - 1, 0))}
            disabled={active === 0}
            aria-label="Previous project"
            className="flex size-11 items-center justify-center rounded-full border border-navy/15 text-navy transition hover:border-electric hover:text-electric disabled:opacity-30"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(Math.min(active + 1, projects.length - 1))}
            disabled={active === projects.length - 1}
            aria-label="Next project"
            className="flex size-11 items-center justify-center rounded-full border border-navy/15 text-navy transition hover:border-electric hover:text-electric disabled:opacity-30"
          >
            <ArrowRight aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
