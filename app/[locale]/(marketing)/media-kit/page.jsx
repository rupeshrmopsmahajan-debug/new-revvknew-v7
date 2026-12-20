import { HeroSection } from '@/components/mediakit/HeroSection';
import { MediaKitStats } from '@/components/mediakit/MediaKitStats';
import { MediaTestimonials } from '@/components/mediakit/MediaTestimonials';
import { CtaBanner } from '@/components/home/CtaBanner';

export default function MediaKitPage() {
  return (
    <>
      <HeroSection />
      <MediaKitStats />
      <MediaTestimonials />
      <CtaBanner />
    </>
  );
}
