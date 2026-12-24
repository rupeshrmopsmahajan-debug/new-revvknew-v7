import { IconArrowRight } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';
import { RevealImage } from '@/components/ui/RevealImage';

export function Block_13({ data = {} }) {
  const { id, eyebrow, heading, lead, cta, background } = data;

  return (
    <section id={id} className="section-padding overflow-hidden bg-background text-foreground">
      <div className="content-container">
        <div className="relative isolate flex flex-col items-center justify-center overflow-hidden rounded-xl bg-secondary px-5 py-16 text-center sm:px-10 sm:py-20 md:py-24 lg:py-28">
          {/* Background image */}
          {background?.src && (
            <RevealImage
              effect="fade"
              src="/images/serviceimages/cta/pink-free-vector-watercolor-texture.jpg"
              alt={background.alt ?? ''}
              fill
              sizes="(min-width: 1280px) 1200px, 100vw"
              unoptimized={background.src.startsWith('http')}
              className="-z-20 object-cover object-center"
            />
          )}

          {/* Scrim for text legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-secondary/25"
          />

          <div className="flex max-w-2xl flex-col items-center">
            {eyebrow && <p className="section-eyebrow rise mb-3 text-white/80!">{eyebrow}</p>}

            {heading && (
              <h2
                className="rise text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-medium tracking-tight text-balance text-white"
                style={{ '--d': '80ms' }}
              >
                {heading}
              </h2>
            )}

            <div
              aria-hidden="true"
              className="my-4 h-[3px] w-28 rounded-full bg-linear-to-r from-transparent via-primary to-transparent"
            />

            {lead && (
              <p
                className="rise max-w-xl text-base leading-relaxed text-pretty text-white/85 sm:text-lg"
                style={{ '--d': '160ms' }}
              >
                {lead}
              </p>
            )}

            {cta?.label && (
              <div className="rise mt-8 w-full sm:w-auto" style={{ '--d': '240ms' }}>
                <Button
                  href="/contact-us?type=schedule"
                  variant="secondary"
                  size="lg"
                  pill
                  fullWidth
                  className="sm:w-auto"
                  rightIcon={<IconArrowRight stroke={2} />}
                  iconMotion="arrow"
                >
                  {cta.label}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
