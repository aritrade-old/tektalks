"use client";

import Link from "next/link";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ConceptVisual, type VisualKey } from "@/components/portfolio/ConceptVisuals";
import { bookingCta } from "@/config/navigation";
import { cn } from "@/lib/utils";

/**
 * A ~30-second "trailer" of what RevEx builds, edited like a video: title
 * cards, push-in camera moves, quick cuts, lower-third captions and an end
 * card. It is built from coded concept visuals, so it stays sharp and light.
 */
type Shot =
  | { kind: "title"; chapter: number; text: string; sub: string; ms: number }
  | { kind: "scene"; chapter: number; visual: VisualKey; caption: string; ms: number; move: "in" | "left" | "right" | "up" }
  | { kind: "end"; chapter: number; ms: number };

const chapters = ["Websites", "AI agents", "Video", "Social", "SEO"];

const shots: Shot[] = [
  { kind: "title", chapter: 0, text: "Websites", sub: "that turn visitors into customers", ms: 1700 },
  { kind: "scene", chapter: 0, visual: "site-saas", caption: "SaaS launch site · trial + demo funnels", ms: 2600, move: "in" },
  { kind: "scene", chapter: 0, visual: "site-clinic", caption: "Clinic site · 60-second booking", ms: 1900, move: "left" },
  { kind: "scene", chapter: 0, visual: "site-commerce", caption: "D2C store · subscriptions", ms: 1700, move: "right" },
  { kind: "title", chapter: 1, text: "AI agents", sub: "multi-agent n8n workflows", ms: 1500 },
  { kind: "scene", chapter: 1, visual: "flow-leads", caption: "Lead → qualified meeting in under 5 min", ms: 2800, move: "in" },
  { kind: "scene", chapter: 1, visual: "flow-content", caption: "4 agents · 1 week of content", ms: 2100, move: "up" },
  { kind: "title", chapter: 2, text: "Video", sub: "edited to be watched to the end", ms: 1300 },
  { kind: "scene", chapter: 2, visual: "edit-reel", caption: "14:32 of footage → a 0:58 reel", ms: 2600, move: "in" },
  { kind: "scene", chapter: 2, visual: "edit-podcast", caption: "1 episode → 6 clips", ms: 1700, move: "right" },
  { kind: "title", chapter: 3, text: "Social", sub: "content that builds trust", ms: 1300 },
  { kind: "scene", chapter: 3, visual: "social-carousel", caption: "Carousels that teach, then convert", ms: 2300, move: "in" },
  { kind: "scene", chapter: 3, visual: "social-calendar", caption: "A month planned, every week posted", ms: 1700, move: "left" },
  { kind: "title", chapter: 4, text: "SEO", sub: "visibility that compounds", ms: 1300 },
  { kind: "scene", chapter: 4, visual: "seo-topical", caption: "Topical authority + programmatic pages", ms: 2400, move: "in" },
  { kind: "scene", chapter: 4, visual: "seo-audit", caption: "Technical fixes → faster, indexable pages", ms: 1900, move: "up" },
  { kind: "end", chapter: 4, ms: 3800 },
];

const starts = shots.reduce<number[]>((acc, shot, i) => {
  acc.push(i === 0 ? 0 : acc[i - 1] + shots[i - 1].ms);
  return acc;
}, []);
const TOTAL = starts[starts.length - 1] + shots[shots.length - 1].ms;
const TICK = 50;

const cameraMoves = {
  in: { from: { scale: 1.02, x: "0%", y: "0%" }, to: { scale: 1.14, x: "0%", y: "-1%" } },
  left: { from: { scale: 1.12, x: "3%", y: "0%" }, to: { scale: 1.12, x: "-3%", y: "0%" } },
  right: { from: { scale: 1.12, x: "-3%", y: "0%" }, to: { scale: 1.12, x: "3%", y: "0%" } },
  up: { from: { scale: 1.12, x: "0%", y: "3%" }, to: { scale: 1.12, x: "0%", y: "-3%" } },
};

function formatTime(ms: number) {
  const s = Math.floor(ms / 1000);
  return `0:${String(s).padStart(2, "0")}`;
}

export function Trailer({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [elapsed, setElapsed] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  // With reduced motion the trailer never autoplays; it waits for a click.
  const [manualStart, setManualStart] = useState(false);

  const shotIndex = useMemo(() => {
    let i = 0;
    while (i < shots.length - 1 && elapsed >= starts[i + 1]) i++;
    return i;
  }, [elapsed]);
  const shot = shots[shotIndex];
  const ended = elapsed >= TOTAL;
  // Plays silently, like a muted video, while it's on screen and the visitor hasn't paused it.
  const playing = inView && !userPaused && !ended && (!reduceMotion || manualStart);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setElapsed((t) => Math.min(TOTAL, t + TICK));
    }, TICK);
    return () => window.clearInterval(id);
  }, [playing]);

  const toggle = useCallback(() => {
    if (ended) setElapsed(0);
    setUserPaused(ended ? false : playing);
    setManualStart(true);
  }, [ended, playing]);

  const replay = () => {
    setElapsed(0);
    setUserPaused(false);
    setManualStart(true);
  };

  const jumpTo = (chapter: number) => {
    const i = shots.findIndex((s) => s.chapter === chapter);
    setElapsed(starts[i]);
    setUserPaused(false);
    setManualStart(true);
  };

  const shotProgress = Math.min(1, (elapsed - starts[shotIndex]) / shot.ms);

  return (
    <div ref={ref} className={cn("w-full", className)}>
      <div
        className="group relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-[#07090f] shadow-[0_60px_120px_-50px_rgb(56_103_255/0.55)]"
        role="region"
        aria-roledescription="video"
        aria-label="RevEx capabilities trailer"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shot.kind === "scene" ? (
            <motion.div
              key={shotIndex}
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <motion.div
                className="w-[92%]"
                initial={reduceMotion ? false : cameraMoves[shot.move].from}
                animate={reduceMotion ? undefined : playing || elapsed > starts[shotIndex] ? cameraMoves[shot.move].to : cameraMoves[shot.move].from}
                transition={{ duration: shot.ms / 1000 + 0.4, ease: "linear" }}
              >
                <ConceptVisual visual={shot.visual} />
              </motion.div>
            </motion.div>
          ) : shot.kind === "title" ? (
            <motion.div
              key={shotIndex}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#07090f] text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.25 }}
            >
              <div aria-hidden="true" className="glow-electric absolute size-[60%] opacity-50" />
              <motion.p
                className="relative font-semibold text-white"
                style={{ fontSize: "clamp(2.2rem, 9vw, 7.5rem)" }}
                initial={{ opacity: 0, y: 24, letterSpacing: "0.08em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "-0.04em" }}
                transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {shot.text}
                <span className="text-electric">.</span>
              </motion.p>
              <motion.p
                className="relative mt-2 text-sm tracking-[0.25em] text-electric-300 uppercase sm:text-base"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.5 }}
              >
                {shot.sub}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="end"
              className="absolute inset-0 flex flex-col items-center justify-center bg-[#07090f] px-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" />
              <div aria-hidden="true" className="glow-electric absolute size-[70%] opacity-60" />
              <motion.p
                className="relative text-xs tracking-[0.3em] text-electric-300 uppercase sm:text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                Websites · AI agents · Video · Social · SEO
              </motion.p>
              <motion.p
                className="relative mt-3 max-w-3xl font-semibold tracking-[-0.03em] text-balance text-white"
                style={{ fontSize: "clamp(1.6rem, 5vw, 3.6rem)", lineHeight: 1.05 }}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
              >
                Built to grow your revenue.
              </motion.p>
              <motion.div
                className="relative mt-6 flex flex-wrap justify-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link
                  href={bookingCta.href}
                  className="inline-flex h-11 items-center rounded-full bg-electric px-6 text-sm font-medium text-white transition hover:bg-electric-400"
                >
                  {bookingCta.label}
                </Link>
                <button
                  type="button"
                  onClick={replay}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium text-white transition hover:border-white/50"
                >
                  <RotateCcw aria-hidden="true" className="size-4" />
                  Replay
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cinematic letterbox + film grain */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[5%] bg-black" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[5%] bg-black" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
          }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_120px_40px_rgb(0_0_0/0.55)]" />

        {/* Lower-third caption */}
        <AnimatePresence>
          {shot.kind === "scene" ? (
            <motion.div
              key={`cap-${shotIndex}`}
              className="pointer-events-none absolute bottom-[7%] left-[4%] flex items-center gap-2 sm:bottom-[9%] sm:gap-3"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, transition: { duration: 0.1, delay: 0 } }}
              transition={{ delay: 0.25, duration: 0.4 }}
            >
              <span className="hidden h-8 w-1 rounded-full bg-electric sm:block" />
              <span>
                <span className="hidden text-xs tracking-[0.25em] text-electric-300 uppercase sm:block">
                  {chapters[shot.chapter]} · concept
                </span>
                <span className="block rounded bg-black/65 px-1.5 py-0.5 text-[0.7rem] font-medium text-white backdrop-blur sm:px-2 sm:text-base">
                  {shot.caption}
                </span>
              </span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {/* Shot timer bar (thin, top) */}
        <div aria-hidden="true" className="absolute inset-x-0 top-[5%] h-[2px] bg-white/5">
          <div className="h-full bg-white/40" style={{ width: `${shotProgress * 100}%` }} />
        </div>

        {/* Big play overlay when paused at the start */}
        {!playing && elapsed === 0 ? (
          <button
            type="button"
            onClick={toggle}
            className="absolute inset-0 flex items-center justify-center bg-black/30 transition hover:bg-black/20"
            aria-label="Play trailer"
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-white/95 text-navy shadow-2xl transition group-hover:scale-105">
              <Play aria-hidden="true" className="ml-1 size-8 fill-current" />
            </span>
          </button>
        ) : null}
      </div>

      {/* Player controls */}
      <div className="mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={toggle}
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-navy transition hover:bg-electric hover:text-white focus-visible:ring-3 focus-visible:ring-electric/50 focus-visible:outline-none"
          aria-label={ended ? "Replay trailer" : playing ? "Pause trailer" : "Play trailer"}
        >
          {ended ? (
            <RotateCcw aria-hidden="true" className="size-4" />
          ) : playing ? (
            <Pause aria-hidden="true" className="size-4 fill-current" />
          ) : (
            <Play aria-hidden="true" className="ml-0.5 size-4 fill-current" />
          )}
        </button>
        <div className="flex flex-1 gap-1.5">
          {chapters.map((label, c) => {
            const first = shots.findIndex((s) => s.chapter === c);
            const lastIdx = c === chapters.length - 1 ? shots.length : shots.findIndex((s) => s.chapter === c + 1);
            const from = starts[first];
            const to = lastIdx === shots.length ? TOTAL : starts[lastIdx];
            const fill = Math.max(0, Math.min(1, (elapsed - from) / (to - from)));
            return (
              <button
                key={label}
                type="button"
                onClick={() => jumpTo(c)}
                className="group/ch flex-1 text-left"
                aria-label={`Jump to ${label}`}
              >
                <span className="block h-1.5 overflow-hidden rounded-full bg-white/15 transition group-hover/ch:bg-white/25">
                  <span className="block h-full rounded-full bg-electric" style={{ width: `${fill * 100}%` }} />
                </span>
                <span
                  className={cn(
                    "mt-2 hidden text-xs transition sm:block",
                    shot.chapter === c ? "text-white" : "text-white/45 group-hover/ch:text-white/75",
                  )}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
        <span className="shrink-0 text-xs text-white/50 tabular-nums">
          {formatTime(elapsed)} / {formatTime(TOTAL)}
        </span>
      </div>
    </div>
  );
}
