import { IconArrowRight } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/Button';
import { RevealImage } from '../ui/RevealImage';

export function AboutIntro() {
  const t = useTranslations('About.intro');

  return (
    <section
      aria-labelledby="about-intro-title"
      className="relative w-full overflow-hidden bg-secondary text-secondary-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-radial-[at_15%_70%] from-primary/50 via-primary/15 to-transparent to-65%"
      />

      <div className="relative grid grid-cols-1 md:min-h-136 md:grid-cols-12 lg:min-h-160">
        <div className="flex items-center px-4 py-12 sm:px-6 md:col-span-6 md:py-20 md:pr-10 md:pl-[max(--spacing(6),calc((100vw-80rem)/2+var(--spacing)*8))]">
          <div className="w-full max-w-xl">
            <p className="section-eyebrow mb-5" style={{ '--d': '0ms' }}>
              {t('eyebrow')}
            </p>

            <h1
              id="about-intro-title"
              className="text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.06] font-medium tracking-tighter text-balance"
              style={{ '--d': '80ms' }}
            >
              {t('title')}
            </h1>

            <p
              className="section-lead mt-6 max-w-xl text-pretty text-secondary-foreground/75"
              style={{ '--d': '160ms' }}
            >
              {t('description')}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row" style={{ '--d': '240ms' }}>
              <Button
                as="a"
                href={t('primary_href')}
                size="lg"
                pill
                rightIcon={<IconArrowRight stroke={2} aria-hidden="true" />}
                iconMotion="arrow"
              >
                {t('primary_label')}
              </Button>

              <Button as="a" href={t('secondary_href')} variant="white" size="lg" pill>
                {t('secondary_label')}
              </Button>
            </div>
          </div>
        </div>

        <div className="relative h-88 w-full sm:h-96 md:col-span-6 md:h-auto">
          <RevealImage
            src={t('image')}
            alt={t('image_alt')}
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover object-center"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
