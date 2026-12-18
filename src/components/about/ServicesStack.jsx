'use client';

import { memo, useId, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { cn } from '@/lib/cn';
import { RevealImage } from '../ui/RevealImage';

const ACCENTS = [
  'var(--primary)',
  'var(--primary)',
  'var(--primary)',
  'var(--primary)',
 
];

const EASE = [0.16, 1, 0.3, 1];

const reveal = (reduced, from, delay = 0, duration = 0.6) => ({
  initial: reduced ? false : { opacity: 0, ...from },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration, delay, ease: EASE },
});

const pad = (n) => String(n).padStart(2, '0');

const ServiceCard = memo(function ServiceCard({ item, index, total, progress, dim, reduced }) {
  const headingId = useId();
  const accent = item.accent ?? ACCENTS[index % ACCENTS.length];
  const media = item.image?.src ? item.image : null;

  const animateStack = dim && !reduced && index < total - 1;
  const start = index / total;
  const targetScale = animateStack ? 1 - (total - 1 - index) * 0.03 : 1;

  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const overlayOpacity = useTransform(progress, [start, 1], [0, animateStack ? 0.5 : 0]);

  return (
    <li
      className="sticky list-none"
      style={{ top: `calc(var(--stack-top) + ${index} * var(--stack-step))` }}
    >
      <motion.article
        aria-labelledby={headingId}
        style={{ scale, transformOrigin: 'top center', '--card-accent': accent }}
        className="relative min-h-124 w-full overflow-hidden rounded-t-xl border border-b-0 border-border bg-card text-card-foreground shadow-lg will-change-transform sm:min-h-140"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 80% at 88% 8%, color-mix(in oklab, var(--card-accent) 18%, transparent) 0%, transparent 100%)',
          }}
        />

        <motion.div
          aria-hidden="true"
          style={{ opacity: overlayOpacity }}
          className="pointer-events-none absolute inset-0 z-20 bg-background"
        />

        <div className="content-container relative z-10 grid grid-cols-1 gap-y-6 pt-8 pb-14 sm:pt-10 sm:pb-20 md:grid-cols-12 md:items-start md:gap-x-8">
          <div className="flex flex-row items-baseline justify-between gap-4 md:col-span-4 md:flex-col md:justify-start">
            <div className="overflow-hidden">
              <motion.span
                {...reveal(reduced, { y: '35%' }, 0, 0.65)}
                aria-hidden="true"
                className="block text-[4rem] leading-[0.86] font-medium tracking-tighter tabular-nums select-none sm:text-[6rem] lg:text-[7.5rem]"
                style={{ color: 'color-mix(in oklab, var(--card-accent) 42%, var(--foreground))' }}
              >
                {pad(item.indexLabel ?? index + 1)}
              </motion.span>
            </div>

            {/* {item.category && (
              <motion.span {...reveal(reduced, { y: 10 }, 0.05, 0.5)} className="tag gap-2 md:mt-5">
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full"
                  style={{ backgroundColor: 'var(--card-accent)' }}
                />
                <span>{item.category}</span>
              </motion.span>
            )} */}
          </div>

          <div className="flex flex-col md:col-span-8">
            <motion.h3
              id={headingId}
              {...reveal(reduced, { y: 18 }, 0.08, 0.65)}
              className="max-w-140 text-[1.625rem] leading-[1.1] font-medium tracking-tight text-balance text-card-foreground sm:text-[2.125rem] lg:text-[2.5rem]"
            >
              {item.headline}
            </motion.h3>

            <div className="mt-7 grid gap-6 lg:grid-cols-5 lg:items-start">
              {media && (
                <motion.figure
                  {...reveal(reduced, { y: 16 }, 0.12, 0.65)}
                  className="relative aspect-video w-full overflow-hidden lg:col-span-3"
                >
                  <RevealImage
                    src={media.src}
                    alt={media.alt ?? item.headline}
                    fill
                    sizes="(min-width: 1024px) 420px, (min-width: 640px) 60vw, 90vw"
                    className="object-cover"
                  />
                </motion.figure>
              )}

              <motion.p
                {...reveal(reduced, { y: 12 }, 0.16, 0.58)}
                className={cn('card-text', media ? 'lg:col-span-2' : 'max-w-130 lg:col-span-5')}
              >
                {item.description}
              </motion.p>
            </div>
          </div>
        </div>
      </motion.article>
    </li>
  );
});

export function ServicesStack({ items, enableStackDimming = true }) {
  const reduced = Boolean(useReducedMotion());
  const listRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start start', 'end end'],
  });

  if (!items?.length) return null;

  return (
    <ol
      ref={listRef}
      className="relative m-0 flex flex-col p-0 pt-2 [--stack-step:0.5rem] [--stack-top:--spacing(16)] sm:pt-4 sm:[--stack-step:0.875rem] sm:[--stack-top:--spacing(20)]"
    >
      {items.map((item, i) => (
        <ServiceCard
          key={item.id ?? `${i}-${item.headline}`}
          item={item}
          index={i}
          total={items.length}
          progress={scrollYProgress}
          dim={enableStackDimming}
          reduced={reduced}
        />
      ))}
    </ol>
  );
}