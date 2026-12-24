import { useMessages } from 'next-intl';
import Image from 'next/image';

import { Link } from '@/features/i18n/navigation';

import { CardCaption, Eyebrow, ExternalLink, PanelItem } from './shared';

function PromoCard({ title, description, image, imageAlt, href }) {
  return (
    <Link href={href} className="panel-card relative">
      <div className="panel-thumb relative h-full min-h-50">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes="(min-width: 64rem) 340px, (min-width: 36rem) 50vw, 100vw"
          className="panel-card-img"
          unoptimized
        />
      </div>
      <CardCaption title={title} description={description} />
    </Link>
  );
}

export default function VerticalsPanel() {
  const { productsTitle, platformTitle, products, platform, guide, cards } =
    useMessages().Header.Verticals;

  return (
    <div className="grid gap-8 @5xl:grid-cols-[1fr_1fr_340px] @5xl:gap-10">
      <div className="flex flex-col @5xl:col-span-2">
        <div className="grid gap-8 @xl:grid-cols-2">
          <div>
            <Eyebrow>{productsTitle}</Eyebrow>
            <ul className="space-y-0.5">
              {products.map(({ key, ...item }) => (
                <li key={key}>
                  <PanelItem {...item} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Eyebrow spacer="@xl:block">{platformTitle}</Eyebrow>
            <ul className="space-y-0.5">
              {/* {platform.map((item) => (
                <li key={item.href}>
                  <PanelItem {...item} />
                </li>
              ))} */}
              {platform.map(({ key, ...item }) => (
                <li key={key}>
                  <PanelItem {...item} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panel-strip mt-8 @xl:flex-row @xl:items-center @xl:justify-between @xl:gap-4">
          <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="panel-eyebrow mb-0">{guide.eyebrow}</span>
            <span className="text-sm font-medium text-foreground">{guide.title}</span>
          </span>

          <ExternalLink href={guide.href}>{guide.button}</ExternalLink>
        </div>
      </div>

      <div className="grid gap-4 @xl:grid-cols-2 @5xl:grid-cols-1">
        {cards.map((card) => (
          <PromoCard key={card.href} {...card} />
        ))}
      </div>
    </div>
  );
}
