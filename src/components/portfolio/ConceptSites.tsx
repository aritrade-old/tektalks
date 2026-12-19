/**
 * Full-length concept websites for fictional brands, shown inside device
 * frames on /portfolio. Each page uses container queries (@3xl = desktop) so
 * the same markup renders as a 1280px desktop site or a 390px phone site.
 */
import { HearthCrumb, HotelSolenne, OsteriaBrava, VelvetVow } from "@/components/portfolio/ConceptSitesHospitality";
import { AnniversarySite, OpenWhenSite, ProposalSite, WeddingSite } from "@/components/portfolio/ConceptSitesPersonal";
import { Dermalume, ForgeStrength, KesariyaWeaves, MirrorMane, MonsoonBean } from "@/components/portfolio/ConceptSitesLocal";
import { cn } from "@/lib/utils";

export type SiteKey = "ledgerly" | "brightsmile" | "ember" | "aurelia" | "velvet" | "brava" | "solenne" | "hearth" | "proposal" | "anniversary" | "wedding" | "openwhen" | "monsoon" | "forge" | "kesariya" | "dermalume" | "mirrormane";

function Stars({ className }: { className?: string }) {
  return <span className={cn("tracking-[0.15em]", className)}>★★★★★</span>;
}

/* ───────────────────────── Ledgerly · B2B SaaS ───────────────────────── */

function Ledgerly() {
  const kpis = [
    { k: "Cash on hand", v: "$2.41M", d: "+8.2%" },
    { k: "Monthly burn", v: "$184K", d: "−4.1%" },
    { k: "Runway", v: "22 mo", d: "+3 mo" },
  ];
  const rows = [
    ["Stripe payout", "Mar 14", "$48,210.00"],
    ["AWS invoice", "Mar 13", "−$12,904.18"],
    ["Gusto payroll", "Mar 12", "−$96,450.00"],
    ["Customer: Northwind", "Mar 12", "$24,000.00"],
  ];
  return (
    <div className="@container bg-[#0b0a1a] font-sans text-white">
      <div className="relative overflow-hidden">
        <div className="absolute -top-40 left-1/2 size-[900px] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[140px]" />
        <nav className="relative flex items-center justify-between px-6 py-5 @3xl:px-16">
          <span className="flex items-center gap-2.5 text-lg font-semibold">
            <span className="size-7 rounded-lg bg-gradient-to-br from-violet-400 to-fuchsia-500" /> Ledgerly
          </span>
          <span className="hidden gap-8 text-sm text-white/60 @3xl:flex">
            <span>Product</span>
            <span>Solutions</span>
            <span>Pricing</span>
            <span>Customers</span>
          </span>
          <span className="flex items-center gap-4 text-sm">
            <span className="hidden text-white/70 @3xl:inline">Sign in</span>
            <span className="rounded-full bg-white px-4 py-2 font-medium text-[#0b0a1a]">Start free</span>
          </span>
        </nav>
        <header className="relative px-6 pt-14 pb-10 text-center @3xl:px-16 @3xl:pt-20">
          <span className="rounded-full border border-violet-300/30 bg-violet-400/10 px-4 py-1.5 text-xs text-violet-200">
            ✦ New: AI reconciliation that matches 98% of transactions
          </span>
          <h1 className="mx-auto mt-7 max-w-4xl text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.04em] @3xl:text-[4.6rem]">
            Close your books in one day, not ten.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-white/60 @3xl:text-lg">
            Ledgerly connects your bank, billing and payroll, reconciles everything automatically, and gives your
            CFO a live view of cash.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 @3xl:flex-row">
            <span className="rounded-full bg-white px-7 py-3.5 font-medium text-[#0b0a1a]">Start 14-day free trial</span>
            <span className="rounded-full border border-white/20 px-7 py-3.5 text-white/90">Book a demo →</span>
          </div>
          <p className="mt-4 text-xs text-white/40">No card required · SOC 2 Type II · Set up in 10 minutes</p>
        </header>
        {/* product shot */}
        <div className="relative mx-6 rounded-t-2xl border border-b-0 border-white/10 bg-[#13122a]/90 p-4 shadow-[0_-30px_80px_-20px_rgb(139_92_246/0.45)] @3xl:mx-24 @3xl:p-6">
          <div className="grid gap-4 @3xl:grid-cols-[180px_1fr]">
            <aside className="hidden space-y-1 text-sm text-white/50 @3xl:block">
              {["Overview", "Cash", "Reconcile", "Bills", "Reports", "Settings"].map((item, i) => (
                <p key={item} className={cn("rounded-lg px-3 py-2", i === 0 && "bg-white/10 text-white")}>
                  {item}
                </p>
              ))}
            </aside>
            <div>
              <div className="grid grid-cols-3 gap-3">
                {kpis.map((kpi) => (
                  <div key={kpi.k} className="rounded-xl border border-white/10 bg-white/[0.04] p-3 @3xl:p-4">
                    <p className="text-[10px] text-white/50 @3xl:text-xs">{kpi.k}</p>
                    <p className="mt-1 text-base font-semibold @3xl:text-2xl">{kpi.v}</p>
                    <p className="text-[10px] text-emerald-300 @3xl:text-xs">{kpi.d}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                <p className="text-xs text-white/50">Cash balance · last 12 months</p>
                <svg viewBox="0 0 400 110" className="mt-2 w-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="lg-area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M0 90 C40 82 60 85 90 70 S150 72 180 55 S240 60 270 40 S330 35 360 22 L400 15 L400 110 L0 110Z" fill="url(#lg-area)" />
                  <path d="M0 90 C40 82 60 85 90 70 S150 72 180 55 S240 60 270 40 S330 35 360 22 L400 15" fill="none" stroke="#c4b5fd" strokeWidth="2.5" />
                </svg>
              </div>
              <div className="mt-3 overflow-hidden rounded-xl border border-white/10 text-xs @3xl:text-sm">
                {rows.map(([name, date, amount]) => (
                  <div key={name} className="flex items-center justify-between border-b border-white/5 px-4 py-2.5 last:border-0">
                    <span className="text-white/80">{name}</span>
                    <span className="hidden text-white/40 @3xl:inline">{date}</span>
                    <span className="flex items-center gap-3">
                      <span className="tabular-nums">{amount}</span>
                      <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 text-[10px] text-emerald-300">Matched</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="border-y border-white/10 bg-[#0e0d20] px-6 py-8 @3xl:px-16">
        <p className="text-center text-xs tracking-widest text-white/40 uppercase">Finance teams at 1,200+ companies</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-lg text-white/50">
          <span className="font-bold tracking-[0.2em]">NORTHWIND</span>
          <span className="font-serif italic">Lumen</span>
          <span className="font-semibold">◆ Vertex</span>
          <span className="font-mono">orbit/labs</span>
          <span className="font-black">KESTREL</span>
        </div>
      </section>
      <section className="px-6 py-20 @3xl:px-16">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight @3xl:text-5xl">Everything month-end needs, on autopilot.</h2>
        <div className="mt-10 grid gap-5 @3xl:grid-cols-3">
          {[
            ["Auto-reconcile", "Bank, Stripe and card feeds matched to the ledger as transactions land."],
            ["Live cash view", "Burn, runway and forecasts update in real time, not at quarter-end."],
            ["Close checklist", "Every task, owner and deadline in one place, with audit trail built in."],
          ].map(([t, b]) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-transparent p-6">
              <span className="flex size-10 items-center justify-center rounded-xl bg-violet-500/20 text-violet-200">✦</span>
              <h3 className="mt-5 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{b}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 rounded-3xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-8 @3xl:mx-16 @3xl:p-14">
        <p className="text-2xl leading-snug font-medium @3xl:text-4xl">
          “We went from a ten-day close to a single day. Our board finally sees numbers that are current.”
        </p>
        <p className="mt-6 flex items-center gap-3 text-sm text-white/80">
          <span className="flex size-10 items-center justify-center rounded-full bg-white/20 font-semibold">MR</span>
          Maya Rodriguez, CFO at Northwind
        </p>
      </section>
      <section className="px-6 py-20 @3xl:px-16">
        <h2 className="text-center text-3xl font-semibold tracking-tight @3xl:text-5xl">Simple pricing that scales.</h2>
        <div className="mt-10 grid gap-5 @3xl:grid-cols-3">
          {[
            ["Starter", "$149", false],
            ["Growth", "$449", true],
            ["Scale", "Custom", false],
          ].map(([name, price, hot]) => (
            <div key={name as string} className={cn("rounded-2xl border p-7", hot ? "border-violet-400 bg-violet-500/10" : "border-white/10")}>
              <p className="text-sm text-white/60">{name}</p>
              <p className="mt-2 text-4xl font-semibold">
                {price}
                {price !== "Custom" ? <span className="text-base text-white/50">/mo</span> : null}
              </p>
              <span className={cn("mt-6 block rounded-full py-2.5 text-center text-sm", hot ? "bg-white text-[#0b0a1a]" : "border border-white/20")}>
                {hot ? "Start free trial" : "Get started"}
              </span>
            </div>
          ))}
        </div>
      </section>
      <footer className="border-t border-white/10 px-6 py-10 text-sm text-white/40 @3xl:px-16">© Ledgerly · Privacy · Security · Status</footer>
    </div>
  );
}

/* ───────────────────────── BrightSmile · Dental clinic ───────────────────────── */

function BrightSmile() {
  return (
    <div className="@container bg-white font-sans text-[#0d2b28]">
      <div className="bg-teal-700 px-6 py-2 text-center text-xs text-white @3xl:text-sm">Now booking same-week appointments · Most insurance accepted</div>
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="flex items-center gap-2 text-lg font-semibold">
          <span className="flex size-8 items-center justify-center rounded-full bg-teal-600 text-white">✦</span>
          BrightSmile
        </span>
        <span className="hidden gap-8 text-sm text-[#355a55] @3xl:flex">
          <span>Treatments</span>
          <span>Pricing</span>
          <span>Our team</span>
          <span>Reviews</span>
        </span>
        <span className="rounded-full bg-teal-600 px-4 py-2 text-sm font-medium text-white">Book online</span>
      </nav>
      <header className="grid items-center gap-10 px-6 pt-6 pb-16 @3xl:grid-cols-2 @3xl:px-16 @3xl:pt-12">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-teal-700 uppercase">Family dentistry · Austin, TX</p>
          <h1 className="mt-4 text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.03em] @3xl:text-[4rem]">
            Gentle dental care, booked in 60 seconds.
          </h1>
          <p className="mt-5 max-w-md text-lg text-[#355a55]">Same-week visits, upfront prices and a team that makes check-ups easy, even for nervous patients.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-teal-600 px-7 py-3.5 font-medium text-white">Book your visit</span>
            <span className="rounded-full border border-teal-700/25 px-7 py-3.5 text-teal-800">(512) 555-0148</span>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-[#355a55]">
            <Stars className="text-amber-400" /> 4.9 from 380+ Google reviews
          </p>
        </div>
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-200 via-emerald-100 to-amber-50">
            <svg viewBox="0 0 400 500" className="size-full" aria-hidden="true">
              <circle cx="300" cy="90" r="70" fill="#fde68a" opacity="0.7" />
              <path d="M0 360 Q120 300 220 340 T400 320 V500 H0Z" fill="#99f6e4" opacity="0.7" />
              <path d="M120 230 c0-55 35-90 80-90 s80 35 80 90 c0 60-25 140-45 140 -18 0 -20-55 -35-55 s-17 55 -35 55 c-20 0-45-80-45-140Z" fill="white" stroke="#0f766e" strokeWidth="4" />
              <path d="M170 205 q30 -18 60 0" stroke="#0f766e" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <div className="absolute -bottom-6 left-4 w-60 rounded-2xl bg-white p-4 shadow-[0_20px_50px_-20px_rgb(13_43_40/0.4)] @3xl:-left-10">
            <p className="text-sm font-semibold">Next available</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              {["9:00", "11:15", "2:45"].map((t, i) => (
                <span key={t} className={cn("rounded-lg border py-2", i === 1 ? "border-teal-600 bg-teal-600 text-white" : "border-teal-900/10")}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </header>
      <section className="bg-[#f3faf8] px-6 py-16 @3xl:px-16">
        <h2 className="text-3xl font-semibold tracking-tight @3xl:text-4xl">Treatments with honest, upfront prices</h2>
        <div className="mt-8 grid gap-4 @3xl:grid-cols-4">
          {[
            ["Check-up & clean", "$89"],
            ["Teeth whitening", "$299"],
            ["Invisalign", "from $3,200"],
            ["Emergency visit", "$120"],
          ].map(([t, p]) => (
            <div key={t} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="flex size-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">✦</span>
              <p className="mt-4 font-semibold">{t}</p>
              <p className="mt-1 text-teal-700">{p}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-6 py-16 @3xl:px-16">
        <h2 className="text-3xl font-semibold tracking-tight @3xl:text-4xl">Meet your care team</h2>
        <div className="mt-8 grid grid-cols-2 gap-4 @3xl:grid-cols-4">
          {[
            ["Dr. Sarah Chen", "from-rose-200 to-amber-100"],
            ["Dr. James Okafor", "from-sky-200 to-teal-100"],
            ["Emily Torres", "from-violet-200 to-pink-100"],
            ["Dr. Priya Nair", "from-emerald-200 to-lime-100"],
          ].map(([n, g]) => (
            <div key={n}>
              <div className={cn("flex aspect-square items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-br", g)}>
                <svg viewBox="0 0 100 100" className="w-3/4" aria-hidden="true">
                  <circle cx="50" cy="38" r="18" fill="white" opacity="0.9" />
                  <path d="M18 100 c0-25 14-38 32-38 s32 13 32 38Z" fill="white" opacity="0.9" />
                </svg>
              </div>
              <p className="mt-3 text-sm font-semibold">{n}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#0d2b28] px-6 py-16 text-white @3xl:px-16">
        <div className="grid gap-5 @3xl:grid-cols-3">
          {[
            ["“Booked online at midnight, seen the next morning. Painless!”", "Jordan K."],
            ["“The first dentist my kids actually enjoy visiting.”", "Alicia M."],
            ["“Clear prices, no surprises. Exactly what I wanted.”", "Ben R."],
          ].map(([q, n]) => (
            <div key={n} className="rounded-2xl bg-white/5 p-6">
              <Stars className="text-amber-300" />
              <p className="mt-3 text-lg leading-snug">{q}</p>
              <p className="mt-4 text-sm text-white/60">{n} · Google review</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid gap-8 px-6 py-16 @3xl:grid-cols-2 @3xl:px-16">
        <div className="aspect-video overflow-hidden rounded-2xl bg-[#e7f3ef]">
          <svg viewBox="0 0 320 180" className="size-full" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <path key={`h${i}`} d={`M0 ${i * 24} H320`} stroke="#cfe6df" strokeWidth="6" />
            ))}
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={`v${i}`} d={`M${i * 30} 0 V180`} stroke="#cfe6df" strokeWidth="4" />
            ))}
            <path d="M40 160 C120 120 180 140 300 30" stroke="#93c5b8" strokeWidth="10" fill="none" />
            <circle cx="170" cy="82" r="14" fill="#0d9488" />
            <circle cx="170" cy="82" r="5" fill="white" />
          </svg>
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">Visit us on South Lamar</h2>
          <p className="mt-3 text-[#355a55]">2100 S Lamar Blvd, Austin TX · Mon–Sat, 8am–6pm · Free parking</p>
          <span className="mt-6 inline-block rounded-full bg-teal-600 px-7 py-3.5 font-medium text-white">Book your visit</span>
        </div>
      </section>
      <footer className="border-t px-6 py-8 text-sm text-[#355a55] @3xl:px-16">© BrightSmile Dental · Privacy · Accessibility</footer>
    </div>
  );
}

/* ───────────────────────── Ember & Oak · Coffee e-commerce ───────────────────────── */

function CoffeeBag({ color, label, className }: { color: string; label: string; className?: string }) {
  return (
    <svg viewBox="0 0 120 160" className={className} aria-hidden="true">
      <path d="M22 20 L98 20 L104 150 Q60 158 16 150 Z" fill={color} />
      <path d="M22 20 L98 20 L96 34 L24 34 Z" fill="black" opacity="0.15" />
      <path d="M30 14 h60 v8 h-60z" fill="black" opacity="0.25" />
      <rect x="32" y="58" width="56" height="62" rx="4" fill="#f6efe6" />
      <text x="60" y="80" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="9" fill="#3b2418">
        Ember &amp; Oak
      </text>
      <line x1="40" y1="86" x2="80" y2="86" stroke="#3b2418" strokeWidth="0.6" />
      <text x="60" y="100" textAnchor="middle" fontFamily="Georgia, serif" fontSize="8" fill="#3b2418">
        {label}
      </text>
      <path d="M16 150 Q60 158 104 150" stroke="black" strokeOpacity="0.2" fill="none" />
    </svg>
  );
}

function Ember() {
  const products = [
    ["Highland Roast", "Chocolate · Caramel · Fig", "$18", "#7c2d12", "from-[#e9c9a5] to-[#d6a77a]"],
    ["Oaxaca Single", "Cherry · Cocoa · Citrus", "$22", "#9a3412", "from-[#f0d5bd] to-[#e0a982]"],
    ["Night Owl Decaf", "Toffee · Almond · Malt", "$17", "#44403c", "from-[#e7e0d6] to-[#c9bba8]"],
    ["Morning Ritual", "Honey · Hazelnut · Stone fruit", "$19", "#a16207", "from-[#f3e3c3] to-[#e2c48b]"],
  ] as const;
  return (
    <div className="@container bg-[#f6efe6] font-sans text-[#3b2418]">
      <div className="bg-[#3b2418] py-2 text-center text-xs text-[#f6efe6]">Free shipping on orders over $40 · Roasted every Monday</div>
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="hidden gap-7 text-sm @3xl:flex">
          <span>Shop</span>
          <span>Subscriptions</span>
          <span>Our story</span>
        </span>
        <span className="font-serif text-2xl italic">Ember &amp; Oak</span>
        <span className="rounded-full border border-[#3b2418]/20 px-4 py-1.5 text-sm">Cart (2)</span>
      </nav>
      <header className="grid items-center gap-8 px-6 pb-16 @3xl:grid-cols-2 @3xl:px-16">
        <div className="pt-6">
          <p className="text-xs tracking-[0.3em] text-[#9a3412] uppercase">Small-batch · Single origin</p>
          <h1 className="mt-4 font-serif text-[2.8rem] leading-[1.02] @3xl:text-[4.8rem]">Coffee worth slowing down for.</h1>
          <p className="mt-5 max-w-md text-lg text-[#7a5a45]">Roasted in tiny batches every Monday and shipped within 48 hours, so it arrives at its peak.</p>
          <div className="mt-8 flex gap-3">
            <span className="rounded-full bg-[#3b2418] px-7 py-3.5 text-[#f6efe6]">Shop coffee</span>
            <span className="rounded-full border border-[#3b2418]/25 px-7 py-3.5">Subscribe &amp; save 15%</span>
          </div>
        </div>
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#c2410c] to-[#7c2d12]">
          <div className="absolute size-[70%] rounded-full bg-[#fdba74]/30 blur-2xl" />
          <CoffeeBag color="#1c1917" label="Highland Roast" className="relative w-[46%] -rotate-6 drop-shadow-2xl" />
          <CoffeeBag color="#f5f5f4" label="Oaxaca Single" className="absolute right-[10%] bottom-[12%] w-[28%] rotate-12 drop-shadow-xl" />
        </div>
      </header>
      <section className="px-6 py-14 @3xl:px-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl @3xl:text-5xl">This week&apos;s roasts</h2>
          <span className="hidden text-sm underline @3xl:inline">View all</span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 @3xl:grid-cols-4">
          {products.map(([name, notes, price, color, bg]) => (
            <div key={name}>
              <div className={cn("flex aspect-[4/5] items-center justify-center rounded-2xl bg-gradient-to-b", bg)}>
                <CoffeeBag color={color} label={name} className="w-[58%] drop-shadow-xl" />
              </div>
              <p className="mt-3 font-medium">{name}</p>
              <p className="text-xs text-[#7a5a45]">{notes}</p>
              <p className="mt-1 flex items-center justify-between text-sm">
                {price}
                <span className="rounded-full bg-[#3b2418] px-3 py-1 text-xs text-[#f6efe6]">Add</span>
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 grid gap-6 rounded-[2rem] bg-[#3b2418] p-8 text-[#f6efe6] @3xl:mx-16 @3xl:grid-cols-[1.2fr_1fr] @3xl:p-14">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#fdba74] uppercase">The Ember Club</p>
          <h2 className="mt-3 font-serif text-3xl @3xl:text-5xl">Fresh coffee on your schedule.</h2>
          <p className="mt-4 text-[#e8d9c7]">Pick your roast and rhythm. Skip, swap or pause any time. Members save 15% on every bag.</p>
        </div>
        <div className="space-y-3 self-center">
          {["Every week", "Every 2 weeks", "Every month"].map((f, i) => (
            <div key={f} className={cn("flex items-center justify-between rounded-xl border px-5 py-3.5", i === 1 ? "border-[#fdba74] bg-white/10" : "border-white/15")}>
              {f}
              <span className="text-sm text-[#fdba74]">{i === 1 ? "Most popular" : ""}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="grid gap-8 px-6 py-16 @3xl:grid-cols-3 @3xl:px-16">
        {["Ethically sourced from 9 farms", "Roasted Monday, shipped by Wednesday", "Compostable bags, carbon-neutral delivery"].map((t) => (
          <p key={t} className="border-t border-[#3b2418]/20 pt-5 font-serif text-xl">
            {t}
          </p>
        ))}
      </section>
      <footer className="bg-[#efe4d6] px-6 py-10 text-sm text-[#7a5a45] @3xl:px-16">© Ember &amp; Oak Coffee Roasters · Shipping · Wholesale</footer>
    </div>
  );
}

/* ───────────────────────── Aurelia · Luxury real estate ───────────────────────── */

function Tower({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 420" className={className} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="au-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1530" />
          <stop offset="55%" stopColor="#3b2a55" />
          <stop offset="85%" stopColor="#c2724a" />
          <stop offset="100%" stopColor="#f1b27a" />
        </linearGradient>
        <linearGradient id="au-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1e2a4a" />
          <stop offset="50%" stopColor="#3d4d78" />
          <stop offset="100%" stopColor="#141c33" />
        </linearGradient>
      </defs>
      <rect width="600" height="420" fill="url(#au-sky)" />
      <circle cx="470" cy="300" r="40" fill="#fcd9a8" opacity="0.6" />
      {[40, 110, 160, 430, 500, 545].map((x, i) => (
        <rect key={x} x={x} y={250 - (i % 3) * 30} width="48" height={200} fill="#0d1428" opacity="0.85" />
      ))}
      <path d="M250 420 L250 70 L300 40 L350 70 L350 420Z" fill="url(#au-glass)" />
      {Array.from({ length: 22 }).map((_, row) =>
        [262, 284, 306, 328].map((x) => (
          <rect key={`${row}-${x}`} x={x} y={85 + row * 15} width="14" height="8" fill={(row * 7 + x) % 5 === 0 ? "#fcd34d" : "#2b3a62"} opacity="0.9" />
        )),
      )}
      <rect x="0" y="400" width="600" height="20" fill="#070b18" />
    </svg>
  );
}

function Aurelia() {
  return (
    <div className="@container bg-[#0a0f1c] font-sans text-[#efe7da]">
      <div className="relative">
        <Tower className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0f1c]/40 via-transparent to-[#0a0f1c]" />
        <nav className="relative flex items-center justify-between px-6 py-6 @3xl:px-16">
          <span className="font-serif text-2xl tracking-[0.3em]">AURELIA</span>
          <span className="hidden gap-8 text-sm text-[#efe7da]/70 @3xl:flex">
            <span>Residences</span>
            <span>Amenities</span>
            <span>Neighbourhood</span>
          </span>
          <span className="border border-[#c8a96a] px-4 py-2 text-xs tracking-widest text-[#c8a96a] uppercase">Enquire</span>
        </nav>
        <header className="relative px-6 pt-40 pb-20 @3xl:px-16 @3xl:pt-64">
          <p className="text-xs tracking-[0.4em] text-[#c8a96a] uppercase">Waterfront residences · Miami</p>
          <h1 className="mt-5 max-w-3xl font-serif text-[3rem] leading-[0.98] @3xl:text-[6rem]">Live above the city.</h1>
          <p className="mt-6 max-w-md text-[#efe7da]/75">48 private residences with panoramic bay views, a sky pool and 24-hour concierge.</p>
          <span className="mt-8 inline-block bg-[#c8a96a] px-8 py-4 text-sm tracking-widest text-[#0a0f1c] uppercase">Book a private viewing</span>
        </header>
      </div>
      <section className="px-6 py-16 @3xl:px-16">
        <p className="text-xs tracking-[0.4em] text-[#c8a96a] uppercase">The residences</p>
        <div className="mt-8 grid gap-5 @3xl:grid-cols-3">
          {[
            ["Two bedroom", "1,420 sq ft", "From $1.2M"],
            ["Three bedroom", "2,180 sq ft", "From $2.4M"],
            ["Penthouse", "4,600 sq ft", "From $7.8M"],
          ].map(([t, a, p]) => (
            <div key={t} className="border border-[#c8a96a]/25 p-6">
              <svg viewBox="0 0 200 120" className="w-full" aria-hidden="true">
                <rect x="6" y="6" width="188" height="108" fill="none" stroke="#c8a96a" strokeOpacity="0.6" />
                <path d="M80 6 V70 H6 M80 70 H140 V114 M140 40 H194 M110 6 V40 H140" fill="none" stroke="#c8a96a" strokeOpacity="0.6" />
              </svg>
              <p className="mt-5 font-serif text-2xl">{t}</p>
              <p className="mt-1 text-sm text-[#efe7da]/60">{a}</p>
              <p className="mt-4 text-[#c8a96a]">{p}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid grid-cols-2 gap-3 px-6 @3xl:grid-cols-4 @3xl:px-16">
        {["from-[#1e3a5f] to-[#0f172a]", "from-[#7c5a3a] to-[#2b1d12]", "from-[#2f4f4f] to-[#0e1a1a]", "from-[#5b3a63] to-[#1a1024]"].map((g, i) => (
          <div key={g} className={cn("relative aspect-[3/4] bg-gradient-to-b", g)}>
            <span className="absolute bottom-4 left-4 text-xs tracking-widest uppercase">{["Sky pool", "Residents' lounge", "Spa", "Rooftop terrace"][i]}</span>
          </div>
        ))}
      </section>
      <section className="grid gap-8 px-6 py-20 @3xl:grid-cols-2 @3xl:px-16">
        <h2 className="font-serif text-4xl @3xl:text-5xl">Arrange a private viewing.</h2>
        <div className="space-y-4">
          {["Full name", "Email", "Preferred residence"].map((f) => (
            <div key={f} className="border-b border-[#efe7da]/25 pb-3 text-sm text-[#efe7da]/50">
              {f}
            </div>
          ))}
          <span className="inline-block bg-[#c8a96a] px-8 py-4 text-sm tracking-widest text-[#0a0f1c] uppercase">Request viewing</span>
        </div>
      </section>
      <footer className="border-t border-[#efe7da]/10 px-6 py-8 text-xs tracking-widest text-[#efe7da]/40 uppercase @3xl:px-16">Aurelia Residences · Sales gallery open daily</footer>
    </div>
  );
}

export function ConceptSite({ site }: { site: SiteKey }) {
  switch (site) {
    case "ledgerly":
      return <Ledgerly />;
    case "brightsmile":
      return <BrightSmile />;
    case "ember":
      return <Ember />;
    case "aurelia":
      return <Aurelia />;
    case "velvet":
      return <VelvetVow />;
    case "brava":
      return <OsteriaBrava />;
    case "solenne":
      return <HotelSolenne />;
    case "hearth":
      return <HearthCrumb />;
    case "proposal":
      return <ProposalSite />;
    case "anniversary":
      return <AnniversarySite />;
    case "wedding":
      return <WeddingSite />;
    case "openwhen":
      return <OpenWhenSite />;
    case "monsoon":
      return <MonsoonBean />;
    case "forge":
      return <ForgeStrength />;
    case "kesariya":
      return <KesariyaWeaves />;
    case "dermalume":
      return <Dermalume />;
    case "mirrormane":
      return <MirrorMane />;
  }
}

export const siteUrls: Record<SiteKey, string> = {
  ledgerly: "ledgerly.app",
  brightsmile: "brightsmile.dental",
  ember: "emberandoak.coffee",
  aurelia: "aurelia-residences.com",
  velvet: "velvetandvow.events",
  brava: "osteriabrava.nyc",
  solenne: "hotelsolenne.pt",
  hearth: "hearthandcrumb.com.au",
  proposal: "forever-maya.love",
  anniversary: "tenyearsofus.com",
  wedding: "priya-weds-arjun.com",
  openwhen: "openwhen-noah.love",
  monsoon: "monsoonbean.cafe",
  forge: "forgestrength.club",
  kesariya: "kesariyaweaves.in",
  dermalume: "dermalume.clinic",
  mirrormane: "mirrorandmane.salon",
};
