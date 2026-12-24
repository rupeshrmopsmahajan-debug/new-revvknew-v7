import { Suspense } from 'react';
import { ServiceBuilder } from '@/components/builder/servicebuilder/ServiceBuilder';
import { Loader } from '@/components/ui/Loader';

export default function ServiceBuilderPage() {
  return (
    <Suspense fallback={<Loader />}>
      <ServiceBuilder />
    </Suspense>
  );
}
