// // export function Block_7(){
// //     return(
// //         <div>Block_7</div>
// //     )
// // }

// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@radix-ui/react-tabs";
// import { IconLayout, IconPointer, IconBolt } from "@tabler/icons-react";
// import { Button } from "../../ui/Button";

// const Feature108 = ({
//   badge = "shadcnblocks.com",
//   heading = "A Collection of Components Built With Shadcn & Tailwind",
//   description = "Join us to build flawless web solutions.",
//   tabs = [
//     {
//       value: "tab-1",
//       icon: <IconBolt className="h-auto w-4 shrink-0" />,
//       label: "Boost Revenue",
//       content: {
//         badge: "Modern Tactics",
//         title: "Make your site a true standout.",
//         description:
//           "Discover new web trends that help you craft sleek, highly functional sites that drive traffic and convert leads into customers.",
//         buttonText: "See Plans",
//         imageSrc:
//           "https://cdn.21st.dev/assets/mirror/e2/e276687cf540bc1b76306090f5cb5c8da7e75540aa3699c82434199e4c022aac.svg",
//         imageAlt: "placeholder",
//       },
//     },
//     {
//       value: "tab-2",
//       icon: <IconPointer className="h-auto w-4 shrink-0" />,
//       label: "Higher Engagement",
//       content: {
//         badge: "Expert Features",
//         title: "Boost your site with top-tier design.",
//         description:
//           "Use stellar design to easily engage users and strengthen their loyalty. Create a seamless experience that keeps them coming back for more.",
//         buttonText: "See Tools",
//         imageSrc:
//           "https://cdn.21st.dev/assets/mirror/92/929dbce1e0592e7bf103c43fb59c7705aa4bd9a3f856f06b6ebae302c84cea2e.svg",
//         imageAlt: "placeholder",
//       },
//     },
//     {
//       value: "tab-3",
//       icon: <IconLayout className="h-auto w-4 shrink-0" />,
//       label: "Stunning Layouts",
//       content: {
//         badge: "Elite Solutions",
//         title: "Build an advanced web experience.",
//         description:
//           "Lift your brand with modern tech that grabs attention and drives action. Create a digital experience that stands out from the crowd.",
//         buttonText: "See Options",
//         imageSrc:
//           "https://cdn.21st.dev/assets/mirror/a5/a5e2593d6262250b9894916a2af42951494a004c12408d3883da62b2149c4e1d.svg",
//         imageAlt: "placeholder",
//       },
//     },
//   ],
// }) => {
//   return (
//     <section className="py-32">
//       <div className="container mx-auto">
//         <div className="flex flex-col items-center gap-4 text-center">
//           {/* <Badge variant="outline">{badge}</Badge> */}
//           <h1 className="max-w-2xl text-3xl font-semibold md:text-4xl">
//             {heading}
//           </h1>
//           <p className="text-muted-foreground">{description}</p>
//         </div>
//         <Tabs defaultValue={tabs[0].value} className="mt-8">
//           <TabsList className="container flex flex-col items-center justify-center gap-4 sm:flex-row md:gap-10">
//             {tabs.map((tab) => (
//               <TabsTrigger
//                 key={tab.value}
//                 value={tab.value}
//                 className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground data-[state=active]:bg-muted data-[state=active]:text-primary"
//               >
//                 {tab.icon} {tab.label}
//               </TabsTrigger>
//             ))}
//           </TabsList>
//           <div className="mx-auto mt-8 max-w-7xl rounded-2xl bg-muted/70 p-6 lg:p-16">
//             {tabs.map((tab) => (
//               <TabsContent
//                 key={tab.value}
//                 value={tab.value}
//                 className="grid place-items-center gap-20 lg:grid-cols-2 lg:gap-10"
//               >
//                 <div className="flex flex-col gap-5">
//                   {/* <Badge variant="outline" className="w-fit bg-background">
//                     {tab.content.badge}
//                   </Badge> */}
//                   <h3 className="text-3xl font-semibold lg:text-5xl">
//                     {tab.content.title}
//                   </h3>
//                   <p className="text-muted-foreground lg:text-lg">
//                     {tab.content.description}
//                   </p>
//                   <Button className="mt-2.5 w-fit gap-2" size="lg">
//                     {tab.content.buttonText}
//                   </Button>
//                 </div>
//                 <img
//                   src={tab.content.imageSrc}
//                   alt={tab.content.imageAlt}
//                   className="rounded-xl"
//                 />
//               </TabsContent>
//             ))}
//           </div>
//         </Tabs>
//       </div>
//     </section>
//   );
// };

// const demoData = {
//   badge: "shadcnblocks.com",
//   heading: "A Collection of Components Built With Shadcn & Tailwind",
//   description: "Join us to build flawless web solutions.",
//   tabs: [
//     {
//       value: "tab-1",
//       icon: <IconBolt className="h-auto w-4 shrink-0" />,
//       label: "Boost Revenue",
//       content: {
//         badge: "Modern Tactics",
//         title: "Make your site a true standout.",
//         description:
//           "Discover new web trends that help you craft sleek, highly functional sites that drive traffic and convert leads into customers.",
//         buttonText: "See Plans",
//         imageSrc:
//           "https://cdn.21st.dev/assets/mirror/e2/e276687cf540bc1b76306090f5cb5c8da7e75540aa3699c82434199e4c022aac.svg",
//         imageAlt: "placeholder",
//       },
//     },
//     {
//       value: "tab-2",
//       icon: <IconPointer className="h-auto w-4 shrink-0" />,
//       label: "Higher Engagement",
//       content: {
//         badge: "Expert Features",
//         title: "Boost your site with top-tier design.",
//         description:
//           "Use stellar design to easily engage users and strengthen their loyalty. Create a seamless experience that keeps them coming back for more.",
//         buttonText: "See Tools",
//         imageSrc:
//           "https://cdn.21st.dev/assets/mirror/92/929dbce1e0592e7bf103c43fb59c7705aa4bd9a3f856f06b6ebae302c84cea2e.svg",
//         imageAlt: "placeholder",
//       },
//     },
//     {
//       value: "tab-3",
//       icon: <IconLayout className="h-auto w-4 shrink-0" />,
//       label: "Stunning Layouts",
//       content: {
//         badge: "Elite Solutions",
//         title: "Build an advanced web experience.",
//         description:
//           "Lift your brand with modern tech that grabs attention and drives action. Create a digital experience that stands out from the crowd.",
//         buttonText: "See Options",
//         imageSrc:
//           "https://cdn.21st.dev/assets/mirror/a5/a5e2593d6262250b9894916a2af42951494a004c12408d3883da62b2149c4e1d.svg",
//         imageAlt: "placeholder",
//       },
//     },
//   ],
// };

// export function Block_7() {
//   return <Feature108 {...demoData} />;
// }

'use client';

import * as React from 'react';
import { IconLayout, IconPointer, IconBolt, IconArrowRight } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

const defaultTabs = [
  {
    value: 'tab-1',
    icon: <IconBolt className="h-4 w-4 shrink-0" stroke={2} />,
    label: 'Boost Revenue',
    content: {
      badge: 'Modern Tactics',
      title: 'Make your site a true standout.',
      description:
        'Discover new web trends that help you craft sleek, highly functional sites that drive traffic and convert leads into customers.',
      buttonText: 'See Plans',
      imageSrc: '/verticals/payment.png',
      imageAlt: 'Boost revenue illustration',
    },
  },
  {
    value: 'tab-2',
    icon: <IconPointer className="h-4 w-4 shrink-0" stroke={2} />,
    label: 'Higher Engagement',
    content: {
      badge: 'Expert Features',
      title: 'Boost your site with top-tier design.',
      description:
        'Use stellar design to easily engage users and strengthen their loyalty. Create a seamless experience that keeps them coming back for more.',
      buttonText: 'See Tools',
      imageSrc: '/verticals/business.png',
      imageAlt: 'Higher engagement illustration',
    },
  },
  {
    value: 'tab-3',
    icon: <IconLayout className="h-4 w-4 shrink-0" stroke={2} />,
    label: 'Stunning Layouts',
    content: {
      badge: 'Elite Solutions',
      title: 'Build an advanced web experience.',
      description:
        'Lift your brand with modern tech that grabs attention and drives action. Create a digital experience that stands out from the crowd.',
      buttonText: 'See Options',
      imageSrc: '/verticals/banner.png',
      imageAlt: 'Stunning layouts illustration',
    },
  },
];

export const Feature108 = ({
  badge = 'shadcnblocks.com',
  heading = 'A Collection of Components Built With Shadcn & Tailwind',
  description = 'Join us to build flawless web solutions.',
  tabs = defaultTabs,
}) => {
  const [activeTab, setActiveTab] = React.useState(tabs[0]?.value ?? '');
  const currentTab = tabs.find((tab) => tab.value === activeTab) ?? tabs[0];

  if (!currentTab) return null;

  return (
    <section className="section-padding bg-background text-foreground">
      <div className="content-container">
        {/* Section Header */}
        <div className="section-head mx-auto flex flex-col items-center text-center">
          {/* {badge && <span className="section-eyebrow">{badge}</span>} */}
          <h2 className="section-title">{heading}</h2>
          <p className="section-lead">{description}</p>
        </div>

        {/* Custom Zero-Dependency Tabs */}
        <div className="w-full">
          {/* Flat Pill Tabs List */}
          <div className="flex justify-center">
            <div
              role="tablist"
              aria-label="Feature highlights"
              className="inline-flex w-full max-w-fit flex-wrap items-center justify-center gap-2 rounded-full bg-muted p-1.5 sm:flex-nowrap"
            >
              {tabs.map((tab) => {
                const isActive = tab.value === currentTab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    role="tab"
                    id={`tab-${tab.value}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${tab.value}`}
                    onClick={() => setActiveTab(tab.value)}
                    className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none ${
                      isActive
                        ? 'bg-accent text-accent-foreground'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Flat Content Surface */}
          <div
            role="tabpanel"
            id={`panel-${currentTab.value}`}
            aria-labelledby={`tab-${currentTab.value}`}
            className="mt-8 rounded-(--radius) bg-muted p-6 sm:p-10 lg:mt-10 lg:p-16"
          >
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              {/* Copy Column */}
              <div className="flex flex-col items-start gap-5">
                {currentTab.content.badge && (
                  <span className="section-eyebrow rounded-full bg-accent px-3.5 py-1.5 text-accent-foreground">
                    {currentTab.content.badge}
                  </span>
                )}

                <h3 className="text-[clamp(1.75rem,2.8vw,2.75rem)] leading-[1.12] font-medium tracking-tight text-balance text-foreground">
                  {currentTab.content.title}
                </h3>

                <p className="card-text max-w-lg">{currentTab.content.description}</p>

                <div className="pt-2">
                  <Button
                    variant="default"
                    size="lg"
                    pill
                    shiny
                    rightIcon={<IconArrowRight stroke={2} />}
                    iconMotion="arrow"
                  >
                    {currentTab.content.buttonText}
                  </Button>
                </div>
              </div>

              {/* Visual Column */}
              <div className="flex items-center justify-center rounded-[calc(var(--radius)-4px)] p-6 sm:p-8 lg:p-10">
                <img
                  src={currentTab.content.imageSrc}
                  alt={currentTab.content.imageAlt}
                  className="h-auto max-h-[340px] w-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export function Block_7() {
  return <Feature108 />;
}
