import { getTranslations } from 'next-intl/server';
import { IconExternalLink } from '@tabler/icons-react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import { ServicesStack } from './ServicesStack';

export async function AboutServices({ cardCount, enableStackDimming = true, className, ...rest }) {
  const t = await getTranslations('About.services');

  const rawItems = t.raw('items');
  const items = Array.isArray(rawItems) ? rawItems : [];
  const count =
    typeof cardCount === 'number' && Number.isFinite(cardCount)
      ? Math.max(0, Math.min(items.length, Math.round(cardCount)))
      : items.length;
  const visible = items.slice(0, count);

  const ctaLabel = t.has('cta_label') ? t('cta_label') : null;
  const ctaHref = t.has('cta_href') ? t('cta_href') : '#contact';

  return (
    <section
      id="workflow"
      aria-labelledby="about-services-title"
      className={cn('relative w-full scroll-mt-20 bg-background text-foreground', className)}
      {...rest}
    >
      <header className="content-container section-padding grid grid-cols-1 gap-y-4 md:grid-cols-12 md:items-start md:gap-x-6">
        <div className="md:col-span-4">
          <h2 id="about-services-title" className="section-eyebrow">
            {t('label')}
          </h2>
        </div>

        <p className="card-text max-w-80 font-medium text-foreground md:col-span-5">{t('intro')}</p>

        <div className="md:col-span-3 md:flex md:justify-end">
          {ctaLabel && (
            <Button
              as="a"
              href={ctaHref}
              variant="outline"
              rightIcon={<IconExternalLink stroke={2} aria-hidden="true" />}
              iconMotion="external"
            >
              {ctaLabel}
            </Button>
          )}
        </div>
      </header>

      <ServicesStack items={visible} enableStackDimming={enableStackDimming} />
    </section>
  );
}
