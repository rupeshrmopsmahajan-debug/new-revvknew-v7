import { IconQuote } from '@tabler/icons-react';

import CountUpValue from '@/components/ui/CountUpValue';
import { RevealImage } from '@/components/ui/RevealImage';

export function Block_6({ data = {} }) {
  const { id, heading, lead, stats = [], testimonial } = data;
  const { quote, name, role, avatar } = testimonial ?? {};
  const hasText = heading || lead || stats.length > 0;

  return (
    <section id={id} className="section-padding overflow-hidden bg-background">
      <div className="content-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Testimonial card */}
          {quote && (
            <div className={hasText ? 'lg:col-span-6' : 'lg:col-span-12'}>
              <figure className="rise relative space-y-6 rounded-xl bg-accent p-6 sm:p-10">
                <IconQuote
                  stroke={1.5}
                  className="absolute top-4 right-4 size-10 text-primary/30 sm:top-6 sm:right-6 sm:size-12"
                  aria-hidden="true"
                />

                {(name || role || avatar?.src) && (
                  <div className="flex items-center gap-4">
                    {avatar?.src && (
                      <div className="size-14 shrink-0 overflow-hidden rounded-full bg-card sm:size-[4.5rem]">
                        <RevealImage
                          effect="fade"
                          src={avatar.src}
                          alt={avatar.alt ?? name ?? ''}
                          width={avatar.width ?? 72}
                          height={avatar.height ?? 72}
                          sizes="72px"
                          className="size-full object-cover"
                        />
                      </div>
                    )}
                    <figcaption className="min-w-0">
                      {name && <p className="card-title">{name}</p>}
                      {role && <p className="card-text">{role}</p>}
                    </figcaption>
                  </div>
                )}

                <blockquote className="text-xl leading-relaxed font-medium text-pretty text-accent-foreground sm:text-2xl">
                  “{quote}”
                </blockquote>
              </figure>
            </div>
          )}

          {/* Text + stats */}
          {hasText && (
            <div
              className={`space-y-6 text-center lg:text-start ${
                quote ? 'lg:col-span-6' : 'lg:col-span-12'
              }`}
            >
              {(heading || lead) && (
                <div className="section-head mx-auto mb-0 sm:mb-0 lg:mx-0">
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

              {stats.length > 0 && (
                <dl
                  className="rise grid grid-cols-3 gap-4 pt-2 sm:gap-6"
                  style={{ '--d': '300ms' }}
                >
                  {stats.map((s) => (
                    <div key={s.label} className="rounded-xl bg-muted p-3 sm:p-4">
                      <dt className="sr-only">{s.label}</dt>
                      <dd>
                        <CountUpValue
                          value={s.value}
                          className="block text-2xl font-medium text-primary sm:text-3xl"
                        />
                        <span className="text-xs text-muted-foreground sm:text-sm">{s.label}</span>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
