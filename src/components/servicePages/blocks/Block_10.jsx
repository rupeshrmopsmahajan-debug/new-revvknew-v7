'use client';

import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

import { cn } from '@/lib/cn';
import { FluidAuraCanvas } from './FluidAuraCanvas';
import { PALETTE_ORDER, PALETTE_SPECS } from './fluidAura';

const EASE = 'ease-[cubic-bezier(0.22,1,0.36,1)]';

export function Block_10({ data = {} }) {
  const {
    id,
    eyebrow,
    heading,
    lead,
    srHeading = 'Key impact metrics',
    items = [],
    speed: rawSpeed = 1,
    interactive = true,
    defaultActiveIndex = -1,
  } = data;

  const headingId = useId();
  const reducedMotion = useReducedMotion() ?? false;

  const speed = Number.isFinite(rawSpeed) ? Math.min(3, Math.max(0.2, rawSpeed)) : 1;
  const clampedDefault =
    Number.isInteger(defaultActiveIndex) &&
    defaultActiveIndex >= 0 &&
    defaultActiveIndex < items.length
      ? defaultActiveIndex
      : -1;

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [pinnedIndex, setPinnedIndex] = useState(clampedDefault);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPinnedIndex(clampedDefault);
  }, [clampedDefault]);

  const handleActivate = useCallback((i) => setHoveredIndex(i), []);
  const handleDeactivate = useCallback((i) => setHoveredIndex((p) => (p === i ? null : p)), []);
  const handleTogglePin = useCallback((i) => setPinnedIndex((p) => (p === i ? -1 : i)), []);

  if (items.length === 0) return null;

  const activeIndex = hoveredIndex !== null ? hoveredIndex : pinnedIndex;

  const colClass =
    items.length === 1
      ? 'grid-cols-1'
      : items.length === 2
        ? 'grid-cols-1 sm:grid-cols-2'
        : items.length === 4
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
          : 'grid-cols-1 md:grid-cols-3';

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="section-padding overflow-hidden bg-background text-foreground"
    >
      <div className="content-container">
        {heading || lead || eyebrow ? (
          <div className="section-head mx-auto text-center">
            {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
            {heading && (
              <h2 id={headingId} className="section-title rise" style={{ '--d': '100ms' }}>
                {heading}
              </h2>
            )}
            {lead && (
              <p className="section-lead rise" style={{ '--d': '200ms' }}>
                {lead}
              </p>
            )}
          </div>
        ) : (
          <h2 id={headingId} className="sr-only">
            {srHeading}
          </h2>
        )}

        <div role="list" className={cn('grid gap-4 sm:gap-5', colClass)}>
          {items.map((item, idx) => {
            const palette =
              item.palette && item.palette in PALETTE_SPECS
                ? item.palette
                : PALETTE_ORDER[idx % PALETTE_ORDER.length];

            return (
              <FluidStatCard
                key={item.id ?? `${item.value}-${idx}`}
                item={item}
                index={idx}
                palette={palette}
                isActive={activeIndex === idx}
                speed={speed}
                interactive={interactive}
                reducedMotion={reducedMotion}
                onActivate={handleActivate}
                onDeactivate={handleDeactivate}
                onTogglePin={handleTogglePin}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FluidStatCard({
  item,
  index,
  palette,
  isActive,
  speed,
  interactive,
  reducedMotion,
  onActivate,
  onDeactivate,
  onTogglePin,
}) {
  const pointerRef = useRef({ x: 0.72, y: 0.68, inside: false });

  const handlePointerMove = useCallback(
    (e) => {
      if (!interactive) return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerRef.current.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointerRef.current.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
      pointerRef.current.inside = true;
    },
    [interactive],
  );

  const handlePointerEnter = useCallback(
    (e) => {
      if (e.pointerType === 'touch') return;
      handlePointerMove(e);
      onActivate(index);
    },
    [handlePointerMove, index, onActivate],
  );

  const handlePointerLeave = useCallback(
    (e) => {
      if (e.pointerType === 'touch') return;
      pointerRef.current.inside = false;
      onDeactivate(index);
    },
    [index, onDeactivate],
  );

  const handlePointerUp = useCallback(
    (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        handlePointerMove(e);
        onTogglePin(index);
      }
    },
    [handlePointerMove, index, onTogglePin],
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onTogglePin(index);
      }
    },
    [index, onTogglePin],
  );

  return (
    <motion.article
      role="listitem"
      tabIndex={0}
      aria-label={`${item.value}${item.suffix ?? ''}: ${item.description}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerUp={handlePointerUp}
      onFocus={() => onActivate(index)}
      onBlur={() => onDeactivate(index)}
      onKeyDown={handleKeyDown}
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex min-h-64 cursor-pointer flex-col justify-between gap-8 overflow-hidden rounded-xl bg-muted p-6 outline-none select-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-80 sm:p-8 lg:min-h-96 lg:p-9"
    >
      <FluidAuraCanvas
        palette={palette}
        isActive={isActive}
        speed={speed}
        interactive={interactive}
        pointerRef={pointerRef}
        reducedMotion={reducedMotion}
      />

      <div className="relative z-10 flex items-start">
        <span
          className={cn(
            'text-[2.75rem] leading-[0.98] font-medium tracking-[-0.035em] tabular-nums transition-colors duration-500 sm:text-[3.5rem] lg:text-[4rem]',
            EASE,
            isActive ? 'text-white' : 'text-foreground',
          )}
        >
          {item.value}
        </span>
        {item.suffix && (
          <span
            className={cn(
              'mt-1 ml-1.5 text-[1.25rem] leading-none font-medium transition-colors duration-500 sm:text-[1.5rem] lg:text-[1.65rem]',
              EASE,
              isActive ? 'text-white/95' : 'text-foreground',
            )}
          >
            {item.suffix}
          </span>
        )}
      </div>

      <p
        className={cn(
          'relative z-10 max-w-[30ch] text-sm leading-relaxed transition-colors duration-500 sm:text-[15px]',
          EASE,
          isActive ? 'text-white/95' : 'text-muted-foreground',
        )}
      >
        {item.description}
      </p>
    </motion.article>
  );
}
