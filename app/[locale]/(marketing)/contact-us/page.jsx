import { Contact } from '@/components/contact/Contact';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';

export default function ContactUsPage() {
  return (
    <Suspense fallback={<Loader />}>
      <Contact />
    </Suspense>
  );
}
