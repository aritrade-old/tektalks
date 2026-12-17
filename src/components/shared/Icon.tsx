import {
  AppWindow,
  Bot,
  Briefcase,
  Building2,
  CalendarCheck,
  Clapperboard,
  Compass,
  Funnel,
  GraduationCap,
  Handshake,
  Layers,
  Lightbulb,
  MapPin,
  Megaphone,
  Network,
  Phone,
  Repeat,
  Rocket,
  Route,
  Search,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Store,
  Target,
  type LucideProps,
} from "lucide-react";

const icons = {
  target: Target,
  phone: Phone,
  filter: Funnel,
  calendar: CalendarCheck,
  repeat: Repeat,
  compass: Compass,
  shield: ShieldCheck,
  layers: Layers,
  browser: AppWindow,
  lightbulb: Lightbulb,
  server: Server,
  rocket: Rocket,
  briefcase: Briefcase,
  sparkles: Sparkles,
  sliders: SlidersHorizontal,
  handshake: Handshake,
  route: Route,
  network: Network,
  store: Store,
  mapPin: MapPin,
  graduation: GraduationCap,
  building: Building2,
  search: Search,
  bot: Bot,
  megaphone: Megaphone,
  clapperboard: Clapperboard,
} as const;

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Component = icons[name];
  return <Component aria-hidden="true" {...props} />;
}

export function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
