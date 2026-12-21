'use client';

import { useId, useRef, useState } from 'react';
import { IconArrowRight, IconBolt, IconLayout, IconPointer } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';
import { RevealImage } from '@/components/ui/RevealImage';

// Icons can't travel through JSON, so data uses string keys
const ICONS = {
  bolt: IconBolt,
  pointer: IconPointer,
  layout: IconLayout,
};

export function Block_7({ data = {} }) {
  const { id, eyebrow, heading, description, tabs = [] } = data;

  const uid = useId();
  const tabRefs = useRef([]);
  const [activeValue, setActiveValue] = useState(tabs[0]?.value ?? '');

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.value === activeValue),
  );
  const current = tabs[activeIndex];

  if (!current) return null;

  const { content = {} } = current;

  const select = (index) => {
    const next = tabs[index];
    if (!next) return;
    setActiveValue(next.value);
    tabRefs.current[index]?.focus();
  };

  // Arrow-key navigation for the tablist (WAI-ARIA pattern)
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      select((activeIndex + 1) % tabs.length);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      select((activeIndex - 1 + tabs.length) % tabs.length);
    } else if (e.key === 'Home') {
      e.preventDefault();
      select(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      select(tabs.length - 1);
    }
  };

  return (
    <section id={id} className="section-padding overflow-hidden bg-background">
      <div className="content-container">
        {(eyebrow || heading || description) && (
          <div className="section-head mx-auto text-center">
            {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
            {heading && (
              <h2 className="section-title rise" style={{ '--d': '100ms' }}>
                {heading}
              </h2>
            )}
            {description && (
              <p className="section-lead rise" style={{ '--d': '200ms' }}>
                {description}
              </p>
            )}
          </div>
        )}

        {/* Tab list: scrolls sideways on small screens instead of wrapping */}
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label={heading ?? 'Feature highlights'}
            onKeyDown={onKeyDown}
            className="flex max-w-full scrollbar-none items-center gap-1 overflow-x-auto rounded-full bg-muted p-1.5 [&::-webkit-scrollbar]:hidden"
          >
            {tabs.map((tab, i) => {
              const Icon = ICONS[tab.icon];
              const isActive = i === activeIndex;
              return (
                <button
                  key={tab.value}
                  ref={(el) => (tabRefs.current[i] = el)}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${tab.value}`}
                  aria-selected={isActive}
                  aria-controls={`${uid}-panel-${tab.value}`}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveValue(tab.value)}
                  className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none sm:px-5 sm:py-2.5 ${
                    isActive
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {Icon && <Icon className="size-4 shrink-0" stroke={2} aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel */}
        <div
          role="tabpanel"
          id={`${uid}-panel-${current.value}`}
          aria-labelledby={`${uid}-tab-${current.value}`}
          className="mt-6 rounded-xl bg-muted p-5 sm:mt-8 sm:p-10 lg:mt-10 lg:p-16"
        >
          {/* key remounts the panel so the text and image animations replay on each tab change */}
          <div
            key={current.value}
            className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16"
          >
            {/* Copy */}
            <div className="flex flex-col items-start gap-4 text-start sm:gap-5">
              {content.badge && (
                <span className="section-eyebrow rise rounded-full bg-accent px-3.5 py-1.5 text-accent-foreground">
                  {content.badge}
                </span>
              )}

              {content.title && (
                <h3
                  className="rise text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.12] font-medium tracking-tight text-balance text-foreground"
                  style={{ '--d': '80ms' }}
                >
                  {content.title}
                </h3>
              )}

              {content.description && (
                <p className="card-text rise max-w-lg" style={{ '--d': '160ms' }}>
                  {content.description}
                </p>
              )}

              {content.cta?.label && (
                <div className="rise w-full pt-2 sm:w-auto" style={{ '--d': '240ms' }}>
                  <Button
                    href={content.cta.href}
                    variant="default"
                    size="lg"
                    pill
                    fullWidth
                    className="sm:w-auto"
                    rightIcon={<IconArrowRight stroke={2} />}
                    iconMotion="arrow"
                  >
                    {content.cta.label}
                  </Button>
                </div>
              )}
            </div>

            {/* Visual */}
            {content.image?.src && (
              <div className="flex items-center justify-center">
                <RevealImage
                  effect="fade"
                  src={content.image.src}
                  alt={content.image.alt ?? ''}
                  width={content.image.width ?? 600}
                  height={content.image.height ?? 500}
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="h-auto max-h-72 w-full object-contain sm:max-h-80 lg:max-h-[340px]"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
