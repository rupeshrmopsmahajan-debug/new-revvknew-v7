import { Suspense } from 'react';
import { ResourceBuilder } from '@/components/builder/resourcebuilder/ResourceBuilder';
import { Loader } from '@/components/ui/Loader';

export default function ResourceBuilderPage() {
  return (
    <main className="content-container section-padding">
      <Suspense fallback={<Loader />}>
        <ResourceBuilder />
      </Suspense>
    </main>
  );
}
