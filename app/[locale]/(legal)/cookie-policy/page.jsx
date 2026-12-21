import { LegalPage } from '@/components/legal/LegalPage';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';

export default function CookiePolicyPage() {
  return (
    <Suspense fallback={<Loader />}>
      <LegalPage namespace="Cookies" variant="cookies" />
    </Suspense>
  );
}
