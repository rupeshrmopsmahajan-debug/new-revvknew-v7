import { getTranslations } from 'next-intl/server';
import { IconArrowRight } from '@tabler/icons-react';
import { Button } from '../ui/Button';
import { RevealImage } from '../ui/RevealImage';

const STEP_KEYS = ['research', 'strategy', 'activation', 'optimization'];
const STAT_KEYS = ['engagement', 'conversations', 'timeline'];

function Photo({ src, alt, className = '' }) {
  return (
    <div className={`group relative isolate overflow-hidden rounded-xl ${className}`}>
      {/* <Reveal effect="aperture" className="absolute inset-0"> */}
      <RevealImage
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 1280px) 280px, (min-width: 768px) 22vw, 45vw"
        className="object-cover"
        unoptimized={true}
      />
      {/* </Reveal> */}
    </div>
  );
}

export async function Approach() {
  const t = await getTranslations('Home.Approach');

  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="content-container section-padding"
    >
      <div className="grid gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
        {/* Sticky main image: stays below the header while the right column scrolls */}
        {/* <div className="relative isolate aspect-4/3 overflow-hidden rounded-xl md:sticky md:top-(--sticky-top) md:aspect-auto md:h-[calc(100svh-var(--sticky-top)-1.5rem)] md:self-start md:[--sticky-top:calc(var(--header-h-lg,4.75rem)+1.5rem)]">
          <RevealImage
            src={t('images.main.src')}
            alt={t('images.main.alt')}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div> */}
        <div className="md:sticky md:top-(--sticky-top) md:self-start md:[--sticky-top:calc(var(--header-h-lg,4.75rem)+1.5rem)]">
          {/* Inner wrapper stays position: relative for Next.js <Image fill /> */}
          <div className="relative isolate aspect-4/3 overflow-hidden rounded-xl md:aspect-auto md:h-[calc(100svh-var(--sticky-top)-1.5rem)]">
            <RevealImage
              src={t('images.main.src')}
              alt={t('images.main.alt')}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid content-start gap-12 md:gap-14">
          <header className="section-head">
            <p className="section-eyebrow">{t('eyebrow')}</p>
            <h2 id="approach-title" className="section-title">
              {t('title')}
            </h2>
            <p className="section-lead">{t('lead')}</p>
          </header>

          <dl className="grid grid-cols-3 divide-x divide-border rounded-xl border border-border bg-card">
            {STAT_KEYS.map((key) => (
              <div key={key} className="flex flex-col-reverse justify-end gap-2 p-4 sm:p-6">
                <dt className="text-xs leading-snug text-muted-foreground sm:text-sm">
                  {t(`stats.${key}.label`)}
                </dt>
                <dd className="text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-medium tracking-tight text-foreground tabular-nums">
                  {t(`stats.${key}.value`)}
                </dd>
              </div>
            ))}
          </dl>

          <div className="grid grid-cols-1 items-end gap-3 sm:gap-4">
            <Photo
              src={t('images.dashboard.src')}
              alt={t('images.dashboard.alt')}
              className="aspect-video"
            />
            {/* <Photo
              src={t('images.planning.src')}
              alt={t('images.planning.alt')}
              className="aspect-square"
            /> */}
          </div>

          <ol className="divide-y divide-border border-y border-border">
            {STEP_KEYS.map((key, index) => (
              <li key={key} className="grid gap-x-5 gap-y-3 py-6 lg:grid-cols-[1fr_2fr]">
                <div className="grid content-start gap-1">
                  <span
                    aria-hidden="true"
                    className="text-xs font-semibold tracking-[0.14em] text-primary tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="card-title">{t(`steps.${key}.name`)}</h3>
                  <p className="card-text text-sm">{t(`steps.${key}.when`)}</p>
                </div>
                <div className="grid content-start gap-3">
                  <p className="card-text text-foreground/90">{t(`steps.${key}.text`)}</p>
                  <p className="card-text text-sm">
                    <span className="font-medium text-foreground">{t('outputPrefix')}</span>
                    {t(`steps.${key}.output`)}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <RevealImage
            src={t('images.banner.src')}
            alt={t('images.banner.alt')}
            width={t.raw('images.banner.width')}
            height={t.raw('images.banner.height')}
            sizes="(min-width: 1280px) 576px, (min-width: 768px) 50vw, 100vw"
            className="h-auto w-full"
          />

          <figure className="grid gap-4 border-l-2 border-primary pl-5 sm:pl-6">
            <blockquote className="text-[clamp(1.25rem,2.2vw,1.875rem)] leading-snug font-medium tracking-tight text-balance text-foreground">
              “{t('quote.text')}”
            </blockquote>
            <figcaption className="card-text text-sm">
              <span className="font-medium text-foreground">{t('quote.name')}</span>,{' '}
              {t('quote.role')}
            </figcaption>

            <Button
              href={t('ctaHref')}
              variant="outline"
              rightIcon={<IconArrowRight aria-hidden="true" />}
              iconMotion="arrow"
              className="mt-2 justify-self-start"
            >
              {t('cta')}
            </Button>
          </figure>
        </div>
      </div>
    </section>
  );
}
