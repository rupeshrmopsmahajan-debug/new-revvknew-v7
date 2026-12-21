import { AboutIntro } from '@/components/about/AboutIntro';
import { AboutNumbers } from '@/components/about/AboutNumbers';
import { AboutServices } from '@/components/about/AboutServices';
import { AboutPrinciples } from '@/components/about/AboutPrinciples';
import { AboutResults } from '@/components/about/AboutResults';
import { NetworkSection } from '@/components/about/NetworkSection';
import { CtaBanner } from '@/components/home/CtaBanner';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';

export default async function AboutPage() {
  return (
      <Suspense fallback={<Loader />}>
        <AboutIntro />
        <AboutNumbers />
        <AboutServices />
        <AboutPrinciples />
        <AboutResults />
        <NetworkSection />
        <CtaBanner />
      </Suspense>
  );
}
