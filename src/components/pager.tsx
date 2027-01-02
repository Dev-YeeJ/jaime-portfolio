import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

type Target = { href: string; title: string };

/** Previous and next links at the foot of a project or design page. */
export function Pager({ label, previous, next }: { label: string; previous: Target; next: Target }) {
  return (
    <nav aria-label={label} className="grid grid-cols-2 border-y border-border">
      <Link href={previous.href} className="group py-7 pr-4 md:py-9">
        <span className="flex items-center gap-2 text-[13px] text-muted">
          <ArrowLeft aria-hidden strokeWidth={1.75} className="size-3.5" />
          Previous
        </span>
        <span className="mt-2 block font-display text-[15px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent md:text-xl">
          {previous.title}
        </span>
      </Link>
      <Link
        href={next.href}
        className="group border-l border-border py-7 pl-4 text-right md:py-9"
      >
        <span className="flex items-center justify-end gap-2 text-[13px] text-muted">
          Next
          <ArrowRight aria-hidden strokeWidth={1.75} className="size-3.5" />
        </span>
        <span className="mt-2 block font-display text-[15px] font-semibold leading-snug tracking-tight text-balance transition-colors group-hover:text-accent md:text-xl">
          {next.title}
        </span>
      </Link>
    </nav>
  );
}
