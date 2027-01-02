import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Without an `href` a crumb is the current page. */
export type Crumb = { label: string; href?: string };

/** The "you are here" trail on sub-pages. */
export function Breadcrumbs({ crumbs, className }: { crumbs: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted">
        {crumbs.map((crumb, index) => (
          <li key={crumb.label} className="flex min-w-0 items-center gap-2">
            {index > 0 ? (
              <ChevronRight aria-hidden strokeWidth={1.75} className="size-3.5 shrink-0" />
            ) : null}
            {crumb.href ? (
              <Link
                href={crumb.href}
                className="link-underline py-1 transition-colors hover:text-accent"
              >
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-foreground">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
