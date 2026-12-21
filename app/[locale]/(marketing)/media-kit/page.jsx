import { HeroSection } from '@/components/mediakit/HeroSection';
import { MediaKitStats } from '@/components/mediakit/MediaKitStats';
import { MediaTestimonials } from '@/components/mediakit/MediaTestimonials';
import { CtaBanner } from '@/components/home/CtaBanner';
import { Suspense } from 'react';
import { Loader } from '@/components/ui/Loader';

export default function MediaKitPage() {
  return (
      <Suspense fallback={<Loader />}>
        <HeroSection />
        <MediaKitStats />
        <MediaTestimonials />
        <CtaBanner />
      </Suspense>
  );
}
