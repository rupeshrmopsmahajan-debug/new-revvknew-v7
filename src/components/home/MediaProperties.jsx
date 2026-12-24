import { getTranslations } from 'next-intl/server';
import { PropertyRow } from './PropertyRow';

const PROPERTY_KEYS = [
  'cxoTechHub',
  'dataCenterAllianz',
  'digitalTechnologi',
  'martechAvenue',
  'fintechvire',
  'artificialIntech',
];

export async function MediaProperties() {
  const t = await getTranslations('Home.MediaProperties');
  const cta = t('cta');

  return (
    <section
      id="media-properties"
      aria-labelledby="media-properties-title"
      className="section-padding"
    >
      <div className="content-container">
        <header className="section-head">
          <p className="section-eyebrow">{t('eyebrow')}</p>
          <h2 id="media-properties-title" className="section-title">
            {t('title')}
          </h2>
        </header>

        <ul className="flex flex-col border-t border-border">
          {PROPERTY_KEYS.map((key, index) => (
            <li key={key}>
              <PropertyRow
                index={index}
                title={t(`properties.${key}.title`)}
                location={t(`properties.${key}.location`)}
                description={t(`properties.${key}.description`)}
                href={t(`properties.${key}.href`)}
                src={t(`properties.${key}.src`)}
                stats={t.raw(`properties.${key}.stats`)}
                cta={cta}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
