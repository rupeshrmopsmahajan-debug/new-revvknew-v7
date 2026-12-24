import { Hero } from '@/components/home/Hero';
import { Expertise } from '@/components/home/Expertise';
import { Approach } from '@/components/home/Approach';
import { Impact } from '@/components/home/Impact';
import { Solutions } from '@/components/home/Solutions';
import { MediaNetwork } from '@/components/home/MediaNetwork';
import { Markets } from '@/components/home/Markets';
import { Insights } from '@/components/home/Insights';
import { MediaProperties } from '@/components/home/MediaProperties';
import { Perspectives } from '@/components/home/Perspectives';
import { Philosophy } from '@/components/home/Philosophy';
import { Faq } from '@/components/home/Faq';
import { CtaBanner } from '@/components/home/CtaBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <Expertise />
      <Solutions />
      <Approach />
      <Impact />
      <Markets />
      <MediaNetwork />
      <MediaProperties />
      <Insights />
      <Perspectives />
      <Philosophy />
      <Faq />
      <CtaBanner />
    </>
  );
}
