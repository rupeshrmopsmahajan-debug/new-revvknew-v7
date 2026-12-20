import DottedMap from 'dotted-map';
import { getTranslations } from 'next-intl/server';
import { WorldMap } from './WorldMap';

const LOCATIONS = [
  { key: 'india', lat: 18.5204, lng: 73.8567, labelAt: 'below' },
  { key: 'unitedStates', lat: 40.7128, lng: -74.006, labelAt: 'above' },
  { key: 'unitedKingdom', lat: 51.5074, lng: -0.1278, labelAt: 'above' },
  { key: 'uae', lat: 25.2048, lng: 55.2708, labelAt: 'above' },
  { key: 'philippines', lat: 14.6042, lng: 120.9822, labelAt: 'above' },
];

// Built once on the server, so `dotted-map` never ships to the browser.
const MAP_SVG = new DottedMap({ height: 100, grid: 'diagonal' })
  .getSVG({
    radius: 0.22,
    color: 'currentColor',
    shape: 'circle',
    backgroundColor: 'transparent',
  })
  .replace('<svg', '<svg preserveAspectRatio="none"');

export async function Markets() {
  const t = await getTranslations('Home.Markets');

  const locations = LOCATIONS.map((location) => ({
    ...location,
    name: t(`locations.${location.key}`),
  }));

  return (
    <section id="markets" aria-labelledby="markets-title" className="section-padding">
      <div className="content-container grid gap-12 lg:gap-16">
        <header className="mx-auto grid max-w-2xl justify-items-center text-center">
          <p className="section-eyebrow">{t('eyebrow')}</p>
          <h2 id="markets-title" className="section-title text-[clamp(1.875rem,4vw,3rem)]">
            {t('title')}
          </h2>
          <p className="section-lead text-pretty">{t('lead')}</p>
        </header>

        <WorldMap
          locations={locations}
          ariaLabel={t('mapAriaLabel', {
            countries: locations.map((location) => location.name).join(', '),
          })}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mask-[linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)] text-foreground/25 [&>svg]:size-full"
            dangerouslySetInnerHTML={{ __html: MAP_SVG }}
          />
        </WorldMap>
      </div>
    </section>
  );
}
