import Image from 'next/image';

import { Button } from '@/components/ui/Button';
import { Link } from '@/features/i18n/navigation';

export function ToolCard({ tool }) {
  const { slug, name, categoryName, info, image } = tool;
  const href = `/tools/${slug}`;

  return (
    <article className="flex h-full flex-col gap-4 rounded-lg bg-muted p-4">
      <Link href={href} className="block overflow-hidden rounded-md">
        <Image
          src={`/images/${image}`}
          alt={`${name} formula`}
          width={1920}
          height={600}
          unoptimized
          className="h-auto w-full"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 px-2">
        <span className="w-fit rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
          {categoryName}
        </span>
        <h3 className="card-title">
          <Link href={href}>{name}</Link>
        </h3>
        <p className="card-text">{info}</p>
      </div>

      <div className="px-2 pb-2">
        <Button href={href} fullWidth pill>
          Use calculator
        </Button>
      </div>
    </article>
  );
}
