import { Suspense } from 'react';

import { AllTools } from '@/components/tools/AllTools';
import { getAllTools } from '@/components/tools/tools';
import { Loader } from '@/components/ui/Loader';

async function ToolsContent({ searchParams }) {
  const { q = '', category = 'all' } = await searchParams;
  const tools = await getAllTools();

  const cards = tools.map(({ id, slug, name, category, categoryName, info, image }) => ({
    id,
    slug,
    name,
    category,
    categoryName,
    info,
    image,
  }));

  return (
    <AllTools key={`${q}|${category}`} tools={cards} initialQuery={q} initialCategory={category} />
  );
}

export default function ToolsPage({ searchParams }) {
  return (
    <Suspense fallback={<Loader />}>
      <ToolsContent searchParams={searchParams} />
    </Suspense>
  );
}
