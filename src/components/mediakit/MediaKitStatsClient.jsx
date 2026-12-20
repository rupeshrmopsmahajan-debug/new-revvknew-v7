'use client';

import {
  IconAward,
  IconBolt,
  IconChartBar,
  IconHeartHandshake,
  IconLeaf,
  IconMail,
  IconNews,
  IconUsers,
  IconWorld,
} from '@tabler/icons-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useId, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import ArrowPill from './ArrowPill';
import { Button } from '../ui/Button';

const ICONS = {
  IconAward,
  IconBolt,
  IconChartBar,
  IconHeartHandshake,
  IconLeaf,
  IconMail,
  IconNews,
  IconUsers,
  IconWorld,
};

const W = 820;
const H = 400;
const CX = 410;
const CY = 410;
const OUTER = 356;
const INNER = 256;

const pct = (value) => `${Number(value.toFixed(4))}%`;

function orbit(r, deg) {
  const rad = (deg * Math.PI) / 180;
  return {
    left: pct(((CX + r * Math.cos(rad)) / W) * 100),
    top: pct(((CY - r * Math.sin(rad)) / H) * 100),
  };
}

const SLOTS = [
  orbit(OUTER, 152),
  orbit(INNER, 122),
  orbit(OUTER, 90),
  orbit(INNER, 58),
  orbit(OUTER, 28),
];

function Chip({ iconName, label, featured }) {
  const Icon = ICONS[iconName] ?? IconChartBar;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap lg:text-sm',
        featured
          ? 'border-primary/30 bg-accent text-accent-foreground'
          : 'border-border bg-card text-foreground',
      )}
    >
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      {label}
    </span>
  );
}

export function MediaKitStatsClient({
  categories,
  labels,
  defaultCategory,
  ctaHref = '#download',
  className,
}) {
  const [activeId, setActiveId] = useState(defaultCategory ?? categories[0]?.id);
  const active = categories.find((c) => c.id === activeId) ?? categories[0];

  const uid = useId();
  const panelId = `${uid}-panel`;
  const tabRefs = useRef([]);

  if (!active) return null;

  const onTabKeyDown = (event, index) => {
    const last = categories.length - 1;
    const map = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in map)) return;
    event.preventDefault();
    const next = map[event.key];
    setActiveId(categories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <section aria-label={labels.ariaLabel} className="section-padding">
        <div className="content-container">
          <div className={cn('relative mx-auto w-full overflow-hidden', className)}>
            {/* Stats + orbital arcs: stacked below md, arcs from md up */}
            <div className="relative mx-auto w-full max-w-3xl md:aspect-820/400">
              <svg
                viewBox={`0 0 ${W} ${H}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 hidden h-full w-full text-foreground/15 md:block"
              >
                <defs>
                  <linearGradient id={`${uid}-fade`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
                    <stop offset="68%" stopColor="currentColor" stopOpacity="0.9" />
                    <stop offset="86%" stopColor="currentColor" stopOpacity="0.45" />
                    <stop offset="99%" stopColor="currentColor" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[OUTER, INNER].map((r) => (
                  <circle
                    key={r}
                    cx={CX}
                    cy={CY}
                    r={r}
                    fill="none"
                    stroke={`url(#${uid}-fade)`}
                    strokeWidth="1.5"
                  />
                ))}
              </svg>

              {/* Highlight chips on the arcs (md and up) */}
              <div className="absolute inset-0 hidden md:block" aria-hidden="true">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    className="absolute inset-0"
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    variants={{
                      hidden: { opacity: 0, transition: { duration: 0.12 } },
                      show: { opacity: 1, transition: { staggerChildren: 0.05 } },
                    }}
                  >
                    {active.highlights.slice(0, SLOTS.length).map((item, i) => (
                      <div
                        key={item.key}
                        style={SLOTS[i]}
                        className="absolute -translate-x-1/2 -translate-y-1/2"
                      >
                        <motion.div
                          variants={{
                            hidden: { opacity: 0, scale: 0.92 },
                            show: { opacity: 1, scale: 1 },
                          }}
                          transition={{ duration: 0.2, ease: 'easeOut' }}
                        >
                          <Chip iconName={item.icon} label={item.label} featured={i === 2} />
                        </motion.div>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* KPI stats: inside the dome from md up, stacked cards below */}
              <div
                role="tabpanel"
                id={panelId}
                aria-labelledby={`${uid}-tab-${active.id}`}
                aria-live="polite"
                className="w-full md:absolute md:bottom-5 md:left-1/2 md:max-w-sm md:-translate-x-1/2 md:px-2"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.dl
                    key={active.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="grid grid-cols-3 gap-2 text-center md:gap-4"
                  >
                    {active.stats.slice(0, 3).map((stat) => (
                      <div
                        key={stat.key}
                        className="flex min-w-0 flex-col items-center rounded-lg border border-border bg-background px-2 py-3 md:border-0 md:bg-transparent md:p-0"
                      >
                        <dt className="order-2 mt-1 text-[11px] leading-tight font-medium text-balance text-muted-foreground md:text-xs">
                          {stat.label}
                        </dt>
                        <dd className="order-1 text-xl font-semibold tracking-tight text-foreground tabular-nums md:text-2xl lg:text-3xl">
                          {stat.value}
                        </dd>
                      </div>
                    ))}
                  </motion.dl>
                </AnimatePresence>
              </div>
            </div>

            {/* Mobile highlights (no arcs below md) */}
            <ul className="mt-4 flex flex-wrap justify-center gap-2 md:hidden">
              {active.highlights.map((item, i) => (
                <li key={item.key}>
                  <Chip iconName={item.icon} label={item.label} featured={i === 2} />
                </li>
              ))}
            </ul>

            {/* Headline, tabs, CTA */}
            <div className="mt-8 flex flex-col items-center text-center md:mt-4">
              <h2 className="section-title max-w-xl">{labels.headline}</h2>

              <div
                role="tablist"
                aria-label={labels.tabsLabel}
                className="mt-6 flex w-full flex-wrap items-center justify-center gap-2 sm:gap-2.5 md:mt-8"
              >
                {categories.map((category, index) => {
                  const isActive = category.id === active.id;
                  const Icon = ICONS[category.icon];
                  return (
                    <Button
                      key={category.id}
                      ref={(el) => {
                        tabRefs.current[index] = el;
                      }}
                      id={`${uid}-tab-${category.id}`}
                      type="button"
                      role="tab"
                      variant="secondary"
                      aria-selected={isActive}
                      aria-controls={isActive ? panelId : undefined}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveId(category.id)}
                      onKeyDown={(e) => onTabKeyDown(e, index)}
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none sm:px-4 sm:text-sm',
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground'
                          : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
                      )}
                    >
                      {Icon && <Icon aria-hidden="true" className="size-4 shrink-0" />}
                      {category.label}
                    </Button>
                  );
                })}
              </div>

              {ctaHref && (
                <ArrowPill href={ctaHref} className="mt-8">
                  {labels.cta}
                </ArrowPill>
              )}
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
