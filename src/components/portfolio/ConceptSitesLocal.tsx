/**
 * Concept websites for Indian local businesses (café, gym, saree boutique, skin clinic, salon).
 * All brands are fictional. Same rules as ConceptSites: @container variants (@3xl = desktop)
 * so one page renders at 1280px desktop or 390px phone width. Each one shows the pieces we
 * pitch: a digital catalogue with prices, the Google rating up front, and WhatsApp ordering
 * or booking.
 */
import { cn } from "@/lib/utils";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}

function Rating({ score, count, className }: { score: string; count: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm text-[#1f1f1f] shadow-lg", className)}>
      <span className="text-[#f4b400]">★★★★★</span>
      <span>
        <span className="font-semibold">{score}</span> on Google · {count} reviews
      </span>
    </span>
  );
}

function WaButton({ label, className }: { label: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full bg-[#25d366] px-6 py-3 font-medium text-white", className)}>
      <WhatsAppGlyph className="size-5" />
      {label}
    </span>
  );
}

/* ───────────────────────── Monsoon Bean · café, Bengaluru ───────────────────────── */

function Mug({ className, tone = "#6b3f2a" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <ellipse cx="60" cy="104" rx="46" ry="8" fill="black" opacity="0.12" />
      <path d="M24 38 h64 l-5 56 q-27 10 -54 0Z" fill="#f6efe6" />
      <path d="M88 50 q20 0 16 18 q-4 14 -20 10" stroke="#f6efe6" strokeWidth="7" fill="none" />
      <ellipse cx="56" cy="38" rx="32" ry="8" fill={tone} />
      <path d="M46 36 q10 -8 20 0 q-10 6 -20 0Z" fill="#f1dcc0" />
      <path d="M44 22 q4 -8 0 -14 M58 20 q4 -8 0 -14 M72 22 q4 -8 0 -14" stroke="#c9b8a6" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function MonsoonBean() {
  const menu: [string, string, string][] = [
    ["Filter coffee", "₹90", "#f3e3cf"],
    ["Cold brew tonic", "₹220", "#e6efe9"],
    ["Masala chai", "₹80", "#f5e1d0"],
    ["Ghee podi toast", "₹180", "#f7ead2"],
  ];
  return (
    <div className="@container bg-[#fbf6ef] font-sans text-[#2b1d14]">
      <div className="bg-[#1f4d3a] py-2 text-center text-xs text-white">Order on WhatsApp for pickup · Ready in 10 minutes</div>
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="font-serif text-2xl">Monsoon Bean</span>
        <span className="hidden gap-8 text-sm @3xl:flex">
          <span>Menu</span>
          <span>Book a table</span>
          <span>Events</span>
          <span>Find us</span>
        </span>
        <WaButton label="Order" className="px-4 py-2 text-sm" />
      </nav>
      <header className="grid items-center gap-8 px-6 pb-14 @3xl:grid-cols-2 @3xl:px-16">
        <div>
          <span className="rounded-full bg-[#e9d8c2] px-4 py-1.5 text-xs text-[#7a4a2a]">Indiranagar · Open 8am–11pm</span>
          <h1 className="mt-6 font-serif text-[2.7rem] leading-[1] @3xl:text-[4.6rem]">Slow coffee for fast Bengaluru mornings.</h1>
          <p className="mt-5 max-w-md text-lg text-[#2b1d14]/70">Single-estate Chikmagalur beans, an all-day menu and weekend live music. See today&apos;s specials and order ahead.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WaButton label="Order on WhatsApp" />
            <span className="rounded-full border border-[#2b1d14]/20 px-6 py-3">Book a table</span>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[3rem] bg-[#d9b994]">
          <div className="absolute -bottom-16 -left-10 size-72 rounded-full bg-[#1f4d3a]/30" />
          <Mug className="absolute right-[10%] bottom-[14%] w-[58%]" />
          <Rating score="4.7" count="1,840" className="absolute top-8 left-8 -rotate-3" />
        </div>
      </header>
      <section className="px-6 py-12 @3xl:px-16">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl @3xl:text-5xl">Today&apos;s menu</h2>
          <span className="text-sm underline">Full menu</span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 @3xl:grid-cols-4">
          {menu.map(([name, price, bg], i) => (
            <div key={name} className="rounded-3xl p-4" style={{ background: bg }}>
              <div className="flex aspect-square items-center justify-center">
                <Mug className="w-3/4" tone={i === 1 ? "#2d2a26" : i === 2 ? "#a0623a" : "#6b3f2a"} />
              </div>
              <p className="mt-2 font-medium">{name}</p>
              <p className="flex items-center justify-between text-sm">
                {price}
                <span className="flex size-8 items-center justify-center rounded-full bg-[#1f4d3a] text-white">+</span>
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 mb-14 grid gap-6 rounded-[2rem] bg-[#1f4d3a] p-8 text-white @3xl:mx-16 @3xl:grid-cols-2 @3xl:p-12">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#e9d8c2] uppercase">This weekend</p>
          <h2 className="mt-3 font-serif text-3xl @3xl:text-4xl">Acoustic Saturdays, 7pm. Tables fill by Thursday.</h2>
        </div>
        <div className="space-y-3 self-center text-sm">
          {["Reserve on WhatsApp in one message", "Office orders for 10–100 people", "Loyalty stamp card, 10th coffee free"].map((t) => (
            <p key={t} className="rounded-xl bg-white/10 px-5 py-3.5">✓ {t}</p>
          ))}
        </div>
      </section>
      <footer className="bg-[#efe2d0] px-6 py-8 text-sm text-[#2b1d14]/60 @3xl:px-16">© Monsoon Bean Café · 100 Feet Road, Indiranagar, Bengaluru</footer>
    </div>
  );
}

/* ───────────────────────── Forge Strength Club · gym, Bengaluru ───────────────────────── */

export function ForgeStrength() {
  const plans: [string, string, string[]][] = [
    ["Monthly", "₹2,499", ["Full gym access", "1 trainer session"]],
    ["Quarterly", "₹6,499", ["Diet plan included", "4 trainer sessions"]],
    ["Annual", "₹19,999", ["Body-composition scans", "Freeze up to 30 days"]],
  ];
  return (
    <div className="@container bg-[#0e0f11] font-sans text-white">
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="text-xl font-black tracking-tight">FORGE<span className="text-[#ff5a1f]">.</span></span>
        <span className="hidden gap-8 text-sm text-white/70 @3xl:flex">
          <span>Plans</span>
          <span>Trainers</span>
          <span>Classes</span>
          <span>Transformations</span>
        </span>
        <span className="rounded-full bg-[#ff5a1f] px-5 py-2 text-sm font-semibold">Free trial</span>
      </nav>
      <header className="relative overflow-hidden px-6 pt-10 pb-16 @3xl:px-16 @3xl:pt-16">
        <div className="absolute -top-24 right-[-10%] size-[28rem] rounded-full bg-[#ff5a1f]/25 blur-3xl" />
        <span className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-white/70">HSR Layout · Open 5am–11pm</span>
        <h1 className="mt-6 max-w-3xl text-[2.8rem] leading-[0.95] font-black tracking-tight @3xl:text-[5.4rem]">
          Train with coaches who track every rep.
        </h1>
        <p className="mt-5 max-w-lg text-lg text-white/65">Strength floor, functional zone and small-group classes. Your first session is on us.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <WaButton label="Book a free trial" />
          <Rating score="4.9" count="1,070" />
        </div>
      </header>
      <section className="px-6 py-12 @3xl:px-16">
        <h2 className="text-3xl font-bold @3xl:text-4xl">Membership plans</h2>
        <div className="mt-8 grid gap-4 @3xl:grid-cols-3">
          {plans.map(([name, price, perks], i) => (
            <div key={name} className={cn("rounded-3xl border p-6", i === 1 ? "border-[#ff5a1f] bg-[#ff5a1f]/10" : "border-white/10 bg-white/5")}>
              <p className="text-sm text-white/60">{name}</p>
              <p className="mt-2 text-4xl font-black">{price}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/75">
                {perks.map((p) => (
                  <li key={p}>✓ {p}</li>
                ))}
              </ul>
              <span className={cn("mt-6 block rounded-full py-2.5 text-center text-sm font-semibold", i === 1 ? "bg-[#ff5a1f]" : "bg-white/10")}>Join on WhatsApp</span>
            </div>
          ))}
        </div>
      </section>
      <section className="grid gap-4 px-6 pb-14 @3xl:grid-cols-3 @3xl:px-16">
        {[
          ["−14 kg", "Rohan, 5 months"],
          ["First pull-up", "Ananya, 10 weeks"],
          ["Deadlift 140 kg", "Karthik, 1 year"],
        ].map(([big, who]) => (
          <div key={who} className="rounded-3xl bg-gradient-to-br from-[#26282d] to-[#16171a] p-6">
            <p className="text-xs tracking-widest text-[#ff5a1f] uppercase">Transformation</p>
            <p className="mt-3 text-3xl font-black">{big}</p>
            <p className="mt-1 text-sm text-white/60">{who}</p>
          </div>
        ))}
      </section>
      <footer className="border-t border-white/10 px-6 py-8 text-sm text-white/45 @3xl:px-16">© Forge Strength Club · 27th Main, HSR Layout, Bengaluru</footer>
    </div>
  );
}

/* ───────────────────────── Kesariya Weaves · saree boutique, Jaipur ───────────────────────── */

function Saree({ className, base, border }: { className?: string; base: string; border: string }) {
  return (
    <svg viewBox="0 0 160 200" className={className} aria-hidden="true">
      <path d="M30 20 h100 v160 h-100Z" fill={base} />
      <path d="M30 150 h100 v30 h-100Z" fill={border} />
      <path d="M30 156 h100 M30 174 h100" stroke="#f6d27a" strokeWidth="2" strokeDasharray="4 4" />
      {Array.from({ length: 5 }).map((_, r) =>
        Array.from({ length: 4 }).map((__, c) => <circle key={`${r}-${c}`} cx={48 + c * 22} cy={40 + r * 22} r="3" fill="#f6d27a" opacity="0.8" />),
      )}
      <path d="M130 20 q20 60 0 160" stroke={border} strokeWidth="10" fill="none" />
    </svg>
  );
}

export function KesariyaWeaves() {
  const sarees: [string, string, string, string][] = [
    ["Banarasi silk, rani pink", "₹14,800", "#b3264a", "#5b0f24"],
    ["Kota doria, mint", "₹3,950", "#8fc9b0", "#2f6b55"],
    ["Bandhani georgette", "₹5,600", "#d9481f", "#7a1f0c"],
    ["Kanjeevaram, temple border", "₹22,500", "#3f2a7a", "#c8922b"],
  ];
  return (
    <div className="@container bg-[#fff8f0] font-sans text-[#3b1d16]">
      <div className="bg-[#7a1f0c] py-2 text-center text-xs text-[#f6d27a]">Video-call shopping · Shipping across India · Easy returns</div>
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="font-serif text-2xl tracking-wide">Kesariya <span className="text-[#c8922b]">Weaves</span></span>
        <span className="hidden gap-8 text-sm @3xl:flex">
          <span>Silk</span>
          <span>Cotton</span>
          <span>Bridal</span>
          <span>New arrivals</span>
        </span>
        <WaButton label="Chat" className="px-4 py-2 text-sm" />
      </nav>
      <header className="grid items-center gap-8 px-6 pb-14 @3xl:grid-cols-2 @3xl:px-16">
        <div>
          <span className="text-xs tracking-[0.3em] text-[#c8922b] uppercase">Johari Bazaar, Jaipur · since 1984</span>
          <h1 className="mt-5 font-serif text-[2.7rem] leading-[1.02] @3xl:text-[4.4rem]">Handwoven sarees, chosen with you on a video call.</h1>
          <p className="mt-5 max-w-md text-lg text-[#3b1d16]/70">Browse the collection by fabric, occasion and price, then see any saree draped live before you buy.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <WaButton label="Book a video-call viewing" />
            <span className="rounded-full border border-[#3b1d16]/20 px-6 py-3">Bridal collection</span>
          </div>
        </div>
        <div className="relative flex aspect-square items-end justify-center gap-3 overflow-hidden rounded-[2.5rem] bg-[#f3dcc0] p-8">
          <Saree className="h-[78%] -rotate-6" base="#b3264a" border="#5b0f24" />
          <Saree className="h-[88%]" base="#3f2a7a" border="#c8922b" />
          <Rating score="4.8" count="612" className="absolute top-6 left-6" />
        </div>
      </header>
      <section className="px-6 py-12 @3xl:px-16">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-serif text-3xl @3xl:text-5xl">New this week</h2>
          <span className="flex gap-2 text-xs">
            {["Wedding", "Festive", "Office", "Under ₹5,000"].map((f) => (
              <span key={f} className="rounded-full border border-[#3b1d16]/15 px-3 py-1.5">{f}</span>
            ))}
          </span>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 @3xl:grid-cols-4">
          {sarees.map(([name, price, base, border]) => (
            <div key={name} className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="flex aspect-[4/5] items-center justify-center rounded-2xl bg-[#fbeee0]">
                <Saree className="h-4/5" base={base} border={border} />
              </div>
              <p className="mt-3 text-sm font-medium">{name}</p>
              <p className="mt-1 flex items-center justify-between text-sm">
                {price}
                <span className="text-[#25a35a]">Ask on WhatsApp →</span>
              </p>
            </div>
          ))}
        </div>
      </section>
      <footer className="bg-[#3b1d16] px-6 py-8 text-sm text-[#f3dcc0]/70 @3xl:px-16">© Kesariya Weaves · Johari Bazaar, Jaipur · Open 11am–9pm</footer>
    </div>
  );
}

/* ───────────────────────── Dermalume · skin clinic, Pune ───────────────────────── */

export function Dermalume() {
  const treatments: [string, string, string][] = [
    ["Acne & acne scars", "from ₹2,500", "4–6 sessions"],
    ["Pigmentation", "from ₹3,000", "Chemical peels, laser"],
    ["Hair-fall clinic", "from ₹1,800", "PRP, scalp analysis"],
    ["Laser hair reduction", "from ₹4,500", "US-FDA approved diode"],
  ];
  return (
    <div className="@container bg-white font-sans text-[#14302f]">
      <div className="bg-[#e7f3f1] py-2 text-center text-xs text-[#14302f]/80">Same-week appointments · Consultations ₹600, adjusted in your treatment</div>
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="text-xl font-semibold">derma<span className="text-[#1aa39a]">lume</span></span>
        <span className="hidden gap-8 text-sm text-[#14302f]/70 @3xl:flex">
          <span>Treatments</span>
          <span>Doctors</span>
          <span>Results</span>
          <span>Prices</span>
        </span>
        <span className="rounded-full bg-[#14302f] px-5 py-2 text-sm text-white">Book appointment</span>
      </nav>
      <header className="grid items-center gap-8 px-6 pb-14 @3xl:grid-cols-[1.1fr_1fr] @3xl:px-16">
        <div>
          <span className="rounded-full bg-[#e7f3f1] px-4 py-1.5 text-xs text-[#1aa39a]">Baner, Pune · MD dermatologists</span>
          <h1 className="mt-6 text-[2.6rem] leading-[1.04] font-semibold tracking-tight @3xl:text-[4.2rem]">Clear skin plans, with prices you know before you walk in.</h1>
          <p className="mt-5 max-w-md text-lg text-[#14302f]/65">Every treatment is led by a dermatologist and tracked with photos, so you see the progress session by session.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-[#1aa39a] px-6 py-3 text-white">Book a consultation</span>
            <WaButton label="Ask a question" />
          </div>
        </div>
        <div className="relative aspect-[4/3.4] rounded-[2.5rem] bg-gradient-to-br from-[#cfeae6] to-[#f4e6db] p-6">
          <div className="absolute right-6 bottom-6 left-6 rounded-2xl bg-white p-5 shadow-lg">
            <p className="text-xs text-[#14302f]/55">Next available</p>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-sm">
              {["Tue 11:00", "Tue 4:30", "Wed 10:15"].map((s, i) => (
                <span key={s} className={cn("rounded-xl py-2", i === 0 ? "bg-[#14302f] text-white" : "bg-[#e7f3f1]")}>{s}</span>
              ))}
            </div>
            <p className="mt-3 text-xs text-[#14302f]/55">Reminder sent on WhatsApp the day before</p>
          </div>
          <Rating score="4.9" count="930" className="absolute top-6 left-6" />
        </div>
      </header>
      <section className="bg-[#f7faf9] px-6 py-14 @3xl:px-16">
        <h2 className="text-3xl font-semibold @3xl:text-4xl">Treatments and prices</h2>
        <div className="mt-8 grid gap-3 @3xl:grid-cols-2">
          {treatments.map(([name, price, note]) => (
            <div key={name} className="flex items-center justify-between rounded-2xl border border-[#14302f]/10 bg-white px-5 py-4">
              <span>
                <span className="block font-medium">{name}</span>
                <span className="text-sm text-[#14302f]/55">{note}</span>
              </span>
              <span className="text-sm font-semibold text-[#1aa39a]">{price}</span>
            </div>
          ))}
        </div>
      </section>
      <footer className="px-6 py-8 text-sm text-[#14302f]/50 @3xl:px-16">© Dermalume Skin &amp; Hair Clinic · Baner Road, Pune · Mon–Sat 10am–8pm</footer>
    </div>
  );
}

/* ───────────────────────── Mirror & Mane · salon, Bengaluru ───────────────────────── */

export function MirrorMane() {
  const services: [string, string][] = [
    ["Haircut & styling", "₹699"],
    ["Global colour", "₹3,499"],
    ["Keratin treatment", "₹5,999"],
    ["Bridal make-up", "₹18,000"],
    ["Hydra facial", "₹2,999"],
    ["Gel manicure", "₹1,199"],
  ];
  return (
    <div className="@container bg-[#faf5f2] font-sans text-[#2a1b22]">
      <nav className="flex items-center justify-between px-6 py-5 @3xl:px-16">
        <span className="font-serif text-2xl italic">Mirror &amp; Mane</span>
        <span className="hidden gap-8 text-sm @3xl:flex">
          <span>Services</span>
          <span>Bridal</span>
          <span>Our stylists</span>
          <span>Offers</span>
        </span>
        <span className="rounded-full bg-[#2a1b22] px-5 py-2 text-sm text-white">Book now</span>
      </nav>
      <header className="grid items-center gap-8 px-6 pb-14 @3xl:grid-cols-2 @3xl:px-16">
        <div>
          <span className="rounded-full bg-[#f1dfe4] px-4 py-1.5 text-xs text-[#9b3a5a]">Koramangala · Unisex salon · 10am–9pm</span>
          <h1 className="mt-6 font-serif text-[2.7rem] leading-[1.02] @3xl:text-[4.5rem]">Book your stylist in thirty seconds.</h1>
          <p className="mt-5 max-w-md text-lg text-[#2a1b22]/65">See prices, pick a time and get a WhatsApp reminder. Walk in, sit down, look great.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="rounded-full bg-[#9b3a5a] px-6 py-3 text-white">Book an appointment</span>
            <WaButton label="WhatsApp us" />
          </div>
        </div>
        <div className="relative grid aspect-square grid-cols-2 gap-3 rounded-[2.5rem] bg-[#f1dfe4] p-6">
          {[["Before", "#c9a89a"], ["After", "#7a3b4f"]].map(([label, tone]) => (
            <div key={label} className="relative overflow-hidden rounded-2xl" style={{ background: `linear-gradient(160deg, #f6e6df, ${tone})` }}>
              <svg viewBox="0 0 100 140" className="absolute inset-x-0 bottom-0 h-[85%] w-full" aria-hidden="true">
                <circle cx="50" cy="52" r="22" fill="#e9c4ad" />
                <path d={label === "After" ? "M22 60 Q20 18 50 16 Q82 18 78 60 Q74 36 50 34 Q26 36 22 60Z" : "M24 56 Q24 22 50 22 Q76 22 76 56 Q66 40 50 40 Q34 40 24 56Z"} fill={label === "After" ? "#3b1420" : "#6b4a3c"} />
                <path d="M14 140 Q50 90 86 140Z" fill="#fff" opacity="0.85" />
              </svg>
              <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs">{label}</span>
            </div>
          ))}
          <Rating score="4.8" count="2,210" className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap" />
        </div>
      </header>
      <section className="px-6 py-14 @3xl:px-16">
        <h2 className="font-serif text-3xl @3xl:text-5xl">Services &amp; prices</h2>
        <div className="mt-8 grid gap-x-10 @3xl:grid-cols-2">
          {services.map(([name, price]) => (
            <p key={name} className="flex items-center justify-between border-b border-[#2a1b22]/10 py-4">
              <span>{name}</span>
              <span className="flex items-center gap-4">
                <span className="font-medium">{price}</span>
                <span className="rounded-full bg-[#2a1b22] px-3 py-1 text-xs text-white">Book</span>
              </span>
            </p>
          ))}
        </div>
      </section>
      <footer className="bg-[#2a1b22] px-6 py-8 text-sm text-white/55 @3xl:px-16">© Mirror &amp; Mane Salon · 5th Block, Koramangala, Bengaluru</footer>
    </div>
  );
}
