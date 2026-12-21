import { IconArrowRight, IconCheck } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';
import { RevealImage } from '@/components/ui/RevealImage';

export function Block_2({ data = {} }) {
  const { id, eyebrow, heading, lead, points = [], tags = [], cta, image } = data;

  return (
    <section id={id} className="section-padding overflow-hidden bg-background">
      <div className="content-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Text column */}
          <div className="space-y-6 text-center lg:col-span-6 lg:text-start">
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
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <IconCheck stroke={3} className="size-3" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            )}

            {tags.length > 0 && (
              <ul
                className="rise flex flex-wrap justify-center gap-2 lg:justify-start"
                style={{ '--d': '400ms' }}
              >
                {tags.map((tag) => (
                  <li key={tag} className="tag">
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            {cta?.label && (
              <div className="rise flex justify-center lg:justify-start" style={{ '--d': '500ms' }}>
                <Button
                  href={cta.href}
                  pill
                  rightIcon={<IconArrowRight stroke={2} />}
                  iconMotion="arrow"
                >
                  {cta.label}
                </Button>
              </div>
            )}
          </div>

          {/* Image column */}
          {image?.src && (
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl">
                <RevealImage
                  effect="aperture"
                  src={image.src}
                  alt={image.alt ?? ''}
                  width={image.width ?? 1000}
                  height={image.height ?? 805}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
