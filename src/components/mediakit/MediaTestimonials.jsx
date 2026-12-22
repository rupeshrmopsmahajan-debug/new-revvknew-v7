import { getTranslations } from 'next-intl/server';
import { cn } from '@/lib/cn';
import { TestimonialCard } from './TestimonialCard';

const TESTIMONIAL_COLUMNS = [
  [
    {
      key: 'enterprise',
      tone: 'card',
      size: 'lg',
      image: '/images/media-kit/testimonials/aisha-diallo.avif',
    },
    {
      key: 'publisher',
      tone: 'primary',
      size: 'sm',
      image: '/images/media-kit/testimonials/david-okafor.avif',
    },
  ],
  [
    {
      key: 'agency',
      tone: 'secondary',
      size: 'md',
      image: '/images/media-kit/testimonials/fernanda-rojas.avif',
    },
    {
      key: 'leadgen',
      tone: 'secondary',
      size: 'md',
      image: '/images/media-kit/testimonials/hassan-mirza.avif',
    },
    {
      key: 'events',
      tone: 'secondary',
      size: 'md',
      image: '/images/media-kit/testimonials/james-whitaker.avif',
    },
  ],
  [
    {
      key: 'reporting',
      tone: 'primary',
      size: 'sm',
      image: '/images/media-kit/testimonials/kenji-tanaka.avif',
    },
    {
      key: 'partner',
      tone: 'card',
      size: 'lg',
      image: '/images/media-kit/testimonials/liesbeth-de-wit.avif',
    },
  ],
];

export async function MediaTestimonials({ columns = TESTIMONIAL_COLUMNS, className }) {
  const t = await getTranslations('MediaKit.testimonials');
  let index = 0;

  return (
    <section
      aria-labelledby="media-testimonials-title"
      className={cn('section-padding', className)}
    >
      <div className="content-container">
        <header className="section-head mx-auto text-center">
          <h2 id="media-testimonials-title" className="section-title">
            {t('title')}
          </h2>
          <p className="section-lead">{t('lead')}</p>
        </header>

        <div className="grid gap-3 lg:grid-cols-3">
          {columns.map((column, c) => (
            <div key={c} className="flex flex-col gap-3 md:flex-row lg:flex-col">
              {column.map((item) => {
                const translatedItem = {
                  ...item,
                  quote: t(`items.${item.key}.quote`),
                  name: t(`items.${item.key}.name`),
                  role: t(`items.${item.key}.role`),
                };
                return <TestimonialCard key={item.key} item={translatedItem} index={index++} />;
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
