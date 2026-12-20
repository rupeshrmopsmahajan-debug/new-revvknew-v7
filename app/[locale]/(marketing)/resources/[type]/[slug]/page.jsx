import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { IconChevronRight, IconDownload, IconLock } from '@tabler/icons-react';
import { Link } from '@/features/i18n/navigation';
import { Loader } from '@/components/ui/Loader';
import { Button } from '@/components/ui/Button';
import { JsonLd } from '@/components/resourcePages/JsonLd';
import { ArticleContent } from '@/components/resourcePages/ArticleContent';
import { AuthorAvatar } from '@/components/resourcePages/Author';
import { ResourceCard } from '@/components/resourcePages/ResourceCard';
import { ResourceImage } from '@/components/resourcePages/ResourceImage';
import { ShareButtons } from '@/components/resourcePages/ShareButtons';
import { TableOfContents } from '@/components/resourcePages/TableOfContents';
import { getRelatedResources, getResource } from '@/components/resourcePages/resource';
import {
  TYPE_LABELS,
  buildHref,
  formatDate,
  getHeadings,
  parseType,
} from '@/components/resourcePages/utils';
import { absoluteUrl, articleJsonLd, breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { type: rawType, slug } = await params;
  const type = parseType(rawType);
  if (!type) return {};

  const resource = await getResource(type, slug);
  if (!resource) return {};

  return buildMetadata({
    title: resource.seo.title || resource.title,
    description: resource.seo.description || resource.excerpt || undefined,
    path: resource.href,
    image: resource.imageUrl,
    type: 'article',
    publishedTime: resource.publishedAt ?? undefined,
    modifiedTime: resource.updatedAt,
    authors: resource.author?.name ? [resource.author.name] : undefined,
    tags: resource.tags,
  });
}

async function ResourceContent({ params }) {
  const { type: rawType, slug } = await params;
  const type = parseType(rawType);
  if (!type) notFound();

  const resource = await getResource(type, slug);
  if (!resource) notFound();

  const related = await getRelatedResources(type, resource.id);
  const headings = getHeadings(resource.content);
  const typeLabel = TYPE_LABELS[type];

  return (
    <div className="content-container section-padding">
      <JsonLd
        data={[
          articleJsonLd({
            title: resource.title,
            description: resource.seo.description || resource.excerpt,
            path: resource.href,
            image: resource.imageUrl,
            publishedAt: resource.publishedAt,
            updatedAt: resource.updatedAt,
            authorName: resource.author?.name,
            tags: resource.tags,
          }),
          breadcrumbJsonLd([
            { name: 'Resources', path: '/resources' },
            { name: typeLabel, path: `/resources/${type.toLowerCase()}` },
            { name: resource.title, path: resource.href },
          ]),
        ]}
      />

      <div className="mx-auto max-w-6xl">
        <header className="max-w-3xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link href="/resources" className="transition-colors hover:text-foreground">
              Resources
            </Link>
            <IconChevronRight className="size-4" stroke={1.75} aria-hidden="true" />
            <Link href={buildHref({ type })} className="font-medium text-primary hover:underline">
              {typeLabel}
            </Link>
          </nav>

          <h1 className="text-[clamp(2rem,4.2vw,3.25rem)] leading-[1.08] font-medium tracking-tight text-balance text-foreground">
            {resource.title}
          </h1>

          {resource.excerpt && <p className="section-lead mt-5">{resource.excerpt}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            {resource.author && (
              <div className="flex items-center gap-3">
                <AuthorAvatar author={resource.author} className="size-11" />
                <div className="text-sm leading-tight">
                  <p className="font-medium text-foreground">{resource.author.name}</p>
                  {resource.author.role && (
                    <p className="text-muted-foreground">{resource.author.role}</p>
                  )}
                </div>
              </div>
            )}

            <p className="text-sm text-muted-foreground">
              <time dateTime={resource.publishedAt ?? undefined}>
                {formatDate(resource.publishedAt)}
              </time>
              {' · '}
              {resource.readingTime} min read
            </p>
          </div>
        </header>

        <div className="relative mt-10 aspect-16/8 overflow-hidden rounded-xl bg-muted">
          <ResourceImage
            src={resource.imageUrl}
            sizes="(min-width: 1280px) 1152px, 100vw"
            priority
          />
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[3rem_minmax(0,1fr)_15rem] lg:gap-12">
          <aside aria-label="Share" className="order-last lg:order-0">
            <div className="lg:sticky lg:top-[calc(var(--header-h-lg,4.75rem)+1.5rem)]">
              <ShareButtons title={resource.title} url={absoluteUrl(resource.href)} />
            </div>
          </aside>

          <article className="min-w-0">
            <TableOfContents items={headings} variant="inline" />

            <ArticleContent content={resource.content} />

            {(resource.fileUrl || resource.gated) && (
              <div className="mt-12 flex flex-col gap-5 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="card-title">
                    {resource.gated
                      ? 'Get the full report'
                      : `Download the full ${typeLabel.toLowerCase()}`}
                  </p>
                  <p className="card-text mt-1">
                    {resource.gated
                      ? 'Talk to our team and we will send you the complete version.'
                      : 'Keep a copy to read offline or share with your team.'}
                  </p>
                </div>

                {resource.gated ? (
                  <Button
                    href="/contact-us"
                    leftIcon={<IconLock aria-hidden="true" />}
                    className="shrink-0"
                  >
                    Request access
                  </Button>
                ) : (
                  <Button
                    as="a"
                    href={resource.fileUrl}
                    download
                    leftIcon={<IconDownload aria-hidden="true" />}
                    className="shrink-0"
                  >
                    Download PDF
                  </Button>
                )}
              </div>
            )}

            {resource.tags.length > 0 && (
              <ul className="mt-12 flex flex-wrap gap-2">
                {resource.tags.map((tag) => (
                  <li key={tag}>
                    <Link
                      href={buildHref({ type, q: tag })}
                      className="tag transition-colors hover:border-primary/40 hover:text-foreground motion-reduce:transition-none"
                    >
                      {tag}
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {resource.author && (
              <div className="mt-10 flex items-center gap-4 rounded-xl border border-border bg-muted p-6">
                <AuthorAvatar author={resource.author} className="size-14" />
                <div className="leading-snug">
                  <p className="section-eyebrow mb-1">Written by</p>
                  <p className="font-medium text-foreground">{resource.author.name}</p>
                  {resource.author.role && (
                    <p className="text-sm text-muted-foreground">{resource.author.role}</p>
                  )}
                </div>
              </div>
            )}
          </article>

          <aside aria-label="Table of contents" className="hidden lg:block">
            <TableOfContents items={headings} variant="sidebar" />
          </aside>
        </div>

        {/* <div className="mt-20">
          <AdBanner />
        </div> */}

        {related.length > 0 && (
          <section aria-labelledby="related-title" className="mt-20">
            <header className="section-head">
              <p className="section-eyebrow">More {typeLabel.toLowerCase()}</p>
              <h2 id="related-title" className="section-title">
                Keep reading
              </h2>
            </header>
            <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.id}>
                  <ResourceCard resource={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

export default function ResourceDetailPage({ params }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourceContent params={params} />
    </Suspense>
  );
}
