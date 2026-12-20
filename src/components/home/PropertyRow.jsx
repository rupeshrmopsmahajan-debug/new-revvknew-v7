'use client';

import { useId, useState } from 'react';
import Image from 'next/image';
import { IconArrowNarrowRight, IconArrowRight, IconExternalLink } from '@tabler/icons-react';
import { Link } from '@/features/i18n/navigation';
import { cn } from '@/lib/cn';
import { Button } from '../ui/Button';

// `expanded:` is a custom variant (see property-row.css): the row is open when it is tapped open
// on mobile, or hovered / keyboard-focused on desktop.

// Stretches the title link over the whole row (disabled on mobile, where the row is a toggle).
const stretchedLink = 'outline-none after:absolute after:inset-0 max-md:pointer-events-none';

const ctaClass = 'border-white/25 bg-black/45 text-white';

export function PropertyRow({ index, title, location, description, cta, href, src, stats }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  const isExternal = /^https?:\/\//.test(href);
  const CtaIcon = isExternal ? IconExternalLink : IconArrowRight;
  const iconMotion = isExternal ? 'external' : 'arrow';

  return (
    <article
      data-open={open}
      className={cn(
        'property-row relative flex h-24 w-full flex-col justify-between overflow-hidden rounded-lg border-b border-border bg-background',
        'transition-[height,background-color] duration-500 ease-out motion-reduce:transition-none',
        'max-md:expanded:h-120 md:expanded:h-104 md:expanded:bg-card',
        'has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-inset',
      )}
    >
      {/* Background image + gradients (decorative) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-out motion-reduce:transition-none expanded:opacity-100"
      >
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 1280px) 1216px, 100vw"
          className="scale-105 object-cover transition-transform duration-700 ease-out motion-reduce:transition-none expanded:scale-100"
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-black/95 via-black/60 to-transparent" />
      </div>

      {/* Always-visible row */}
      <div className="relative flex h-24 w-full shrink-0 items-center justify-between px-4 sm:px-8 md:px-10">
        {/* Mobile-only toggle: covers the row, taps expand/collapse instead of navigating */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={title}
          className="absolute inset-0 z-10 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset md:hidden"
        />

        <div className="flex items-center gap-6 md:gap-12">
          <span
            aria-hidden="true"
            className="font-mono text-sm font-medium text-muted-foreground transition-colors duration-300 expanded:text-white/75"
          >
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="flex flex-col">
            <h3 className="text-2xl font-medium tracking-tight text-foreground uppercase transition-colors duration-300 md:text-4xl expanded:text-white">
              {isExternal ? (
                <a href={href} target="_blank" rel="noreferrer" className={stretchedLink}>
                  {title}
                </a>
              ) : (
                <Link href={href} className={stretchedLink}>
                  {title}
                </Link>
              )}
            </h3>
            <p className="text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 md:hidden expanded:text-white/80">
              {location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 md:gap-8">
          <p className="hidden text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-300 md:block expanded:text-white/80">
            {location}
          </p>

          <span
            aria-hidden="true"
            className="flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground transition-[scale,background-color,border-color,color] duration-300 ease-out motion-reduce:transition-none expanded:border-primary expanded:bg-primary expanded:text-primary-foreground md:expanded:scale-110"
          >
            <IconArrowNarrowRight
              className="size-5 transition-transform duration-300 ease-out motion-reduce:transition-none expanded:-rotate-45"
              stroke={1.75}
            />
          </span>
        </div>
      </div>

      {/* Expanded content */}
      <div
        id={panelId}
        className={cn(
          'relative flex w-full flex-col items-start gap-6 px-4 pb-6 sm:px-8 md:flex-row md:items-end md:justify-between md:px-10 md:pb-8',
          'pointer-events-none translate-y-4 opacity-0 transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none expanded:translate-y-0 expanded:opacity-100',
          // mobile: hidden from everything until opened; desktop is click-through (title link covers the row)
          'max-md:invisible max-md:expanded:pointer-events-auto max-md:expanded:visible max-md:expanded:delay-150',
        )}
      >
        <div className="flex max-w-md flex-col items-start gap-4">
          <p className="card-text text-white">{description}</p>

          {/* Mobile: real link */}
          <Button
            href={href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noreferrer' : undefined}
            size="xl"
            pill
            variant="outline"
            rightIcon={<CtaIcon aria-hidden="true" />}
            iconMotion={iconMotion}
            className={cn(ctaClass, 'mt-1 md:hidden')}
          >
            {cta}
          </Button>

          {/* Desktop: decorative, the stretched title link handles the click */}
          <Button
            as="span"
            size="xl"
            pill
            variant="outline"
            rightIcon={<CtaIcon aria-hidden="true" />}
            iconMotion={iconMotion}
            className={cn(ctaClass, 'mt-1 hidden md:inline-flex')}
          >
            {cta}
          </Button>
        </div>

        <dl className="grid w-full grid-cols-3 gap-4 rounded-lg border border-white/15 bg-black/45 p-4 text-white shadow-lg backdrop-blur-md md:w-auto md:min-w-68">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-[11px] font-medium text-white/65">{stat.label}</dt>
              <dd className="text-base font-medium tracking-tight tabular-nums">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
