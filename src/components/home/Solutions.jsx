import { getTranslations } from 'next-intl/server';
import { SolutionsClient } from './SolutionsClient';

const CHECKLIST_KEYS = ['audience', 'qualification', 'validation', 'sales'];
const STAGE_KEYS = ['strategy', 'activation'];

// Server component: reads messages here and passes plain data to the client component.
export async function Solutions() {
  const t = await getTranslations('Home.Solutions');

  const copy = (key) => ({
    key,
    eyebrow: t(`rows.${key}.eyebrow`),
    title: t(`rows.${key}.title`),
    body: t(`rows.${key}.body`),
    cta: { label: t(`rows.${key}.ctaLabel`), href: t(`rows.${key}.ctaHref`) },
  });

  const stages = STAGE_KEYS.map((stage) => ({
    label: t(`rows.growthLeaders.visual.stages.${stage}.label`),
    weeks: t.raw(`rows.growthLeaders.visual.stages.${stage}.weeks`),
  }));
  const totalWeeks = stages.reduce((sum, stage) => sum + stage.weeks, 0);

  const rows = [
    {
      ...copy('marketingTeams'),
      visual: {
        title: t('rows.marketingTeams.visual.title'),
        rows: CHECKLIST_KEYS.map((item) => ({
          label: t(`rows.marketingTeams.visual.rows.${item}.label`),
          value: t(`rows.marketingTeams.visual.rows.${item}.value`),
        })),
        stat: {
          value: t.raw('rows.marketingTeams.visual.stat.value'),
          suffix: t('rows.marketingTeams.visual.stat.suffix'),
          label: t('rows.marketingTeams.visual.stat.label'),
        },
      },
    },
    {
      ...copy('growthLeaders'),
      visual: {
        title: t('rows.growthLeaders.visual.title'),
        weeksLabel: t('rows.growthLeaders.visual.weeksUnit', { count: totalWeeks }),
        stages,
        thenLabel: t('rows.growthLeaders.visual.thenBadge'),
        note: t('rows.growthLeaders.visual.note'),
      },
    },
  ];

  return <SolutionsClient rows={rows} />;
}
