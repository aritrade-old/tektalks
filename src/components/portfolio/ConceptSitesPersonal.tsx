/**
 * Personal & gift websites: proposals, anniversaries, wedding invitations and
 * long-distance letters. Every couple and name here is fictional, and every
 * line of copy is original. Same container-query rules as ConceptSites.
 */
import { cn } from "@/lib/utils";

/* Shared bits */

function Heart({ className, fill = "currentColor" }: { className?: string; fill?: string }) {
  return (
    <svg viewBox="0 0 24 22" className={className} aria-hidden="true">
      <path d="M12 21s-9-5.6-9-12.2C3 5 5.6 2.5 8.6 2.5c1.6 0 2.8.8 3.4 1.9.6-1.1 1.8-1.9 3.4-1.9 3 0 5.6 2.5 5.6 6.3C21 15.4 12 21 12 21Z" fill={fill} />
    </svg>
  );
}

/** A polaroid with an illustrated "photo" (no real people, no stock imagery). */
function Polaroid({
  scene,
  caption,
  className,
}: {
  scene: "beach" | "city" | "cafe" | "mountain" | "snow" | "garden";
  caption: string;
  className?: string;
}) {
  const scenes = {
    beach: ["#fbd3b0", "#f49e86", "#5aa5c4", "#f1d9a7"],
    city: ["#2c3363", "#7f5aa2", "#1b1f3b", "#f6c56b"],
    cafe: ["#f1dcc2", "#c98f5e", "#7a4b2e", "#fff3e0"],
    mountain: ["#bfe0f0", "#8fb9d4", "#4f6d8a", "#ffffff"],
    snow: ["#dfe7f3", "#b9c6dd", "#7d8fb1", "#ffffff"],
    garden: ["#e6f2d8", "#a9cf8f", "#4f7d3e", "#f7c6d0"],
  }[scene];
  return (
    <div className={cn("bg-white p-[5%] pb-[16%] shadow-[0_18px_40px_-18px_rgb(0_0_0/0.5)]", className)}>
      <svg viewBox="0 0 100 100" className="aspect-square w-full" aria-hidden="true">
        <rect width="100" height="100" fill={scenes[0]} />
        <circle cx="72" cy="30" r="12" fill={scenes[3]} opacity="0.85" />
        <path d="M0 70 Q25 50 50 64 T100 58 V100 H0Z" fill={scenes[1]} />
        <path d="M0 82 Q30 70 60 80 T100 76 V100 H0Z" fill={scenes[2]} />
        {/* two silhouettes holding hands */}
        <g fill="#1f1720" opacity="0.85">
          <circle cx="42" cy="58" r="4.5" />
          <path d="M37 86 q0-18 5-20 q5 2 5 20Z" />
          <circle cx="56" cy="59" r="4.2" />
          <path d="M51 86 q0-17 5-19 q5 2 5 19Z" />
          <path d="M46 72 h6" stroke="#1f1720" strokeWidth="1.6" />
        </g>
      </svg>
      <p className="mt-[6%] text-center font-serif text-[0.8em] text-[#3b2f33] italic">{caption}</p>
    </div>
  );
}

/* ───────────────────────── Proposal · "Maya, will you…" ───────────────────────── */

export function ProposalSite() {
  const chapters = [
    { year: "March 2019", title: "The bookshop", body: "You reached for the last copy of the book I came for. I let you have it. Best decision I ever made.", scene: "cafe" as const },
    { year: "August 2020", title: "Lisbon, finally", body: "Four flights, one lost suitcase, and the sunset that made you cry and laugh at the same time.", scene: "beach" as const },
    { year: "December 2022", title: "Our first home", body: "A tiny flat, a crooked bookshelf and a plant you named Gerald. It already felt like forever.", scene: "city" as const },
  ];
  const reasons = [
    "The way you hum when you cook",
    "You remember every waiter's name",
    "Your terrible, perfect puns",
    "How you make strangers feel like friends",
    "You still hold my hand in the car",
    "Sunday pancakes, no matter what",
  ];
  return (
    <div className="@container bg-[#170d1c] font-sans text-[#fbeef2]">
      <header className="relative overflow-hidden px-6 pt-24 pb-28 text-center @3xl:pt-36 @3xl:pb-40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,#5c2346,transparent_65%)]" />
        {Array.from({ length: 40 }).map((_, i) => (
          <span
            key={i}
            className="absolute size-1 rounded-full bg-[#ffe3b3]"
            style={{ left: `${(i * 37) % 100}%`, top: `${(i * 53) % 90}%`, opacity: Math.round((((i * 7) % 10) / 12 + 0.15) * 100) / 100 }}
          />
        ))}
        <p className="relative text-xs tracking-[0.5em] text-[#f7b6c8] uppercase">For Maya · from Leo</p>
        <h1 className="relative mx-auto mt-6 max-w-3xl font-serif text-[3rem] leading-[1] italic @3xl:text-[6rem]">
          Five years ago, I met my favourite person.
        </h1>
        <p className="relative mt-6 text-[#fbeef2]/70">Scroll slowly. I have something to ask you at the end.</p>
        <Heart className="relative mx-auto mt-10 size-8 text-[#f472a6]" />
      </header>

      <section className="px-6 pb-10 @3xl:px-24">
        {chapters.map((c, i) => (
          <div key={c.title} className={cn("grid items-center gap-8 py-12 @3xl:grid-cols-2 @3xl:gap-16", i % 2 === 1 && "@3xl:[&>*:first-child]:order-2")}>
            <Polaroid scene={c.scene} caption={c.title} className={cn("mx-auto w-[72%] text-base @3xl:w-[70%]", i % 2 ? "rotate-3" : "-rotate-3")} />
            <div>
              <p className="text-xs tracking-[0.4em] text-[#f7b6c8] uppercase">Chapter {i + 1} · {c.year}</p>
              <h2 className="mt-3 font-serif text-4xl @3xl:text-5xl">{c.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-[#fbeef2]/75">{c.body}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="bg-[#fbeef2] px-6 py-20 text-[#3b1d2e] @3xl:px-24">
        <h2 className="text-center font-serif text-4xl italic @3xl:text-5xl">A few of the thousand reasons</h2>
        <div className="mt-10 grid grid-cols-2 gap-3 @3xl:grid-cols-3">
          {reasons.map((r, i) => (
            <div key={r} className={cn("rounded-2xl p-5 shadow-sm", ["bg-[#ffd6e3]", "bg-white", "bg-[#ffe9d6]"][i % 3])}>
              <Heart className="size-4 text-[#e05a8a]" />
              <p className="mt-3 font-serif text-lg leading-snug">{r}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-28 text-center @3xl:py-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,#7a2856,transparent_60%)]" />
        <svg viewBox="0 0 120 120" className="relative mx-auto w-28 @3xl:w-36" aria-hidden="true">
          <circle cx="60" cy="78" r="30" fill="none" stroke="#e9c27a" strokeWidth="7" />
          <path d="M48 46 L60 24 L72 46 Z" fill="#dff3ff" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M48 46 h24 l-12 10Z" fill="#a8d8f0" />
          <circle cx="86" cy="22" r="2" fill="#fff" />
          <circle cx="30" cy="30" r="1.5" fill="#fff" />
        </svg>
        <h2 className="relative mt-8 font-serif text-[3.2rem] leading-none italic @3xl:text-[6.5rem]">Maya, will you marry me?</h2>
        <div className="relative mt-10 flex justify-center gap-3">
          <span className="rounded-full bg-[#f472a6] px-8 py-4 text-lg font-medium text-white shadow-[0_0_40px_rgb(244_114_166/0.6)]">Yes</span>
          <span className="rounded-full border border-[#fbeef2]/40 px-8 py-4 text-lg">Obviously yes</span>
        </div>
      </section>
      <footer className="pb-10 text-center text-xs tracking-widest text-[#fbeef2]/40 uppercase">Made with love · for your eyes only</footer>
    </div>
  );
}

/* ───────────────────────── Anniversary · "Ten years of us" ───────────────────────── */

export function AnniversarySite() {
  const years = [
    ["2015", "First date. You were 40 minutes late and I didn't mind."],
    ["2017", "Moved to Barcelona with two suitcases and zero Spanish."],
    ["2019", "Said yes on a rainy pier in Galway."],
    ["2021", "Welcomed Biscuit, the world's most dramatic dog."],
    ["2023", "Built a home, a garden and far too many bookshelves."],
    ["2025", "Ten years. Still my favourite hello."],
  ];
  return (
    <div className="@container bg-[#fbf6ee] font-sans text-[#3b2f2a]">
      <nav className="flex items-center justify-center gap-3 py-6 font-serif text-lg italic">
        Sofia <Heart className="size-4 text-[#c4554d]" /> Daniel
      </nav>
      <header className="px-6 pt-10 pb-16 text-center @3xl:px-24">
        <p className="text-xs tracking-[0.5em] text-[#c4554d] uppercase">14 June 2015 — 14 June 2025</p>
        <h1 className="mt-6 font-serif text-[4rem] leading-[0.9] @3xl:text-[9rem]">
          Ten years
          <br />
          <span className="italic text-[#c4554d]">of us.</span>
        </h1>
        <div className="relative mx-auto mt-14 h-72 max-w-3xl @3xl:h-[26rem]">
          <Polaroid scene="beach" caption="Galway, 2019" className="absolute top-6 left-0 w-[38%] -rotate-6 text-sm @3xl:text-base" />
          <Polaroid scene="garden" caption="Our garden" className="absolute top-0 left-1/2 z-10 w-[38%] -translate-x-1/2 rotate-2 text-sm @3xl:text-base" />
          <Polaroid scene="snow" caption="Biscuit's first snow" className="absolute top-10 right-0 w-[38%] rotate-6 text-sm @3xl:text-base" />
        </div>
      </header>
      <section className="grid grid-cols-2 border-y border-[#3b2f2a]/10 @3xl:grid-cols-4">
        {[
          ["3,653", "days together"],
          ["41", "cities explored"],
          ["1", "very spoiled dog"],
          ["∞", "cups of tea in bed"],
        ].map(([v, l]) => (
          <div key={l} className="border-[#3b2f2a]/10 px-4 py-10 text-center odd:border-r @3xl:border-r">
            <p className="font-serif text-5xl text-[#c4554d]">{v}</p>
            <p className="mt-2 text-sm text-[#3b2f2a]/60">{l}</p>
          </div>
        ))}
      </section>
      <section className="px-6 py-20 @3xl:px-24">
        <h2 className="text-center font-serif text-4xl @3xl:text-5xl">Our story, year by year</h2>
        <div className="relative mx-auto mt-12 max-w-2xl">
          <span className="absolute top-0 bottom-0 left-[4.5rem] w-px bg-[#c4554d]/30" />
          {years.map(([y, t]) => (
            <div key={y} className="relative flex gap-8 py-5">
              <span className="w-14 shrink-0 font-serif text-xl text-[#c4554d]">{y}</span>
              <span className="absolute top-7 left-[4.2rem] size-3 rounded-full bg-[#c4554d]" />
              <p className="pl-6 text-lg leading-relaxed">{t}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 rounded-[2rem] bg-[#3b2f2a] p-8 text-[#fbf6ee] @3xl:mx-24 @3xl:p-14">
        <p className="text-xs tracking-[0.4em] text-[#f0a79f] uppercase">Our song</p>
        <div className="mt-5 flex items-center gap-5">
          <span className="flex size-16 shrink-0 items-center justify-center rounded-full bg-[#c4554d]">
            <span className="ml-1 border-y-[10px] border-l-[16px] border-y-transparent border-l-white" />
          </span>
          <div className="flex-1">
            <p className="font-serif text-2xl">The first dance</p>
            <p className="text-sm text-[#fbf6ee]/60">Played by the band at our wedding · 3:42</p>
            <div className="mt-3 h-1.5 rounded-full bg-white/15">
              <div className="h-full w-2/5 rounded-full bg-[#f0a79f]" />
            </div>
          </div>
        </div>
      </section>
      <section className="px-6 py-20 text-center @3xl:px-24">
        <p className="text-xs tracking-[0.4em] text-[#c4554d] uppercase">A letter for you</p>
        <p className="mx-auto mt-6 max-w-2xl font-serif text-2xl leading-relaxed italic @3xl:text-3xl">
          “Ten years ago I didn&apos;t know that the person running late for coffee would become the reason every day
          feels like home. Thank you for choosing me, again and again.”
        </p>
        <p className="mt-6 font-serif text-xl">— Daniel</p>
      </section>
      <footer className="bg-[#c4554d] py-10 text-center font-serif text-2xl text-white italic">Here&apos;s to the next ten.</footer>
    </div>
  );
}

/* ───────────────────────── Wedding invitation + RSVP ───────────────────────── */

function Floral({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 120" className={className} aria-hidden="true">
      <path d="M10 100 Q90 40 150 70 T290 40" stroke="#7d9b76" strokeWidth="2" fill="none" />
      {[
        [40, 82, "#f2b8c6"],
        [95, 58, "#f6d7a7"],
        [150, 70, "#e88ea6"],
        [205, 55, "#f2b8c6"],
        [260, 45, "#f6d7a7"],
      ].map(([x, y, c], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((r) => (
            <ellipse key={r} cx="0" cy="-9" rx="6" ry="10" fill={c as string} transform={`rotate(${r})`} />
          ))}
          <circle r="4" fill="#d9a441" />
        </g>
      ))}
      {[60, 120, 180, 235].map((x, i) => (
        <path key={x} d={`M${x} ${74 - i * 5} q10 -16 22 -8 q-10 12 -22 8Z`} fill="#9bb593" />
      ))}
    </svg>
  );
}

export function WeddingSite() {
  const events = [
    ["Mehendi", "Fri, 12 Dec · 4 PM", "Garden Courtyard", "Bright colours, bring your dancing shoes"],
    ["Sangeet", "Fri, 12 Dec · 8 PM", "Lakeside Lawn", "Music, performances and a lot of chaos"],
    ["Wedding", "Sat, 13 Dec · 6 PM", "Palace Terrace", "Traditional; pastels encouraged"],
    ["Reception", "Sun, 14 Dec · 8 PM", "Durbar Hall", "Black tie, Indian or Western"],
  ];
  return (
    <div className="@container bg-[#fbf8f1] font-sans text-[#2f3a2e]">
      <header className="relative px-6 pt-16 pb-20 text-center @3xl:pt-24">
        <Floral className="mx-auto w-64 @3xl:w-96" />
        <p className="mt-8 text-xs tracking-[0.5em] text-[#7d9b76] uppercase">Together with their families</p>
        <h1 className="mt-6 font-serif text-[3.6rem] leading-[0.95] @3xl:text-[7rem]">
          Priya <span className="text-[#d9a441] italic">&amp;</span> Arjun
        </h1>
        <p className="mt-6 text-lg">invite you to celebrate their wedding</p>
        <p className="mt-2 font-serif text-2xl italic">12–14 December · Udaipur, India</p>
        <div className="mx-auto mt-10 grid max-w-md grid-cols-4 gap-2">
          {[
            ["86", "days"],
            ["14", "hours"],
            ["32", "mins"],
            ["09", "secs"],
          ].map(([v, l]) => (
            <div key={l} className="rounded-2xl border border-[#7d9b76]/30 bg-white py-3">
              <p className="font-serif text-3xl">{v}</p>
              <p className="text-[10px] tracking-widest text-[#2f3a2e]/50 uppercase">{l}</p>
            </div>
          ))}
        </div>
        <span className="mt-10 inline-block rounded-full bg-[#2f3a2e] px-8 py-4 text-[#fbf8f1]">RSVP by 1 November</span>
      </header>
      <section className="bg-[#eef3ea] px-6 py-20 @3xl:px-20">
        <h2 className="text-center font-serif text-4xl @3xl:text-5xl">The celebrations</h2>
        <div className="mt-10 grid gap-4 @3xl:grid-cols-4">
          {events.map(([n, t, v, d]) => (
            <div key={n} className="rounded-3xl bg-white p-6 text-center shadow-sm">
              <Floral className="mx-auto w-24" />
              <p className="mt-3 font-serif text-3xl">{n}</p>
              <p className="mt-2 text-sm font-medium">{t}</p>
              <p className="text-sm text-[#2f3a2e]/60">{v}</p>
              <p className="mt-3 text-xs text-[#7d9b76] italic">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid gap-8 px-6 py-20 @3xl:grid-cols-2 @3xl:px-20">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gradient-to-b from-[#f6d7a7] via-[#f2b8a0] to-[#7aa0b8]">
          <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
            <path d="M0 210 h400 v90 H0Z" fill="#5f87a0" />
            <path d="M60 210 V140 h40 v-20 q20 -30 40 0 v20 h60 v-30 q25 -35 50 0 v30 h50 v-20 q20 -30 40 0 v20 h20 v70Z" fill="#f4ead8" />
            {[80, 130, 180, 230, 280, 320].map((x) => (
              <rect key={x} x={x} y="160" width="12" height="22" rx="6" fill="#d9a441" />
            ))}
            <path d="M60 212 h300" stroke="#fff" strokeOpacity="0.5" />
          </svg>
          <span className="absolute bottom-4 left-4 rounded-full bg-white/85 px-4 py-1.5 text-sm">Amber Lake Palace · Udaipur</span>
        </div>
        <div className="self-center">
          <h2 className="font-serif text-4xl">Travel &amp; stay</h2>
          <p className="mt-4 leading-relaxed text-[#2f3a2e]/75">
            Rooms are held for all guests from 11 to 15 December. Airport pickups run every two hours from Udaipur
            airport. Tell us your flight in the RSVP and we&apos;ll handle the rest.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-sm">
            {["Hotel block", "Airport pickups", "Dress guide", "Gift registry"].map((t) => (
              <span key={t} className="rounded-full border border-[#2f3a2e]/20 px-4 py-2">
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-6 mb-16 rounded-[2rem] bg-[#2f3a2e] p-8 text-[#fbf8f1] @3xl:mx-20 @3xl:p-14">
        <h2 className="font-serif text-4xl">Will you join us?</h2>
        <div className="mt-8 grid gap-3 text-sm @3xl:grid-cols-2">
          {["Your name", "Number of guests", "Arriving on", "Dietary needs"].map((f) => (
            <span key={f} className="rounded-xl border border-white/20 px-4 py-3.5 text-white/50">
              {f}
            </span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <span className="rounded-full bg-[#d9a441] px-7 py-3.5 font-medium text-[#2f3a2e]">Joyfully accept</span>
          <span className="rounded-full border border-white/30 px-7 py-3.5">Regretfully decline</span>
        </div>
      </section>
      <footer className="pb-10 text-center font-serif text-lg italic">#PriyaWedsArjun</footer>
    </div>
  );
}

/* ───────────────────────── Long distance · "Open when…" letters ───────────────────────── */

export function OpenWhenSite() {
  const letters = [
    ["you miss me", "#f9c5d1"],
    ["you can't sleep", "#c9d6ff"],
    ["you need a laugh", "#ffe1a8"],
    ["it's your birthday", "#d6f5d6"],
    ["you've had a bad day", "#e8d4ff"],
    ["we're counting down", "#ffd0b5"],
  ];
  return (
    <div className="@container bg-[#0c1230] font-sans text-[#eef0ff]">
      <header className="relative overflow-hidden px-6 pt-20 pb-16 text-center @3xl:pt-28">
        {Array.from({ length: 60 }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: `${(i * 41) % 100}%`, top: `${(i * 29) % 100}%`, width: i % 7 ? 2 : 3, height: i % 7 ? 2 : 3, opacity: Math.round((((i * 3) % 10) / 12 + 0.2) * 100) / 100 }}
          />
        ))}
        <p className="relative text-xs tracking-[0.5em] text-[#9fb0ff] uppercase">For Noah · from Ava</p>
        <h1 className="relative mx-auto mt-6 max-w-3xl font-serif text-[3rem] leading-[1] @3xl:text-[5.6rem]">
          5,571 km apart. <span className="text-[#f9c5d1] italic">Never far.</span>
        </h1>
        <svg viewBox="0 0 600 160" className="relative mx-auto mt-10 w-full max-w-2xl" aria-hidden="true">
          <path d="M60 120 Q300 -20 540 120" stroke="#9fb0ff" strokeWidth="2" strokeDasharray="6 8" fill="none" />
          <circle cx="60" cy="120" r="7" fill="#f9c5d1" />
          <circle cx="540" cy="120" r="7" fill="#f9c5d1" />
          <text x="60" y="150" textAnchor="middle" fontSize="16" fill="#eef0ff">London</text>
          <text x="540" y="150" textAnchor="middle" fontSize="16" fill="#eef0ff">New York</text>
          <g transform="translate(300 52) rotate(4)">
            <path d="M-16 0 L16 0 M0 -4 L-8 -14 M0 4 L-8 14 M-14 -3 L-18 -8 M-14 3 L-18 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
        <div className="relative mx-auto mt-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-6 py-3">
          <Heart className="size-4 text-[#f9c5d1]" />
          <span>
            <b className="font-serif text-xl">34 days</b> until I land
          </span>
        </div>
      </header>
      <section className="px-6 py-16 @3xl:px-20">
        <h2 className="text-center font-serif text-4xl @3xl:text-5xl">Open when…</h2>
        <p className="mt-3 text-center text-[#eef0ff]/60">Six letters. Only open the one you need.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 @3xl:grid-cols-3">
          {letters.map(([t, c], i) => (
            <div key={t} className={cn("relative aspect-[4/3] rounded-2xl p-5 text-[#2a2140]", i === 0 && "ring-4 ring-[#f9c5d1]/50")} style={{ background: c }}>
              <svg viewBox="0 0 100 60" className="absolute inset-x-0 top-0 w-full" aria-hidden="true">
                <path d="M0 0 L50 34 L100 0" fill="none" stroke="#2a2140" strokeOpacity="0.25" strokeWidth="1" />
              </svg>
              <span className="absolute top-[36%] left-1/2 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-[#b3283f] shadow-md">
                <Heart className="size-4 text-[#ffd3dc]" />
              </span>
              <p className="absolute right-5 bottom-4 left-5 font-serif text-lg leading-tight italic">Open when {t}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-6 mb-12 rounded-[2rem] bg-[#fdf7ef] p-8 text-[#2a2140] @3xl:mx-20 @3xl:p-14">
        <p className="text-xs tracking-[0.4em] text-[#b3283f] uppercase">Open when you miss me</p>
        <p className="mt-5 font-serif text-xl leading-relaxed italic @3xl:text-2xl">
          “Look up. Somewhere over the Atlantic tonight, the same moon is keeping an eye on both of us. Put the kettle
          on, wear my jumper, and know I&apos;m thinking about you more than you think I am.”
        </p>
        <p className="mt-5 font-serif text-lg">— Ava x</p>
      </section>
      <section className="mx-6 mb-16 flex items-center gap-5 rounded-2xl border border-white/15 p-6 @3xl:mx-20">
        <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#f9c5d1]">
          <span className="ml-1 border-y-[9px] border-l-[14px] border-y-transparent border-l-[#0c1230]" />
        </span>
        <div className="flex-1">
          <p className="font-medium">A voice note for goodnights</p>
          <div className="mt-2 flex h-8 items-center gap-[3px]">
            {Array.from({ length: 48 }).map((_, i) => (
              <span key={i} className="w-full rounded-full bg-[#9fb0ff]/70" style={{ height: `${25 + ((i * 37) % 70)}%` }} />
            ))}
          </div>
        </div>
        <span className="text-sm text-[#eef0ff]/60">0:48</span>
      </section>
      <footer className="pb-10 text-center text-xs tracking-widest text-[#eef0ff]/40 uppercase">See you soon · same moon</footer>
    </div>
  );
}
