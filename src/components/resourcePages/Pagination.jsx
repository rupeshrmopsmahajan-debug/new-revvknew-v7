import { IconChevronLeft, IconChevronRight } from '@tabler/icons-react';
import { Link } from '@/features/i18n/navigation';
import { buildHref, getPageWindow } from './utils';

const base =
  'inline-flex h-10 min-w-10 items-center justify-center gap-1 rounded-full px-3 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none';
const idle = 'text-muted-foreground hover:bg-muted hover:text-foreground';
const disabled = 'pointer-events-none text-muted-foreground/40';

export function Pagination({ page, totalPages, type, q }) {
  if (totalPages <= 1) return null;

  const href = (p) => buildHref({ type, q, page: p });

  return (
    <nav
      aria-label="Pagination"
      className="mt-14 flex flex-wrap items-center justify-center gap-1.5"
    >
      {page <= 1 ? (
        <span aria-disabled="true" className={`${base} ${disabled}`}>
          <IconChevronLeft className="size-4" aria-hidden="true" />
          Previous
        </span>
      ) : (
        <Link href={href(page - 1)} rel="prev" className={`${base} ${idle}`}>
          <IconChevronLeft className="size-4" aria-hidden="true" />
          Previous
        </Link>
      )}

      {getPageWindow(page, totalPages).map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-muted-foreground">
            …
          </span>
        ) : (
          <Link
            key={p}
            href={href(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`${base} ${
              p === page ? 'bg-primary text-primary-foreground shadow-sm' : idle
            }`}
          >
            {p}
          </Link>
        ),
      )}

      {page >= totalPages ? (
        <span aria-disabled="true" className={`${base} ${disabled}`}>
          Next
          <IconChevronRight className="size-4" aria-hidden="true" />
        </span>
      ) : (
        <Link href={href(page + 1)} rel="next" className={`${base} ${idle}`}>
          Next
          <IconChevronRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </nav>
  );
}
