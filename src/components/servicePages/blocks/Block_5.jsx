import { IconArrowRight, IconCheck } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';
import { RevealImage } from '@/components/ui/RevealImage';

export function Block_5({ data = {} }) {
  const { id, eyebrow, heading, lead, points = [], cta, image } = data;

  return (
    <section id={id} className="section-padding overflow-hidden bg-muted/50">
      <div className="content-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Image column (second on mobile, first on desktop) */}
          {image?.src && (
            <div className="order-2 lg:order-1 lg:col-span-6">
              <div className="overflow-hidden rounded-xl bg-card">
                <RevealImage
                  effect="aperture"
                  src={image.src}
                  alt={image.alt ?? ''}
                  width={image.width ?? 600}
                  height={image.height ?? 500}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          )}

          {/* Text column */}
          <div
            className={`order-1 space-y-6 text-center lg:order-2 lg:text-start ${
              image?.src ? 'lg:col-span-6' : 'lg:col-span-12'
            }`}
          >
            <div className="section-head mx-auto mb-0 sm:mb-0 lg:mx-0">
              {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
              {heading && (
                <h2 className="section-title rise" style={{ '--d': '100ms' }}>
                  {heading}
                </h2>
              )}
              {lead && (
                <p className="section-lead rise" style={{ '--d': '200ms' }}>
                  {lead}
                </p>
              )}
            </div>

            {points.length > 0 && (
              <ul
                className="rise mx-auto w-fit space-y-3 text-start lg:mx-0 lg:py-6"
                style={{ '--d': '300ms' }}
              >
                {points.map((point) => (
                  <li key={point} className="card-text flex items-start gap-3 text-foreground!">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                      <IconCheck stroke={3} className="size-3" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {cta?.label && (
              <div className="rise flex justify-center lg:justify-start" style={{ '--d': '400ms' }}>
                <Button
                  href={cta.href}
                  variant="secondary"
                  pill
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
