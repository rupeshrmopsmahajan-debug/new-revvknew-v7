// import Image from 'next/image';
// import { IconCheck, IconArrowRight } from '@tabler/icons-react';
// import { Button } from '../../ui/Button';
// import { Reveal } from '../../ui/Reveal';

// const d = {
//   eyebrow: 'Insights',
//   heading: 'Make better business decisions with Paidin.',
//   lead: 'Understand your revenue patterns, spot slow-paying clients early, and plan ahead with confidence.',
//   points: [
//     'Real-time revenue and aging reports',
//     'Client payment behavior scoring',
//     'Exportable reports for your accountant',
//   ],
//   tags: ['Reports', 'Forecasting', 'Analytics'],
// };

// export function Block_2() {
//   return (
//     <section id="insights" className="section-padding">
//       <div className="content-container">
//         <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
//           <div className="space-y-6 text-center lg:col-span-6 lg:text-start">
//             <p className="section-eyebrow">{d.eyebrow}</p>
//             <h2 className="section-title">{d.heading}</h2>
//             <p className="section-lead">{d.lead}</p>

//             <ul className="mx-auto w-fit space-y-3 text-start lg:mx-0">
//               {d.points.map((p) => (
//                 <li key={p} className="flex items-start gap-3 text-foreground">
//                   <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
//                     <IconCheck stroke={3} className="size-3" aria-hidden="true" />
//                   </span>
//                   {p}
//                 </li>
//               ))}
//             </ul>

//             <div className="flex flex-wrap justify-center gap-2 lg:justify-start">
//               {d.tags.map((t) => (
//                 <span key={t} className="tag">
//                   {t}
//                 </span>
//               ))}
//             </div>

//             <Button as="a" href="/" rightIcon={<IconArrowRight stroke={2} />} iconMotion="arrow">
//               Learn more
//             </Button>
//           </div>

//           <div className="lg:col-span-6">
//             <div className="overflow-hidden rounded-xl">
//               <Reveal effect="aperture">
//                 <Image
//                   src="/verticals/business.png"
//                   alt="Business insights dashboard"
//                   width={1000}
//                   height={805}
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
export function Block_2({ data }) {
  const { title, items = [] } = data;

  return (
    <section className="content-container py-12">
      {title && <h2 className="text-2xl font-semibold">{title}</h2>}
      <dl className="mt-6 grid gap-6 sm:grid-cols-2">
        {items.map((item, idx) => (
          <div key={`${item.label}-${idx}`} className="rounded-2xl border p-6">
            <dt className="text-sm text-muted-foreground">{item.label}</dt>
            <dd className="mt-2 text-3xl font-semibold">{item.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
