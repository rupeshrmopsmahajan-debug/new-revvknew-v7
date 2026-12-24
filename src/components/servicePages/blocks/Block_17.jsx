'use client';

import { useId, useRef, useState } from 'react';
// import { IconArrowUpRight } from '@tabler/icons-react';

// import { Button } from '@/components/ui/Button';
import { RevealImage } from '@/components/ui/RevealImage';
import { cn } from '@/lib/cn';

export function Block_17({ data = {} }) {
  const {
    id,
    eyebrow,
    heading,
    description,
    countLabel = 'Selected work',
    outcomeLabel = 'The difference',
    actionLabel = 'Explore case study',
    projects = [],
    showServices = true,
    showOutcome = true,
    showProjectCount = true,
  } = data;

  const uid = useId();
  const tabRefs = useRef([]);
  const [selectedId, setSelectedId] = useState(projects[0]?.id ?? '');

  const selectedIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === selectedId),
  );
  const project = projects[selectedIndex];

  if (!project) return null;

  const { services = [] } = project;
  const count = String(projects.length).padStart(2, '0');

  const select = (index) => {
    const next = projects[index];
    if (!next) return;
    setSelectedId(next.id);
    tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e, index) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    let next;
    if (e.key === 'ArrowRight') next = (index + 1) % projects.length;
    else if (e.key === 'ArrowLeft') next = (index - 1 + projects.length) % projects.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = projects.length - 1;
    else return;
    e.preventDefault();
    select(next);
  };

  return (
    <section id={id} className="section-padding overflow-hidden bg-background text-foreground">
      <div className="content-container">
        {/* Header */}
        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-10">
          <div className="section-head mb-0 sm:mb-0">
            {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
            {heading && (
              <h2 className="section-title rise" style={{ '--d': '100ms' }}>
                {heading}
              </h2>
            )}
          </div>
          <div className="rise space-y-3" style={{ '--d': '200ms' }}>
            {description && <p className="card-text max-w-md">{description}</p>}
            {showProjectCount && (
              <p className="card-text">
                {countLabel} /{' '}
                <strong className="font-medium text-foreground tabular-nums">
                  {count} {projects.length === 1 ? 'project' : 'projects'}
                </strong>
              </p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label={heading ?? 'Featured projects'}
          className="mt-8 flex scrollbar-none gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((item, index) => {
            const active = index === selectedIndex;
            return (
              <button
                key={item.id}
                ref={(el) => (tabRefs.current[index] = el)}
                type="button"
                role="tab"
                id={`${uid}-tab-${index}`}
                aria-selected={active}
                aria-controls={`${uid}-panel`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelectedId(item.id)}
                onKeyDown={(e) => onKeyDown(e, index)}
                className={cn(
                  'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-xl py-2 ps-2 pe-4 text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none',
                  active
                    ? 'bg-muted text-foreground'
                    : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'grid size-6 place-items-center rounded-lg text-[10px] tabular-nums transition-colors',
                    active
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                {item.name}
              </button>
            );
          })}
        </div>

        {/* Panel (key remounts it so the rise animation replays per tab) */}
        <div
          key={project.id}
          role="tabpanel"
          id={`${uid}-panel`}
          aria-labelledby={`${uid}-tab-${selectedIndex}`}
          tabIndex={0}
          className="mt-6 grid items-center gap-8 focus-visible:outline-none lg:mt-8 lg:grid-cols-[1.22fr_1fr] lg:gap-12"
        >
          {/* Visual */}
          <div className="rise rise relative aspect-[1.45] h-full w-full overflow-hidden p-8 sm:aspect-[1.25]">
            {project.image?.src ? (
              <RevealImage
                effect="aperture"
                src={project.image.src}
                alt={project.image.alt ?? project.name}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="grid size-full place-items-center p-6 text-center text-3xl font-medium tracking-tight text-muted-foreground sm:text-4xl">
                {project.name}
              </div>
            )}
          </div>
          {/* Visual */}
          {/* <div className="rise relative h-full w-full overflow-hidden rounded-xl bg-muted p-[10px]">
  {project.image?.src ? (
    <RevealImage
      effect="aperture"
      src={project.image.src}
      alt={project.image.alt ?? project.name}
      fill
      sizes="(min-width: 1024px) 55vw, 100vw"
      className="object-contain"
    />
  ) : (
    <div className="grid size-full place-items-center p-6 text-center text-3xl font-medium tracking-tight text-muted-foreground sm:text-4xl">
      {project.name}
    </div>
  )}
</div> */}

          {/* Info */}
          <div className="min-w-0">
            <p
              className="section-eyebrow rise flex flex-wrap items-center gap-2 text-muted-foreground!"
              style={{ '--d': '60ms' }}
            >
              {project.category && <span>{project.category}</span>}
              {project.category && project.year && <span aria-hidden="true">/</span>}
              {project.year && <span>{project.year}</span>}
            </p>

            <h3
              className="rise mt-4 text-[clamp(1.875rem,4vw,2.75rem)] leading-[1.08] font-medium tracking-tight wrap-anywhere text-foreground"
              style={{ '--d': '120ms' }}
            >
              {project.name}
            </h3>

            {project.summary && (
              <p className="card-text rise mt-4 max-w-md" style={{ '--d': '180ms' }}>
                {project.summary}
              </p>
            )}

            {showServices && services.length > 0 && (
              <ul className="rise mt-5 flex flex-wrap gap-2" style={{ '--d': '240ms' }}>
                {services.map((service) => (
                  <li key={service} className="tag">
                    {service}
                  </li>
                ))}
              </ul>
            )}

            {showOutcome && project.outcome && (
              <div className="rise mt-6 rounded-xl bg-muted p-4" style={{ '--d': '300ms' }}>
                <p className="section-eyebrow text-muted-foreground!">{outcomeLabel}</p>
                <p className="card-text mt-2 text-foreground!">{project.outcome}</p>
              </div>
            )}
            {/* 
            {project.href && (
              <div className="rise mt-6" style={{ '--d': '360ms' }}>
                <Button
                  href={project.href}
                  variant="default"
                  pill
                  rightIcon={<IconArrowUpRight stroke={2} />}
                  iconMotion="external"
                >
                  {actionLabel}
                </Button>
              </div>
            )} */}
          </div>
        </div>
      </div>
    </section>
  );
}
