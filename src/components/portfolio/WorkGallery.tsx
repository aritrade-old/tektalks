"use client";

import { useState } from "react";

import { ProjectCarousel } from "@/components/portfolio/ProjectCarousel";
import { portfolioCategories } from "@/config/portfolio";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "all", label: "All work" },
  ...portfolioCategories.map((c) => ({ id: c.id, label: c.eyebrow })),
];

/** Every concept project, filterable by service, in a swipeable carousel. */
export function WorkGallery() {
  const [tab, setTab] = useState("all");
  const category = portfolioCategories.find((c) => c.id === tab);
  const projects = category ? category.projects : portfolioCategories.flatMap((c) => c.projects);
  const total = portfolioCategories.reduce((n, c) => n + c.projects.length, 0);

  return (
    <section id="work" className="scroll-mt-24 overflow-hidden bg-mist py-24 sm:py-32" aria-labelledby="work-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-[0.2em] text-electric-600 uppercase">The work</p>
            <h2 id="work-heading" className="mt-3 text-4xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl">
              {category ? category.title : `${total} concept builds across everything we do.`}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-ink">
              {category
                ? category.description
                : "Websites, AI agents, video, social and SEO. Hover a website to scroll it, and watch the workflows run."}
            </p>
          </div>
        </div>

        <div role="tablist" aria-label="Filter by service" className="mt-10 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "h-10 shrink-0 rounded-full border px-5 text-sm font-medium transition",
                tab === t.id ? "border-navy bg-navy text-white" : "border-navy/15 bg-white text-navy hover:border-electric hover:text-electric",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-10">
          <ProjectCarousel key={tab} projects={projects} label={category ? category.eyebrow : "All concept work"} />
        </div>
      </div>
    </section>
  );
}
