import { clsx } from "@/lib/clsx";

/**
 * Vertical-rhythm wrapper. Generous padding reinforces the premium feel
 * (BUILD-SOP §5). Optional `id` for in-page anchoring.
 */
export default function Section({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={clsx("py-20 sm:py-28 lg:py-36", className)}
    >
      {children}
    </section>
  );
}
