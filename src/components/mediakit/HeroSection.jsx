import { getTranslations } from 'next-intl/server';
import DownloadGate from './DownloadGate';
import { MEDIA_KITS } from './mediakit';
import { RevealImage } from '../ui/RevealImage';

export async function HeroSection() {
  const t = await getTranslations('MediaKit');

  const labels = {
    cta: t('hero.cta'),
    form: {
      type: t('form.type'),
      email: t('form.email'),
      emailPlaceholder: t('form.emailPlaceholder'),
      jobTitle: t('form.jobTitle'),
      jobTitlePlaceholder: t('form.jobTitlePlaceholder'),
      cancel: t('form.cancel'),
      submit: t('form.submit'),
      submitting: t('form.submitting'),
      emailRequired: t('form.emailRequired'),
      error: t('form.error'),
      successTitle: t('form.successTitle'),
      successHint: t('form.successHint'),
      again: t('form.again'),
    },
    types: Object.fromEntries(MEDIA_KITS.map((kit) => [kit.value, t(`types.${kit.value}`)])),
  };

  return (
    <section
      id="download"
      aria-labelledby="mediakit-hero-title"
      className="relative w-full overflow-hidden bg-background text-foreground"
    >
      <div className="grid grid-cols-1 md:min-h-screen md:grid-cols-12">
        <div className="relative h-88 w-full sm:h-96 md:col-span-6 md:h-auto">
          <RevealImage
            src="/images/home/approach/our-team-discussing-b2b-marketing-strategy.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="rounded-b-4xl object-cover object-center md:rounded-r-4xl md:rounded-b-none"
          />
        </div>

        <div className="flex w-full items-center px-6 pt-8 pb-12 md:col-span-6 md:py-20 md:pr-10 md:pl-12 lg:pl-16">
          <div className="w-full max-w-2xl space-y-6">
            <h1
              id="mediakit-hero-title"
              className="text-4xl font-normal tracking-tighter text-balance md:text-6xl lg:text-7xl"
            >
              {t('hero.title')}
            </h1>
            <p className="section-lead max-w-xl">{t('hero.lead')}</p>
            <DownloadGate labels={labels} />
          </div>
        </div>
      </div>
    </section>
  );
}
