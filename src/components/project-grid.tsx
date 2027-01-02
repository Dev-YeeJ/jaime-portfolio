"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Platform, Project } from "@/lib/content";
import { ProjectCard } from "./project-card";
import { FilterChips } from "./filter-chips";
import { EASE } from "./motion";

const PLATFORMS: Platform[] = ["Web", "Mobile", "Desktop"];

/**
 * Filtered by what a project runs on. It used to be one chip per technology,
 * which meant twenty-one chips for six projects, most matching a single card.
 * The technologies are still listed on every card.
 */
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [selected, setSelected] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const on = (platform: string) =>
    projects.filter((project) => project.platforms.some((value) => value === platform));

  const chips = PLATFORMS.map((platform) => ({
    value: platform,
    label: platform,
    count: on(platform).length,
  })).filter((chip) => chip.count > 0);

  const visible = selected ? on(selected) : projects;

  return (
    <div>
      <div className="flex flex-col gap-4">
        <FilterChips
          label="Filter projects by platform"
          chips={chips}
          selected={selected ? [selected] : []}
          onToggle={(value) => setSelected(selected === value ? null : value)}
          onClear={() => setSelected(null)}
        />
        <p aria-live="polite" className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          {visible.length} of {projects.length} projects
        </p>
      </div>

      <motion.ul layout={!reduce} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout={!reduce}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
