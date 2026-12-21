import { IconBolt, IconPalette, IconPuzzle } from '@tabler/icons-react';

import { RevealImage } from '@/components/ui/RevealImage';

// Icons can't travel through JSON, so data uses string keys
const ICONS = {
  bolt: IconBolt,
  palette: IconPalette,
  puzzle: IconPuzzle,
};

export function Block_12({ data = {} }) {
  const { id, eyebrow, heading, lead, panel = {}, image } = data;
  const { title, text, features = [] } = panel;
  const hasPanel = title || text || features.length > 0;

  return (
    <section id={id} className="section-padding overflow-hidden bg-background text-foreground">
      <div className="content-container">
        {(eyebrow || heading || lead) && (
          <div className="section-head mx-auto text-center">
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
        )}

        {(image?.src || hasPanel) && (
          <div className="rounded-xl bg-muted p-5 sm:p-10 lg:p-14">
            <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-14">
              {/* Image column */}
              {image?.src && (
                <div className="overflow-hidden rounded-xl bg-background">
                  <RevealImage
                    effect="aperture"
                    src={image.src}
                    alt={image.alt ?? ''}
                    width={image.width ?? 830}
                    height={image.height ?? 844}
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
              )}

              {/* Features column */}
              {hasPanel && (
                <div className={`flex flex-col ${image?.src ? '' : 'lg:col-span-2'}`}>
                  {title && (
                    <h3 className="rise text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.15] font-medium tracking-tight text-balance text-foreground">
                      {title}
                    </h3>
                  )}
                  {text && (
                    <p className="card-text rise mt-3 max-w-lg" style={{ '--d': '80ms' }}>
                      {text}
                    </p>
                  )}

                  {features.length > 0 && (
                    <ul className="mt-8 flex flex-col gap-6">
                      {features.map((feature, i) => {
                        const Icon = ICONS[feature.icon] ?? IconBolt;
                        return (
                          <li
                            key={feature.title}
                            className="rise flex items-start gap-4"
                            style={{ '--d': `${160 + i * 80}ms` }}
                          >
                            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                              <Icon className="size-5" stroke={1.75} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <h4 className="card-title">{feature.title}</h4>
                              <p className="card-text mt-1">{feature.description}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
