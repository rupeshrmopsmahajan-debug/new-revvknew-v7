'use client';

import { useId, useState } from 'react';
import { IconPlus } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { RevealImage } from '../ui/RevealImage';

export function FaqAccordion({ eyebrow, title, lead, contact, items }) {
  const uid = useId();
  const [open, setOpen] = useState(0);
  // Keep the image anchored to the last opened item when all accordions are closed.
  const [shown, setShown] = useState(0);
  // An image mounts the first time its question opens, so only the visible one loads up front.
  const [visited, setVisited] = useState(() => new Set([0]));

  const toggle = (index) => {
    if (open === index) {
      setOpen(null);
      return;
    }
    setOpen(index);
    setShown(index);
    setVisited((prev) => (prev.has(index) ? prev : new Set(prev).add(index)));
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="content-container section-padding">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="pt-4 sm:pt-6 lg:pt-10">
          <header className="section-head">
            <p className="section-eyebrow">{eyebrow}</p>
            <h2 id="faq-title" className="section-title mt-2">
              {title}
            </h2>
            <p className="section-lead mt-3 text-pretty">{lead}</p>
            <p className="card-text mt-6">{contact}</p>
          </header>

          <div className="border-t border-border">
            {items.map(({ question, answer }, i) => {
              const isOpen = open === i;
              const buttonId = `${uid}-q${i}`;
              const panelId = `${uid}-a${i}`;

              return (
                <div key={question} className="border-b border-border last:border-0">
                  <h3>
                    <button
                      type="button"
                      id={buttonId}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(i)}
                      className="group flex w-full items-center justify-between gap-6 rounded-md py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
                    >
                      <span
                        className={cn(
                          'text-lg leading-snug font-medium tracking-tight transition-colors duration-300 motion-reduce:transition-none',
                          isOpen
                            ? 'text-foreground'
                            : 'text-muted-foreground group-hover:text-foreground',
                        )}
                      >
                        {question}
                      </span>
                      <span
                        className={cn(
                          'grid size-8 shrink-0 place-items-center rounded-full border transition-colors duration-300 motion-reduce:transition-none',
                          isOpen
                            ? 'border-muted bg-secondary text-primary-foreground'
                            : 'border-border bg-card text-foreground group-hover:border-secondary/60',
                        )}
                      >
                        <IconPlus
                          aria-hidden="true"
                          stroke={1.75}
                          className={cn(
                            'size-4 transition-transform duration-300 motion-reduce:transition-none',
                            isOpen && 'rotate-45',
                          )}
                        />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!isOpen}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none',
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="card-text pr-14 pb-6 text-pretty">{answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative isolate aspect-4/3 overflow-hidden rounded-xl lg:sticky lg:top-(--sticky-top) lg:aspect-auto lg:h-[calc(100svh-var(--sticky-top)-1.5rem)] lg:self-start lg:[--sticky-top:calc(var(--header-h-lg,4.75rem)+1.5rem)]">
          {items.map(
            (item, i) =>
              visited.has(i) && (
                // Fade/zoom sits on a wrapper so it doesn't clash with RevealImage's clip-path transition
                <div
                  key={item.question}
                  className={cn(
                    'absolute inset-0 transition-[opacity,scale] duration-700 ease-out motion-reduce:transition-none',
                    shown === i ? 'scale-100 opacity-100' : 'scale-105 opacity-0',
                  )}
                >
                  <RevealImage
                    src={item.img}
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ),
          )}
          {/* <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-linear-to-t from-primary/70 via-primary/15 to-transparent"
          /> */}
        </div>
      </div>
    </section>
  );
}
