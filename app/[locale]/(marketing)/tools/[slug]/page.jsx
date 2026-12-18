import { notFound } from 'next/navigation';
import { Suspense } from 'react';

import { ToolDetail } from '@/components/tools/ToolDetail';
import { getRelatedTools, getTool } from '@/components/tools/tools';
import { Loader } from '@/components/ui/Loader';

async function ToolContent({ params }) {
  const { slug } = await params;
  const tool = await getTool(slug);

  if (!tool) notFound();

  const related = await getRelatedTools(tool.category, tool.slug);

  return <ToolDetail key={slug} tool={tool} related={related} />;
}

export default function ToolDetailPage({ params }) {
  return (
    <Suspense fallback={<Loader />}>
      <ToolContent params={params} />
    </Suspense>
  );
}
