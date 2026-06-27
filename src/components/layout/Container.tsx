import { clsx } from "@/lib/clsx";

export default function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "mx-auto w-full max-w-container px-6 sm:px-10",
        className,
      )}
    >
      {children}
    </div>
  );
}
