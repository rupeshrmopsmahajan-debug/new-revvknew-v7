import { IconHome } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { BackButton } from '@/components/ui/BackButton';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  const t = useTranslations('NotFound');

  return (
    <section className="content-container section-padding flex min-h-screen flex-col items-center justify-center text-center">
      <span className="tag text-sm text-primary">{t('code')}</span>

      <h1 className="section-title mt-4 text-balance" style={{ '--d': '60ms' }}>
        {t('title')}
      </h1>

      <p className="section-lead mt-3 max-w-md" style={{ '--d': '120ms' }}>
        {t('body')}
      </p>

      <div
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
        style={{ '--d': '180ms' }}
      >
        <Button href="/" size="lg" leftIcon={<IconHome stroke={2} />}>
          {t('home')}
        </Button>
        <BackButton size="lg" variant="outline">
          {t('back')}
        </BackButton>
      </div>
    </section>
  );
}
