import { useMessages } from 'next-intl';
import Image from 'next/image';

import { Link } from '@/features/i18n/navigation';

import { CardCaption, Eyebrow, ExternalLink, PanelItem } from './shared';

function UpdateCard({ title, description, href, image, imageAlt }) {
  return (
    <Link href={href} className="panel-media min-h-40">
      <Image
        src={image}
        alt={imageAlt}
        fill
        sizes="(min-width: 64rem) 380px, (min-width: 48rem) 50vw, 100vw"
        className="panel-media-img"
      />
      <CardCaption title={title} description={description} />
    </Link>
  );
}

export default function ImpactPanel() {
  const { resourceCenter, exploreTitle, explore, updates } = useMessages().Header.Impact;

  return (
    <div className="grid gap-8 @3xl:grid-cols-2 @5xl:grid-cols-[280px_1fr_380px] @5xl:gap-12">
      <div className="panel-card p-6">
        <div className="panel-thumb h-32 rounded-lg">
          <Image
            src={resourceCenter.image}
            alt={resourceCenter.imageAlt}
            width={800}
            height={450}
            sizes="(min-width: 64rem) 280px, (min-width: 48rem) 50vw, 100vw"
            className="panel-card-img"
          />
        </div>

        <p className="panel-card-title mt-5">{resourceCenter.title}</p>
        <p className="panel-card-desc">{resourceCenter.description}</p>

        <ExternalLink href="/resources/casestudies" className="mt-4">
          {resourceCenter.button}
        </ExternalLink>
      </div>

      <div>
        <Eyebrow>{exploreTitle}</Eyebrow>
        <ul className="space-y-0.5">
          {explore.map((item) => (
            <li key={item.href}>
              <PanelItem {...item} />
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3 @3xl:col-span-2 @3xl:grid-cols-2 @5xl:col-span-1 @5xl:grid-cols-1">
        {updates.map((card) => (
          <UpdateCard key={card.href} {...card} />
        ))}
      </div>
    </div>
  );
}
