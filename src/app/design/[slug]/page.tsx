import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { designPieces, projects } from "@/lib/content";
import { designFacts, wantedFor } from "@/lib/design-details";
import { site } from "@/lib/site";
import { AssetSlot } from "@/components/asset-slot";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { DesignTiles } from "@/components/design-tiles";
import { Pager } from "@/components/pager";
import { ButtonLink, buttonClass } from "@/components/ui";

export function generateStaticParams() {
  return designPieces.map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata(props: PageProps<"/design/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const piece = designPieces.find((item) => item.slug === slug);
  if (!piece) return { title: "Design not found" };

  const shared = {
    title: piece.title,
    description: piece.alt,
    images: [{ url: piece.src, alt: piece.alt }],
  };

  return {
    title: piece.title,
    description: piece.alt,
    openGraph: { ...shared, type: "article", url: `/design/${piece.slug}` },
    twitter: { ...shared, card: "summary_large_image" },
  };
}

export default async function DesignPiecePage(props: PageProps<"/design/[slug]">) {
  const { slug } = await props.params;
  const index = designPieces.findIndex((item) => item.slug === slug);
  const piece = designPieces[index];
  if (!piece) notFound();

  const project = projects.find((item) => item.designs?.includes(piece.slug));
  const categoryHref = `/design?category=${piece.category.id}`;
  const related = designPieces
    .filter((item) => item.category.id === piece.category.id && item.slug !== piece.slug)
    .slice(0, 4);

  const known = designFacts[piece.slug] ?? {};
  // A piece made for one of my own projects already says so under "Made for".
  const facts = [
    ...(project && !known.client ? [] : [{ label: "Client", value: known.client }]),
    { label: "Year", value: known.year },
    { label: "Made with", value: known.tools?.join(", ") },
  ].filter((fact) => fact.value || site.showPlaceholders);
  const wanted = site.showPlaceholders ? wantedFor(piece) : undefined;

  const neighbour = (by: number) => {
    const target = designPieces[(index + by + designPieces.length) % designPieces.length];
    return { href: `/design/${target.slug}`, title: target.title };
  };

  const [w, h] = piece.ratio.split("/").map(Number);

  return (
    <div className="container-page pb-24 pt-28 md:pb-32 md:pt-36">
      <Breadcrumbs
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Design", href: "/design" },
          { label: piece.category.name, href: categoryHref },
          { label: piece.title },
        ]}
      />

      <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Sized from the piece's own ratio, and never taller than the screen. */}
        <div className="flex items-start justify-center lg:col-span-8">
          <div
            className="relative overflow-hidden rounded-xl border border-border"
            style={{ aspectRatio: piece.ratio, width: `min(100%, calc(80svh * ${w / h}))` }}
          >
            <Image
              src={piece.src}
              alt={piece.alt}
              fill
              loading="eager"
              sizes="(min-width: 1024px) 760px, 100vw"
              className="object-contain"
            />
          </div>
        </div>

        <div className="lg:col-span-4">
          <h1 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-balance md:text-4xl">
            {piece.title}
          </h1>

          <dl className="mt-7 space-y-5 border-t border-border pt-6">
            <div>
              <dt className="text-[13px] text-muted">Category</dt>
              <dd className="mt-1 font-display text-[15px] font-semibold tracking-tight">
                <Link href={categoryHref} className="link-underline text-accent">
                  {piece.category.name}
                </Link>
              </dd>
            </div>
            {project ? (
              <div>
                <dt className="text-[13px] text-muted">Made for</dt>
                <dd className="mt-1 font-display text-[15px] font-semibold tracking-tight">
                  <Link href={`/projects/${project.slug}`} className="link-underline text-accent">
                    {project.title}
                  </Link>
                </dd>
              </div>
            ) : null}
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[13px] text-muted">{fact.label}</dt>
                <dd
                  className={
                    fact.value
                      ? "mt-1 font-display text-[15px] font-semibold tracking-tight"
                      : "mt-1 text-[14px] text-accent"
                  }
                >
                  {fact.value ?? "To be added"}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`/?topic=design&piece=${piece.slug}#contact`}>
              Request something like this
            </ButtonLink>
            <a
              href={piece.src}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClass("outline")}
            >
              Open full size
            </a>
          </div>
        </div>
      </div>

      <section className="mt-16 grid gap-10 border-t border-border pt-12 md:mt-24 md:pt-16 lg:grid-cols-12 lg:gap-12">
        <div className={wanted ? "lg:col-span-5" : "lg:col-span-8"}>
          <h2 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
            What it shows
          </h2>
          <p className="prose-measure mt-5 text-[15px] leading-[1.75] text-muted md:text-base">
            {piece.alt}
          </p>
        </div>
        {wanted ? (
          <div className="lg:col-span-7">
            <h2 className="mb-5 font-display text-lg font-semibold tracking-tight">
              {wanted.label}
            </h2>
            <AssetSlot shot={wanted} className="max-h-[26rem] w-full" />
          </div>
        ) : null}
      </section>

      {related.length > 0 ? (
        <section className="mt-20 md:mt-28">
          <h2 className="mb-8 font-display text-2xl font-semibold tracking-tight md:text-3xl">
            More {piece.category.name}
          </h2>
          <DesignTiles pieces={related} />
        </section>
      ) : null}

      <div className="mt-20 md:mt-28">
        <Pager label="More designs" previous={neighbour(-1)} next={neighbour(1)} />
      </div>
    </div>
  );
}
