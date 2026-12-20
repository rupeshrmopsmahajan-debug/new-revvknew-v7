// import Image from 'next/image';
// import { IconArrowRight, IconSparkles } from '@tabler/icons-react';
// import { Button } from '../../ui/Button';
// import CountUpValue from '../../ui/CountUpValue';
// import { Reveal } from '../../ui/Reveal';

// const heroStats = [
//   { value: '$2.4M', label: 'Invoices recovered' },
//   { value: '98%', label: 'On-time payments' },
//   { value: '12,500', label: 'Active businesses' },
// ];

// export function Block_1() {
//   return (
//     <section className="section-padding bg-accent/40 pb-10">
//       <div className="content-container">
//         <div className="grid items-center gap-10 lg:grid-cols-12">
//           <div className="space-y-6 text-center lg:col-span-7 lg:text-start">
//             <span className="tag">Invoicing for modern teams</span>
//             <h1 className="text-[clamp(2.25rem,5vw,4rem)] leading-[1.05] font-medium tracking-tight text-balance text-foreground">
//               Put an end to unpaid invoices.
//             </h1>
//             <p className="section-lead mx-auto max-w-xl lg:mx-0">
//               Send invoices, track payments, and automate reminders so you can focus on the work
//               that actually grows your business.
//             </p>

//             <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
//               <Button
//                 size="lg"
//                 shiny
//                 pill
//                 rightIcon={<IconArrowRight stroke={2} />}
//                 iconMotion="arrow"
//               >
//                 Get started
//               </Button>
//               <Button size="lg" variant="outline" pill leftIcon={<IconSparkles stroke={2} />}>
//                 See how it works
//               </Button>
//             </div>

//             <dl className="grid grid-cols-3 gap-4 pt-6">
//               {heroStats.map((s) => (
//                 <div key={s.label}>
//                   <dt className="sr-only">{s.label}</dt>
//                   <dd>
//                     <CountUpValue
//                       value={s.value}
//                       className="block text-2xl font-medium text-foreground sm:text-3xl"
//                     />
//                     <span className="text-xs text-muted-foreground sm:text-sm">{s.label}</span>
//                   </dd>
//                 </div>
//               ))}
//             </dl>
//           </div>

//           <div className="lg:col-span-5">
//             <div className="overflow-hidden rounded-xl">
//               <Reveal effect="aperture">
//                 <Image
//                   src="/verticals/banner.webp"
//                   alt="Paidin dashboard preview"
//                   width={1000}
//                   height={805}
//                   priority
//                   className="h-auto w-full"
//                 />
//               </Reveal>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
export function Block_1({ data }) {
  const { heading, subheading, ctaText, ctaHref } = data;

  return (
    <section className="content-container py-16">
      {heading && <h1 className="text-4xl font-semibold tracking-tight">{heading}</h1>}
      {subheading && <p className="mt-4 text-lg text-muted-foreground">{subheading}</p>}
      {ctaText && ctaHref && (
        <a
          href={ctaHref}
          className="mt-6 inline-flex rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground"
        >
          {ctaText}
        </a>
      )}
    </section>
  );
}
