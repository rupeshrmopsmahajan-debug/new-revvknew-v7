import { Link } from '@/features/i18n/navigation';
import { ResourceImage } from './ResourceImage';
// import { IconArrowRight } from '@tabler/icons-react';
// import { Button } from '../ui/Button';
// import { AuthorAvatar } from './Author';
// import { formatDate } from './utils';

// Stretches the title link over the whole card.
const stretchedLink = 'outline-none after:absolute after:inset-0';

const cardBase =
  'group relative overflow-hidden rounded-xl bg-card transition-colors duration-300 ease-out hover:bg-accent/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-4 has-[a:focus-visible]:ring-offset-background motion-reduce:transition-none';

const imageHover =
  'transition-transform duration-700 ease-out motion-reduce:transition-none motion-reduce:group-hover:scale-100';

// function Meta({ resource }) {
//   const { author, publishedAt, readingTime } = resource;

//   return (
//     <div className="flex items-center gap-3">
//       {author && <AuthorAvatar author={author} />}
//       <div className="min-w-0 text-sm leading-tight">
//         {author && <p className="truncate font-medium text-foreground">{author.name}</p>}
//         <p className="text-muted-foreground">
//           <time dateTime={publishedAt ?? undefined}>{formatDate(publishedAt)}</time>
//           {' · '}
//           {readingTime} min read
//         </p>
//       </div>
//     </div>
//   );
// }

// Visual-only: the whole card is already a link through the title.
// function ReadMore() {
//   return (
//     <Button
//       as="span"
//       variant="link"
//       rightIcon={<IconArrowRight aria-hidden="true" />}
//       iconMotion="arrow"
//       className="pointer-events-none"
//     >
//       Read article
//     </Button>
//   );
// }

export function FeaturedResource({ resource }) {
  return (
    <article className={`${cardBase} grid lg:grid-cols-2`}>
      <div className="relative aspect-16/10 overflow-hidden lg:aspect-auto lg:min-h-96">
        <div className={`absolute inset-0 ${imageHover}`}>
          <ResourceImage
            src={resource.imageUrl}
            sizes="(min-width: 1280px) 608px, (min-width: 1024px) 50vw, 100vw"
            priority
          />
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-12">
        <div className="grid gap-4">
          <h2 className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.12] font-medium tracking-tight text-balance text-foreground">
            <Link href={resource.href} className={stretchedLink}>
              {resource.title}
            </Link>
          </h2>
          {resource.excerpt && <p className="card-text line-clamp-3">{resource.excerpt}</p>}
          {/* <ReadMore /> */}
        </div>

        {/* <Meta resource={resource} /> */}
      </div>
    </article>
  );
}

export function ResourceCard({ resource }) {
  return (
    <article className={`${cardBase} flex h-full flex-col`}>
      <div className="relative aspect-16/10 overflow-hidden border-b border-border">
        <div className={`absolute inset-0 ${imageHover}`}>
          <ResourceImage
            src={resource.imageUrl}
            sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
        <div className="grid gap-3">
          {/* <p className="tag self-start">{TYPE_LABELS[resource.type] ?? resource.type}</p> */}
          <h3 className="card-title line-clamp-2 text-balance">
            <Link href={resource.href} className={stretchedLink}>
              {resource.title}
            </Link>
          </h3>
          {resource.excerpt && <p className="card-text line-clamp-2">{resource.excerpt}</p>}
        </div>

        {/* <Meta resource={resource} /> */}
      </div>
    </article>
  );
}
