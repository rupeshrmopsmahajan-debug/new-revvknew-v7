'use client';

import { useEffect, useRef, useState } from 'react';
import {
  IconBrandStripe,
  IconBuildingSkyscraper,
  IconHeartFilled,
  IconHeartPlus,
  IconPalette,
  IconPlug,
  IconQuote,
  IconRocket,
} from '@tabler/icons-react';
import { motion, useReducedMotion } from 'motion/react';

import { Button } from '@/components/ui/Button';
import CountUpValue from '@/components/ui/CountUpValue';
import { cn } from '@/lib/cn';

// Icons can't travel through JSON, so data uses string keys
const ICONS = {
  stripe: IconBrandStripe,
  zapier: IconPlug,
  figma: IconPalette,
  vercel: IconRocket,
};

export function Block_3({ data = {} }) {
  const { id, testimonials = [], dashboard, ecosystem, stats = [], quote } = data;
  const integrations = ecosystem?.integrations ?? [];

  const [saved, setSaved] = useState(() => new Set());

  const toggle = (name) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  return (
    <section id={id} className="section-padding overflow-hidden bg-background">
      <div className="content-container">
        {/* Two feature panels */}
        {(testimonials.length > 0 || integrations.length > 0) && (
          <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
            {/* Left: testimonial stack */}
            {testimonials.length > 0 && (
              <div className="rise flex flex-col items-start justify-center rounded-xl bg-muted p-4 sm:p-6 lg:p-8">
                <div className="relative mb-4 w-full sm:mb-6">
                  <div className="pointer-events-none absolute inset-x-0 -bottom-2 z-10 h-16 bg-linear-to-t from-muted to-transparent sm:h-20 lg:h-24" />
                  <CardStack items={testimonials} />
                </div>

                {dashboard && (
                  <h3 className="text-lg leading-relaxed font-normal text-foreground sm:text-xl lg:text-2xl">
                    {dashboard.title}{' '}
                    {dashboard.brand && <span className="text-primary">{dashboard.brand}</span>}{' '}
                    <span className="text-sm text-muted-foreground sm:text-base lg:text-lg">
                      {dashboard.text}
                    </span>
                  </h3>
                )}
              </div>
            )}

            {/* Right: integrations */}
            {integrations.length > 0 && (
              <div
                className="rise flex flex-col items-center justify-start rounded-xl bg-muted p-4 sm:p-6 lg:p-8"
                style={{ '--d': '100ms' }}
              >
                {ecosystem?.title && (
                  <h3 className="mb-4 text-lg leading-relaxed font-normal text-foreground sm:mb-6 sm:text-xl lg:text-2xl">
                    {ecosystem.title}{' '}
                    {ecosystem.brand && <span className="text-primary">{ecosystem.brand}</span>}{' '}
                    <span className="text-sm text-muted-foreground sm:text-base lg:text-lg">
                      {ecosystem.text}
                    </span>
                  </h3>
                )}

                <div className="mt-auto w-full space-y-3 rounded-xl bg-card p-3 sm:p-4 lg:p-5">
                  {integrations.map(({ icon, name, desc }) => {
                    const Icon = ICONS[icon] ?? IconPlug;
                    const isSaved = saved.has(name);
                    return (
                      <div
                        key={name}
                        className="flex items-center justify-between gap-2 rounded-lg bg-muted/60 p-2 transition-colors hover:bg-muted sm:p-3"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
                          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground sm:size-9">
                            <Icon stroke={1.75} className="size-4 sm:size-5" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-xs font-medium text-foreground sm:text-sm">
                              {name}
                            </p>
                            <p className="line-clamp-1 text-xs text-muted-foreground sm:line-clamp-2">
                              {desc}
                            </p>
                          </div>
                        </div>
                        <Button
                          size="icon-sm"
                          variant={isSaved ? 'default' : 'soft'}
                          pill
                          aria-label={isSaved ? `Remove ${name}` : `Add ${name}`}
                          aria-pressed={isSaved}
                          onClick={() => toggle(name)}
                        >
                          {isSaved ? (
                            <IconHeartFilled className="size-4" />
                          ) : (
                            <IconHeartPlus stroke={2} className="size-4" />
                          )}
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Stats + quote */}
        {(stats.length > 0 || quote?.text) && (
          <div className="mt-12 grid items-center gap-8 sm:mt-16 lg:mt-20 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            {stats.length > 0 && (
              <dl className="grid w-full grid-cols-3 gap-4 text-center sm:gap-8 sm:text-start">
                {stats.map((s) => (
                  <div key={s.label} className="space-y-2 sm:space-y-3">
                    <dd>
                      <CountUpValue
                        value={s.value}
                        className="block text-2xl font-medium text-foreground sm:text-3xl lg:text-4xl"
                      />
                    </dd>
                    <dt className="card-text">{s.label}</dt>
                  </div>
                ))}
              </dl>
            )}

            {quote?.text && (
              <blockquote className="space-y-4 sm:space-y-6">
                <IconQuote stroke={1.75} className="size-8 text-primary" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base lg:text-lg">
                  {quote.text}
                </p>
                <footer className="space-y-3">
                  {quote.author && (
                    <cite className="block text-sm font-medium text-foreground not-italic sm:text-base">
                      {quote.author}
                    </cite>
                  )}
                  {quote.company && (
                    <span className="inline-flex items-center gap-2 text-muted-foreground">
                      <IconBuildingSkyscraper stroke={1.75} className="size-6" aria-hidden="true" />
                      <span className="text-base font-semibold tracking-tight">
                        {quote.company}
                      </span>
                    </span>
                  )}
                </footer>
              </blockquote>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function Highlight({ children, className }) {
  return (
    <span
      className={cn(
        'rounded-sm bg-accent px-1 py-0.5 font-semibold text-accent-foreground',
        className,
      )}
    >
      {children}
    </span>
  );
}

function CardStack({ items, offset = 10, scaleFactor = 0.06, interval = 5000 }) {
  const reduceMotion = useReducedMotion();
  const [cards, setCards] = useState(items);
  const timer = useRef(null);

  useEffect(() => {
    if (reduceMotion || items.length < 2) return;

    timer.current = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, interval);

    return () => clearInterval(timer.current);
  }, [interval, reduceMotion, items.length]);

  return (
    <div className="relative mx-auto my-4 h-48 w-full pt-6 md:w-96">
      {cards.map((card, index) => (
        <motion.div
          key={card.id ?? card.name}
          className="absolute flex h-48 w-full flex-col justify-between rounded-xl bg-card p-4 md:w-96"
          style={{ transformOrigin: 'top center' }}
          animate={{
            top: index * -offset,
            scale: 1 - index * scaleFactor,
            zIndex: cards.length - index,
          }}
        >
          <p className="card-text text-foreground/80">
            {card.parts?.map((part, i) =>
              part.highlight ? (
                <Highlight key={i}>{part.text}</Highlight>
              ) : (
                <span key={i}>{part.text}</span>
              ),
            )}
          </p>
          <div>
            <p className="font-medium text-foreground">{card.name}</p>
            <p className="text-sm text-muted-foreground">{card.designation}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
