import { clsx } from "@/lib/clsx";

/**
 * "Request a Project" CTA (Jhonattan): an outline pill + a separate circular
 * arrow button. Both translucent-bordered on the black field. The arrow circle
 * fills lavender on hover of the whole group.
 */
export default function CtaRequest({
  label = "Request a Project",
  href = "#request",
  className,
}: {
  label?: string;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={clsx("group inline-flex items-center gap-2", className)}
    >
      <span className="flex h-[50px] items-center rounded-pill border border-white/30 px-5 font-ui text-label uppercase tracking-wide text-white transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
        {label}
      </span>
      <span
        className="flex h-[50px] w-[50px] items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-bg"
        aria-hidden
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path
            d="M7 17L17 7M17 7H9M17 7V15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </a>
  );
}
