"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Section from "@/components/layout/Section";
import ProjectCard from "./ProjectCard";
import { projects } from "@/content/projects";
import { fadeRise, staggerParent } from "@/lib/motion";

/**
 * Selected Work (Jhonattan): frameless 3-col grid. Collapses to 2 / 1 columns
 * on smaller viewports.
 */
export default function Work() {
  return (
    <Section id="work">
      <Container>
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-3">Selected Work</p>
            <h2 className="font-display text-h1 text-white">
              Launch films &amp; <span className="text-accent">motion craft</span>
            </h2>
          </div>
          <p className="max-w-xs font-ui text-body text-muted">
            A sample of placeholder work — real reels land here once supplied.
          </p>
        </div>

        <motion.div
          variants={staggerParent}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </motion.div>

        <motion.p
          variants={fadeRise}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 font-ui text-label text-dim"
        >
          Placeholder projects — titles, clients and metrics are illustrative,
          not real engagements.
        </motion.p>
      </Container>
    </Section>
  );
}
