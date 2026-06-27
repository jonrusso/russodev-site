import Container from "./Container";
import CtaRequest from "@/components/primitives/CtaRequest";

const links = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "About", href: "#about" },
];

/**
 * Top navigation — fixed, transparent over the hero. Logo (wordmark) left,
 * minimal links center-right, Request-a-Project CTA right.
 */
export default function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <Container className="flex h-[80px] items-center justify-between gap-6">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-accent"
        >
          RUSSODEV
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-ui text-label uppercase tracking-wide text-white/70 transition-colors hover:text-accent"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <CtaRequest className="hidden sm:inline-flex" />

        {/* Compact CTA for the smallest screens */}
        <a
          href="#request"
          className="font-ui text-label uppercase tracking-wide text-accent sm:hidden"
        >
          Request →
        </a>
      </Container>
    </header>
  );
}
