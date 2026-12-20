'use client';

import {
  IconActivity,
  IconBolt,
  IconFileCode2,
  IconKey,
  IconTerminal2,
  IconTopologyStar3,
} from '@tabler/icons-react';
import { cn } from '@/lib/cn';

const ICONS = {
  IconActivity,
  IconBolt,
  IconFileCode2,
  IconKey,
  IconTerminal2,
  IconTopologyStar3,
};

function CrossDecor({ position }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      className={cn(
        'pointer-events-none absolute z-10 size-3.5 shrink-0 text-muted-foreground',
        position === 'top-start' &&
          'inset-s-0 top-0 -translate-y-1/2 ltr:-translate-x-1/2 rtl:translate-x-1/2',
        position === 'bottom-end' &&
          'inset-e-0 bottom-0 translate-y-1/2 ltr:translate-x-1/2 rtl:-translate-x-1/2',
      )}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  );
}

export function PrincipleCard({ item }) {
  const Icon = ICONS[item.icon] ?? IconBolt;

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="group relative flex h-full flex-col justify-start gap-6 bg-card bg-[radial-gradient(50%_80%_at_25%_0%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent)] px-6 pt-8 pb-6 text-card-foreground shadow-xs [--mx:50%] [--my:0%]"
    >
      {/* Pointer-follow spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_200px_at_var(--mx)_var(--my),color-mix(in_srgb,var(--primary)_14%,transparent),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      {/* Grid lines */}
      <div aria-hidden="true" className="absolute -inset-y-4 -inset-s-px w-px bg-border" />
      <div aria-hidden="true" className="absolute -inset-y-4 -inset-e-px w-px bg-border" />
      <div aria-hidden="true" className="absolute -inset-x-4 -top-px h-px bg-border" />
      <div aria-hidden="true" className="absolute -inset-x-4 -bottom-px h-px bg-border" />

      <CrossDecor position="top-start" />
      <CrossDecor position="bottom-end" />

      <div className="relative z-10 flex w-fit items-center justify-center rounded-sm border border-border bg-muted p-3 text-foreground transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-accent group-hover:text-accent-foreground">
        <Icon aria-hidden="true" className="size-5 stroke-[1.5]" />
      </div>

      <div className="relative z-10 flex flex-col gap-2">
        <h3 className="card-title">{item.title}</h3>
        <p className="card-text">{item.description}</p>
      </div>
    </div>
  );
}
