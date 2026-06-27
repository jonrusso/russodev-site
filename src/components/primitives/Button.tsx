import { clsx } from "@/lib/clsx";

type Variant = "primary" | "ghost";

/**
 * Base button. `primary` = lavender fill, `ghost` = outline.
 * Renders as <a> when `href` is provided, otherwise <button>.
 */
export default function Button({
  children,
  variant = "primary",
  href,
  className,
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  variant?: Variant;
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const base =
    "inline-flex h-[50px] items-center justify-center rounded-pill px-6 font-ui text-label uppercase tracking-wide transition-colors duration-200";
  const variants: Record<Variant, string> = {
    primary:
      "bg-accent text-bg hover:bg-accent-deep hover:text-white",
    ghost:
      "border border-white/30 text-white hover:border-accent hover:text-accent",
  };
  const cls = clsx(base, variants[variant], className);

  if (href) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
