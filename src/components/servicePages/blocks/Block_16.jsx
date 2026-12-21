import { IconBolt, IconCup } from '@tabler/icons-react';

import { RevealImage } from '@/components/ui/RevealImage';

const ICONS = {
  bolt: IconBolt,
  cup: IconCup,
};

export function Block_16({ data = {} }) {
  const { id, eyebrow, heading, paragraphs = [], features = [], image } = data;

  return (
    <section id={id} className="section-padding overflow-hidden bg-background text-foreground">
      <div className="content-container">
        {(eyebrow || heading) && (
          <div className="section-head max-w-xl">
            {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
            {heading && (
              <h2 className="section-title rise" style={{ '--d': '100ms' }}>
                {heading}
              </h2>
            )}
          </div>
        )}

        <div className="grid items-center gap-10 sm:grid-cols-2 lg:gap-20">
          {/* Text + features */}
          <div className="space-y-4">
            {paragraphs.map((text, i) => (
              <p key={i} className="section-lead rise" style={{ '--d': `${i * 80}ms` }}>
                {text}
              </p>
            ))}

            {features.length > 0 && (
              <ul className="grid grid-cols-1 gap-6 pt-6 min-[420px]:grid-cols-2">
                {features.map((feature, i) => {
                  const Icon = ICONS[feature.icon] ?? IconBolt;
                  return (
                    <li
                      key={feature.title}
                      className="rise space-y-2"
                      style={{ '--d': `${200 + i * 80}ms` }}
                    >
                      <div className="flex items-center gap-2 text-primary">
                        <Icon className="size-5" stroke={2} aria-hidden="true" />
                        <h3 className="card-title text-base! text-foreground">{feature.title}</h3>
                      </div>
                      <p className="card-text">{feature.text}</p>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Image (optional separate dark version) */}
          {image?.src && (
            <div className="overflow-hidden rounded-xl bg-muted">
              <RevealImage
                effect="aperture"
                src={image.src}
                alt={image.alt ?? ''}
                width={image.width ?? 1206}
                height={image.height ?? 612}
                sizes="(min-width: 640px) 50vw, 100vw"
                className={`h-auto w-full ${image.darkSrc ? 'dark:hidden' : ''}`}
              />
              {image.darkSrc && (
                <RevealImage
                  effect="aperture"
                  src={image.darkSrc}
                  alt={image.alt ?? ''}
                  width={image.width ?? 1206}
                  height={image.height ?? 612}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="hidden h-auto w-full dark:block"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
