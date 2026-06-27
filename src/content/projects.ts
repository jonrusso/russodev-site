/**
 * Selected Work data — PLACEHOLDERS.
 *
 * Structured stand-in entries so the grid renders at the correct fidelity.
 * Titles/clients/metrics are NOT real engagements — they exist only to size
 * the layout. João swaps in real reels, posters and case copy before launch
 * (BUILD-SOP §8). Media files live in /public; until provided, cards render a
 * tinted poster fallback (no broken images).
 */
export type ProjectTag = "MOTION" | "VFX" | "AI CINEMATIC";

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: string;
  tags: ProjectTag[];
  /** 16:9 poster image in /public (optional in Phase 1). */
  poster?: string;
  /** Looping preview that plays on hover (optional in Phase 1). */
  video?: string;
  href?: string;
};

export const projects: Project[] = [
  {
    slug: "slash-series-c-twin",
    title: "Series C Twin",
    client: "Slash",
    year: "2025",
    tags: ["MOTION", "VFX"],
    href: "#",
  },
  {
    slug: "hockeystack-launch",
    title: "Launch Film",
    client: "HockeyStack",
    year: "2025",
    tags: ["MOTION"],
    href: "#",
  },
  {
    slug: "cohort-ai-teaser",
    title: "Cinematic Teaser",
    client: "Cohort Labs",
    year: "2025",
    tags: ["AI CINEMATIC", "VFX"],
    href: "#",
  },
  {
    slug: "northwind-brand-motion",
    title: "Brand In Motion",
    client: "Northwind",
    year: "2024",
    tags: ["MOTION"],
    href: "#",
  },
  {
    slug: "ledgerline-explainer",
    title: "Fintech Explainer",
    client: "Ledgerline",
    year: "2024",
    tags: ["MOTION", "VFX"],
    href: "#",
  },
  {
    slug: "shown-launch-film",
    title: "Launch Film",
    client: "Shown Media",
    year: "2024",
    tags: ["AI CINEMATIC", "MOTION"],
    href: "#",
  },
];
