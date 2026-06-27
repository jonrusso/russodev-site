import type { Variants, Transition } from "framer-motion";

/**
 * Shared Framer Motion presets. Calm, premium easing — no bounce.
 */
export const easeOut: Transition["ease"] = [0.22, 1, 0.36, 1];

/** Fade + rise, used by <Reveal> on scroll-into-view. */
export const fadeRise: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easeOut },
  },
};

/** Parent that staggers its children's reveals. */
export const staggerParent: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};
