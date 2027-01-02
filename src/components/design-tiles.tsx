import Image from "next/image";
import Link from "next/link";
import type { DesignPiece } from "@/lib/content";

/**
 * Gallery pieces as links to their own pages, for "related work" rows. Every
 * tile is the same square and the piece is fitted inside it, so a row mixing
 * tall posters and wide banners still lines up and nothing is cropped.
 */
export function DesignTiles({ pieces }: { pieces: DesignPiece[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:gap-x-6 lg:grid-cols-4">
      {pieces.map((piece) => (
        <li key={piece.slug}>
          <Link href={`/design/${piece.slug}`} className="group block">
            <span className="relative block aspect-square overflow-hidden rounded-xl border border-border bg-background-soft transition-colors duration-300 group-hover:border-accent">
              <Image
                src={piece.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, 50vw"
                className="object-contain p-3"
              />
            </span>
            <span className="mt-3 block text-[13.5px] leading-snug text-muted transition-colors group-hover:text-accent">
              {piece.title}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
