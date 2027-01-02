"use client";

import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { EASE } from "@/components/motion";

export type LightboxItem = {
  /** The piece's own page, when it has one. */
  href?: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  /** CSS aspect ratio, e.g. "5/6". */
  ratio: string;
};

/**
 * The `sizes` every gallery tile uses, whatever the filter. Sharing one value
 * means the tile, the filtered view and the viewer's preview all ask for the
 * same file, so it is already in the browser cache.
 */
export const TILE_SIZES = "(min-width: 1024px) 33vw, 50vw";

/** Sideways travel, in px, before a touch counts as a swipe. */
const SWIPE = 48;

const controlClass =
  "grid size-11 shrink-0 place-items-center rounded-full text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/**
 * The gallery's full-size view. Tiles are about 250px wide, which is too small
 * to read a poster carrying twenty lines of type.
 *
 * One dialog serves the whole gallery, so a visitor can move between pieces
 * with the buttons, the arrow keys or a swipe instead of closing and reopening.
 * It is portalled to <body> because the tiles sit inside transformed elements,
 * and a transform makes `position: fixed` relative to the tile. Mount it only
 * while open; the gallery puts focus back on the tile when it closes.
 */
export function ImageLightbox({
  items,
  index,
  label = "Design piece, full size",
  onNavigate,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  label?: string;
  onNavigate: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const item = items[index];
  const many = items.length > 1;

  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  // Wraps at both ends.
  const step = (by: number) => onNavigate((index + by + items.length) % items.length);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") onClose();
    else if (many && event.key === "ArrowRight") step(1);
    else if (many && event.key === "ArrowLeft") step(-1);
    else if (event.key === "Tab") {
      // Keep Tab inside the dialog: the page behind it is still in the DOM.
      const buttons = [
        ...(dialogRef.current?.querySelectorAll<HTMLElement>("button, a[href]") ?? []),
      ];
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || active === dialogRef.current)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    // Two fingers is a pinch to zoom, not a swipe.
    touchStart.current =
      event.touches.length === 1
        ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
        : null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || !many) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
  };

  const [w, h] = item.ratio.split("/").map(Number);

  return createPortal(
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onClick={onClose}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      /*
        Above the fixed nav (z-70) and its mobile overlay (z-80), below the
        custom cursor (z-90) and the intro curtain (z-100).
      */
      className="fixed inset-0 z-[85] flex flex-col items-center justify-center gap-4 bg-black/85 p-4 outline-none backdrop-blur-sm sm:p-8"
    >
      <div
        className="flex w-full max-w-5xl items-start justify-between gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div aria-live="polite" className="min-w-0 pt-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-400">
            {item.category}
          </p>
          <p className="mt-1 text-[14px] leading-snug text-white">{item.title}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          {item.href ? (
            <Link
              href={item.href}
              className="inline-flex h-11 items-center rounded-full px-4 text-[13px] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              View page
            </Link>
          ) : null}
          <button type="button" onClick={onClose} aria-label="Close" className={controlClass}>
            <X aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      {/* Sized from the piece's own ratio, so it fits the screen with no bars. */}
      <motion.div
        key={item.src}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="relative overflow-hidden rounded-xl bg-white/5"
        style={{ aspectRatio: item.ratio, width: `min(100%, 64rem, calc(72dvh * ${w / h}))` }}
        onClick={(event) => event.stopPropagation()}
      >
        {/*
          The tile's own image, already loaded, shows until the full size covers
          it. It carries the alt text: if only the full size fails to load, the
          browser would print that text over a perfectly good preview.
        */}
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes={TILE_SIZES}
          loading="eager"
          className="object-contain"
        />
        <Image
          src={item.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 1024px, 92vw"
          className="object-contain"
        />
      </motion.div>

      {many ? (
        <div className="flex items-center gap-3" onClick={(event) => event.stopPropagation()}>
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous piece"
            className={controlClass}
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <p className="min-w-16 text-center font-mono text-[12px] text-zinc-300">
            {index + 1} / {items.length}
          </p>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next piece"
            className={controlClass}
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
        </div>
      ) : null}
    </motion.div>,
    document.body,
  );
}
