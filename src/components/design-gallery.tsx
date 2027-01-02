"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Maximize2 } from "lucide-react";
import clsx from "clsx";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { designSlug, type DesignCategory } from "@/lib/content";
import { ImageLightbox, TILE_SIZES } from "./image-lightbox";
import { FilterChips } from "./filter-chips";
import { EmptyState } from "./empty-state";
import { EASE } from "./motion";

/**
 * `initialCategory` is resolved from the query string on the server rather than
 * with `useSearchParams`, which would defer this whole grid to the client and
 * ship an empty gallery to crawlers. Deep links like /design?category=logo land
 * already filtered, in the first paint.
 */
export function DesignGallery({
  categories,
  initialCategory,
}: {
  categories: DesignCategory[];
  initialCategory?: string;
}) {
  const initial = categories.some((c) => c.id === initialCategory)
    ? [initialCategory as string]
    : [];

  const [selected, setSelected] = useState<string[]>(initial);
  const reduce = useReducedMotion();

  const chips = categories.map((category) => ({
    value: category.id,
    label: category.name,
    count: category.items.length,
  }));

  const items = useMemo(() => {
    const active =
      selected.length === 0
        ? categories
        : categories.filter((category) => selected.includes(category.id));

    // `designCategories` only holds finished pieces; the check narrows the type.
    return active.flatMap((category) =>
      category.items.flatMap((item) =>
        item.src
          ? [
              {
                href: `/design/${designSlug(item.src)}`,
                src: item.src,
                alt: item.alt ?? item.label,
                title: item.label,
                ratio: item.ratio,
                category: category.name,
              },
            ]
          : [],
      ),
    );
  }, [categories, selected]);

  const current = categories.find((category) => category.id === selected[0]);

  // Single-select: picking a category replaces the current one. The address
  // follows along, so a filtered view can be copied and shared.
  const select = (value: string | null) => {
    setSelected(value ? [value] : []);
    window.history.replaceState(null, "", value ? `/design?category=${value}` : "/design");
  };

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  const close = () => {
    // Back to the piece being viewed, which may not be the one that was opened.
    if (openIndex !== null) tiles.current[openIndex]?.focus();
    setOpenIndex(null);
  };

  return (
    <div>
      <div className="flex flex-col gap-4">
        <FilterChips
          label="Filter the gallery by category"
          chips={chips}
          selected={selected}
          onToggle={(value) => select(selected.includes(value) ? null : value)}
          onClear={() => select(null)}
        />
        <p aria-live="polite" className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          {items.length} {items.length === 1 ? "piece" : "pieces"}
          {current ? ` · ${current.name}` : " · all categories"}
        </p>
        {current ? (
          <p className="prose-measure text-[15px] leading-relaxed text-muted">{current.blurb}</p>
        ) : null}
      </div>

      <div className="mt-10">
        {items.length === 0 ? (
          <EmptyState
            title="Nothing in this category yet"
            description="This category is set up and waiting on its pieces. Try another one in the meantime."
          />
        ) : (
          /*
            CSS columns rather than a grid: the pieces run from tall phone
            screens to wide banners, and grid rows left a hole under every short
            one. A small category gets fewer columns, so its pieces are larger.
          */
          <motion.ul
            key={selected[0] ?? "all"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            className={clsx(
              "columns-2 gap-4 md:gap-6",
              items.length > 3 ? "md:columns-3" : null,
              items.length > 6 ? "lg:columns-4" : items.length > 2 ? "lg:columns-3" : null,
            )}
          >
            {items.map((item, index) => (
              <li key={item.src} className="mb-7 break-inside-avoid">
                <button
                  ref={(element) => {
                    tiles.current[index] = element;
                  }}
                  type="button"
                  onClick={() => setOpenIndex(index)}
                  aria-label={`View “${item.title}” full size`}
                  className="group relative block w-full overflow-hidden rounded-xl border border-border transition-colors duration-300 hover:border-accent"
                  style={{ aspectRatio: item.ratio }}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={TILE_SIZES}
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  {/*
                    The affordance has to be visual, not a cursor change: the
                    custom cursor sets `cursor: none` while it is mounted.
                  */}
                  <span
                    aria-hidden
                    className="absolute bottom-2.5 right-2.5 grid size-8 place-items-center rounded-full bg-black/60 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    <Maximize2 strokeWidth={2} className="size-3.5" />
                  </span>
                </button>
                {current ? null : (
                  <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                    {item.category}
                  </p>
                )}
                <p className={clsx("text-[12.5px] leading-snug text-muted", current ? "mt-2.5" : "mt-1")}>
                  <Link href={item.href} className="transition-colors hover:text-accent">
                    {item.title}
                  </Link>
                </p>
              </li>
            ))}
          </motion.ul>
        )}
      </div>

      <AnimatePresence>
        {openIndex !== null ? (
          <ImageLightbox
            items={items}
            index={openIndex}
            onNavigate={setOpenIndex}
            onClose={close}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
