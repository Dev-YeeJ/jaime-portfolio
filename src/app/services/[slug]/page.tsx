import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { getAllPosts } from "@/lib/blog";
import {
  designCategories,
  designPieces,
  experience,
  projects,
  servicePages,
  services,
  skillGroups,
} from "@/lib/content";
import { serviceDetails } from "@/lib/service-details";
import { site } from "@/lib/site";
import { AssetSlot } from "@/components/asset-slot";
import { DesignTiles } from "@/components/design-tiles";
import { PageHeader } from "@/components/page-header";
import { PostRow } from "@/components/post-row";
import { ProjectCard } from "@/components/project-card";
import { ButtonLink, Tag } from "@/components/ui";

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const page = servicePages.find((item) => item.slug === slug);
  if (!page) return { title: "Service not found" };
  return { title: page.title, description: page.description };
}

/** The first piece of each category: a spread of the gallery, not one corner. */
const designSample = designCategories.flatMap((category) =>
  designPieces.filter((piece) => piece.category.id === category.id).slice(0, 1),
);

const headingClass = "font-display text-2xl font-semibold tracking-tight md:text-3xl";

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const page = servicePages.find((item) => item.slug === slug);
  if (!page) notFound();

  const offers = services.filter((service) => service.lane === page.lane);
  const skills = skillGroups.filter((group) => group.lane === page.lane);
  const detail = serviceDetails[page.slug];
  const samples = (detail.samples ?? []).filter((shot) => shot.src || site.showPlaceholders);
  const questions = detail.questions.filter((item) => item.answer || site.showPlaceholders);
  const contactHref = `/?topic=${page.topic}#contact`;

  return (
    <>
      <PageHeader
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/experience#services" },
          { label: page.title },
        ]}
        title={page.title}
        description={page.description}
      >
        <div className="mt-8">
          <ButtonLink href={contactHref}>{page.cta}</ButtonLink>
        </div>
      </PageHeader>

      <div className="container-page space-y-20 py-14 md:space-y-28 md:py-20">
        <section>
          <h2 className={headingClass}>What you can hire me for</h2>
          <ul className="mt-8 border-t border-border">
            {offers.map((service) => (
              <li
                key={service.title}
                className="grid gap-2 border-b border-border py-7 md:grid-cols-12 md:gap-8"
              >
                <h3 className="font-display text-lg font-semibold tracking-tight md:col-span-4">
                  {service.title}
                </h3>
                <p className="prose-measure text-[15px] leading-relaxed text-muted md:col-span-8">
                  {service.description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {page.lane === "build" ? (
          <section>
            <h2 className={headingClass}>Projects I&apos;ve built</h2>
            <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects
                .filter((project) => project.lane === "build")
                .map((project) => (
                  <li key={project.slug}>
                    <ProjectCard project={project} />
                  </li>
                ))}
            </ul>
          </section>
        ) : null}

        {page.lane === "design" ? (
          <section>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
              <h2 className={headingClass}>From the gallery</h2>
              <ButtonLink href="/design" variant="outline" size="sm">
                All {designPieces.length} pieces
              </ButtonLink>
            </div>
            <DesignTiles pieces={designSample} />
          </section>
        ) : null}

        {page.lane === "support" ? (
          <>
            <section>
              <h2 className={headingClass}>Where I&apos;ve done this work</h2>
              <ul className="mt-8 border-t border-border">
                {experience
                  .filter((role) => role.lane === "support")
                  .map((role) => (
                    <li
                      key={role.title + role.org}
                      className="grid gap-2 border-b border-border py-7 md:grid-cols-12 md:gap-8"
                    >
                      <div className="md:col-span-4">
                        <h3 className="font-display text-lg font-semibold tracking-tight">
                          {role.title}
                        </h3>
                        <p className="mt-1 text-[14px] text-muted">{role.org}</p>
                        <p className="mt-1 text-[13px] text-muted">{role.period}</p>
                      </div>
                      <div className="prose-measure space-y-2 text-[15px] leading-relaxed text-muted md:col-span-8">
                        {role.points.map((point) => (
                          <p key={point}>{point}</p>
                        ))}
                      </div>
                    </li>
                  ))}
              </ul>
            </section>
            <section>
              <h2 className={headingClass}>How I approach it</h2>
              <div className="mt-8 border-t border-border">
                {getAllPosts()
                  .filter((post) => post.lane === "support")
                  .map((post) => (
                    <PostRow key={post.slug} post={post} />
                  ))}
              </div>
            </section>
          </>
        ) : null}

        <section>
          <h2 className={headingClass}>{page.lane === "support" ? "Tasks I cover" : "Tools I use"}</h2>
          <dl className="mt-8 border-t border-border">
            {skills.map((group) => (
              <div
                key={group.group}
                className="grid gap-3 border-b border-border py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <dt className="font-display text-[15px] font-semibold tracking-tight md:col-span-4">
                  {group.group}
                </dt>
                <dd className="flex flex-wrap gap-1.5 md:col-span-8">
                  {group.items.map((item) => (
                    <Tag key={item}>{item}</Tag>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {samples.length > 0 ? (
          <section>
            <h2 className={headingClass}>{detail.samplesTitle}</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {samples.map((shot) => (
                <li key={shot.label}>
                  {shot.src ? (
                    <div
                      className="relative overflow-hidden rounded-xl border border-border"
                      style={{ aspectRatio: shot.ratio }}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt ?? shot.label}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <AssetSlot shot={shot} />
                  )}
                  <p className="mt-2.5 text-[13.5px] text-muted">{shot.label}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section>
          <h2 className={headingClass}>Common questions</h2>
          <div className="mt-8 border-t border-border">
            {questions.map((item) => (
              <details key={item.question} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-[16px] font-semibold tracking-tight transition-colors hover:text-accent [&::-webkit-details-marker]:hidden">
                  {item.question}
                  <ChevronDown
                    aria-hidden
                    strokeWidth={1.75}
                    className="size-4.5 shrink-0 text-accent transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p
                  className={
                    item.answer
                      ? "prose-measure pb-6 text-[15px] leading-relaxed text-muted"
                      : "pb-6 text-[15px] text-accent"
                  }
                >
                  {item.answer ?? "Answer to be added"}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] text-muted">
            Looking for something else? See{" "}
            {servicePages
              .filter((other) => other.slug !== page.slug)
              .map((other, index) => (
                <span key={other.slug}>
                  {index > 0 ? " or " : null}
                  <Link href={`/services/${other.slug}`} className="link-underline text-accent">
                    {other.title.toLowerCase()}
                  </Link>
                </span>
              ))}
            .
          </p>
          <ButtonLink href={contactHref}>{page.cta}</ButtonLink>
        </section>
      </div>
    </>
  );
}
