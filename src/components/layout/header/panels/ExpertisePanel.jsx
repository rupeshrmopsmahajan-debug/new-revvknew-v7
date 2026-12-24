import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import { useMessages } from 'next-intl';
import Image from 'next/image';

import { Button } from '@/components/ui/Button';
import { Link } from '@/features/i18n/navigation';

import { ExternalLink } from './shared';

export default function ExpertisePanel() {
  const { columns, buttons, media } = useMessages().Header.Expertise;

  return (
    <div className="grid gap-8 @5xl:grid-cols-[1fr_300px] @5xl:gap-10">
      <div className="flex flex-col justify-between gap-8">
        <div className="grid grid-cols-1 gap-x-8 gap-y-8 @xl:grid-cols-2 @5xl:grid-cols-4">
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="panel-eyebrow">{title}</h3>
              <ul className="space-y-0.5">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="group/link inline-flex items-center gap-1.5 rounded-sm py-2 text-sm leading-snug text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                    >
                      <span className="panel-title bg-[linear-gradient(var(--primary),var(--primary))] bg-size-[0_1px] bg-position-[0_100%] bg-no-repeat transition-[background-size] duration-300 group-hover/link:bg-size-[100%_1px] group-focus-visible/link:bg-size-[100%_1px] motion-reduce:transition-none">
                        {label}
                      </span>
                      <IconArrowUpRight
                        aria-hidden="true"
                        className="size-3 -translate-x-1 text-primary opacity-0 transition-[opacity,translate] duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100 motion-reduce:transition-none"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="panel-footer">
          <Button
            href="/contact-us"
            variant="outline"
            rightIcon={<IconArrowRight />}
            iconMotion="arrow"
          >
            {buttons.browseAllFeatures}
          </Button>

          <ExternalLink href="/our-studio">{buttons.buildingNext}</ExternalLink>
        </div>
      </div>

      <div className="panel-media">
        <Image
          src={media.image}
          alt={media.imageAlt}
          fill
          sizes="(min-width: 64rem) 300px, 100vw"
          className="panel-media-img"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/90 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 px-4 py-3.5">
          <p className="panel-media-title text-white">{media.title}</p>
        </div>
      </div>
    </div>
  );
}
