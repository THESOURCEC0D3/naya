import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  /** Omit on the final (current) item so it renders as non-clickable text. */
  href?: string;
}

/**
 * Accessible breadcrumb. Server Component — no interactivity needed.
 * The last item is treated as the current page (aria-current, not a link).
 */
export default function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex items-center gap-x-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="rounded transition-colors duration-200 hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={
                    isLast
                      ? "max-w-[55vw] truncate font-medium text-charcoal sm:max-w-none"
                      : undefined
                  }
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  size={14}
                  strokeWidth={1.75}
                  aria-hidden
                  className="text-line"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
