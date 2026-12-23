import { getTranslations } from 'next-intl/server';
import { MediaKitStatsClient } from './MediaKitStatsClient';

// const MEDIA_KIT_CATEGORIES = [
//   {
//     id: 'audience',
//     icon: 'IconUsers',
//     stats: [
//       { key: 'teams', value: '15,000+' },
//       { key: 'readers', value: '48K' },
//       { key: 'decisionMakers', value: '62%' },
//     ],
//     highlights: [
//       { key: 'subscribers', icon: 'IconMail' },
//       { key: 'operations', icon: 'IconUsers' },
//       { key: 'openRate', icon: 'IconChartBar' },
//       { key: 'energy', icon: 'IconBolt' },
//       { key: 'countries', icon: 'IconWorld' },
//     ],
//   },
//   {
//     id: 'reach',
//     icon: 'IconWorld',
//     stats: [
//       { key: 'visits', value: '2.4M' },
//       { key: 'press', value: '120+' },
//       { key: 'countries', value: '18' },
//     ],
//     highlights: [
//       { key: 'articles', icon: 'IconNews' },
//       { key: 'visits', icon: 'IconWorld' },
//       { key: 'time', icon: 'IconChartBar' },
//       { key: 'inboxes', icon: 'IconMail' },
//       { key: 'followers', icon: 'IconUsers' },
//     ],
//   },
//   {
//     id: 'impact',
//     icon: 'IconLeaf',
//     stats: [
//       { key: 'capacity', value: '340 MW' },
//       { key: 'co2', value: '1.2M t' },
//       { key: 'projects', value: '210+' },
//     ],
//     highlights: [
//       { key: 'installed', icon: 'IconBolt' },
//       { key: 'co2', icon: 'IconLeaf' },
//       { key: 'projects', icon: 'IconChartBar' },
//       { key: 'countries', icon: 'IconWorld' },
//       { key: 'communities', icon: 'IconUsers' },
//     ],
//   },
//   {
//     id: 'partners',
//     icon: 'IconHeartHandshake',
//     stats: [
//       { key: 'partners', value: '85+' },
//       { key: 'awards', value: '12' },
//       { key: 'repeat', value: '94%' },
//     ],
//     highlights: [
//       { key: 'partners', icon: 'IconHeartHandshake' },
//       { key: 'awards', icon: 'IconAward' },
//       { key: 'repeat', icon: 'IconChartBar' },
//       { key: 'reports', icon: 'IconNews' },
//       { key: 'events', icon: 'IconUsers' },
//     ],
//   },
// ];
const MEDIA_KIT_CATEGORIES = [
  {
    id: 'audience',
    icon: 'IconUsers',
    stats: [
      { key: 'teams', value: '500+' },
      { key: 'readers', value: '237M+' },
      { key: 'decisionMakers', value: '96K+' },
    ],
    highlights: [
      { key: 'subscribers', icon: 'IconMail' },
      { key: 'operations', icon: 'IconUsers' },
      { key: 'openRate', icon: 'IconChartBar' },
      { key: 'energy', icon: 'IconBolt' },
      { key: 'countries', icon: 'IconWorld' },
    ],
  },
  {
    id: 'reach',
    icon: 'IconWorld',
    stats: [
      { key: 'visits', value: '4M+' },
      { key: 'press', value: '20M+' },
      { key: 'countries', value: '98K+' },
    ],
    highlights: [
      { key: 'articles', icon: 'IconNews' },
      { key: 'visits', icon: 'IconWorld' },
      { key: 'time', icon: 'IconChartBar' },
      { key: 'inboxes', icon: 'IconMail' },
      { key: 'followers', icon: 'IconUsers' },
    ],
  },
  {
    id: 'impact',
    icon: 'IconLeaf',
    stats: [
      { key: 'capacity', value: '15K+' },
      { key: 'co2', value: '40%' },
      { key: 'projects', value: '500+' },
    ],
    highlights: [
      { key: 'installed', icon: 'IconBolt' },
      { key: 'co2', icon: 'IconLeaf' },
      { key: 'projects', icon: 'IconChartBar' },
      { key: 'countries', icon: 'IconWorld' },
      { key: 'communities', icon: 'IconUsers' },
    ],
  },
  {
    id: 'partners',
    icon: 'IconHeartHandshake',
    stats: [
      { key: 'partners', value: '150+' },
      { key: 'awards', value: '4' },
      { key: 'repeat', value: '98%' },
    ],
    highlights: [
      { key: 'partners', icon: 'IconHeartHandshake' },
      { key: 'awards', icon: 'IconAward' },
      { key: 'repeat', icon: 'IconChartBar' },
      { key: 'reports', icon: 'IconNews' },
      { key: 'events', icon: 'IconUsers' },
    ],
  },
];
export async function MediaKitStats({ defaultCategory, ctaHref = '#download', className }) {
  const t = await getTranslations('MediaKit.stats');

  const categories = MEDIA_KIT_CATEGORIES.map((category) => ({
    ...category,
    label: t(`categories.${category.id}.label`),
    stats: category.stats.map((stat) => ({
      ...stat,
      label: t(`categories.${category.id}.stats.${stat.key}`),
    })),
    highlights: category.highlights.map((item) => ({
      ...item,
      label: t(`categories.${category.id}.highlights.${item.key}`),
    })),
  }));

  const labels = {
    ariaLabel: t('ariaLabel'),
    headline: t('headline'),
    tabsLabel: t('tabsLabel'),
    cta: t('cta'),
  };

  return (
    <MediaKitStatsClient
      categories={categories}
      labels={labels}
      defaultCategory={defaultCategory}
      ctaHref={ctaHref}
      className={className}
    />
  );
}
