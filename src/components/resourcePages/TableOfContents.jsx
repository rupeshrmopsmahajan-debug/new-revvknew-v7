'use client';

import { useEffect, useState } from 'react';
import { IconChevronDown } from '@tabler/icons-react';
import { cn } from '@/lib/cn';

function Items({ items, active, onSelect }) {
  return (
    <ul className="space-y-0.5">
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(event) => onSelect(event, item.id)}
              aria-current={isActive ? 'location' : undefined}
              className={cn(
                'block rounded-lg py-2 pr-3 text-sm leading-snug transition-colors duration-200 motion-reduce:transition-none',
                item.level === 3 ? 'pl-6' : 'pl-3',
                isActive
                  ? 'bg-accent font-medium text-accent-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {item.text}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

// variant="inline": collapsible list above the article (mobile)
// variant="sidebar": sticky list beside the article (desktop) that follows your scroll position
export function TableOfContents({ items, variant = 'sidebar' }) {
  const [active, setActive] = useState(items[0]?.id ?? null);

  useEffect(() => {
    if (variant !== 'sidebar' || !items.length) return;

    const elements = items.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) {
          // the top-most heading inside the reading band wins
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-112px 0px -65% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items, variant]);

  const onSelect = (event, id) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${id}`);
    setActive(id);
    event.currentTarget.closest('details')?.removeAttribute('open');
  };

  if (!items.length) return null;

  if (variant === 'inline') {
    return (
      <details className="group mb-10 rounded-xl border border-border bg-card p-2 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-sm font-medium text-foreground [&::-webkit-details-marker]:hidden">
          On this page
          <IconChevronDown
            className="size-4 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
            stroke={2}
            aria-hidden="true"
          />
        </summary>
        <div className="px-1 pb-2">
          <Items items={items} active={null} onSelect={onSelect} />
        </div>
      </details>
    );
  }

  return (
    <nav
      aria-label="Table of contents"
      className="sticky top-[calc(var(--header-h-lg,4.75rem)+1.5rem)] max-h-[calc(100svh-var(--header-h-lg,4.75rem)-3rem)] overflow-y-auto"
    >
      <p className="section-eyebrow mb-3 px-3">On this page</p>
      <Items items={items} active={active} onSelect={onSelect} />
    </nav>
  );
}
