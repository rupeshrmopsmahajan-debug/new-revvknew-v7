import Image from 'next/image';
import { IconInfoCircle } from '@tabler/icons-react';
import { getHeadings } from './utils';
// import { useMemo } from 'react';

const BODY = 'text-base leading-8 text-foreground/85 sm:text-[1.0625rem]';
const SCROLL_OFFSET = 'scroll-mt-[calc(var(--header-h-lg,4.75rem)+1.5rem)]';

// function List({ data }) {
//   const ordered = data.style === 'ordered';
//   const Tag = ordered ? 'ol' : 'ul';

//   return (
//     <Tag
//       className={`mt-5 space-y-2 pl-6 ${BODY} marker:text-primary ${
//         ordered ? 'list-decimal marker:font-medium' : 'list-disc'
//       }`}
//     >
//       {data.items.map((item, i) => (
//         <li key={i} className="pl-1">
//           {item}
//         </li>
//       ))}
//     </Tag>
//   );
// }

function Block({ block, headingId }) {
  const { type, data = {} } = block;

  switch (type) {
    case 'heading': {
      const isMain = Number(data.level) < 3;
      const Tag = isMain ? 'h2' : 'h3';
      return (
        <Tag
          id={headingId}
          className={`${SCROLL_OFFSET} leading-snug font-medium tracking-tight text-balance text-foreground ${
            isMain ? 'mt-14 text-2xl sm:text-[1.75rem]' : 'mt-10 text-xl'
          }`}
        >
          {data.text}
        </Tag>
      );
    }

    case 'paragraph':
      return <p className={`mt-5 ${BODY}`}>{data.text}</p>;

    case 'image':
      return (
        <figure className="mt-9">
          <Image
            src={data.url}
            alt={data.alt ?? ''}
            width={data.width ?? 1200}
            height={data.height ?? 675}
            sizes="(min-width: 1024px) 720px, 100vw"
            className="h-auto w-full rounded-xl bg-muted"
          />
          {data.caption && (
            <figcaption className="mt-3 text-center text-sm text-muted-foreground">
              {data.caption}
            </figcaption>
          )}
        </figure>
      );

    // case 'list':
    //   return <List data={data} />;

    case 'code':
      return (
        <figure className="mt-8 overflow-hidden rounded-xl bg-secondary text-secondary-foreground">
          {data.language && (
            <figcaption className="border-b border-white/10 px-5 py-2.5 text-xs font-medium tracking-wide text-secondary-foreground/60 uppercase">
              {data.language}
            </figcaption>
          )}
          <pre className="overflow-x-auto p-5 text-sm leading-relaxed sm:p-6">
            <code>{data.code}</code>
          </pre>
        </figure>
      );

    case 'quote':
      return (
        <figure className="mt-9 border-l-2 border-primary pl-5 sm:pl-6">
          <blockquote className="text-xl leading-snug font-medium tracking-tight text-balance text-foreground sm:text-2xl">
            “{data.text}”
          </blockquote>
          {data.cite && (
            <figcaption className="mt-3 text-sm text-muted-foreground">{data.cite}</figcaption>
          )}
        </figure>
      );

    case 'callout':
      return (
        <aside className="mt-8 flex gap-4 rounded-xl border border-border bg-accent/40 p-5 sm:p-6">
          <IconInfoCircle
            className="mt-0.5 size-5 shrink-0 text-primary"
            stroke={1.75}
            aria-hidden="true"
          />
          <div className={BODY}>
            {data.title && <p className="mb-1 font-medium text-foreground">{data.title}</p>}
            <p>{data.text}</p>
          </div>
        </aside>
      );

    case 'divider':
      return <hr className="my-12 border-border" />;

    default:
      return null; // unknown block types are skipped, not crashed on
  }
}

// export function ArticleContent({ content }) {
//   const ids = new Map(getHeadings(content).map((h) => [h.blockId, h.id]));

//   return (
//     <div className="[&>*:first-child]:mt-0">
//       {content.map((block) => {
// const ranid = block.id ?? crypto.randomUUID();

// return (

//         <Block key={ranid} block={block} headingId={ids.get(block.id)} />
//         )
//       }
//     </div>
//   );
// }

export function ArticleContent({ content }) {
  const ids = new Map(getHeadings(content).map((h) => [h.blockId, h.id]));

  return (
    <div className="[&>*:first-child]:mt-0">
      {content.map((block, index) => {
        const key = block.id ?? `${block.type ?? 'block'}-${index}`;

        return <Block key={key} block={block} headingId={ids.get(block.id)} />;
      })}
    </div>
  );
}
