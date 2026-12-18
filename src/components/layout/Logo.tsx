import Link from "next/link";

import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

// The onyx & gold RevEx icon (source: social/icon/gen_icon.py): a gold R with a growth arrow rising off it.
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1024 1024" aria-hidden="true" className={cn("size-8", className)}>
      <defs>
        <radialGradient id="rvx-onyx" cx=".3" cy=".22" r="1.05">
          <stop offset="0" stopColor="#26231d" />
          <stop offset=".55" stopColor="#121110" />
          <stop offset="1" stopColor="#060605" />
        </radialGradient>
        <linearGradient id="rvx-gold" gradientUnits="userSpaceOnUse" x1="250" y1="180" x2="820" y2="800">
          <stop offset="0" stopColor="#FBEFC9" />
          <stop offset=".38" stopColor="#E2C27F" />
          <stop offset=".7" stopColor="#B8904F" />
          <stop offset="1" stopColor="#8A6A35" />
        </linearGradient>
        <clipPath id="rvx-clip">
          <rect x="0" y="266" width="1024" height="496" />
        </clipPath>
      </defs>
      <rect width="1024" height="1024" rx="228" fill="url(#rvx-onyx)" />
      <rect x="34" y="34" width="956" height="956" rx="198" fill="none" stroke="url(#rvx-gold)" strokeOpacity=".55" strokeWidth="14" />
      <g transform="translate(-46,22)">
        <g clipPath="url(#rvx-clip)" fill="none" stroke="url(#rvx-gold)" strokeWidth="100" strokeLinejoin="miter">
          <path d="M378 266 V762" />
          <path d="M378 316 H548 A124 124 0 0 1 548 564 H428" />
          <path d="M500 556 L760 846" />
        </g>
        <g fill="none" stroke="url(#rvx-gold)" strokeWidth="40" strokeLinejoin="miter">
          <path d="M712 330 L812 230" />
          <path d="M738 216 H826 V304" />
        </g>
      </g>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-lg focus-visible:ring-3 focus-visible:ring-electric/60 focus-visible:outline-none",
        className,
      )}
    >
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-[0.95rem] font-bold tracking-[0.16em] text-white">
          {siteConfig.logoText}
        </span>{" "}
        <span className="mt-1 text-[0.58rem] font-medium tracking-[0.32em] text-steel">
          {siteConfig.logoSubtext}
        </span>
      </span>
      <span className="sr-only"> — home</span>
    </Link>
  );
}
