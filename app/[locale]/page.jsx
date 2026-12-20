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

// #	Section	Question it answers
// 1	Hero	What is this?
// 2	Expertise	What do you do, and for which industries?
// 3	Solutions	Is this for someone like me?
// 4	Approach	How does it work?
// 5	Impact	Can I trust the results? (numbers)
// 6	Markets	How far does your reach go?
// 7	MediaNetwork	What platforms do you own?
// 8	MediaProperties	(same topic, so keep it right next to #7)
// 9	Insights	Do you know your field? (articles)
// 10	Perspectives	(same topic, so keep it next to #9)
// 11	Philosophy	What do you believe? (a visual break)
// 12	Faq	What are my remaining doubts?
// 13	CtaBanner	Ready to talk?
