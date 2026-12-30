import { Quote } from "lucide-react";
import { testimonials } from "@/lib/content";
import { Stagger, StaggerItem } from "@/components/motion";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { Section, SectionHeading } from "@/components/ui";

/**
 * No invented praise, and no empty cards. A testimonial appears once its quote
 * and name are filled in in content.ts, and the whole section stays off the page
 * until there is at least one.
 */
export function Testimonials() {
  const filled = testimonials.filter((item) => item.quote.trim() && item.name.trim());
  if (filled.length === 0) return null;

  return (
    <Section id="testimonials">
      <SectionHeading
        eyebrow="Testimonials"
        title="What people say"
        description="Quotes from the people I have worked with, going in here as they come in."
      />

      <Stagger as="ul" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filled.map((testimonial) => (
          <StaggerItem as="li" key={testimonial.id} className="h-full">
            <figure className="card-surface flex h-full flex-col rounded-xl p-6">
              <Quote
                aria-hidden
                strokeWidth={1.5}
                className="mb-5 size-5 shrink-0 text-accent/45"
              />

              <blockquote className="flex-1 text-[15px] leading-relaxed text-foreground">
                {testimonial.quote}
              </blockquote>

              <figcaption className="mt-7 flex items-center gap-3 border-t border-border pt-5">
                <div className="w-9 shrink-0">
                  <ImagePlaceholder ratio="1/1" compact />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-display text-[14px] font-semibold tracking-tight">
                    {testimonial.name}
                  </p>
                  <p className="truncate text-[12.5px] text-muted">
                    {testimonial.role}
                  </p>
                </div>
              </figcaption>
            </figure>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
