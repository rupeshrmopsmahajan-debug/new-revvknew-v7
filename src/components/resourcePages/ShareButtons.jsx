import {
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandWhatsapp,
  IconBrandX,
} from '@tabler/icons-react';
import { CopyLinkButton } from './CopyLinkButton';

export const shareButtonClass =
  'grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none';

const NETWORKS = [
  {
    key: 'linkedin',
    label: 'Share on LinkedIn',
    Icon: IconBrandLinkedin,
    href: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}`,
  },
  {
    key: 'x',
    label: 'Share on X',
    Icon: IconBrandX,
    href: (u, t) => `https://x.com/intent/post?url=${u}&text=${t}`,
  },
  {
    key: 'facebook',
    label: 'Share on Facebook',
    Icon: IconBrandFacebook,
    href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}`,
  },
  {
    key: 'whatsapp',
    label: 'Share on WhatsApp',
    Icon: IconBrandWhatsapp,
    href: (u, t) => `https://wa.me/?text=${t}%20${u}`,
  },
];

// Plain links built on the server: no JavaScript needed except for the copy button.
export function ShareButtons({ title, url }) {
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  return (
    <div className="flex items-center gap-2 lg:flex-col">
      <p className="mr-2 text-sm font-medium text-foreground lg:sr-only">Share</p>

      {NETWORKS.map(({ key, label, Icon, href }) => (
        <a
          key={key}
          href={href(u, t)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className={shareButtonClass}
        >
          <Icon className="size-5" stroke={1.5} aria-hidden="true" />
        </a>
      ))}

      <CopyLinkButton url={url} />
    </div>
  );
}
