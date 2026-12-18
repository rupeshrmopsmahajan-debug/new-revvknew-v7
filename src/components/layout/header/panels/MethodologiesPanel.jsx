import { useMessages } from 'next-intl';
import Image from 'next/image';

import { Link } from '@/features/i18n/navigation';

import { Eyebrow, PanelItem } from './shared';

export default function MethodologiesPanel() {
  const { columns, media } = useMessages().Header.Methodologies;

  return (
    <div className="grid gap-x-8 @3xl:grid-cols-2 @5xl:grid-cols-4 @5xl:gap-x-6">
      {columns.map(({ title, items }, i) => (
        <div key={title || i} className="py-4 first:pt-0 @5xl:py-0">
          <Eyebrow spacer="@5xl:block">{title}</Eyebrow>

          <ul className="space-y-0.5">
            {items.map(({ key, ...item }) => (
              <li key={key}>
                <PanelItem {...item} />
              </li>
            ))}
          </ul>
        </div>
      ))}

      <Link
        href={media.href}
        className="panel-media mt-6 @3xl:col-span-2 @3xl:mt-4 @5xl:col-span-1 @5xl:mt-0"
      >
        <Image
          src={media.image}
          alt={media.imageAlt}
          fill
          sizes="(min-width: 64rem) 25vw, 100vw"
          className="panel-media-img"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/90 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 px-4 py-3.5">
          <p className="panel-media-title text-white">{media.title}</p>
        </div>
      </Link>
    </div>
  );
}
