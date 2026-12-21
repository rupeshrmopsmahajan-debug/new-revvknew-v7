import { Suspense } from 'react';
import { ServiceBuilder } from '../../../../src/components/builder/servicebuilder/ServiceBuilder';
import { Loader } from '@/components/ui/Loader';

export default function ServiceBuilderPage() {
  return (
    <main className="content-container section-padding">
      <Suspense fallback={<Loader />}>
        <ServiceBuilder />
      </Suspense>
    </main>
  );
}
