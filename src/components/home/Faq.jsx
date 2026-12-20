import { getTranslations } from 'next-intl/server';
import { Link } from '@/features/i18n/navigation';
import { FaqAccordion } from './FaqAccordion';

export async function Faq() {
  const t = await getTranslations('Home.Faq');

  return (
    <FaqAccordion
      eyebrow={t('eyebrow')}
      title={t('title')}
      lead={t('lead')}
      items={t.raw('items')}
      contact={t.rich('stillHaveQuestion', {
        link: (chunks) => (
          <Link
            href="/contact-us"
            className="rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {chunks}
          </Link>
        ),
      })}
    />
  );
}
