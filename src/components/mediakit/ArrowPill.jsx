import { IconArrowUpRight } from '@tabler/icons-react';
import { cn } from '@/lib/cn';

const base =
  'group inline-flex items-center rounded-full focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none';
const pill =
  'bg-primary text-primary-foreground transition-colors duration-500 ease-in-out group-hover:bg-secondary group-hover:text-secondary-foreground';

export default function ArrowPill({ href, onClick, className, children }) {
  const content = (
    <>
      <span className={cn(pill, 'rounded-full px-6 py-3.5 text-sm font-medium sm:text-base')}>
        {children}
      </span>
      <span
        className={cn(
          pill,
          'relative -ml-px flex size-12 items-center justify-center overflow-hidden rounded-full sm:size-13',
        )}
      >
        <IconArrowUpRight
          aria-hidden="true"
          className="absolute size-5 transition-transform duration-500 ease-in-out group-hover:translate-x-8 group-hover:-translate-y-8"
        />
        <IconArrowUpRight
          aria-hidden="true"
          className="absolute size-5 -translate-x-8 translate-y-8 transition-transform duration-500 ease-in-out group-hover:translate-x-0 group-hover:translate-y-0"
        />
      </span>
    </>
  );

  return href ? (
    <a href={href} className={cn(base, className)}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cn(base, className)}>
      {content}
    </button>
  );
}
