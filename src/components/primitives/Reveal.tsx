"use client";

import { motion } from "framer-motion";
import { fadeRise, staggerParent } from "@/lib/motion";

/**
 * Fade + rise on scroll-into-view (BUILD-SOP §5). Set `stagger` to sequence
 * direct children — each child should be a motion element using the `fadeRise`
 * variant (import it from @/lib/motion).
 */
export default function Reveal({
  children,
  className,
  stagger = false,
  once = true,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: boolean;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      variants={stagger ? staggerParent : fadeRise}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </motion.div>
  );
}
