import {
  IconDevices,
  IconHeartHandshake,
  IconPlayerTrackNext,
  IconTrendingUp,
  IconUsers,
} from '@tabler/icons-react';

import { RevealImage } from '@/components/ui/RevealImage';

// Icons can't travel through JSON, so data uses string keys
const ICONS = {
  next: IconPlayerTrackNext,
  devices: IconDevices,
  trending: IconTrendingUp,
  users: IconUsers,
  handshake: IconHeartHandshake,
};

const VALUE_CLASS =
  'block text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-medium tracking-tight tabular-nums';

function StatCard({ stat, index }) {
  const Icon = ICONS[stat.icon] ?? IconTrendingUp;
  return (
    <div
      className="rise flex flex-col justify-between rounded-xl bg-muted p-6 sm:p-8"
      style={{ '--d': `${index * 80}ms` }}
    >
      <Icon className="mb-8 size-9 text-primary" stroke={1.75} aria-hidden="true" />
      <div>
        <span className={`${VALUE_CLASS} text-foreground`}>{stat.value}</span>
        <p className="card-text mt-3">{stat.label}</p>
      </div>
    </div>
  );
}

export function Block_11({ data = {} }) {
  const { id, eyebrow, heading, lead, stats = [], highlight } = data;

  // First two stats sit above/beside the tall card, the rest below
  const top = stats.slice(0, 2);
  const bottom = stats.slice(2);
  const HighlightIcon = ICONS[highlight?.icon] ?? IconHeartHandshake;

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

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {top.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}

          {/* Tall highlight card */}
          {highlight?.value && (
            <div
              className="rise flex flex-col justify-between overflow-hidden rounded-xl bg-accent p-6 pb-0 sm:col-span-2 sm:p-8 sm:pb-0 lg:col-span-1 lg:row-span-2"
              style={{ '--d': '160ms' }}
            >
              <div>
                <HighlightIcon
                  className="mb-8 size-9 text-accent-foreground"
                  stroke={1.75}
                  aria-hidden="true"
                />
                <span className={`${VALUE_CLASS} text-accent-foreground`}>{highlight.value}</span>
                {highlight.label && (
                  <p className="mt-3 text-base leading-relaxed text-accent-foreground/80">
                    {highlight.label}
                  </p>
                )}
              </div>

              {highlight.image?.src && (
                <div className="mt-8 flex justify-center">
                  <RevealImage
                    effect="rise"
                    src={highlight.image.src}
                    alt={highlight.image.alt ?? ''}
                    width={highlight.image.width ?? 350}
                    height={highlight.image.height ?? 150}
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    className="h-auto w-full max-w-sm object-contain"
                  />
                </div>
              )}
            </div>
          )}

          {bottom.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i + 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
