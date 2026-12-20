import { IconDeviceDesktop, IconLayoutDashboard, IconUsers } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/cn';
import SectionHeader from '@/components/about/SectionHeader';
import CountUpValue from '@/components/ui/CountUpValue';
import { RevealImage } from '../ui/RevealImage';

const ICONS = { IconDeviceDesktop, IconLayoutDashboard, IconUsers };

function MetricStat({ value, label, sub }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-xl border border-border bg-card p-5 text-left lg:border-0 lg:bg-transparent lg:p-6">
      <p className="text-3xl font-medium tracking-tight text-primary sm:text-4xl">
        <CountUpValue value={value} />
      </p>
      <p className="font-medium text-foreground">{label}</p>
      {sub && <p className="text-sm text-muted-foreground">{sub}</p>}
    </div>
  );
}

export function AboutResults() {
  const t = useTranslations('About.results');
  const rawItems = t.raw('items');
  const items = Array.isArray(rawItems) ? rawItems : [];

  if (!items.length) return null;

  return (
    <section
      id="results"
      aria-labelledby="about-results-title"
      className="section-padding scroll-mt-24 bg-background text-foreground"
    >
      <div className="content-container">
        <SectionHeader
          id="about-results-title"
          align="center"
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <ul className="flex flex-col gap-16">
          {items.map((study, idx) => {
            const reversed = idx % 2 === 1;
            const Icon = ICONS[study.icon] ?? IconDeviceDesktop;
            const metrics = Array.isArray(study.metrics) ? study.metrics : [];

            return (
              <li
                key={study.id ?? study.name}
                className="list-none border-b border-border pb-12 last:border-b-0 last:pb-0"
              >
                <article className="grid items-center gap-10 lg:grid-cols-3 lg:gap-12 xl:gap-20">
                  {/* Portrait + quote */}
                  <div
                    className={cn(
                      'flex flex-col gap-8 text-left sm:flex-row lg:col-span-2 lg:border-r lg:border-border lg:pr-12 xl:pr-16',
                      reversed && 'lg:order-2 lg:border-r-0 lg:border-l lg:pr-0 lg:pl-12 xl:pl-16',
                    )}
                  >
                    <div className="relative aspect-29/35 w-full max-w-60 shrink-0 overflow-hidden rounded-xl">
                      <RevealImage
                        src={study.image}
                        alt={`Portrait of ${study.name}`}
                        fill
                        sizes="(min-width: 640px) 240px, 100vw"
                        className="object-cover"
                      />
                    </div>

                    <figure className="flex flex-col justify-between gap-8">
                      <div className="space-y-3">
                        <div className="inline-flex items-center gap-2.5">
                          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                            <Icon className="size-4" stroke={1.8} aria-hidden="true" />
                          </span>
                          <h3 className="card-title">{study.headline}</h3>
                        </div>
                        <blockquote className="card-text">“{study.quote}”</blockquote>
                      </div>

                      <figcaption className="flex flex-col gap-0.5">
                        <span className="text-base font-medium text-foreground">{study.name}</span>
                        <span className="text-sm text-muted-foreground">{study.role}</span>
                      </figcaption>
                    </figure>
                  </div>

                  {/* Metrics */}
                  {metrics.length > 0 && (
                    <div
                      className={cn(
                        'grid grid-cols-2 gap-4 self-center lg:grid-cols-1 lg:gap-6',
                        reversed && 'lg:order-1',
                      )}
                    >
                      {metrics.map((metric) => (
                        <MetricStat key={`${study.id}-${metric.label}`} {...metric} />
                      ))}
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
