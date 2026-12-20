'use client';

import {
  IconHeartPlus,
  IconHeartFilled,
  IconBuildingSkyscraper,
  IconPalette,
  IconRocket,
  IconBrandStripe,
  IconPlug,
} from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';
import CountUpValue from '@/components/ui/CountUpValue';
import { Reveal } from '@/components/ui/Reveal';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

const d = {
  testimonials: [
    {
      id: 0,
      name: 'Sarah Chen',
      designation: 'Finance Lead',
      parts: [
        { text: 'Paidin', highlight: true },
        {
          text: ' has completely changed how we collect payments. Reminders go out on their own and ',
        },
        { text: 'nothing slips through the cracks', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 1,
      name: 'Alex Rodriguez',
      designation: 'Agency Owner',
      parts: [
        { text: 'The ' },
        { text: 'dashboard', highlight: true },
        { text: ' is clear and consistent. I can see paid, pending and overdue invoices in ' },
        { text: 'seconds', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 2,
      name: 'David Kim',
      designation: 'Operations Manager',
      parts: [
        { text: 'After adopting ' },
        { text: 'Paidin', highlight: true },
        { text: ', our payouts arrived 35% faster and the ' },
        { text: 'reporting saves hours', highlight: true },
        { text: ' every month.' },
      ],
    },
  ],
  dashboard: {
    title: 'Intuitive dashboard experience',
    brand: 'Paidin',
    text: 'Simplify your billing workflow with a clean dashboard that gives you actionable insights out of the box.',
  },
  ecosystem: {
    title: 'Seamless integration ecosystem',
    brand: 'Paidin',
    text: 'Connect your favorite tools through a smart, API-ready architecture and remove data silos in seconds.',
    integrations: [
      {
        name: 'Stripe',
        desc: 'Accept cards and bank transfers with instant reconciliation',
        icon: IconBrandStripe,
      },
      {
        name: 'Zapier',
        desc: 'Automate workflows across thousands of connected apps',
        icon: IconPlug,
      },
      {
        name: 'Figma',
        desc: 'Import brand assets to style your invoice templates',
        icon: IconPalette,
      },
      {
        name: 'Vercel',
        desc: 'Deploy your payment pages globally in one click',
        icon: IconRocket,
      },
    ],
  },
  stats: [
    { value: '1,200+', label: 'Stars on GitHub' },
    { value: '22M', label: 'Active users' },
    { value: '500+', label: 'Powered apps' },
  ],
  quote: {
    text: 'Using Paidin has been like unlocking a new level of productivity. It is the perfect mix of simplicity and flexibility for our billing.',
    author: 'Saurabh, CEO',
    company: 'Northwind',
  },
};

export function Block_3() {
  const [saved, setSaved] = useState(() => new Set());

  const toggle = (name) =>
    setSaved((prev) => {
      const next = new Set(prev);
      // eslint-disable-next-line @typescript-eslint/no-unused-expressions
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });

  return (
    <section id="showcase" className="section-padding">
      <div className="content-container">
        {/* Two feature blocks */}
        <div className="grid overflow-hidden rounded-xl border border-border lg:grid-cols-2">
          {/* Left: testimonial stack */}
          <div className="flex flex-col items-start justify-center border-b border-border p-4 sm:p-6 lg:border-r lg:border-b-0 lg:p-8">
            <div className="relative mb-4 w-full sm:mb-6">
              <div className="pointer-events-none absolute inset-x-0 -bottom-2 z-10 h-16 bg-linear-to-t from-background to-transparent sm:h-20 lg:h-24" />
              <CardStack items={d.testimonials} />
            </div>

            <h3 className="text-lg leading-relaxed font-normal text-foreground sm:text-xl lg:text-2xl">
              {d.dashboard.title} <span className="text-primary">{d.dashboard.brand}</span>{' '}
              <span className="text-sm text-muted-foreground sm:text-base lg:text-lg">
                {d.dashboard.text}
              </span>
            </h3>
          </div>

          {/* Right: integrations */}
          <div className="flex flex-col items-center justify-start p-4 sm:p-6 lg:p-8">
            <h3 className="mb-4 text-lg leading-relaxed font-normal text-foreground sm:mb-6 sm:text-xl lg:text-2xl">
              {d.ecosystem.title} <span className="text-primary">{d.ecosystem.brand}</span>{' '}
              <span className="text-sm text-muted-foreground sm:text-base lg:text-lg">
                {d.ecosystem.text}
              </span>
            </h3>

            <div className="relative mt-auto w-full">
              {/* soft primary glow */}
              {/* //https://21st.dev/community/components/s/stat?preview=%2F%40mohammadshehadeh%2Fcomponents%2Ffeature-10 */}
              <div className="relative z-10 w-full space-y-3 rounded-xl border border-border bg-card p-3 sm:p-4 lg:p-5">
                {d.ecosystem.integrations.map(({ icon: Icon, name, desc }) => {
                  const isSaved = saved.has(name);
                  return (
                    <div
                      key={name}
                      className="flex items-center justify-between gap-2 rounded-lg border border-border p-2 transition hover:bg-muted/60 sm:p-3"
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
                        variant={isSaved ? 'soft' : 'outline'}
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
          </div>
        </div>

        {/* Stats + quote */}
        <div className="mt-12 grid gap-8 sm:mt-16 lg:mt-20 lg:grid-cols-2 lg:gap-12 xl:gap-16">
          <div className="flex items-center justify-center p-4 sm:p-6">
            <dl className="grid w-full grid-cols-3 gap-6 text-center sm:gap-8 sm:text-left">
              {d.stats.map((s) => (
                <div key={s.label} className="space-y-2 sm:space-y-3">
                  <dd className="order-1">
                    <CountUpValue
                      value={s.value}
                      className="block text-2xl font-medium text-foreground sm:text-3xl lg:text-4xl"
                    />
                  </dd>
                  <dt className="card-text">{s.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          <Reveal>
            <blockquote className="border-l-2 border-primary/40 pl-4 sm:pl-6 lg:pl-8">
              <p className="text-sm leading-relaxed text-pretty text-muted-foreground sm:text-base lg:text-lg">
                “{d.quote.text}”
              </p>
              <footer className="mt-4 space-y-3 sm:mt-6">
                <cite className="block text-sm font-medium text-foreground not-italic sm:text-base">
                  {d.quote.author}
                </cite>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <IconBuildingSkyscraper stroke={1.75} className="size-6" aria-hidden="true" />
                  <span className="text-base font-semibold tracking-tight">{d.quote.company}</span>
                </span>
              </footer>
            </blockquote>
          </Reveal>
        </div>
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
    if (reduceMotion) return;

    timer.current = setInterval(() => {
      setCards((prev) => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, interval);

    return () => clearInterval(timer.current);
  }, [interval, reduceMotion]);

  return (
    <div className="relative mx-auto my-4 h-48 w-full pt-6 md:w-96">
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          className="absolute flex h-48 w-full flex-col justify-between rounded-xl border border-border bg-card p-4 shadow-lg md:w-96"
          style={{ transformOrigin: 'top center' }}
          animate={{
            top: index * -offset,
            scale: 1 - index * scaleFactor,
            zIndex: cards.length - index,
          }}
        >
          <p className="card-text text-foreground/80">
            {card.parts.map((part, i) =>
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
