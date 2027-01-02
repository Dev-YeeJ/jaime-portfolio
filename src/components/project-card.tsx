import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { Project } from "@/lib/content";
import { ProjectMedia } from "@/components/project-media";
import { StatusBadge, Tag } from "@/components/ui";

/**
 * The whole card opens the project's page: the title link is stretched over it
 * with `after:inset-0`, which keeps one link per card for screen readers. The
 * video button and outside links sit above that layer, so they still work.
 */
export function ProjectCard({ project, className }: { project: Project; className?: string }) {
  // A link button only exists when there is somewhere real to go.
  const links = project.links.filter((link) => link.href.trim().length > 0);

  return (
    <article
      className={clsx(
        "lift card-surface group relative flex h-full flex-col overflow-hidden rounded-xl",
        className,
      )}
    >
      <div className="border-b border-border">
        <ProjectMedia
          project={project}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="label">{project.lane}</span>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-balance">
          <Link
            href={`/projects/${project.slug}`}
            className="transition-colors after:absolute after:inset-0 after:content-[''] group-hover:text-accent"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-[14px] leading-relaxed text-muted">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((item) => (
            <li key={item}>
              <Tag>{item}</Tag>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-[13px] font-medium text-accent">
          {/* The title is the real link; this only says the card opens. */}
          <span aria-hidden>View project</span>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("/") ? undefined : "_blank"}
              rel={link.href.startsWith("/") ? undefined : "noopener noreferrer"}
              className="link-underline relative z-10 inline-flex items-center gap-1.5 text-muted hover:text-accent"
            >
              {link.label}
              <ArrowUpRight aria-hidden strokeWidth={2} className="size-3.5" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
