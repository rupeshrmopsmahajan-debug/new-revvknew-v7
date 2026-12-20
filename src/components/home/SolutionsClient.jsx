'use client';

import { useRef } from 'react';
import { domAnimation, LazyMotion, m, MotionConfig, useInView } from 'motion/react';
import { IconArrowRight, IconCheck } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Button } from '../ui/Button';

const EASE = [0.42, 0, 0, 1];
const REVEAL_EASE = [0.22, 1, 0.36, 1];

const copyContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const copyItem = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: REVEAL_EASE } },
};

/* ---------- odometer ---------- */

function Reel({ digit, lh, delay }) {
  return (
    <span className="inline-block overflow-hidden align-top" style={{ height: lh }}>
      <m.span
        className="flex flex-col will-change-transform"
        initial={{ y: 0 }}
        animate={{ y: -digit * lh }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay }}
      >
        {Array.from({ length: 10 }, (_, d) => (
          <span key={d} className="block" style={{ height: lh, lineHeight: `${lh}px` }}>
            {d}
          </span>
        ))}
      </m.span>
    </span>
  );
}

function Odometer({ value, size, run, suffix = '' }) {
  const lh = Math.round(size * 1.05);

  return (
    <span
      className="inline-flex font-medium tabular-nums"
      style={{ fontSize: size, height: lh, lineHeight: `${lh}px` }}
      role="img"
      aria-label={`${value}${suffix}`}
    >
      <span aria-hidden="true" className="inline-flex select-none">
        {String(value)
          .split('')
          .map((char, i) => (
            <Reel key={i} digit={run ? Number(char) : 0} lh={lh} delay={0.25 + i * 0.08} />
          ))}
        {suffix}
      </span>
    </span>
  );
}

/* ---------- visuals ---------- */

function ChecklistVisual({ title, rows, stat, inView }) {
  const show = inView ? { opacity: 1, y: 0 } : undefined;

  return (
    <div className="relative mt-12 w-full max-w-95 sm:mt-14 sm:w-[min(380px,78vw)]">
      <m.div
        className="absolute -top-12 right-0 z-10 rounded-lg border border-border bg-background px-4 py-3 text-foreground shadow-xl sm:-top-20 sm:-right-1 sm:px-5 sm:py-4 md:-right-14"
        initial={{ opacity: 0, y: 20 }}
        animate={show}
        transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
      >
        <div className="text-primary">
          <Odometer value={stat.value} size={40} run={inView} suffix={stat.suffix} />
        </div>
        <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
      </m.div>

      <m.div
        className="rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-2 backdrop-blur-sm"
        initial={{ opacity: 0, y: 40 }}
        animate={show}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <div className="rounded-lg bg-card p-3.5 text-card-foreground shadow-md sm:p-4">
          <p className="pb-3 text-sm font-medium tracking-tight sm:text-base">{title}</p>
          <ul>
            {rows.map((row, i) => (
              <m.li
                key={row.label}
                className="-mx-2 flex items-center justify-between gap-3 rounded-md border-t border-border px-2 py-2.5 text-xs transition-colors duration-200 hover:bg-primary/10 motion-reduce:transition-none sm:gap-4 sm:text-sm"
                initial={{ opacity: 0, y: 12 }}
                animate={show}
                transition={{ duration: 0.65, ease: EASE, delay: 0.3 + i * 0.08 }}
              >
                <span className="flex min-w-0 items-center gap-2 text-muted-foreground">
                  <m.span
                    className="grid size-4 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : undefined}
                    transition={{
                      type: 'spring',
                      bounce: 0.45,
                      duration: 0.45,
                      delay: 0.7 + i * 0.16,
                    }}
                  >
                    <IconCheck className="size-2.5" stroke={3} aria-hidden="true" />
                  </m.span>
                  <span className="truncate">{row.label}</span>
                </span>
                <span className="shrink-0 text-right font-medium text-foreground">{row.value}</span>
              </m.li>
            ))}
          </ul>
        </div>
      </m.div>
    </div>
  );
}

function TimelineVisual({ title, weeksLabel, stages, thenLabel, note, inView }) {
  const total = stages.reduce((sum, stage) => sum + stage.weeks, 0);

  let start = 0;
  const bars = stages.map((stage) => {
    const bar = { ...stage, start };
    // eslint-disable-next-line react-hooks/immutability
    start += stage.weeks;
    return bar;
  });

  return (
    <m.div
      className="w-full max-w-110 rounded-xl border border-border bg-card p-4 text-card-foreground shadow-md sm:w-[min(440px,80vw)] sm:p-5"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm">
        <span className="font-medium text-foreground">{title}</span>
        <span className="shrink-0 text-muted-foreground tabular-nums">{weeksLabel}</span>
      </div>

      <div className="mt-4 flex h-10 overflow-hidden rounded-lg bg-muted">
        {bars.map((bar, i) => (
          <m.div
            key={bar.label}
            className={cn(
              'flex h-full min-w-0 origin-left items-center px-2.5 text-xs font-medium sm:px-3',
              i === 0 ? 'bg-primary text-primary-foreground' : 'bg-foreground text-background',
            )}
            style={{ width: `${(bar.weeks / total) * 100}%` }}
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 1 } : undefined}
            transition={{ duration: 0.85, ease: EASE, delay: 0.35 + (bar.start / total) * 1.1 }}
          >
            <span className="truncate">{bar.label}</span>
          </m.div>
        ))}
      </div>

      <div
        className="mt-2 flex justify-between text-xs text-muted-foreground tabular-nums"
        aria-hidden="true"
      >
        {Array.from({ length: total + 1 }, (_, i) => (
          <span key={i}>{i}</span>
        ))}
      </div>

      <m.p
        className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground sm:text-sm"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : undefined}
        transition={{ delay: 1.4, duration: 0.55 }}
      >
        <span className="rounded-sm bg-foreground px-1.5 py-0.5 text-xs font-medium text-background">
          {thenLabel}
        </span>
        <span>{note}</span>
      </m.p>
    </m.div>
  );
}

/* ---------- row ---------- */

// Presentation settings per row key (keys match Home.Solutions.rows in en.json).
const ROW_CONFIG = {
  marketingTeams: { Visual: ChecklistVisual, tone: 'primary', reverse: false },
  growthLeaders: { Visual: TimelineVisual, tone: 'surface', reverse: true },
};

// Faint vertical lines fading in from the panel edge.
function EdgeLines({ side }) {
  const mask = `linear-gradient(${side === 'left' ? '90deg' : '270deg'}, #000, transparent)`;

  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-y-0 w-1/4 opacity-30', `${side}-0`)}
      style={{
        backgroundImage:
          'repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 9px)',
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    />
  );
}

function FeatureRow({ row }) {
  const rowRef = useRef(null);
  const inView = useInView(rowRef, { once: true, amount: 'some' });
  const { Visual, tone, reverse } = ROW_CONFIG[row.key];

  return (
    <div
      ref={rowRef}
      className="grid w-full items-center gap-8 sm:gap-10 md:grid-cols-[5fr_7fr] md:gap-16"
    >
      <m.div
        className={cn('max-w-md', reverse && 'md:order-2')}
        variants={copyContainer}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <m.p variants={copyItem} className="section-eyebrow">
          {row.eyebrow}
        </m.p>
        <m.h2 variants={copyItem} className="section-title mt-2">
          {row.title}
        </m.h2>
        <m.p variants={copyItem} className="section-lead mt-3">
          {row.body}
        </m.p>
        <m.div variants={copyItem} className="mt-6 sm:mt-7">
          <Button
            href={row.cta.href}
            variant="outline"
            rightIcon={<IconArrowRight aria-hidden="true" />}
            iconMotion="arrow"
          >
            {row.cta.label}
          </Button>
        </m.div>
      </m.div>

      <div
        className={cn(
          'relative isolate flex w-full items-center justify-center overflow-hidden rounded-xl px-4 py-12 shadow-sm sm:px-6 sm:py-16 md:aspect-7/5 md:px-8 md:py-0',
          tone === 'primary'
            ? 'bg-linear-to-br from-primary to-[color-mix(in_oklab,var(--primary),black_35%)] text-primary-foreground'
            : 'border border-border bg-muted text-foreground',
          reverse && 'md:order-1',
        )}
      >
        <EdgeLines side="left" />
        <EdgeLines side="right" />
        <div className="relative flex w-full justify-center">
          <Visual {...row.visual} inView={inView} />
        </div>
      </div>
    </div>
  );
}

/* ---------- section ---------- */

export function SolutionsClient({ rows }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <section id="solutions" className="section-padding">
          <div className="content-container flex flex-col gap-16 sm:gap-20 md:gap-24">
            {rows.map((row) => (
              <FeatureRow key={row.key} row={row} />
            ))}
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  );
}
