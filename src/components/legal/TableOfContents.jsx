'use client';

import { useEffect, useState } from 'react';

export default function TableOfContents({ title, items, children }) {
  const [activeId, setActiveId] = useState(items[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [top] = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (top) setActiveId(top.target.id);
      },
      { rootMargin: '-110px 0px -65% 0px' },
    );

    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="sticky top-28 max-h-[calc(100dvh-8rem)] overflow-y-auto pe-1">
      <p className="mb-3 text-sm font-medium">{title}</p>
      <nav aria-label={title} className="flex flex-col border-s border-border text-sm">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active ? 'location' : undefined}
              className={`-ms-px border-s-2 py-1.5 transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none ${
                item.level === 2 ? 'ps-7 text-[13px]' : 'ps-4'
              } ${
                active
                  ? 'border-primary font-medium text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.title}
            </a>
          );
        })}
      </nav>
      {children}
    </div>
  );
}
