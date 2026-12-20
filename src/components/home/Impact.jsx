import { getTranslations } from 'next-intl/server';
import { ImpactClient } from './ImpactClient';

// Order matters: first = featured card, last = dark card (see CARD_CONFIG in ImpactClient).
const METRIC_KEYS = ['contacts', 'campaigns', 'teleConnects', 'industries', 'offices'];

// Server component: reads messages here and passes plain data to the client component.
export async function Impact() {
  const t = await getTranslations('Home.Impact');

  const metrics = METRIC_KEYS.map((key) => {
    const base = `metrics.${key}`;
    return {
      key,
      value: `${t.raw(`${base}.value`)}${t.has(`${base}.suffix`) ? t(`${base}.suffix`) : ''}`,
      label: t(`${base}.label`),
      tag: t.has(`${base}.tag`) ? t(`${base}.tag`) : undefined,
      note: t.has(`${base}.note`) ? t(`${base}.note`) : undefined,
    };
  });

  return (
    <ImpactClient
      title={t('title')}
      titleAccent={t('titleAccent')}
      description={t('description')}
      metrics={metrics}
    />
  );
}
