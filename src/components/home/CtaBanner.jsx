import { IconArrowUpRight } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';
import Image, { getImageProps } from 'next/image';
import { Button } from '../ui/Button';

export async function CtaBanner() {
  const t = await getTranslations('Home.CtaBanner');

  const avatars = t.raw('avatars').filter((avatar) => avatar?.src);
  const stat = t.raw('stat');

  // Art direction: the browser downloads only ONE background image (mobile or desktop).
  const { props: desktop } = getImageProps({
    alt: '',
    fill: true,
    src: t('desktopImage'),
    sizes: '(min-width: 1280px) 1216px, 100vw',
  });
  const {
    props: { srcSet: mobileSrcSet, ...fallbackImg },
  } = getImageProps({
    alt: '',
    fill: true,
    src: t('mobileImage'),
    sizes: '100vw',
  });

  return (
    <section aria-labelledby="cta-banner-title" className="section-padding">
      <div className="content-container">
        <div className="relative flex min-h-136 flex-col justify-start overflow-hidden rounded-xl bg-primary px-5 pt-7 pb-64 text-primary-foreground shadow-md sm:min-h-152 sm:px-8 sm:pt-10 sm:pb-72 md:min-h-96 md:justify-center md:py-10 md:pr-8 md:pl-10 lg:min-h-104 lg:p-12">
          <picture>
            <source media="(min-width: 768px)" srcSet={desktop.srcSet} sizes={desktop.sizes} />
            <source srcSet={mobileSrcSet} sizes={fallbackImg.sizes} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              {...fallbackImg}
              className="object-cover object-bottom contrast-[1.06] saturate-[1.12] md:object-right"
            />
          </picture>

          <div className="relative max-w-xl md:max-w-[54%] lg:max-w-[52%]">
            <h2
              id="cta-banner-title"
              className="text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance"
            >
              {t('title')}
            </h2>

            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-pretty text-primary-foreground/85 sm:text-base md:text-lg">
              {t('text')}
            </p>

            <div className="mt-7 flex flex-col items-stretch gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <Button
                href={t('ctaHref')}
                variant="secondary"
                size="lg"
                iconMotion="external"
                rightIcon={<IconArrowUpRight aria-hidden="true" />}
                className="w-full sm:w-auto"
              >
                {t('ctaLabel')}
              </Button>

              <div className="hidden items-center gap-3 sm:flex">
                {avatars.length > 0 && (
                  <div className="flex -space-x-2.5" role="img" aria-label={t('avatarsAriaLabel')}>
                    {avatars.map(({ src, alt }) => (
                      <Image
                        key={src}
                        src={src}
                        alt={alt ?? ''}
                        width={40}
                        height={40}
                        className="size-10 rounded-full object-cover"
                      />
                    ))}
                  </div>
                )}

                {stat && (
                  <p className="text-xs leading-tight text-primary-foreground/85 sm:text-sm">
                    <span className="block text-base font-semibold text-primary-foreground tabular-nums sm:text-lg">
                      {stat.value}
                    </span>
                    {stat.label}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
