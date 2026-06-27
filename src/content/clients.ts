/**
 * Client ticker data — PLACEHOLDERS.
 *
 * These are illustrative entries so the marquee renders with realistic shape.
 * NONE of these metrics are real engagements yet. João replaces this list with
 * the actual social-proof clients + verified metrics before launch
 * (BUILD-SOP §8). Do not present these as real results.
 */
export type Client = {
  name: string;
  metric: string; // result / scale shown after the name (ultra-thin weight)
};

export const clients: Client[] = [
  { name: "Shown Media", metric: "Launch film · 2.4M views" },
  { name: "Slash", metric: "Series C twin · $100M raise" },
  { name: "HockeyStack", metric: "Product launch reel" },
  { name: "Northwind", metric: "Brand system in motion" },
  { name: "Cohort Labs", metric: "AI cinematic teaser" },
  { name: "Ledgerline", metric: "Fintech explainer" },
];
