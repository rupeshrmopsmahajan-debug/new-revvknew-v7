import { LegalPage } from '@/components/legal/LegalPage';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';

export default function PrivacyPage() {
  return (
    <Suspense fallback={<Loader />}>
      <LegalPage namespace="Privacy" variant="privacy" />
    </Suspense>
  );
}
