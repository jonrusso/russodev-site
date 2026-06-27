"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/content/projects";
import { fadeRise } from "@/lib/motion";
import { clsx } from "@/lib/clsx";

/**
 * ProjectCard (Jhonattan): 16:9 thumb (radius 8px) + category chips + display
 * title with a ↗ glyph. On hover the preview <video> plays (if provided);
 * otherwise a tinted poster fallback renders so nothing breaks in Phase 1.
 */
export default function ProjectCard({ project }: { project: Project }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  function handleEnter() {
    const v = videoRef.current;
    if (v) void v.play().catch(() => {});
  }
  function handleLeave() {
    const v = videoRef.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
  }

  return (
    <motion.a
      variants={fadeRise}
      href={project.href ?? "#"}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="group flex flex-col gap-3 no-underline"
    >
      <div className="relative aspect-video overflow-hidden rounded-card bg-surface">
        {project.video ? (
          <video
            ref={videoRef}
            src={project.video}
            poster={project.poster}
            muted
            loop
            playsInline
            preload="none"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : project.poster ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={project.poster}
            alt={`${project.client} — ${project.title}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <PosterFallback label={project.client} />
        )}
      </div>

      <div className="mt-1 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-tag px-2.5 py-1 font-ui text-[11px] font-medium uppercase tracking-wide text-white"
            style={{ background: "var(--tag-bg)" }}
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="font-display text-card text-white transition-colors group-hover:text-accent">
          {project.client}
          <span className="text-muted"> — {project.title}</span>
        </h3>
        <span
          className="font-display text-card text-white/60 transition-colors group-hover:text-accent"
          aria-hidden
        >
          ↗
        </span>
      </div>
    </motion.a>
  );
}

/**
 * Placeholder poster: tinted field with the client initials. Keeps the grid
 * visually complete until real reels/thumbnails arrive (BUILD-SOP §8).
 */
function PosterFallback({ label }: { label: string }) {
  const initials = label
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      className={clsx(
        "flex h-full w-full items-center justify-center",
        "bg-[radial-gradient(120%_120%_at_30%_20%,rgba(218,209,255,0.10),transparent_60%)]",
      )}
    >
      <span className="font-display text-[64px] font-bold text-white/10">
        {initials}
      </span>
    </div>
  );
}
