import { IconSearchOff } from '@tabler/icons-react';
import { Link } from '@/features/i18n/navigation';
import { Button } from '../ui/Button';
import { Pagination } from './Pagination';
import { FeaturedResource, ResourceCard } from './ResourceCard';
import { ResourceSearch } from './ResourceSearch';
import { getAllResources } from './resource';
import {
  PAGE_SIZE,
  TYPES,
  TYPE_DESCRIPTIONS,
  TYPE_LABELS,
  buildHref,
  parseListingParams,
} from './utils';

const TABS = [
  { value: null, label: 'All' },
  ...TYPES.map((value) => ({ value, label: TYPE_LABELS[value] })),
];

function matchesAll(resource, words) {
  const haystack = [resource.title, resource.excerpt, ...resource.tags, resource.author?.name]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
  return words.every((word) => haystack.includes(word));
}

/**
 * type: one of TYPES, or null for all resources.
 * searchParams: the (awaited) page search params, { q, page }.
 */
export async function ResourceListing({ type = null, searchParams = {} }) {
  const { q, page: requestedPage } = parseListingParams(searchParams);

  const all = await getAllResources(type);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = words.length ? all.filter((r) => matchesAll(r, words)) : all;

  // Feature the newest resource, but not while searching
  const featured = !q && filtered.length > 1 ? filtered[0] : null;
  const list = featured ? filtered.slice(1) : filtered;

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const page = Math.min(requestedPage, totalPages);
  const items = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="content-container section-padding">
      <header className="section-head max-w-3xl">
        <p className="section-eyebrow">Resources</p>
        <h1 className="section-title">
          {type ? TYPE_LABELS[type] : 'Insights, research and playbooks'}
        </h1>
        <p className="section-lead">
          {type
            ? TYPE_DESCRIPTIONS[type]
            : 'Guides, case studies, research and whitepapers to help you grow, written by the people doing the work.'}
        </p>
      </header>

      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <nav
          aria-label="Resource type"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 md:pb-0"
        >
          {TABS.map((tab) => {
            const active = tab.value === type;
            return (
              <Link
                key={tab.label}
                href={buildHref({ type: tab.value, q })}
                aria-current={active ? 'page' : undefined}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none ${
                  active
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>

        <ResourceSearch />
      </div>

      {q && (
        <p className="mb-8 text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'result' : 'results'} for{' '}
          <span className="font-medium text-foreground">{q}</span>
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="grid place-items-center gap-4 rounded-xl border border-border bg-card px-6 py-20 text-center">
          <IconSearchOff
            className="size-10 text-muted-foreground"
            stroke={1.25}
            aria-hidden="true"
          />
          <h2 className="card-title">No resources found</h2>
          <p className="card-text max-w-sm">
            Try a different keyword, or clear your search to see everything in this section.
          </p>
          <Button href={buildHref({ type })} variant="outline" className="mt-2">
            Clear search
          </Button>
        </div>
      ) : (
        <>
          {featured && page === 1 && (
            <div className="mb-8 sm:mb-10">
              <FeaturedResource resource={featured} />
            </div>
          )}

          <ul className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {items.map((resource) => (
              <li key={resource.id}>
                <ResourceCard resource={resource} />
              </li>
            ))}
          </ul>

          <Pagination page={page} totalPages={totalPages} type={type} q={q} />
        </>
      )}
    </div>
  );
}
