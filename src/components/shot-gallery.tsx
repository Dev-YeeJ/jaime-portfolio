"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence } from "framer-motion";
import type { ShotGroup } from "@/lib/project-details";
import { AssetSlot } from "./asset-slot";
import { ImageLightbox, type LightboxItem } from "./image-lightbox";

/** A project's screenshots, by group. Any of them opens in the shared viewer. */
export function ShotGallery({ groups }: { groups: ShotGroup[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  // One run through every group, so next and previous never stop at a heading.
  const items: LightboxItem[] = groups.flatMap((group) =>
    group.shots.flatMap((shot) =>
      shot.src
        ? [
            {
              src: shot.src,
              alt: shot.alt ?? shot.label,
              title: shot.label,
              category: group.title,
              ratio: shot.ratio,
            },
          ]
        : [],
    ),
  );

  return (
    <div className="space-y-12 md:space-y-16">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="mb-5 font-display text-lg font-semibold tracking-tight">{group.title}</h3>
          <ul
            className={clsx(
              "grid gap-x-4 gap-y-7 md:gap-x-6",
              group.phone
                ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                : group.shots.length > 1 && "sm:grid-cols-2",
            )}
          >
            {group.shots.map((shot) => {
              const index = items.findIndex((item) => item.src === shot.src);

              return (
                <li key={shot.label} className={group.shots.length === 1 ? "max-w-3xl" : undefined}>
                  {shot.src ? (
                    <button
                      ref={(element) => {
                        tiles.current[index] = element;
                      }}
                      type="button"
                      onClick={() => setOpen(index)}
                      aria-label={`View “${shot.label}” full size`}
                      className="relative block w-full overflow-hidden rounded-xl border border-border transition-colors duration-300 hover:border-accent"
                      style={{ aspectRatio: shot.ratio }}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt ?? shot.label}
                        fill
                        sizes={
                          group.phone
                            ? "(min-width: 1024px) 20vw, 50vw"
                            : "(min-width: 640px) 50vw, 100vw"
                        }
                        className="object-cover"
                      />
                    </button>
                  ) : (
                    <AssetSlot shot={shot} />
                  )}
                  <p className="mt-2.5 text-[13.5px] leading-snug text-muted">{shot.label}</p>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <AnimatePresence>
        {open !== null ? (
          <ImageLightbox
            items={items}
            index={open}
            label="Screenshot, full size"
            onNavigate={setOpen}
            onClose={() => {
              tiles.current[open]?.focus();
              setOpen(null);
            }}
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}
