import { BadgeCheck, Check, MousePointer2 } from "lucide-react";

import { Laptop, LiveSite, Phone } from "@/components/portfolio/Devices";

const LIVE_SRC = "https://jmtyres.vercel.app/";

const built = [
  "Tyre finder by sidewall size or verified vehicle match",
  "Searchable tyre catalogue the owner manages from an admin panel",
  "Enquiry form saved to the shop dashboard, with optional WhatsApp hand-off",
  "Service pages for fitting, punctures, alignment and balancing",
  "Google reviews, Maps directions and one-tap calling built in",
  "Search-ready local pages and a mobile-first design",
];

/** A real, recent client build, embedded live (no outbound link). */
export function ClientProject() {
  return (
    <section id="client-work" className="scroll-mt-24 overflow-hidden bg-[#f4f7f2] py-24 sm:py-32" aria-labelledby="client-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full bg-[#1f3d2b] px-3 py-1 text-xs font-medium tracking-wide text-white uppercase">
              <BadgeCheck aria-hidden="true" className="size-3.5" /> Recent client project
            </p>
            <h2 id="client-heading" className="mt-5 text-4xl font-semibold tracking-[-0.03em] text-navy sm:text-5xl">
              J.M. Tyre Services: a neighbourhood tyre shop, open for enquiries 24/7.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-ink">
              A tyre and wheel-care shop in Mulund West, Mumbai, needed customers to find the right tyre and get a
              fitted price before visiting. We designed and built the whole site, from the tyre finder to the shop&apos;s
              enquiry dashboard.
            </p>
          </div>
          <p className="flex shrink-0 items-center gap-2 text-sm text-slate-ink">
            <MousePointer2 aria-hidden="true" className="size-4 text-[#2f6b45]" />
            This is the live site. Scroll inside it.
          </p>
        </div>

        <div className="relative mt-14 hidden pr-[16%] sm:block">
          <div className="absolute inset-x-10 -inset-y-6 rounded-[3rem] bg-gradient-to-br from-[#cfe3d2] to-transparent blur-2xl" />
          <Laptop url="J.M. Tyre Services · live website" className="relative">
            <LiveSite src={LIVE_SRC} width={1366} title="J.M. Tyre Services website, desktop view" />
          </Laptop>
          <Phone className="absolute right-0 -bottom-10 w-[22%] max-w-[17rem]">
            <LiveSite src={LIVE_SRC} width={390} title="J.M. Tyre Services website, mobile view" />
          </Phone>
        </div>

        {/* On phones, one large live phone is easier to scroll than a tiny laptop. */}
        <div className="relative mt-12 sm:hidden">
          <div className="absolute inset-x-6 inset-y-10 rounded-full bg-[#cfe3d2] blur-2xl" />
          <Phone className="relative mx-auto w-[72%] max-w-[17rem]">
            <LiveSite src={LIVE_SRC} width={390} title="J.M. Tyre Services website, mobile view" />
          </Phone>
        </div>

        <div className="mt-16 grid gap-6 sm:mt-24 lg:grid-cols-[1fr_1.4fr]">
          <div className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-35px_rgb(11_16_32/0.4)] sm:p-9">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#2f6b45] uppercase">The brief</p>
            <p className="mt-3 leading-relaxed text-navy">
              Let customers find the right tyre and ask for a fitted price before they visit, capture enquiries
              outside shop hours, and help a local shop stand out on Google next to bigger chains.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Design", "Development", "Admin dashboard", "Local SEO"].map((t) => (
                <span key={t} className="rounded-full border border-[#1f3d2b]/15 px-3 py-1 text-xs text-[#1f3d2b]">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-3xl bg-[#1f3d2b] p-7 text-white sm:p-9">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#a7d7b5] uppercase">What we built</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {built.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-white/90">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[#a7d7b5]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
