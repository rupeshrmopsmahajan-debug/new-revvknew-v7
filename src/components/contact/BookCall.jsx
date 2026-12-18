'use client';

import { IconArrowLeft } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Button } from '@/components/ui/Button';

const CALENDLY_URL = 'https://calendly.com/revvknew/new-meeting-1';

export function getCalendlySrc() {
  const styles = getComputedStyle(document.documentElement);
  const color = (name) => styles.getPropertyValue(name).trim().replace('#', '');

  const params = new URLSearchParams({
    embed_domain: window.location.hostname,
    embed_type: 'Inline',
    hide_gdpr_banner: '1',
    hide_landing_page_details: '1',
    background_color: color('--card'),
    text_color: color('--foreground'),
    primary_color: color('--primary'),
  });

  return `${CALENDLY_URL}?${params}`;
}

export default function BookCall({ src, onBack }) {
  const t = useTranslations('Contact.book');
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="flex h-full min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('title')}</h2>
          <p className="mt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
            {t('eyebrow')}
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<IconArrowLeft stroke={1.75} aria-hidden="true" />}
          onClick={onBack}
        >
          {t('back')}
        </Button>
      </div>

      <div className="relative -mx-4 min-h-170 flex-1 overflow-hidden rounded-lg sm:-mx-6">
        {!loaded && <div className="absolute inset-4 animate-pulse rounded-lg bg-muted" />}
        {src && (
          <iframe
            src={src}
            title={t('iframeTitle')}
            onLoad={() => setLoaded(true)}
            className="absolute inset-0 size-full"
          />
        )}
      </div>
    </div>
  );
}
