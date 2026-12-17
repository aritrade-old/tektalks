/**
 * Coded illustrations for the portfolio's concept projects. Every brand here
 * is fictional. Sizes use container-query units (cqw) so each visual scales
 * like an image inside its 16:10 frame.
 */
import {
  Bookmark,
  Bot,
  Brain,
  Check,
  Clock,
  Database,
  Filter,
  GitBranch,
  Globe,
  Heart,
  Mail,
  MessageCircle,
  MoreHorizontal,
  Play,
  Search,
  Send,
  ShieldCheck,
  Hash as Slack,
  Sparkles,
  Webhook,
  Zap,
} from "lucide-react";

import { ConceptSite, siteUrls, type SiteKey } from "@/components/portfolio/ConceptSites";
import { ScaledPage } from "@/components/portfolio/Devices";
import { cn } from "@/lib/utils";

export type VisualKey =
  | "site-clinic"
  | "site-saas"
  | "site-commerce"
  | "site-aurelia"
  | "site-events"
  | "site-restaurant"
  | "site-hotel"
  | "site-bakery"
  | "site-proposal"
  | "site-anniversary"
  | "site-wedding"
  | "site-openwhen"
  | "flow-leads"
  | "flow-content"
  | "flow-support"
  | "edit-reel"
  | "edit-podcast"
  | "social-carousel"
  | "social-calendar"
  | "seo-audit"
  | "seo-topical";

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("@container relative aspect-[16/10] w-full overflow-hidden rounded-2xl", className)}>
      {children}
    </div>
  );
}

/* ───────────── Websites: a real page in a browser window, scrolls on hover ───────────── */

function SiteWindow({ site }: { site: SiteKey }) {
  return (
    <Frame className="bg-[#e9ebef]">
      <div className="flex h-[7%] items-center gap-[1cqw] bg-[#f3f4f6] px-[1.6cqw]">
        <span className="flex gap-[0.6cqw]">
          <span className="size-[1cqw] rounded-full bg-[#ff5f57]" />
          <span className="size-[1cqw] rounded-full bg-[#febc2e]" />
          <span className="size-[1cqw] rounded-full bg-[#28c840]" />
        </span>
        <span className="mx-auto rounded-[0.6cqw] bg-white px-[3cqw] py-[0.35cqw] text-[1.15cqw] text-black/45 shadow-sm">{siteUrls[site]}</span>
      </div>
      <div className="h-[93%]">
        <ScaledPage width={1280} scroll="hover" duration={16}>
          <ConceptSite site={site} />
        </ScaledPage>
      </div>
    </Frame>
  );
}

/* ───────────── Automation: n8n-style workflow canvas ───────────── */

type NodeKind = "trigger" | "node" | "agent" | "sub";
type FlowNode = { id: string; x: number; y: number; label: string; sub?: string; icon: React.ElementType; color: string; kind: NodeKind };
type Flow = { name: string; tags: string[]; nodes: FlowNode[]; edges: [string, string, string?][]; result: string };

const SIZE = { trigger: 7, node: 7, agent: 15, sub: 4.4 };

function nodeBox(n: FlowNode) {
  const w = SIZE[n.kind];
  const h = n.kind === "agent" ? 7 : w;
  return { w, h, cx: n.x + w / 2, cy: n.y + h / 2 };
}

function FlowCanvas({ flow }: { flow: Flow }) {
  const byId = Object.fromEntries(flow.nodes.map((n) => [n.id, n]));
  const mainNodes = flow.nodes.filter((n) => n.kind !== "sub");
  return (
    <Frame className="bg-[#1d1e22]">
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "radial-gradient(rgb(255 255 255 / 0.12) 0.12cqw, transparent 0.12cqw)", backgroundSize: "1.8cqw 1.8cqw" }}
      />
      <div className="absolute inset-x-0 top-0 flex h-[9%] items-center justify-between border-b border-white/8 bg-[#26272c] px-[2cqw]">
        <div className="flex items-center gap-[1cqw] text-[1.25cqw] text-white/85">
          <span className="text-white/40">Personal /</span> {flow.name}
          {flow.tags.map((t) => (
            <span key={t} className="rounded-[0.4cqw] border border-white/12 px-[0.7cqw] py-[0.15cqw] text-[0.95cqw] text-white/55">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-[1.4cqw] text-[1.05cqw] text-white/60">
          <span className="rounded-[0.5cqw] bg-white/10 px-[1cqw] py-[0.3cqw] text-white">Editor</span>
          <span>Executions</span>
          <span className="flex items-center gap-[0.6cqw] text-white/80">
            Active
            <span className="relative h-[1.5cqw] w-[2.8cqw] rounded-full bg-[#ff6d5a]">
              <span className="absolute top-[0.2cqw] right-[0.2cqw] size-[1.1cqw] rounded-full bg-white" />
            </span>
          </span>
        </div>
      </div>
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 62.5" aria-hidden="true">
        <defs>
          <marker id="flow-arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto">
            <path d="M0 0 L6 3 L0 6Z" fill="#8b8d97" />
          </marker>
        </defs>
        {flow.edges.map(([a, b]) => {
          const from = byId[a];
          const to = byId[b];
          const fa = nodeBox(from);
          const tb = nodeBox(to);
          if (to.kind === "sub") {
            return (
              <path
                key={`${a}-${b}`}
                d={`M ${tb.cx} ${from.y + fa.h} L ${tb.cx} ${to.y}`}
                stroke="#8b8d97"
                strokeWidth="0.25"
                strokeDasharray="0.7 0.6"
                fill="none"
              />
            );
          }
          const x1 = from.x + fa.w;
          const y1 = fa.cy;
          const x2 = to.x;
          const y2 = tb.cy;
          const mid = (x1 + x2) / 2;
          const d = `M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2 - 0.6} ${y2}`;
          return (
            <g key={`${a}-${b}`}>
              <path d={d} stroke="#6b6d77" strokeWidth="0.3" fill="none" markerEnd="url(#flow-arrow)" />
              <path d={d} stroke="#ff9e8f" strokeWidth="0.45" fill="none" strokeDasharray="1 14" className="animate-flow-dash" strokeLinecap="round" />
            </g>
          );
        })}
      </svg>
      {flow.edges
        .filter(([, , label]) => label)
        .map(([a, b, label]) => {
          const fa = nodeBox(byId[a]);
          const tb = nodeBox(byId[b]);
          return (
            <span
              key={`l-${a}-${b}`}
              className="absolute -translate-x-1/2 -translate-y-full text-[0.85cqw] whitespace-nowrap text-white/45"
              style={{ left: `${(byId[a].x + fa.w + byId[b].x) / 2}cqw`, top: `${(fa.cy + tb.cy) / 2 - 0.4}cqw` }}
            >
              {label}
            </span>
          );
        })}
      {flow.nodes.map((n) => {
        const { w, h } = nodeBox(n);
        const IconComponent = n.icon;
        const order = mainNodes.indexOf(n);
        if (n.kind === "sub") {
          return (
            <div key={n.id} className="absolute flex flex-col items-center" style={{ left: `${n.x}cqw`, top: `${n.y}cqw`, width: `${w}cqw` }}>
              <span className="flex size-[4.4cqw] items-center justify-center rounded-full border border-white/20 bg-[#2d2e34]">
                <IconComponent className="size-[2cqw]" style={{ color: n.color }} />
              </span>
              <span className="mt-[0.5cqw] text-center text-[0.9cqw] leading-tight whitespace-nowrap text-white/60">{n.label}</span>
            </div>
          );
        }
        return (
          <div key={n.id} className="absolute" style={{ left: `${n.x}cqw`, top: `${n.y}cqw`, width: `${w}cqw` }}>
            <div
              className={cn(
                "relative flex items-center justify-center border-[0.15cqw] border-white/20 bg-[#2d2e34] shadow-[0_0.6cqw_1.5cqw_rgb(0_0_0/0.35)]",
                n.kind === "trigger" ? "rounded-l-[3cqw] rounded-r-[1cqw]" : "rounded-[1cqw]",
                n.kind === "agent" && "justify-start gap-[1cqw] px-[1.2cqw]",
              )}
              style={{ height: `${h}cqw` }}
            >
              <IconComponent className="size-[3cqw] shrink-0" style={{ color: n.color }} />
              {n.kind === "agent" ? (
                <span className="min-w-0 text-[1.15cqw] leading-tight text-white">
                  {n.label}
                  <span className="block text-[0.9cqw] text-white/50">{n.sub}</span>
                </span>
              ) : null}
              {n.kind === "trigger" ? <Zap className="absolute -left-[1.2cqw] size-[1.6cqw] fill-[#ff6d5a] text-[#ff6d5a]" /> : null}
              <span
                className="absolute -top-[0.9cqw] -right-[0.9cqw] flex size-[1.9cqw] items-center justify-center rounded-full bg-emerald-500 text-white"
                style={{ animation: "node-done 7s ease-in-out infinite", animationDelay: `${order * 0.45}s`, opacity: 0 }}
              >
                <Check className="size-[1.2cqw]" strokeWidth={3} />
              </span>
            </div>
            {n.kind !== "agent" ? (
              <div className="mt-[0.6cqw] text-center">
                <p className="text-[1.05cqw] leading-tight whitespace-nowrap text-white/90">{n.label}</p>
                {n.sub ? <p className="text-[0.85cqw] whitespace-nowrap text-white/45">{n.sub}</p> : null}
              </div>
            ) : null}
          </div>
        );
      })}
      <div className="absolute inset-x-0 bottom-0 flex h-[10%] items-center justify-between px-[2cqw]">
        <span className="flex items-center gap-[0.8cqw] rounded-[0.7cqw] bg-[#ff6d5a] px-[1.6cqw] py-[0.7cqw] text-[1.15cqw] font-medium text-white">
          <Play className="size-[1.3cqw] fill-white" /> Test workflow
        </span>
        <span className="flex items-center gap-[0.8cqw] rounded-[0.7cqw] bg-white/8 px-[1.4cqw] py-[0.6cqw] text-[1.05cqw] text-emerald-300">
          <Check className="size-[1.3cqw]" /> {flow.result}
        </span>
      </div>
    </Frame>
  );
}

const flows: Record<"flow-leads" | "flow-content" | "flow-support", Flow> = {
  "flow-leads": {
    name: "Inbound lead → booked meeting",
    tags: ["sales", "AI"],
    result: "Succeeded in 1.8s",
    nodes: [
      { id: "t", x: 3, y: 24, label: "New lead", sub: "Webhook", icon: Webhook, color: "#ff6d5a", kind: "trigger" },
      { id: "e", x: 16, y: 24, label: "Enrich company", sub: "HTTP request", icon: Globe, color: "#60a5fa", kind: "node" },
      { id: "a", x: 29, y: 24, label: "AI Agent", sub: "Qualify + write reply", icon: Bot, color: "#c4b5fd", kind: "agent" },
      { id: "m1", x: 29.5, y: 40, label: "Claude", icon: Sparkles, color: "#f0a07a", kind: "sub" },
      { id: "m2", x: 34.8, y: 40, label: "Memory", icon: Database, color: "#94a3b8", kind: "sub" },
      { id: "m3", x: 40, y: 40, label: "HubSpot", icon: Brain, color: "#fb923c", kind: "sub" },
      { id: "i", x: 52, y: 24, label: "Score ≥ 70?", sub: "If", icon: GitBranch, color: "#34d399", kind: "node" },
      { id: "g", x: 66, y: 14, label: "Send reply", sub: "Gmail", icon: Mail, color: "#f87171", kind: "node" },
      { id: "w", x: 80, y: 14, label: "Alert sales", sub: "WhatsApp", icon: MessageCircle, color: "#4ade80", kind: "node" },
      { id: "n", x: 66, y: 34, label: "Add to nurture", sub: "Email sequence", icon: Clock, color: "#fbbf24", kind: "node" },
    ],
    edges: [
      ["t", "e", "1 item"],
      ["e", "a", "1 item"],
      ["a", "m1"],
      ["a", "m2"],
      ["a", "m3"],
      ["a", "i"],
      ["i", "g", "true"],
      ["g", "w"],
      ["i", "n", "false"],
    ],
  },
  "flow-content": {
    name: "Multi-agent content engine",
    tags: ["marketing", "AI"],
    result: "Succeeded in 41s · 12 drafts",
    nodes: [
      { id: "t", x: 2, y: 24, label: "Every Monday", sub: "Schedule", icon: Clock, color: "#ff6d5a", kind: "trigger" },
      { id: "b", x: 13, y: 24, label: "Topic brief", sub: "Notion", icon: Database, color: "#e5e7eb", kind: "node" },
      { id: "r", x: 24, y: 24, label: "Research Agent", sub: "Sources + facts", icon: Search, color: "#93c5fd", kind: "agent" },
      { id: "r1", x: 25, y: 40, label: "Claude", icon: Sparkles, color: "#f0a07a", kind: "sub" },
      { id: "r2", x: 31, y: 40, label: "Web search", icon: Globe, color: "#60a5fa", kind: "sub" },
      { id: "w", x: 44, y: 24, label: "Writer Agent", sub: "Posts, blog, email", icon: Bot, color: "#c4b5fd", kind: "agent" },
      { id: "w1", x: 45, y: 40, label: "Claude", icon: Sparkles, color: "#f0a07a", kind: "sub" },
      { id: "w2", x: 51, y: 40, label: "Brand voice", icon: ShieldCheck, color: "#a3e635", kind: "sub" },
      { id: "s", x: 65, y: 24, label: "Approve", sub: "Slack", icon: Slack, color: "#e879f9", kind: "node" },
      { id: "p", x: 78, y: 24, label: "Publish", sub: "LinkedIn · IG · Blog", icon: Send, color: "#38bdf8", kind: "node" },
    ],
    edges: [
      ["t", "b"],
      ["b", "r", "5 topics"],
      ["r", "r1"],
      ["r", "r2"],
      ["r", "w"],
      ["w", "w1"],
      ["w", "w2"],
      ["w", "s", "12 drafts"],
      ["s", "p", "approved"],
    ],
  },
  "flow-support": {
    name: "AI support triage",
    tags: ["support", "AI"],
    result: "Succeeded in 3.2s",
    nodes: [
      { id: "t", x: 3, y: 24, label: "New ticket", sub: "Email + chat", icon: Mail, color: "#ff6d5a", kind: "trigger" },
      { id: "a", x: 16, y: 24, label: "Router Agent", sub: "Intent + urgency", icon: Bot, color: "#c4b5fd", kind: "agent" },
      { id: "a1", x: 17, y: 40, label: "Claude", icon: Sparkles, color: "#f0a07a", kind: "sub" },
      { id: "a2", x: 23, y: 40, label: "Help docs", icon: Database, color: "#94a3b8", kind: "sub" },
      { id: "s", x: 38, y: 24, label: "Route", sub: "Switch", icon: Filter, color: "#34d399", kind: "node" },
      { id: "x", x: 54, y: 11, label: "Answer + close", sub: "Gorgias", icon: Check, color: "#4ade80", kind: "node" },
      { id: "y", x: 54, y: 26, label: "Refund rules", sub: "Code", icon: ShieldCheck, color: "#fbbf24", kind: "node" },
      { id: "z", x: 54, y: 41, label: "Escalate", sub: "Slack", icon: Slack, color: "#e879f9", kind: "node" },
      { id: "l", x: 72, y: 26, label: "Log to CRM", sub: "HubSpot", icon: Brain, color: "#fb923c", kind: "node" },
    ],
    edges: [
      ["t", "a"],
      ["a", "a1"],
      ["a", "a2"],
      ["a", "s"],
      ["s", "x", "FAQ"],
      ["s", "y", "refund"],
      ["s", "z", "urgent"],
      ["x", "l"],
      ["y", "l"],
    ],
  },
};

/* ───────────── Video editing: Premiere-style editor ───────────── */

function Person({ className, tone = "#0f172a" }: { className?: string; tone?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="36" r="17" fill={tone} />
      <path d="M14 100 C14 70 30 58 50 58 S86 70 86 100Z" fill={tone} />
      <path d="M33 30 a17 17 0 0 1 34 0" stroke="#fbbf24" strokeOpacity="0.55" strokeWidth="2" fill="none" />
    </svg>
  );
}

function Captions({ words, className }: { words: string[]; className?: string }) {
  return (
    <span className={cn("inline-flex flex-wrap justify-center font-extrabold tracking-tight uppercase", className)}>
      {words.map((word, i) => (
        <span key={i} className="mx-[0.2em] inline-block" style={{ animation: "word-pop 3.6s ease-in-out infinite", animationDelay: `${i * 0.45}s` }}>
          {word}
        </span>
      ))}
    </span>
  );
}

function Editor({ variant }: { variant: "reel" | "podcast" }) {
  const reel = variant === "reel";
  const words = reel ? ["This", "one", "change", "doubled", "our", "bookings"] : ["Referrals", "beat", "every", "ad", "we", "ran"];
  const scene = reel ? "from-[#3b1d4a] via-[#1e1b3a] to-[#0b1020]" : "from-[#1f3a3a] via-[#122426] to-[#0a1314]";
  const v1 = reel ? [9, 7, 12, 6, 10, 8, 11, 9, 7, 13] : [22, 18, 26, 20, 14];
  return (
    <Frame className="bg-[#161616] text-white">
      <div className="flex h-[6%] items-center gap-[2cqw] border-b border-white/5 bg-[#1f1f1f] px-[1.6cqw] text-[1cqw] text-white/50">
        {["Import", "Edit", "Color", "Effects", "Audio", "Captions", "Export"].map((t) => (
          <span key={t} className={t === "Edit" ? "text-[#3b9cff]" : ""}>
            {t}
          </span>
        ))}
        <span className="ml-auto">{reel ? "vela_founder_reel_v3" : "scale_room_ep42_clips"}</span>
      </div>
      <div className="grid h-[54%] grid-cols-[18%_1fr_19%] gap-[0.6cqw] p-[0.6cqw]">
        <div className="grid grid-cols-2 content-start gap-[0.5cqw] rounded-[0.5cqw] bg-[#1f1f1f] p-[0.6cqw]">
          {["from-amber-700 to-rose-900", "from-sky-700 to-indigo-900", "from-emerald-700 to-teal-900", "from-fuchsia-700 to-purple-900", "from-orange-600 to-red-900", "from-slate-500 to-slate-800"].map((g, i) => (
            <div key={g} className={cn("relative aspect-video rounded-[0.3cqw] bg-gradient-to-br", g)}>
              <span className="absolute right-[0.3cqw] bottom-[0.2cqw] text-[0.75cqw] text-white/80">0{i + 1}:1{i}</span>
            </div>
          ))}
        </div>
        <div className="relative flex flex-col rounded-[0.5cqw] bg-black">
          <div className={cn("relative m-auto aspect-video w-[96%] overflow-hidden bg-gradient-to-br", scene)}>
            <div className="absolute top-[10%] left-[18%] size-[30%] rounded-full bg-[#f59e0b]/25 blur-[2cqw]" />
            {reel ? (
              <Person className="absolute bottom-0 left-1/2 w-[42%] -translate-x-1/2" tone="#0a0a14" />
            ) : (
              <>
                <Person className="absolute bottom-0 left-[12%] w-[32%]" tone="#071012" />
                <Person className="absolute right-[12%] bottom-0 w-[32%]" tone="#071012" />
                <span className="absolute bottom-[30%] left-[38%] h-[22%] w-[1.2%] rounded-full bg-zinc-400" />
                <span className="absolute right-[38%] bottom-[30%] h-[22%] w-[1.2%] rounded-full bg-zinc-400" />
              </>
            )}
            <div className="absolute inset-x-0 bottom-[12%] px-[4%] text-center">
              <Captions words={words} className="text-[2cqw] text-white [text-shadow:0_0.3cqw_0_rgb(0_0_0/0.8)]" />
            </div>
            <span className="absolute top-[5%] left-[4%] rounded-[0.3cqw] bg-red-600 px-[0.6cqw] text-[0.85cqw] font-semibold">● 4K</span>
          </div>
          <div className="flex items-center justify-between px-[1cqw] pb-[0.5cqw] text-[0.9cqw] text-[#3b9cff] tabular-nums">
            <span>00:00:12:08</span>
            <span className="text-white/50">Fit · Full</span>
            <span className="text-white/50">{reel ? "00:00:58:00" : "00:06:00:00"}</span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-[0.5cqw] bg-[#1f1f1f] p-[0.6cqw]">
          <div className={cn("relative aspect-[9/16] h-[86%] overflow-hidden rounded-[0.8cqw] bg-gradient-to-b", scene)}>
            <Person className="absolute bottom-0 left-1/2 w-[90%] -translate-x-1/2" tone="#0a0a14" />
            <div className="absolute inset-x-0 top-[44%] px-[6%] text-center">
              <Captions words={words.slice(0, 3)} className="text-[1.5cqw] text-white [text-shadow:0_0.25cqw_0_rgb(0_0_0/0.9)]" />
            </div>
            <div className="absolute right-[6%] bottom-[18%] flex flex-col gap-[0.8cqw] text-white/90">
              <Heart className="size-[1.6cqw]" />
              <MessageCircle className="size-[1.6cqw]" />
              <Send className="size-[1.6cqw]" />
            </div>
          </div>
          <span className="mt-[0.4cqw] text-[0.85cqw] text-white/50">9:16 · Reels / Shorts</span>
        </div>
      </div>
      <div className="relative mx-[0.6cqw] h-[38%] rounded-[0.5cqw] bg-[#1f1f1f] pt-[2.2cqw] pl-[4cqw]">
        <div className="absolute top-[0.5cqw] right-[1cqw] left-[4cqw] flex justify-between text-[0.75cqw] text-white/35 tabular-nums">
          {["00:00", "00:10", "00:20", "00:30", "00:40", "00:50"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        {[
          ["V2", "h-[2.6cqw]"],
          ["V1", "h-[3.4cqw]"],
          ["A1", "h-[2.6cqw]"],
          ["A2", "h-[2cqw]"],
          ["CC", "h-[1.8cqw]"],
        ].map(([label, height], row) => (
          <div key={label} className={cn("relative mb-[0.35cqw] flex gap-[0.25cqw] pr-[1cqw]", height)}>
            <span className="absolute top-1/2 -left-[3.2cqw] -translate-y-1/2 rounded-[0.3cqw] bg-white/8 px-[0.5cqw] text-[0.8cqw] text-white/60">{label}</span>
            {row === 0
              ? [6, 14, 8, 20, 9, 12].map((w, i) => (
                  <span key={i} style={{ width: `${w}%`, marginLeft: i % 2 ? "2%" : 0 }} className={cn("rounded-[0.3cqw]", i % 2 ? "bg-gradient-to-r from-fuchsia-500 to-fuchsia-700" : "opacity-0")} />
                ))
              : null}
            {row === 1
              ? v1.map((w, i) => (
                  <span
                    key={i}
                    style={{
                      width: `${w}%`,
                      backgroundImage: "linear-gradient(90deg, rgb(0 0 0 / 0.35) 0 1px, transparent 1px), linear-gradient(135deg, #2563eb, #1e3a8a)",
                      backgroundSize: "2.4cqw 100%, 100% 100%",
                    }}
                    className="rounded-[0.3cqw] border border-[#60a5fa]/50"
                  />
                ))
              : null}
            {row === 2 ? (
              <span className="flex w-full items-center gap-[0.12cqw] rounded-[0.3cqw] border border-emerald-400/40 bg-emerald-700/40 px-[0.3cqw]">
                {Array.from({ length: 90 }).map((_, i) => (
                  <span key={i} className="flex-1 rounded-full bg-emerald-300/80" style={{ height: `${Math.round(20 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.31)) * 75)}%` }} />
                ))}
              </span>
            ) : null}
            {row === 3 ? <span className="w-full rounded-[0.3cqw] border border-teal-300/40 bg-teal-600/40 px-[0.6cqw] text-[0.75cqw] leading-[2cqw] text-teal-100">♪ upbeat_lofi_master.wav</span> : null}
            {row === 4
              ? words.concat(words).map((w, i) => (
                  <span key={i} className="flex-1 truncate rounded-[0.3cqw] bg-yellow-400/85 px-[0.3cqw] text-[0.7cqw] leading-[1.8cqw] font-semibold text-black">
                    {w}
                  </span>
                ))
              : null}
          </div>
        ))}
        <span className="animate-playhead absolute top-[1.6cqw] bottom-[0.4cqw] w-[0.18cqw] bg-[#3b9cff]">
          <span className="absolute -top-[0.4cqw] -left-[0.55cqw] size-[1.3cqw] rounded-b-full bg-[#3b9cff]" />
        </span>
      </div>
    </Frame>
  );
}

/* ───────────── Social: Instagram post + profile ───────────── */

const tiles = [
  { bg: "bg-[#ff6b4a]", t: "5 signs your site loses leads" },
  { bg: "bg-[#1d1b4b]", t: "How we plan a rebrand" },
  { bg: "bg-[#f5e6c8]", t: "Before / after", dark: true },
  { bg: "bg-gradient-to-br from-[#7c3aed] to-[#db2777]", t: "▶ Reel: our process" },
  { bg: "bg-[#0f766e]", t: "Free website checklist" },
  { bg: "bg-[#111827]", t: "Design is a sales tool" },
  { bg: "bg-[#fde047]", t: "Myth: SEO is dead", dark: true },
  { bg: "bg-[#1e40af]", t: "Behind the scenes" },
  { bg: "bg-[#fb7185]", t: "3 tools we use daily" },
];

function SocialInstagram() {
  return (
    <Frame className="bg-gradient-to-br from-[#fdf2f8] via-[#fff7ed] to-[#eef2ff]">
      <div className="flex h-full items-center justify-center gap-[3cqw] px-[3cqw]">
        <div className="w-[36%] overflow-hidden rounded-[1.6cqw] bg-white shadow-[0_2cqw_5cqw_-2cqw_rgb(0_0_0/0.35)]">
          <div className="flex items-center gap-[0.8cqw] px-[1.2cqw] py-[1cqw]">
            <span className="rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-violet-600 p-[0.25cqw]">
              <span className="block size-[2.6cqw] rounded-full border-[0.25cqw] border-white bg-[#1d1b4b]" />
            </span>
            <span className="flex-1 text-[1.1cqw] font-semibold text-black">northlane.studio</span>
            <MoreHorizontal className="size-[1.6cqw] text-black/60" />
          </div>
          <div className="relative flex aspect-[4/5] flex-col justify-between bg-[#ff6b4a] p-[2cqw] text-white">
            <span className="self-end rounded-full bg-black/40 px-[0.8cqw] text-[0.9cqw]">1/5</span>
            <p className="text-[3cqw] leading-[1.02] font-black tracking-tight">5 signs your website is losing you leads</p>
            <p className="text-[1cqw] text-white/80">Swipe →</p>
          </div>
          <div className="flex items-center gap-[1.2cqw] px-[1.2cqw] pt-[1cqw] text-black">
            <Heart className="size-[1.8cqw] fill-red-500 text-red-500" />
            <MessageCircle className="size-[1.8cqw]" />
            <Send className="size-[1.8cqw]" />
            <span className="mx-auto flex gap-[0.3cqw]">
              {[0, 1, 2, 3, 4].map((d) => (
                <span key={d} className={cn("size-[0.6cqw] rounded-full", d === 0 ? "bg-[#3b82f6]" : "bg-black/20")} />
              ))}
            </span>
            <Bookmark className="size-[1.8cqw]" />
          </div>
          <p className="px-[1.2cqw] pt-[0.6cqw] text-[1.05cqw] font-semibold text-black">2,184 likes</p>
          <p className="px-[1.2cqw] pb-[1.2cqw] text-[1cqw] text-black/70">
            <span className="font-semibold text-black">northlane.studio</span> Number 3 surprises everyone. Save this for your next redesign.
          </p>
        </div>
        <div className="w-[44%] rounded-[1.6cqw] bg-white p-[1.6cqw] shadow-[0_2cqw_5cqw_-2cqw_rgb(0_0_0/0.25)]">
          <div className="flex items-center gap-[2cqw]">
            <span className="rounded-full bg-gradient-to-tr from-amber-400 via-pink-500 to-violet-600 p-[0.3cqw]">
              <span className="flex size-[6cqw] items-center justify-center rounded-full border-[0.35cqw] border-white bg-[#1d1b4b] text-[2cqw] font-bold text-white">N</span>
            </span>
            <div className="grid flex-1 grid-cols-3 text-center text-black">
              {[
                ["248", "posts"],
                ["18.2K", "followers"],
                ["312", "following"],
              ].map(([v, l]) => (
                <span key={l}>
                  <span className="block text-[1.5cqw] font-semibold">{v}</span>
                  <span className="text-[0.95cqw] text-black/60">{l}</span>
                </span>
              ))}
            </div>
          </div>
          <p className="mt-[1cqw] text-[1.1cqw] font-semibold text-black">Northlane Studio</p>
          <p className="text-[1cqw] text-black/65">Brand &amp; web design for growing businesses ✦ Free audit ↓</p>
          <div className="mt-[1.2cqw] grid grid-cols-3 gap-[0.3cqw]">
            {tiles.map((tile) => (
              <div key={tile.t} className={cn("flex aspect-square items-end p-[0.6cqw]", tile.bg)}>
                <span className={cn("text-[0.95cqw] leading-tight font-bold", tile.dark ? "text-black" : "text-white")}>{tile.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function SocialCalendar() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const posts: Record<number, { c: string; t: string; k: string }> = {
    0: { c: "bg-sky-500", t: "Founder story", k: "LinkedIn" },
    2: { c: "bg-pink-500", t: "5-slide carousel", k: "Instagram" },
    3: { c: "bg-red-500", t: "60s explainer", k: "YouTube" },
    4: { c: "bg-sky-500", t: "Client win", k: "LinkedIn" },
    7: { c: "bg-pink-500", t: "Process reel", k: "Instagram" },
    8: { c: "bg-emerald-500", t: "SEO guide", k: "Blog" },
    10: { c: "bg-sky-500", t: "Poll: pricing", k: "LinkedIn" },
    11: { c: "bg-pink-500", t: "Story Q&A", k: "Instagram" },
    13: { c: "bg-violet-500", t: "Newsletter", k: "Email" },
  };
  return (
    <Frame className="bg-white">
      <div className="flex items-center justify-between border-b border-black/5 px-[3cqw] py-[1.8cqw]">
        <div>
          <p className="text-[1.8cqw] font-semibold text-navy">March content plan</p>
          <p className="text-[1.1cqw] text-slate-ink">Atlas Analytics · 16 posts · 5 channels</p>
        </div>
        <div className="flex gap-[0.8cqw]">
          {[
            ["bg-sky-500", "LinkedIn"],
            ["bg-pink-500", "Instagram"],
            ["bg-red-500", "YouTube"],
            ["bg-emerald-500", "Blog"],
          ].map(([c, l]) => (
            <span key={l} className="flex items-center gap-[0.4cqw] text-[1cqw] text-slate-ink">
              <span className={cn("size-[0.9cqw] rounded-full", c)} />
              {l}
            </span>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-7 gap-[0.8cqw] px-[3cqw] pt-[1.6cqw]">
        {days.map((d) => (
          <p key={d} className="text-center text-[1.1cqw] font-medium text-slate-ink">
            {d}
          </p>
        ))}
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="h-[13.5cqw] rounded-[1cqw] border border-black/5 bg-mist/70 p-[0.7cqw]">
            <span className="text-[1cqw] text-slate-ink">{i + 3}</span>
            {posts[i] ? (
              <div className="mt-[0.5cqw] overflow-hidden rounded-[0.7cqw] bg-white shadow-[0_0.4cqw_1cqw_-0.4cqw_rgb(0_0_0/0.25)]">
                <div className={cn("h-[4.4cqw]", posts[i].c)} />
                <div className="p-[0.6cqw]">
                  <span className="block text-[0.85cqw] text-slate-ink">{posts[i].k}</span>
                  <span className="block text-[0.95cqw] leading-tight font-medium text-navy">{posts[i].t}</span>
                  <span className="mt-[0.3cqw] inline-block rounded-full bg-emerald-50 px-[0.5cqw] text-[0.75cqw] text-emerald-700">Scheduled</span>
                </div>
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ───────────── SEO: Search Console-style dashboard + SERP ───────────── */

function SeoDashboard() {
  const kpis = [
    { label: "Total clicks", value: "18.4K", c: "bg-[#4285f4]" },
    { label: "Total impressions", value: "612K", c: "bg-[#5e35b1]" },
    { label: "Average CTR", value: "3.0%", c: "bg-[#00897b]" },
    { label: "Average position", value: "8.2", c: "bg-[#e8710a]" },
  ];
  return (
    <Frame className="bg-[#f8f9fa]">
      <div className="flex items-center justify-between border-b border-black/5 bg-white px-[2.4cqw] py-[1.4cqw]">
        <p className="text-[1.6cqw] text-[#202124]">Performance on Search results</p>
        <span className="rounded-full bg-[#e8f0fe] px-[1.2cqw] py-[0.3cqw] text-[1cqw] text-[#1967d2]">12-month projection · concept</span>
      </div>
      <div className="grid grid-cols-[1.45fr_1fr] gap-[1.6cqw] p-[1.6cqw]">
        <div className="rounded-[0.8cqw] bg-white shadow-sm">
          <div className="grid grid-cols-4">
            {kpis.map((k) => (
              <div key={k.label} className={cn("p-[1.1cqw] text-white", k.c)}>
                <p className="text-[0.95cqw] opacity-90">{k.label}</p>
                <p className="text-[2cqw] font-medium">{k.value}</p>
              </div>
            ))}
          </div>
          <svg viewBox="0 0 300 120" className="w-full p-[1cqw]" aria-hidden="true">
            {[20, 50, 80, 110].map((y) => (
              <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#e8eaed" />
            ))}
            <path d="M0 105 C30 104 50 100 75 96 S120 88 150 78 S200 60 225 48 S270 28 300 16" fill="none" stroke="#5e35b1" strokeWidth="2" />
            <path d="M0 110 C30 108 50 106 75 104 S120 99 150 92 S200 78 225 66 S270 46 300 30" fill="none" stroke="#4285f4" strokeWidth="2.5" />
            <line x1="150" x2="150" y1="10" y2="115" stroke="#9aa0a6" strokeDasharray="3 3" />
            <text x="154" y="18" fontSize="7" fill="#5f6368">
              Launch
            </text>
          </svg>
        </div>
        <div className="space-y-[1cqw]">
          <div className="rounded-[0.8cqw] bg-white p-[1.4cqw] shadow-sm">
            <p className="flex items-center gap-[0.6cqw] text-[1cqw] text-[#202124]">
              <span className="flex size-[1.8cqw] items-center justify-center rounded-full bg-teal-600 text-[0.9cqw] text-white">✦</span>
              BrightSmile Dental
            </p>
            <p className="text-[0.9cqw] text-[#4d5156]">brightsmile.dental › invisalign-austin</p>
            <p className="mt-[0.4cqw] text-[1.45cqw] leading-tight text-[#1a0dab]">Invisalign in Austin, TX | Free Consultation | BrightSmile</p>
            <p className="mt-[0.3cqw] text-[0.95cqw] text-[#4d5156]">
              <span className="text-[#e37400]">★★★★★</span> Rating: 4.9 · 380 reviews · From $3,200
            </p>
            <p className="mt-[0.3cqw] text-[0.95cqw] leading-snug text-[#4d5156]">Clear aligners with same-week appointments and transparent pricing. Book online in 60 seconds…</p>
            <div className="mt-[0.8cqw] grid grid-cols-2 gap-[0.6cqw] text-[1cqw] text-[#1a0dab]">
              {["Pricing", "Book online", "Our team", "Reviews"].map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
          <div className="rounded-[0.8cqw] bg-white p-[1.2cqw] shadow-sm">
            {[
              ["invisalign austin", "1"],
              ["dentist near me", "3"],
              ["teeth whitening austin", "2"],
            ].map(([q, p]) => (
              <p key={q} className="flex items-center justify-between border-b border-black/5 py-[0.4cqw] text-[1cqw] last:border-0">
                <span className="flex items-center gap-[0.5cqw] text-[#202124]">
                  <Search className="size-[1cqw] text-[#9aa0a6]" />
                  {q}
                </span>
                <span className="rounded-full bg-emerald-50 px-[0.6cqw] text-emerald-700">#{p}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

function SeoTopical() {
  const clusters = [
    { x: 50, y: 50, size: 19, label: "Payroll software", hub: true },
    { x: 20, y: 25, size: 12, label: "Payroll for startups" },
    { x: 80, y: 24, size: 12, label: "Payroll vs PEO" },
    { x: 16, y: 72, size: 11, label: "Contractor payments" },
    { x: 84, y: 72, size: 12, label: "Payroll tax by state" },
    { x: 50, y: 87, size: 10, label: "50 state pages" },
    { x: 35, y: 12, size: 7, label: "Guides" },
    { x: 66, y: 11, size: 7, label: "Templates" },
  ];
  return (
    <Frame className="bg-[radial-gradient(circle_at_50%_45%,#18245a,#0b1020_70%)]">
      <p className="absolute top-[2.4cqw] left-[3cqw] text-[1.5cqw] font-medium text-white/85">Topical authority map</p>
      <p className="absolute top-[2.6cqw] right-[3cqw] text-[1.1cqw] text-white/50">142 pages · 38 clusters</p>
      <svg className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {clusters.slice(1).map((c) => (
          <line key={c.label} x1="50" y1="50" x2={c.x} y2={c.y} stroke="rgb(138 166 255 / 0.45)" strokeWidth="0.3" strokeDasharray="1 1" className="animate-flow-dash" />
        ))}
      </svg>
      {clusters.map((c) => (
        <div
          key={c.label}
          className={cn(
            "absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-center leading-tight",
            c.hub
              ? "animate-node-glow bg-gradient-to-br from-electric to-indigo-600 text-white shadow-[0_0_4cqw_rgb(56_103_255/0.6)]"
              : "border border-electric/40 bg-electric/15 text-electric-300 backdrop-blur",
          )}
          style={{ left: `${c.x}%`, top: `${c.y}%`, width: `${c.size}cqw`, height: `${c.size}cqw`, fontSize: `${c.hub ? 1.7 : 1.15}cqw` }}
        >
          <span className="px-[1cqw]">{c.label}</span>
        </div>
      ))}
    </Frame>
  );
}

export function ConceptVisual({ visual }: { visual: VisualKey }) {
  switch (visual) {
    case "site-clinic":
      return <SiteWindow site="brightsmile" />;
    case "site-saas":
      return <SiteWindow site="ledgerly" />;
    case "site-commerce":
      return <SiteWindow site="ember" />;
    case "site-aurelia":
      return <SiteWindow site="aurelia" />;
    case "site-events":
      return <SiteWindow site="velvet" />;
    case "site-restaurant":
      return <SiteWindow site="brava" />;
    case "site-hotel":
      return <SiteWindow site="solenne" />;
    case "site-bakery":
      return <SiteWindow site="hearth" />;
    case "site-proposal":
      return <SiteWindow site="proposal" />;
    case "site-anniversary":
      return <SiteWindow site="anniversary" />;
    case "site-wedding":
      return <SiteWindow site="wedding" />;
    case "site-openwhen":
      return <SiteWindow site="openwhen" />;
    case "flow-leads":
    case "flow-content":
    case "flow-support":
      return <FlowCanvas flow={flows[visual]} />;
    case "edit-reel":
      return <Editor variant="reel" />;
    case "edit-podcast":
      return <Editor variant="podcast" />;
    case "social-carousel":
      return <SocialInstagram />;
    case "social-calendar":
      return <SocialCalendar />;
    case "seo-audit":
      return <SeoDashboard />;
    case "seo-topical":
      return <SeoTopical />;
  }
}
