import { getTranslations } from 'next-intl/server';
import { PerspectiveGlobe } from './PerspectiveGlobe';

// Non-translatable data per pin. The text for each `id` lives in
// Home.Perspectives.items.<id> in the messages file.
const INSIGHTS = [
  {
    id: 'london',
    country: 'GB',
    lat: 51.51,
    lng: -0.13,
    image: '/images/testimonials/aisha-diallo.avif',
  },
  {
    id: 'saoPaulo',
    country: 'BR',
    lat: -23.55,
    lng: -46.63,
    image: '/images/testimonials/david-okafor.avif',
  },
  {
    id: 'toronto',
    country: 'CA',
    lat: 43.65,
    lng: -79.38,
    image: '/images/testimonials/fernanda-rojas.avif',
  },
  {
    id: 'sanFrancisco',
    country: 'US',
    lat: 37.78,
    lng: -122.42,
    image: '/images/testimonials/lucia-fernandez.avif',
  },
  {
    id: 'sydney',
    country: 'AU',
    lat: -33.87,
    lng: 151.21,
    image: '/images/testimonials/hassan-mirza.avif',
  },
  {
    id: 'seoul',
    country: 'KR',
    lat: 37.57,
    lng: 126.98,
    image: '/images/testimonials/james-whitaker.avif',
  },
  {
    id: 'singapore',
    country: 'SG',
    lat: 1.28,
    lng: 103.83,
    image: '/images/testimonials/jens-müller.avif',
  },
  {
    id: 'mumbai',
    country: 'IN',
    lat: 19.08,
    lng: 72.88,
    image: '/images/testimonials/kenji-tanaka.avif',
  },
  {
    id: 'nairobi',
    country: 'KE',
    lat: -1.29,
    lng: 36.82,
    image: '/images/testimonials/kwame-asante.avif',
  },
  {
    id: 'capeTown',
    country: 'ZA',
    lat: -33.93,
    lng: 18.42,
    image: '/images/testimonials/liesbeth-de-wit.avif',
  },
];

// Server component: resolves every string here (plurals included), so the client component
// receives plain data and never needs the messages.
export async function Perspectives() {
  const t = await getTranslations('Home.Perspectives');
  const company = t('company');

  const items = INSIGHTS.map((insight) => ({
    ...insight,
    company,
    quote: t(`items.${insight.id}.quote`),
    name: t(`items.${insight.id}.name`),
    role: t(`items.${insight.id}.role`),
    city: t(`items.${insight.id}.city`),
  }));

  const markets = new Set(INSIGHTS.map((insight) => insight.country)).size;

  return (
    <div className="content-container section-padding">
      <PerspectiveGlobe
        items={items}
        eyebrow={t('eyebrow')}
        heading={t('heading')}
        stats={[
          { value: items.length, label: t('stats.insights', { count: items.length }) },
          { value: markets, label: t('stats.markets', { count: markets }) },
        ]}
        labels={{
          previous: t('labels.previous'),
          next: t('labels.next'),
          pin: t('labels.pin'),
        }}
      />
    </div>
  );
}
