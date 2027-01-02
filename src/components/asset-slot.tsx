import clsx from "clsx";
import { ImageIcon, Video } from "lucide-react";
import type { Shot } from "@/lib/project-details";

/**
 * An honest gap: says what is coming and what to supply. Dashed, so it is never
 * mistaken for a finished piece. All of them go when `showPlaceholders` is off.
 */
export function AssetSlot({ shot, className }: { shot: Shot; className?: string }) {
  const Icon = shot.kind === "video" ? Video : ImageIcon;

  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-accent/50 bg-background-soft p-4 text-center",
        className,
      )}
      style={{ aspectRatio: shot.ratio }}
    >
      <Icon aria-hidden strokeWidth={1.5} className="size-6 shrink-0 text-accent" />
      <p className="text-[13.5px] font-medium">
        {shot.kind === "video" ? "Video" : "Picture"} to be added
      </p>
      {shot.need ? (
        <p className="max-w-[34ch] text-[12.5px] leading-snug text-muted">{shot.need}</p>
      ) : null}
    </div>
  );
}
