import { getTranslations } from 'next-intl/server';
import { CookieConsent } from './CookieConsent';

const CATEGORIES = [{ id: 'necessary', required: true }, { id: 'analytics' }, { id: 'marketing' }];

export async function CookieConsentProvider() {
  const t = await getTranslations('cookie-consent');

  const labels = {
    title: t('title'),
    description: t('description'),
    privacy: t('privacy'),
    acceptAll: t('acceptAll'),
    save: t('save'),
    manage: t('manage'),
    alwaysOn: t('alwaysOn'),
  };

  const categories = CATEGORIES.map((c) => ({
    ...c,
    name: t(`categories.${c.id}.name`),
    description: t(`categories.${c.id}.description`),
  }));

  return <CookieConsent labels={labels} categories={categories} />;
}
