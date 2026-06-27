/**
 * Tiny className joiner — avoids pulling in a dependency for Phase 1.
 */
export function clsx(
  ...parts: Array<string | false | null | undefined>
): string {
  return parts.filter(Boolean).join(" ");
}
