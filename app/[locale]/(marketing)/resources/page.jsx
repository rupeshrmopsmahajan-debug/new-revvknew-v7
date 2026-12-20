import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { Loader } from '@/components/ui/Loader';
import { ResourceListing } from '@/components/resourcePages/ResourceListing';
import { buildHref, parseType } from '@/components/resourcePages/utils';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Resources',
  description:
    'Guides, case studies, research and whitepapers to help B2B teams grow, written by the people doing the work.',
  path: '/resources',
});

async function ResourcesContent({ searchParams }) {
  const params = await searchParams;

  const legacyType = parseType(params.type);
  if (legacyType) {
    redirect(buildHref({ type: legacyType, q: typeof params.q === 'string' ? params.q : '' }));
  }

  return <ResourceListing searchParams={params} />;
}

export default function ResourcesPage({ searchParams }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourcesContent searchParams={searchParams} />
    </Suspense>
  );
}
