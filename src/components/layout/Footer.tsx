import Container from "./Container";
import AvailabilityPill from "@/components/primitives/AvailabilityPill";

/**
 * Footer base (BUILD-SOP §1). The full giant FooterWordmark spectacle is
 * Phase 2 (§9); this is a tasteful base so the page has closure for the
 * look-and-feel preview. Translucent lavender field (Teejay --footer-bg).
 */
export default function Footer() {
  const year = 2026;
  return (
    <footer
      className="relative mt-10 overflow-hidden"
      style={{ background: "var(--footer-bg)" }}
    >
      <Container className="py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-5">
            <AvailabilityPill label="2 Spots Left" helper="for Q3 launches" />
            <p className="max-w-sm font-ui text-body text-white/80">
              Motion · VFX · AI Cinematic for product &amp; SaaS launches.
              Anti-hype, technical, no AI slop.
            </p>
          </div>

          <nav className="flex flex-col gap-2 sm:text-right">
            <a
              href="#work"
              className="font-ui text-body uppercase tracking-wide text-white/70 transition-colors hover:text-accent"
            >
              Work
            </a>
            <a
              href="#request"
              className="font-ui text-body uppercase tracking-wide text-white/70 transition-colors hover:text-accent"
            >
              Request a Project
            </a>
            <a
              href="mailto:hello@russodev.com"
              className="font-ui text-body uppercase tracking-wide text-white/70 transition-colors hover:text-accent"
            >
              Email
            </a>
          </nav>
        </div>

        {/* Wordmark — overflow-clipped decorative band (Teejay) */}
        <div className="pointer-events-none mt-12 select-none overflow-hidden">
          <span className="block font-display leading-none text-accent text-[clamp(72px,18vw,260px)] font-bold tracking-tight">
            RUSSODEV
          </span>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 font-ui text-label text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} João Russo — Russodev</span>
          <span>São Paulo · Working globally</span>
        </div>
      </Container>
    </footer>
  );
}
