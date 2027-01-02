import type { Achievement } from "@/lib/content";
import { Stagger, StaggerItem } from "@/components/motion";

/** Shared by the homepage (the featured few) and /experience (all of them). */
export function AchievementList({ items }: { items: Achievement[] }) {
  return (
    <Stagger as="ul" className="border-t border-border">
      {items.map((achievement) => (
        <StaggerItem
          as="li"
          key={achievement.title + achievement.detail}
          className="grid gap-1 border-b border-border py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
        >
          <p className="font-display text-[15px] font-semibold tracking-tight sm:col-span-5 md:text-base">
            {achievement.title}
          </p>
          <p className="text-[14px] leading-relaxed text-muted sm:col-span-5">
            {achievement.detail}
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent sm:col-span-2 sm:text-right">
            {achievement.year ?? ""}
          </p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
