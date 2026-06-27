"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Starfield from "./Starfield";
import AvailabilityPill from "@/components/primitives/AvailabilityPill";
import { easeOut } from "@/lib/motion";

const indexItems = [
  "MOTION",
  "VFX",
  "AI ORCHESTRATOR FOR LAUNCHES",
  "SCROLL",
  "REQUEST A PROJECT",
];

const topTicker = [
  "MOTION DESIGN",
  "VFX",
  "AI CINEMATIC",
  "LAUNCH FILMS",
  "SÃO PAULO · GLOBAL",
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col overflow-hidden bg-bg"
    >
      <Starfield />
      {/* Vignette so the headline stays legible over the particles */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />

      {/* Top ticker row */}
      <div className="relative z-10 pt-[88px]">
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-white/10 pb-3">
          {topTicker.map((t) => (
            <span
              key={t}
              className="font-ui text-label uppercase tracking-wide text-white/40"
            >
              {t}
            </span>
          ))}
        </Container>
      </div>

      {/* Headline */}
      <div className="relative z-10 flex flex-1 items-center">
        <Container>
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: easeOut }}
            >
              <p className="mb-4 font-ui text-label uppercase tracking-[0.04em] text-dim">
                Motion Designer · VFX · AI Orchestrator
              </p>
              <h1 className="font-display text-display text-accent">
                RUSSODEV
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: easeOut }}
              className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="max-w-md font-ui text-body text-muted">
                Cinematic launch craft for fintech &amp; SaaS — motion, VFX and
                an AI-cinematic layer. Anti-hype. No AI slop.
              </p>
              <AvailabilityPill label="2 Spots Left" helper="for Q3 launches" />
            </motion.div>
          </div>
        </Container>
      </div>

      {/* Bottom index bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="relative z-10 border-t border-white/10"
      >
        <Container className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4">
          {indexItems.map((item) => (
            <span
              key={item}
              className="font-ui text-label uppercase tracking-wide text-white/70"
            >
              {item}
            </span>
          ))}
        </Container>
      </motion.div>
    </section>
  );
}
