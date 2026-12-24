// import { IconArrowUpRight } from '@tabler/icons-react';

// import { Button } from '@/components/ui/Button';
import { RevealImage } from '@/components/ui/RevealImage';

export function Block_14({ data = {} }) {
  const { id, eyebrow, lead, primaryImage, secondaryImage, title, text, cta } = data;
  const hasSide = secondaryImage?.src || title || text || cta?.label;

  return (
    <section id={id} className="section-padding overflow-hidden bg-background text-foreground">
      <div className="content-container">
        <div className="relative overflow-hidden rounded-xl bg-muted p-5 sm:p-10 lg:p-14">
          {/* Subtle primary glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 size-72 rounded-full bg-primary/15 blur-3xl sm:size-96"
          />

          <div className="relative z-10">
            {eyebrow && <p className="section-eyebrow rise mb-3">{eyebrow}</p>}

            {lead && (
              <p className="section-lead rise max-w-3xl text-foreground!" style={{ '--d': '80ms' }}>
                {lead}
              </p>
            )}

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-10 lg:gap-10">
              {/* Primary image */}
              {primaryImage?.src && (
                <div
                  className={`overflow-hidden rounded-xl bg-background ${
                    hasSide ? 'md:col-span-2' : 'md:col-span-3'
                  }`}
                >
                  <RevealImage
                    effect="aperture"
                    src={primaryImage.src}
                    alt={primaryImage.alt ?? ''}
                    width={primaryImage.width ?? 1000}
                    height={primaryImage.height ?? 700}
                    sizes="(min-width: 768px) 66vw, 100vw"
                    unoptimized={primaryImage.src.startsWith('http')}
                    className="h-auto w-full object-cover md:h-full"
                  />
                </div>
              )}

              {/* Secondary card */}
              {hasSide && (
                <div
                  className={`flex flex-col justify-between ${
                    primaryImage?.src ? 'md:col-span-1' : 'md:col-span-3'
                  }`}
                >
                  <div>
                    {secondaryImage?.src && (
                      <div className="overflow-hidden rounded-xl bg-background">
                        <RevealImage
                          effect="rise"
                          src={secondaryImage.src}
                          alt={secondaryImage.alt ?? ''}
                          width={secondaryImage.width ?? 600}
                          height={secondaryImage.height ?? 400}
                          sizes="(min-width: 768px) 33vw, 100vw"
                          unoptimized={secondaryImage.src.startsWith('http')}
                          className="h-auto w-full object-cover transition-transform duration-300 hover:-translate-y-0.5"
                        />
                      </div>
                    )}

                    {title && <h3 className="card-title mt-6">{title}</h3>}
                    {text && <p className="card-text mt-2">{text}</p>}
                  </div>

                  {/* {cta?.label && (
                    <div className="mt-6">
                      <Button
                        href={cta.href}
                        variant="link"
                        size="sm"
                        rightIcon={<IconArrowUpRight stroke={2} />}
                        iconMotion="external"
                        className="px-0 text-primary hover:text-primary/80"
                      >
                        {cta.label}
                      </Button>
                    </div>
                  )} */}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
