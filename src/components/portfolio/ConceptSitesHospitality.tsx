/**
 * Concept websites for events and hospitality (HoReCa) brands. All brands are
 * fictional. Same rules as ConceptSites: @container variants (@3xl = desktop)
 * so one page renders at 1280px desktop or 390px phone width.
 */
import { cn } from "@/lib/utils";

/* ───────────────────────── Velvet & Vow · Event management ───────────────────────── */

function EventScene({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 420" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="ev-glow" cx="50%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#5b2333" />
          <stop offset="100%" stopColor="#1a0b10" />
        </radialGradient>
        <radialGradient id="ev-bulb">
          <stop offset="0%" stopColor="#fff3c4" />
          <stop offset="60%" stopColor="#f6c56b" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#f6c56b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="420" fill="url(#ev-glow)" />
      {[0, 1, 2].map((row) => (
        <g key={row}>
          <path d={`M-20 ${40 + row * 45} Q320 ${110 + row * 45} 660 ${40 + row * 45}`} stroke="#d9b88a" strokeOpacity="0.35" fill="none" />
          {Array.from({ length: 14 }).map((_, i) => {
            const x = -20 + i * 50;
            const t = (x + 20) / 680;
            const y = 40 + row * 45 + 4 * 70 * t * (1 - t);
            return <circle key={i} cx={x} cy={y + 5} r="11" fill="url(#ev-bulb)" />;
          })}
        </g>
      ))}
      {/* long table */}
      <path d="M60 330 L580 330 L620 420 L20 420 Z" fill="#f3e9dc" opacity="0.92" />
      <path d="M60 330 L580 330" stroke="#c9a46b" strokeWidth="3" />
      {Array.from({ length: 9 }).map((_, i) => (
        <g key={i} transform={`translate(${95 + i * 57} 300)`}>
          <rect x="-2" y="0" width="4" height="30" fill="#f8f1e7" />
          <ellipse cx="0" cy="-4" rx="3" ry="6" fill="#ffd27a" />
          <circle cx="0" cy="-4" r="14" fill="url(#ev-bulb)" />
        </g>
      ))}
      {Array.from({ length: 5 }).map((_, i) => (
        <g key={`f${i}`} transform={`translate(${120 + i * 100} 330)`}>
          <circle cx="-10" cy="-8" r="12" fill="#e7a1a8" />
          <circle cx="8" cy="-12" r="13" fill="#f5d0c5" />
          <circle cx="2" cy="-2" r="10" fill="#c97b84" />
          <path d="M-22 0 q20 -14 44 0" fill="#6f8b5e" />
        </g>
      ))}
    </svg>
  );
}

export function VelvetVow() {
  return (
    <div className="@container bg-[#1a0b10] font-sans text-[#f6ede3]">
      <div className="relative">
        <EventScene className="absolute inset-0 size-full" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b10]/70 via-[#1a0b10]/20 to-[#1a0b10]" />
        <nav className="relative flex items-center justify-between px-6 py-6 @3xl:px-16">
          <span className="font-serif text-2xl italic">Velvet &amp; Vow</span>
          <span className="hidden gap-8 text-sm text-[#f6ede3]/75 @3xl:flex">
            <span>Weddings</span>
            <span>Corporate</span>
            <span>Venues</span>
            <span>Journal</span>
          </span>
          <span className="rounded-full bg-[#e7c48f] px-4 py-2 text-sm font-medium text-[#1a0b10]">Plan my event</span>
        </nav>
        <header className="relative px-6 pt-28 pb-24 text-center @3xl:px-16 @3xl:pt-40 @3xl:pb-36">
          <p className="text-xs tracking-[0.4em] text-[#e7c48f] uppercase">Weddings · Galas · Corporate events</p>
          <h1 className="mx-auto mt-5 max-w-4xl font-serif text-[2.8rem] leading-[1] @3xl:text-[5.6rem]">Evenings people talk about for years.</h1>
          <p className="mx-auto mt-6 max-w-lg text-[#f6ede3]/75">Full-service planning and design across London and the Cotswolds. You enjoy the day; we handle every detail.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 @3xl:flex-row">
            <span className="rounded-full bg-[#e7c48f] px-7 py-3.5 font-medium text-[#1a0b10]">Check my date</span>
            <span className="rounded-full border border-[#f6ede3]/30 px-7 py-3.5">View our events</span>
          </div>
        </header>
      </div>
      <section className="grid grid-cols-2 gap-px bg-[#f6ede3]/10 @3xl:grid-cols-4">
        {[
          ["340+", "events planned"],
          ["120", "partner venues"],
          ["4.9★", "average review"],
          ["12 yrs", "in the industry"],
        ].map(([v, l]) => (
          <div key={l} className="bg-[#1a0b10] px-6 py-8 text-center">
            <p className="font-serif text-3xl text-[#e7c48f] @3xl:text-4xl">{v}</p>
            <p className="mt-1 text-xs tracking-widest text-[#f6ede3]/60 uppercase">{l}</p>
          </div>
        ))}
      </section>
      <section className="px-6 py-20 @3xl:px-16">
        <p className="text-xs tracking-[0.4em] text-[#e7c48f] uppercase">Packages</p>
        <h2 className="mt-3 font-serif text-4xl @3xl:text-5xl">Choose how much we take off your plate.</h2>
        <div className="mt-10 grid gap-5 @3xl:grid-cols-3">
          {[
            ["Day-of coordination", "from £1,900", ["Final 8 weeks of planning", "Supplier wrangling", "On-the-day team of 3"], false],
            ["Full planning", "from £6,500", ["Venue + supplier sourcing", "Design + styling", "Budget management", "Unlimited calls"], true],
            ["Corporate & galas", "Bespoke", ["Brand-led experiences", "Guest management", "AV + production"], false],
          ].map(([t, p, items, hot]) => (
            <div key={t as string} className={cn("rounded-3xl border p-7", hot ? "border-[#e7c48f] bg-[#e7c48f]/10" : "border-[#f6ede3]/15")}>
              {hot ? <span className="rounded-full bg-[#e7c48f] px-3 py-1 text-xs text-[#1a0b10]">Most booked</span> : null}
              <p className="mt-4 font-serif text-2xl">{t as string}</p>
              <p className="mt-1 text-[#e7c48f]">{p as string}</p>
              <ul className="mt-5 space-y-2 text-sm text-[#f6ede3]/75">
                {(items as string[]).map((i) => (
                  <li key={i}>— {i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <section className="px-6 @3xl:px-16">
        <div className="grid grid-cols-2 gap-3 @3xl:grid-cols-[2fr_1fr_1fr]">
          <div className="relative row-span-2 aspect-[4/5] overflow-hidden rounded-3xl @3xl:aspect-auto">
            <EventScene className="absolute inset-0 size-full" />
            <span className="absolute bottom-5 left-5 font-serif text-xl">Hartwell Manor wedding</span>
          </div>
          {[
            ["from-[#7c4a3a] to-[#2b1410]", "Summer garden party"],
            ["from-[#36405e] to-[#10121e]", "Tech gala, 600 guests"],
            ["from-[#8a6b4a] to-[#2a1d12]", "Rooftop proposal"],
            ["from-[#5b2333] to-[#1a0b10]", "Product launch dinner"],
          ].map(([g, l]) => (
            <div key={l} className={cn("relative aspect-square rounded-3xl bg-gradient-to-br", g)}>
              <span className="absolute bottom-4 left-4 text-sm">{l}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="px-6 py-20 text-center @3xl:px-16">
        <p className="mx-auto max-w-3xl font-serif text-2xl leading-snug italic @3xl:text-4xl">
          “We didn&apos;t lift a finger on the day. Every guest asked who planned it.”
        </p>
        <p className="mt-5 text-sm text-[#f6ede3]/60">Hannah &amp; Theo · Married at Hartwell Manor</p>
      </section>
      <section className="mx-6 mb-16 grid gap-6 rounded-3xl bg-[#f6ede3] p-8 text-[#1a0b10] @3xl:mx-16 @3xl:grid-cols-2 @3xl:p-12">
        <div>
          <h2 className="font-serif text-3xl @3xl:text-4xl">Tell us about your day.</h2>
          <p className="mt-3 text-[#1a0b10]/70">We reply within 24 hours with availability and a rough budget.</p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {["Event type", "Date", "Guests", "Budget"].map((f) => (
            <span key={f} className="rounded-xl border border-[#1a0b10]/15 bg-white px-4 py-3 text-[#1a0b10]/50">
              {f}
            </span>
          ))}
          <span className="col-span-2 rounded-xl bg-[#1a0b10] py-3 text-center text-[#f6ede3]">Check availability</span>
        </div>
      </section>
      <footer className="border-t border-[#f6ede3]/10 px-6 py-8 text-xs tracking-widest text-[#f6ede3]/40 uppercase @3xl:px-16">Velvet &amp; Vow Events · London</footer>
    </div>
  );
}

/* ───────────────────────── Osteria Brava · Restaurant ───────────────────────── */

function Plate({ className, sauce = "#c2410c" }: { className?: string; sauce?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <circle cx="100" cy="104" r="92" fill="black" opacity="0.25" />
      <circle cx="100" cy="100" r="92" fill="#f4efe6" />
      <circle cx="100" cy="100" r="70" fill="#fbf8f2" stroke="#e6ddcf" strokeWidth="2" />
      {Array.from({ length: 22 }).map((_, i) => {
        const a = (i / 22) * Math.PI * 2;
        const pt = (r: number, o = 0) => `${Math.round((100 + Math.cos(a + o) * r) * 10) / 10} ${Math.round((100 + Math.sin(a + o) * r) * 10) / 10}`;
        return (
          <path
            key={i}
            d={`M ${pt(8)} Q ${pt(34, 0.9)} ${pt(44, 0.3)}`}
            stroke="#f2c86b"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="96" cy="94" r="16" fill={sauce} opacity="0.85" />
      <circle cx="112" cy="108" r="6" fill={sauce} />
      <path d="M80 80 q6 -8 12 0 q-6 6 -12 0Z" fill="#4d7c3a" />
      <path d="M114 86 q6 -8 12 0 q-6 6 -12 0Z" fill="#4d7c3a" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={78 + i * 9} cy={122 - (i % 2) * 6} r="1.6" fill="#fefae8" />
      ))}
    </svg>
  );
}

export function OsteriaBrava() {
  const menu = [
    ["Burrata, heirloom tomato, basil oil", "$19"],
    ["Cacio e pepe, aged pecorino", "$26"],
    ["Wood-fired branzino, salsa verde", "$38"],
    ["Bistecca for two, rosemary potatoes", "$96"],
    ["Tiramisù della casa", "$14"],
  ];
  return (
    <div className="@container bg-[#14110f] font-sans text-[#f1e8dc]">
      <nav className="flex items-center justify-between px-6 py-6 @3xl:px-16">
        <span className="font-serif text-2xl tracking-wide">Osteria Brava</span>
        <span className="hidden gap-8 text-sm text-[#f1e8dc]/70 @3xl:flex">
          <span>Menu</span>
          <span>Wine</span>
          <span>Private dining</span>
          <span>Gift cards</span>
        </span>
        <span className="rounded-full bg-[#c2410c] px-5 py-2 text-sm font-medium">Reserve</span>
      </nav>
      <header className="grid items-center gap-10 px-6 pt-6 pb-20 @3xl:grid-cols-[1fr_1.1fr] @3xl:px-16 @3xl:pt-10">
        <div>
          <p className="text-xs tracking-[0.35em] text-[#f59e6b] uppercase">Wood-fired Italian · West Village, NYC</p>
          <h1 className="mt-5 font-serif text-[3rem] leading-[0.98] @3xl:text-[5.4rem]">
            Pasta made at 4pm. <span className="text-[#f59e6b] italic">Gone by 10.</span>
          </h1>
          <p className="mt-6 max-w-md text-[#f1e8dc]/70">Seasonal plates, a 300-bottle cellar and a kitchen that runs on fire. Open nightly from 5:30.</p>
          {/* reservation widget */}
          <div className="mt-8 rounded-2xl border border-[#f1e8dc]/15 bg-[#f1e8dc]/[0.04] p-4">
            <div className="grid grid-cols-3 gap-2 text-sm">
              {["2 guests", "Fri, Mar 21", "8:00 PM"].map((v) => (
                <span key={v} className="rounded-lg bg-[#f1e8dc]/10 px-3 py-2.5">
                  {v}
                </span>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-2 text-sm">
              {["6:45", "7:15", "8:00", "9:30"].map((t, i) => (
                <span key={t} className={cn("rounded-full px-4 py-1.5", i === 2 ? "bg-[#c2410c]" : "border border-[#f1e8dc]/20")}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2.5rem] bg-[radial-gradient(circle_at_40%_35%,#5a2a14,#1c120d_70%)]">
          <Plate className="w-[72%] drop-shadow-2xl" />
          <svg viewBox="0 0 60 160" className="absolute right-[8%] bottom-[10%] w-[14%]" aria-hidden="true">
            <path d="M8 4 h44 q0 60 -22 64 q-22 -4 -22 -64Z" fill="#f1e8dc" fillOpacity="0.15" stroke="#f1e8dc" strokeOpacity="0.4" />
            <path d="M12 30 h36 q-2 34 -18 36 q-16 -2 -18 -36Z" fill="#7f1d1d" />
            <rect x="28" y="68" width="4" height="70" fill="#f1e8dc" fillOpacity="0.35" />
            <ellipse cx="30" cy="140" rx="20" ry="4" fill="#f1e8dc" fillOpacity="0.35" />
          </svg>
          <span className="absolute top-6 left-6 rounded-full bg-[#14110f]/70 px-4 py-1.5 text-xs backdrop-blur">Est. 2014 · Wood-fired kitchen</span>
        </div>
      </header>
      <section className="bg-[#f1e8dc] px-6 py-20 text-[#14110f] @3xl:px-16">
        <div className="grid gap-12 @3xl:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-xs tracking-[0.35em] text-[#c2410c] uppercase">Tonight&apos;s menu</p>
            <h2 className="mt-3 font-serif text-4xl @3xl:text-5xl">Short menu. Changes weekly.</h2>
            <span className="mt-6 inline-block rounded-full border border-[#14110f]/25 px-5 py-2.5 text-sm">Download full menu (PDF)</span>
          </div>
          <div>
            {menu.map(([dish, price]) => (
              <p key={dish} className="flex items-baseline gap-3 border-b border-[#14110f]/10 py-4 font-serif text-lg @3xl:text-xl">
                {dish}
                <span className="flex-1 border-b border-dotted border-[#14110f]/25" />
                <span>{price}</span>
              </p>
            ))}
          </div>
        </div>
      </section>
      <section className="grid gap-3 px-6 py-16 @3xl:grid-cols-3 @3xl:px-16">
        {[
          ["#3f2a1c", "#a16207", "The kitchen"],
          ["#2a1410", "#b91c1c", "Our cellar"],
          ["#1f2a1f", "#4d7c3a", "Fresh pasta lab"],
        ].map(([bg, sauce, l]) => (
          <div key={l} className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl" style={{ background: bg }}>
            <Plate className="w-1/2 opacity-90" sauce={sauce} />
            <span className="absolute bottom-4 left-5 font-serif text-lg">{l}</span>
          </div>
        ))}
      </section>
      <section className="mx-6 mb-16 grid items-center gap-6 rounded-3xl border border-[#f1e8dc]/15 p-8 @3xl:mx-16 @3xl:grid-cols-[1.4fr_1fr] @3xl:p-12">
        <div>
          <p className="text-xs tracking-[0.35em] text-[#f59e6b] uppercase">Private dining</p>
          <h2 className="mt-3 font-serif text-3xl @3xl:text-4xl">The cellar room seats 24.</h2>
          <p className="mt-3 text-[#f1e8dc]/70">Set menus, wine pairings and your own sommelier for birthdays, team dinners and rehearsal dinners.</p>
        </div>
        <span className="rounded-full bg-[#c2410c] px-7 py-3.5 text-center font-medium">Enquire about a date</span>
      </section>
      <footer className="border-t border-[#f1e8dc]/10 px-6 py-8 text-sm text-[#f1e8dc]/50 @3xl:px-16">
        212 Bleecker St, New York · Nightly 5:30–11 · @osteriabrava
      </footer>
    </div>
  );
}

/* ───────────────────────── Hotel Solenne · Boutique hotel ───────────────────────── */

function SeaArch({ className, tone = "dusk" }: { className?: string; tone?: "dusk" | "day" }) {
  const sky = tone === "dusk" ? ["#f6c9a0", "#e99a7a", "#7aa6c2"] : ["#cfe7f1", "#a9d3e6", "#4f8fb3"];
  return (
    <svg viewBox="0 0 400 500" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={`sea-${tone}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={sky[0]} />
          <stop offset="55%" stopColor={sky[1]} />
          <stop offset="56%" stopColor={sky[2]} />
          <stop offset="100%" stopColor="#2c5d7c" />
        </linearGradient>
      </defs>
      <rect width="400" height="500" fill={`url(#sea-${tone})`} />
      <circle cx="270" cy="250" r="34" fill="#fff4dc" opacity="0.85" />
      {[300, 320, 345, 375].map((y, i) => (
        <path key={y} d={`M${40 + i * 10} ${y} h${120 - i * 12}`} stroke="#fff" strokeOpacity="0.35" strokeWidth="2" />
      ))}
      <path d="M0 500 L0 380 Q60 360 120 390 L160 500Z" fill="#d8c7ad" />
      <path d="M300 500 L310 300 q6 -20 14 0 L330 500Z" fill="#3a5a3a" opacity="0.8" />
      <path d="M318 300 q-40 -10 -60 10 M318 300 q30 -30 60 -10 M318 300 q-10 -40 -40 -40 M318 300 q20 -40 50 -30" stroke="#3a5a3a" strokeWidth="8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function HotelSolenne() {
  return (
    <div className="@container bg-[#f7f2ea] font-sans text-[#2b2620]">
      <nav className="flex items-center justify-between px-6 py-6 @3xl:px-16">
        <span className="hidden gap-8 text-sm @3xl:flex">
          <span>Rooms</span>
          <span>Dining</span>
          <span>Spa</span>
          <span>Experiences</span>
        </span>
        <span className="font-serif text-2xl tracking-[0.25em]">SOLENNE</span>
        <span className="rounded-full bg-[#2b2620] px-5 py-2 text-sm text-[#f7f2ea]">Book a stay</span>
      </nav>
      <header className="px-6 @3xl:px-16">
        <div className="relative overflow-hidden rounded-[2rem]">
          <div className="grid @3xl:grid-cols-3">
            <SeaArch className="aspect-[4/5] w-full @3xl:col-span-2 @3xl:aspect-[16/11]" />
            <SeaArch tone="day" className="hidden aspect-[4/5] w-full @3xl:block @3xl:aspect-auto @3xl:h-full" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 text-white @3xl:bottom-12 @3xl:left-12">
            <p className="text-xs tracking-[0.35em] uppercase">Boutique hotel · Algarve coast</p>
            <h1 className="mt-3 max-w-2xl font-serif text-[2.6rem] leading-[1] @3xl:text-[5rem]">Twenty-two rooms. One ocean.</h1>
          </div>
        </div>
        {/* booking bar */}
        <div className="relative z-10 mx-auto -mt-8 grid max-w-4xl grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-[0_25px_60px_-25px_rgb(43_38_32/0.45)] @3xl:grid-cols-4">
          {[
            ["Check in", "Fri, 12 Sep"],
            ["Check out", "Mon, 15 Sep"],
            ["Guests", "2 adults"],
          ].map(([l, v]) => (
            <div key={l} className="rounded-xl bg-[#f7f2ea] px-4 py-3">
              <p className="text-[10px] tracking-widest text-[#2b2620]/50 uppercase">{l}</p>
              <p className="mt-0.5 font-medium">{v}</p>
            </div>
          ))}
          <span className="flex items-center justify-center rounded-xl bg-[#b4532a] py-3 font-medium text-white">Check rates</span>
        </div>
        <p className="mt-4 text-center text-xs text-[#2b2620]/60">Best rate guaranteed when you book direct · Free cancellation up to 7 days</p>
      </header>
      <section className="px-6 py-20 @3xl:px-16">
        <h2 className="font-serif text-4xl @3xl:text-5xl">Rooms &amp; suites</h2>
        <div className="mt-10 grid gap-6 @3xl:grid-cols-3">
          {[
            ["Garden Room", "28 m² · Garden terrace", "€240", "day"],
            ["Sea View Room", "34 m² · Balcony", "€320", "dusk"],
            ["Cliff Suite", "62 m² · Plunge pool", "€580", "dusk"],
          ].map(([n, d, p, tone]) => (
            <div key={n}>
              <div className="overflow-hidden rounded-3xl">
                <SeaArch tone={tone as "day" | "dusk"} className="aspect-[4/3] w-full" />
              </div>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="font-serif text-2xl">{n}</p>
                  <p className="text-sm text-[#2b2620]/60">{d}</p>
                </div>
                <p className="text-sm">
                  from <span className="font-serif text-xl">{p}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-[#2b2620] px-6 py-20 text-[#f7f2ea] @3xl:px-16">
        <div className="grid gap-10 @3xl:grid-cols-4">
          {[
            ["Clifftop spa", "Treatments with ocean views"],
            ["Sal restaurant", "Catch of the day, every day"],
            ["Boat days", "Private trips to hidden coves"],
            ["Sunset yoga", "Daily on the terrace"],
          ].map(([t, d]) => (
            <div key={t} className="border-t border-[#f7f2ea]/20 pt-5">
              <p className="font-serif text-2xl">{t}</p>
              <p className="mt-2 text-sm text-[#f7f2ea]/65">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="px-6 py-20 text-center @3xl:px-16">
        <p className="text-sm tracking-widest text-[#b4532a] uppercase">9.6 · Exceptional · 1,240 guest reviews</p>
        <p className="mx-auto mt-5 max-w-3xl font-serif text-2xl leading-snug @3xl:text-4xl">“The kind of place you start planning to return to before you&apos;ve even left.”</p>
      </section>
      <footer className="border-t border-[#2b2620]/10 px-6 py-8 text-sm text-[#2b2620]/55 @3xl:px-16">Hotel Solenne · Praia da Luz, Portugal · Member of Small Coastal Hotels</footer>
    </div>
  );
}

/* ───────────────────────── Hearth & Crumb · Café & bakery ───────────────────────── */

function Croissant({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 120" className={className} aria-hidden="true">
      <ellipse cx="100" cy="108" rx="80" ry="8" fill="black" opacity="0.15" />
      <path d="M20 80 Q30 30 100 25 Q170 30 180 80 Q150 70 140 95 Q100 70 60 95 Q50 70 20 80Z" fill="#d98a3d" />
      <path d="M60 95 Q65 45 100 30 Q135 45 140 95 Q100 70 60 95Z" fill="#e9a456" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${72 + i * 18} ${88 - (i === 1 || i === 2 ? 10 : 0)} Q${80 + i * 14} 55 ${90 + i * 7} 38`} stroke="#b8692a" strokeWidth="3" fill="none" />
      ))}
      <path d="M40 70 Q60 55 75 60" stroke="#f6c27a" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Cup({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <ellipse cx="60" cy="100" rx="50" ry="10" fill="#e8ddd0" />
      <path d="M22 40 h70 l-6 50 q-29 12 -58 0Z" fill="#fbf7f1" />
      <path d="M92 50 q20 0 16 18 q-4 14 -20 10" stroke="#fbf7f1" strokeWidth="7" fill="none" />
      <ellipse cx="57" cy="40" rx="35" ry="9" fill="#8a5a3b" />
      <path d="M48 38 q9 -8 18 0 q-9 6 -18 0Z" fill="#f3e6d3" />
    </svg>
  );
}

export function HearthCrumb() {
  const items = [
    ["Almond croissant", "$5.50", "#f7e3c8"],
    ["Sourdough loaf", "$9.00", "#efd6b5"],
    ["Cardamom bun", "$4.80", "#f4dcc4"],
    ["Flat white", "$4.50", "#e9dccd"],
  ];
  return (
    <div className="@container bg-[#fffaf3] font-sans text-[#3a2a1e]">
      <div className="bg-[#2f5d50] py-2 text-center text-xs text-white">Order ahead and skip the queue · Ready in 10 minutes</div>
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="flex items-center gap-2 font-serif text-2xl">
          <span className="flex size-9 items-center justify-center rounded-full bg-[#e9a456] text-base text-white">H</span>
          Hearth &amp; Crumb
        </span>
        <span className="hidden gap-8 text-sm @3xl:flex">
          <span>Menu</span>
          <span>Locations</span>
          <span>Catering</span>
          <span>Our bakers</span>
        </span>
        <span className="rounded-full bg-[#2f5d50] px-5 py-2 text-sm text-white">Order ahead</span>
      </nav>
      <header className="grid items-center gap-8 px-6 pb-16 @3xl:grid-cols-2 @3xl:px-16">
        <div className="pt-4">
          <span className="rounded-full bg-[#fde7c7] px-4 py-1.5 text-xs text-[#a4561d]">Baked from 4am, every single day</span>
          <h1 className="mt-6 font-serif text-[2.9rem] leading-[1] @3xl:text-[5rem]">Warm bread, good coffee, five minutes away.</h1>
          <p className="mt-5 max-w-md text-lg text-[#3a2a1e]/70">Six neighbourhood bakeries across Melbourne. Order on your way and it&apos;s waiting on the counter.</p>
          <div className="mt-8 flex gap-3">
            <span className="rounded-full bg-[#2f5d50] px-7 py-3.5 text-white">Start an order</span>
            <span className="rounded-full border border-[#3a2a1e]/20 px-7 py-3.5">Find a bakery</span>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-[#f4d9b3]">
          <div className="absolute -top-10 -right-10 size-64 rounded-full bg-[#e9a456]/40" />
          <Croissant className="absolute bottom-[18%] left-[6%] w-[62%] -rotate-6 drop-shadow-xl" />
          <Cup className="absolute right-[8%] bottom-[12%] w-[34%]" />
          <span className="absolute top-8 left-8 rotate-[-6deg] rounded-2xl bg-white px-4 py-3 text-sm shadow-lg">
            <span className="block font-semibold">4.8 ★ on Google</span>
            <span className="text-[#3a2a1e]/60">2,900 reviews</span>
          </span>
        </div>
      </header>
      <section className="px-6 py-14 @3xl:px-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl @3xl:text-5xl">Fresh this morning</h2>
          <span className="hidden text-sm underline @3xl:inline">Full menu</span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 @3xl:grid-cols-4">
          {items.map(([n, p, bg], i) => (
            <div key={n} className="rounded-3xl p-4" style={{ background: bg }}>
              <div className="flex aspect-square items-center justify-center">
                {i === 3 ? <Cup className="w-2/3" /> : <Croissant className={cn("w-4/5", i === 1 && "scale-x-125 saturate-50")} />}
              </div>
              <p className="mt-2 font-medium">{n}</p>
              <p className="flex items-center justify-between text-sm">
                {p}
                <span className="flex size-8 items-center justify-center rounded-full bg-[#2f5d50] text-white">+</span>
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 grid gap-6 rounded-[2rem] bg-[#2f5d50] p-8 text-white @3xl:mx-16 @3xl:grid-cols-2 @3xl:p-14">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#fde7c7] uppercase">Catering &amp; office orders</p>
          <h2 className="mt-3 font-serif text-3xl @3xl:text-5xl">Breakfast for the whole team, delivered by 8.</h2>
        </div>
        <div className="space-y-3 self-center text-sm">
          {["Pastry boxes from $60", "Coffee urns for 20–200", "Weekly standing orders"].map((t) => (
            <p key={t} className="rounded-xl bg-white/10 px-5 py-3.5">
              ✓ {t}
            </p>
          ))}
        </div>
      </section>
      <section className="px-6 py-16 @3xl:px-16">
        <h2 className="font-serif text-3xl">Our bakeries</h2>
        <div className="mt-6 grid gap-3 @3xl:grid-cols-3">
          {["Fitzroy · Open now", "Carlton · Open now", "South Yarra · Opens 6am"].map((l) => (
            <p key={l} className="flex items-center justify-between rounded-2xl border border-[#3a2a1e]/10 px-5 py-4">
              {l}
              <span className="text-sm text-[#2f5d50]">Directions →</span>
            </p>
          ))}
        </div>
      </section>
      <footer className="bg-[#f4e7d6] px-6 py-8 text-sm text-[#3a2a1e]/60 @3xl:px-16">© Hearth &amp; Crumb Bakery · Join the Crumb Club for a free coffee</footer>
    </div>
  );
}
