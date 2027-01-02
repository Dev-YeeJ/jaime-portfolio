import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import { designPieces, projects } from "@/lib/content";
import { projectDetails } from "@/lib/project-details";
import { site } from "@/lib/site";
import { DesignTiles } from "@/components/design-tiles";
import { PageHeader } from "@/components/page-header";
import { Pager } from "@/components/pager";
import { PostRow } from "@/components/post-row";
import { ProjectMedia } from "@/components/project-media";
import { ShotGallery } from "@/components/shot-gallery";
import { ButtonLink, buttonClass, StatusBadge, Tag } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project not found" };

  const cover = project.video?.poster ?? project.image?.src;
  const shared = {
    title: project.title,
    description: project.summary,
    ...(cover ? { images: [cover] } : {}),
  };

  return {
    title: project.title,
    description: project.summary,
    openGraph: { ...shared, type: "article", url: `/projects/${project.slug}` },
    twitter: { ...shared, card: "summary_large_image" },
  };
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const links = project.links.filter((link) => link.href.trim().length > 0);
  const pieces = designPieces.filter((piece) => project.designs?.includes(piece.slug));
  const post = project.post ? getAllPosts().find((item) => item.slug === project.post) : undefined;

  const detail = projectDetails[project.slug];
  const screens = (detail?.screens ?? [])
    .map((group) => ({
      ...group,
      shots: group.shots.filter((shot) => shot.src || site.showPlaceholders),
    }))
    .filter((group) => group.shots.length > 0);

  const facts = [
    { label: "My role", value: detail?.role },
    { label: "Timeline", value: detail?.timeline },
  ].filter((fact) => fact.value || site.showPlaceholders);

  // Wraps at both ends, so there is always somewhere to go next.
  const neighbour = (by: number) => {
    const target = projects[(index + by + projects.length) % projects.length];
    return { href: `/projects/${target.slug}`, title: target.title };
  };

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        title={project.title}
        description={project.summary}
      >
        {links.length > 0 ? (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((link) =>
              link.href.startsWith("/") ? (
                <ButtonLink key={link.label} href={link.href}>
                  {link.label}
                </ButtonLink>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass()}
                >
                  {link.label}
                  <ArrowUpRight aria-hidden strokeWidth={2} className="size-3.5" />
                </a>
              ),
            )}
          </div>
        ) : null}
      </PageHeader>

      <div className="container-page py-12 md:py-16">
        <div className="overflow-hidden rounded-xl border border-border">
          <ProjectMedia project={project} sizes="(min-width: 1216px) 1136px, 100vw" />
        </div>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
              About the project
            </h2>
            <p className="prose-measure mt-5 text-[15px] leading-[1.75] text-muted md:text-base">
              {project.description}
            </p>

            {detail ? (
              <>
                <h2 className="mt-12 font-display text-xl font-semibold tracking-tight">
                  The problem
                </h2>
                <p className="prose-measure mt-4 text-[15px] leading-[1.75] text-muted md:text-base">
                  {detail.problem}
                </p>
              </>
            ) : null}
          </div>

          <dl className="space-y-7 lg:col-span-4 lg:col-start-9">
            <div>
              <dt className="mb-2.5 text-[13px] text-muted">Status</dt>
              <dd>
                <StatusBadge status={project.status} />
              </dd>
            </div>
            <div>
              <dt className="mb-1.5 text-[13px] text-muted">Runs on</dt>
              <dd className="font-display text-[15px] font-semibold tracking-tight">
                {project.platforms.join(" and ")}
              </dd>
            </div>
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="mb-1.5 text-[13px] text-muted">{fact.label}</dt>
                <dd
                  className={
                    fact.value
                      ? "font-display text-[15px] font-semibold leading-snug tracking-tight"
                      : "text-[14px] text-accent"
                  }
                >
                  {fact.value ?? "To be added"}
                </dd>
              </div>
            ))}
            <div>
              <dt className="mb-2.5 text-[13px] text-muted">Built with</dt>
              <dd className="flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        {detail ? (
          <>
            <section className="mt-20 md:mt-28">
              <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                What it does
              </h2>
              <dl className="grid gap-x-8 border-t border-border md:grid-cols-2 lg:grid-cols-3">
                {detail.features.map((feature) => (
                  <div key={feature.title} className="border-b border-border py-6">
                    <dt className="font-display text-[17px] font-semibold tracking-tight">
                      {feature.title}
                    </dt>
                    <dd className="mt-2 text-[14.5px] leading-relaxed text-muted">{feature.text}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-20 md:mt-28">
              <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                {detail.flow.title}
              </h2>
              {/* Numbered because the order is the point. */}
              <ol className="grid gap-y-7 md:auto-cols-fr md:grid-flow-col md:gap-x-6">
                {detail.flow.steps.map((step, position) => (
                  <li key={step.title} className="flex gap-4 md:block md:border-t-2 md:border-accent md:pt-5">
                    <span
                      aria-hidden
                      className="w-6 shrink-0 font-display text-xl font-semibold leading-tight text-accent"
                    >
                      {position + 1}
                    </span>
                    <div>
                      <h3 className="font-display text-[16px] font-semibold tracking-tight md:mt-3">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {screens.length > 0 ? (
              <section className="mt-20 md:mt-28">
                <div className="mb-8">
                  <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    Screens
                  </h2>
                  {detail.screensNote ? (
                    <p className="mt-3 text-[14.5px] text-muted">{detail.screensNote}</p>
                  ) : null}
                </div>
                <ShotGallery groups={screens} />
              </section>
            ) : null}

            {detail.notes ? (
              <section className="mt-20 md:mt-28">
                <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                  {detail.notes.title}
                </h2>
                <dl className="border-t border-border">
                  {detail.notes.items.map((item) => (
                    <div
                      key={item.title}
                      className="grid gap-2 border-b border-border py-6 md:grid-cols-12 md:gap-8"
                    >
                      <dt className="font-display text-[17px] font-semibold tracking-tight md:col-span-4">
                        {item.title}
                      </dt>
                      <dd className="prose-measure text-[15px] leading-relaxed text-muted md:col-span-8">
                        {item.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}
          </>
        ) : null}

        {pieces.length > 0 ? (
          <section className="mt-20 md:mt-28">
            <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">
              Designs from this project
            </h2>
            <DesignTiles pieces={pieces} />
          </section>
        ) : null}

        {post ? (
          <section className="mt-20 md:mt-28">
            <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">
              Read how it was made
            </h2>
            <div className="border-t border-border">
              <PostRow post={post} />
            </div>
          </section>
        ) : null}
      </div>

      <div className="container-page pb-24 md:pb-32">
        <Pager label="More projects" previous={neighbour(-1)} next={neighbour(1)} />
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/?topic=developer#contact">Talk about a build</ButtonLink>
          <ButtonLink href="/projects" variant="outline">
            All projects
          </ButtonLink>
        </div>
      </div>
    </>
  );
}
