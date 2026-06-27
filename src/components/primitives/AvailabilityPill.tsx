import { clsx } from "@/lib/clsx";

/**
 * Availability pill (Teejay). Dark near-black pill, lavender status dot, caps
 * label. Optional muted helper text sits OUTSIDE the pill to its right.
 */
export default function AvailabilityPill({
  label,
  helper,
  className,
}: {
  label: string;
  helper?: string;
  className?: string;
}) {
  return (
    <div className={clsx("flex items-center gap-3", className)}>
      <span
        className="flex h-11 items-center gap-2 rounded-pill-sm px-4 font-ui text-label uppercase tracking-wide text-white"
        style={{ background: "var(--pill-bg)" }}
      >
        <span
          className="inline-block h-2 w-2 rounded-full bg-accent"
          aria-hidden
        />
        {label}
      </span>
      {helper ? (
        <span className="font-ui text-label text-muted">{helper}</span>
      ) : null}
    </div>
  );
}
