import { achievements } from "@/lib/content";
import { AchievementList } from "@/components/achievement-list";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";

export function Achievements() {
  return (
    // The one tinted section on the homepage — and it stays at --background-soft
    // rather than --accent-tint, so the page keeps reading as white.
    <Section id="achievements" tinted>
      <SectionHeading
        eyebrow="Achievements"
        title="Where the work has been tested"
        description="Competitions, honours and training — the record behind the three lanes."
        action={
          <ButtonLink href="/experience#achievements" variant="outline" size="sm">
            All {achievements.length} achievements
          </ButtonLink>
        }
      />
      <AchievementList items={achievements.filter((achievement) => achievement.featured)} />
    </Section>
  );
}
