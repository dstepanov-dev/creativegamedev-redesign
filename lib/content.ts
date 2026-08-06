/**
 * Single source of truth for site content, reconstructed from
 * creativegamedev.com. Keeping copy here keeps the section components
 * presentational and strictly typed.
 */

export type NavLink = { label: string; href: string };

export const NAV_LINKS: readonly NavLink[] = [
  { label: "Services", href: "#services" },
  { label: "Solutions", href: "#solutions" },
  { label: "Technology", href: "#technology" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
] as const;

export const SITE = {
  name: "Creative Game Dev",
  studio: "Creative Game Dev Studio",
  tagline: "We craft exceptional games that captivate players worldwide.",
  heroLead:
    "Full-cycle game development studio delivering innovative 2D and 3D experiences with stunning visuals and seamless gameplay.",
  heroBody:
    "From the first spark of concept to a polished, shipped release — our team turns your gaming vision into reality with deep expertise and relentless passion.",
} as const;

export type Service = {
  title: string;
  description: string;
  accent: "brand" | "violet" | "azure" | "emerald";
};

export const SERVICES: readonly Service[] = [
  {
    title: "Game Development",
    description:
      "End-to-end production of mobile, PC and console titles engineered for performance and polish.",
    accent: "brand",
  },
  {
    title: "Game Art",
    description:
      "Concept art, environments, characters and UI crafted to define a striking, cohesive visual identity.",
    accent: "violet",
  },
  {
    title: "Game Animation",
    description:
      "Fluid 2D and 3D animation, rigging and VFX that bring characters and worlds convincingly to life.",
    accent: "azure",
  },
  {
    title: "Outstaffing",
    description:
      "Embed senior engineers and artists directly into your pipeline to scale capacity on demand.",
    accent: "emerald",
  },
] as const;

export type Platform = { title: string; blurb: string; icon: "mobile" | "pc" | "console" };

export const PLATFORMS: readonly Platform[] = [
  {
    title: "Mobile Game Development",
    blurb: "iOS and Android titles tuned for touch, retention and live-ops monetization.",
    icon: "mobile",
  },
  {
    title: "PC Game Development",
    blurb: "High-fidelity desktop experiences built for Steam and storefront distribution.",
    icon: "pc",
  },
  {
    title: "Console Game Development",
    blurb: "Optimized, certification-ready builds for PlayStation, Xbox and Switch.",
    icon: "console",
  },
] as const;

export type Tech = { name: string; role: string };

export const TECH_STACK: readonly Tech[] = [
  { name: "Unity", role: "Real-time 2D & 3D engine" },
  { name: "Unreal Engine", role: "AAA-grade rendering" },
  { name: "C#", role: "Gameplay systems" },
  { name: "C++", role: "Engine & performance" },
  { name: "Blender", role: "3D modeling & rigging" },
  { name: "Photoshop", role: "2D art & textures" },
  { name: "Spine", role: "Skeletal animation" },
  { name: "Git", role: "Version control & CI" },
] as const;

export type Phase = { step: string; title: string; description: string };

export const PHASES: readonly Phase[] = [
  {
    step: "01",
    title: "Game Design & Prototyping",
    description:
      "We pressure-test the core loop early, turning concepts into playable prototypes that prove the fun.",
  },
  {
    step: "02",
    title: "Art & Asset Production",
    description:
      "Style frames, characters and environments are produced to a consistent, production-ready bar.",
  },
  {
    step: "03",
    title: "Game Development",
    description:
      "Systems, gameplay and integrations are engineered with clean architecture and milestone reviews.",
  },
  {
    step: "04",
    title: "QA Testing & Deployment",
    description:
      "Rigorous QA, optimization and certification get your title shipped and store-ready with confidence.",
  },
] as const;

export type Project = {
  title: string;
  genre: string;
  platform: string;
  accent: "brand" | "violet" | "azure" | "emerald" | "rose";
  /** Real cover art sourced from creativegamedev.com (served from /public). */
  image: string;
};

export const PROJECTS: readonly Project[] = [
  {
    title: "Legion Tactics",
    genre: "Strategy",
    platform: "PC · Mobile",
    accent: "emerald",
    image: "/img/features/1.webp",
  },
  {
    title: "Arena Vanguard",
    genre: "Action RPG",
    platform: "PC · Console",
    accent: "brand",
    image: "/img/features/3.webp",
  },
  {
    title: "Realm Siege",
    genre: "Real-Time Strategy",
    platform: "Mobile",
    accent: "violet",
    image: "/img/features/4.webp",
  },
  {
    title: "Frontline Clash",
    genre: "Battle Strategy",
    platform: "Mobile",
    accent: "rose",
    image: "/img/features/2.webp",
  },
  {
    title: "Pocket Quest",
    genre: "Mobile Arcade",
    platform: "iOS · Android",
    accent: "azure",
    image: "/img/recent-game/1.jpg",
  },
  {
    title: "Console Legends",
    genre: "Cross-Platform",
    platform: "PS · Xbox · Switch",
    accent: "brand",
    image: "/img/recent-game/3.png",
  },
] as const;

export type Engine = { name: string; blurb: string; image: string };

/** Engine showcase using the real editor screenshots from the source site. */
export const ENGINES: readonly Engine[] = [
  {
    name: "Unity",
    blurb: "Rapid, cross-platform 2D & 3D development for mobile, PC and console.",
    image: "/img/tournament/1.jpg",
  },
  {
    name: "Unreal Engine",
    blurb: "AAA-grade rendering and cinematic worlds for high-fidelity titles.",
    image: "/img/tournament/2.jpg",
  },
] as const;

export const STATS: readonly { value: string; label: string }[] = [
  { value: "120+", label: "Titles shipped" },
  { value: "9", label: "Years of craft" },
  { value: "45", label: "Creative specialists" },
  { value: "100%", label: "Full-cycle delivery" },
] as const;

export type SocialId = "x" | "discord" | "linkedin" | "youtube";
export type SocialLink = { id: SocialId; label: string; href: string };

/**
 * Studio social profiles shown in the footer.
 *
 * Only entries with a non-empty `href` are rendered — dead `#` links are worse
 * than no icon at all. Paste the studio's real profile URL next to a network to
 * switch its icon on.
 */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  { id: "x", label: "X (Twitter)", href: "" },
  { id: "discord", label: "Discord", href: "" },
  { id: "linkedin", label: "LinkedIn", href: "" },
  { id: "youtube", label: "YouTube", href: "" },
] as const;

export const CONTACT = {
  email: "hello@creativegamedev.com",
  phone: "+53 345 7953 32453",
  address: "1481 Creekside Lane, Avila Beach, CA 93114",
} as const;
