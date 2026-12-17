"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

type ScrollMode = "none" | "hover" | "loop";

/**
 * Renders a page at a fixed "virtual" width (e.g. 1280px desktop, 390px phone)
 * and scales it to fit its frame, so the mockups look like real screens at any
 * size. The page can scroll itself on hover or in a slow loop.
 */
export function ScaledPage({
  width,
  children,
  scroll = "none",
  className,
  duration = 14,
}: {
  width: number;
  children: React.ReactNode;
  scroll?: ScrollMode;
  className?: string;
  duration?: number;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  const [travel, setTravel] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    const page = pageRef.current;
    if (!frame || !page) return;
    const measure = () => {
      const s = frame.clientWidth / width;
      setScale(s);
      setTravel(Math.max(0, page.scrollHeight * s - frame.clientHeight));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    ro.observe(page);
    return () => ro.disconnect();
  }, [width]);

  const scrolled = scroll === "hover" && hovered;
  const style: React.CSSProperties = {
    width,
    transform: `translateY(${scrolled ? -travel : 0}px) scale(${scale || 1})`,
    transformOrigin: "top left",
    transition: scroll === "hover" ? `transform ${scrolled ? duration * 0.6 : 0.8}s ${scrolled ? "linear" : "ease-out"}` : undefined,
    ...(scroll === "loop" && travel > 0
      ? ({ "--travel": `${-travel}px`, "--s": scale, animation: `page-loop ${duration}s ease-in-out infinite` } as React.CSSProperties)
      : {}),
  };

  return (
    <div
      ref={frameRef}
      className={cn("relative size-full overflow-hidden", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        ref={pageRef}
        aria-hidden="true"
        className={cn("absolute top-0 left-0 transition-opacity duration-300", scale ? "opacity-100" : "opacity-0")}
        style={style}
      >
        {children}
      </div>
    </div>
  );
}

/** Laptop with a browser window; the screen is a 16:10 viewport. */
export function Laptop({ url, children, className }: { url: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="rounded-[1.4rem] border border-white/15 bg-gradient-to-b from-[#2a2d36] to-[#16181e] p-[1.1%] shadow-[0_50px_100px_-30px_rgb(0_0_0/0.7)]">
        <div className="overflow-hidden rounded-[0.8rem] bg-white">
          <div className="flex items-center gap-3 border-b border-black/5 bg-[#f3f4f6] px-3 py-2">
            <span className="flex gap-1.5">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <span className="mx-auto flex max-w-[60%] flex-1 items-center justify-center gap-1.5 truncate rounded-md bg-white px-3 py-1 text-[11px] text-black/50 shadow-sm">
              <svg viewBox="0 0 16 16" className="size-2.5 fill-black/40" aria-hidden="true">
                <path d="M8 1a4 4 0 0 0-4 4v2H3v8h10V7h-1V5a4 4 0 0 0-4-4Zm-2 6V5a2 2 0 1 1 4 0v2H6Z" />
              </svg>
              {url}
            </span>
          </div>
          <div className="aspect-[16/10]">{children}</div>
        </div>
      </div>
      <div className="mx-auto h-3 w-[112%] -translate-x-[5.4%] rounded-b-2xl bg-gradient-to-b from-[#3a3d47] to-[#1b1d23]" />
      <div className="mx-auto h-1.5 w-[16%] rounded-b-lg bg-[#0f1014]" />
    </div>
  );
}

/** Phone frame with a 9:19.5 screen. */
export function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-[2.6rem] border border-white/20 bg-[#0d0e12] p-[3.5%] shadow-[0_40px_80px_-25px_rgb(0_0_0/0.75)]",
        className,
      )}
    >
      <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.1rem] bg-white">
        {children}
        <div className="pointer-events-none absolute top-[1.6%] left-1/2 z-10 h-[3.2%] w-[32%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

/**
 * A live website embedded at a fixed virtual width and scaled to its frame,
 * so it looks like the real screen and visitors can scroll it. Sandboxed: no
 * popups, no form posts and no navigation of our page.
 */
export function LiveSite({ src, width, title }: { src: string; width: number; title: string }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ scale: 0, height: 0 });

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => {
      const scale = frame.clientWidth / width;
      setSize({ scale, height: frame.clientHeight / scale });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={frameRef} className="relative size-full overflow-hidden bg-white">
      {size.scale ? (
        <iframe
          src={src}
          title={title}
          loading="lazy"
          sandbox="allow-scripts allow-same-origin"
          referrerPolicy="no-referrer"
          className="absolute top-0 left-0 origin-top-left border-0"
          style={{ width, height: size.height, transform: `scale(${size.scale})` }}
        />
      ) : null}
    </div>
  );
}
