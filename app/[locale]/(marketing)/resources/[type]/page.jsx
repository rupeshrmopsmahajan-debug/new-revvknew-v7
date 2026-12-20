import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';
import { JsonLd } from '@/components/resourcePages/JsonLd';
import { ResourceListing } from '@/components/resourcePages/ResourceListing';
import { TYPE_DESCRIPTIONS, TYPE_LABELS, parseType } from '@/components/resourcePages/utils';
import { breadcrumbJsonLd, buildMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const type = parseType((await params).type);
  if (!type) return {};

  return buildMetadata({
    title: TYPE_LABELS[type],
    description: TYPE_DESCRIPTIONS[type],
    path: `/resources/${type.toLowerCase()}`,
  });
}

async function ResourceTypeContent({ params, searchParams }) {
  const type = parseType((await params).type);
  if (!type) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Resources', path: '/resources' },
          { name: TYPE_LABELS[type], path: `/resources/${type.toLowerCase()}` },
        ])}
      />
      <ResourceListing type={type} searchParams={await searchParams} />
    </>
  );
}

export default function ResourceTypePage({ params, searchParams }) {
  return (
    <Suspense fallback={<Loader />}>
      <ResourceTypeContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}
