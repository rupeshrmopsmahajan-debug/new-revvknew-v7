// 'use client';

// import { IconCalendarEvent } from '@tabler/icons-react';
// import { useTranslations } from 'next-intl';
// import { useState } from 'react';

// import BookCall, { getCalendlySrc } from './BookCall';
// import ContactForm from './ContactForm';
// import BubbleButton from '../ui/BubbleButton';

// const face =
//   'col-start-1 row-start-1 min-w-0 rounded-xl bg-card p-6 text-card-foreground shadow-xl backface-hidden sm:p-10';

// export default function FlipForm() {
//   const t = useTranslations('Contact.flip');
//   const [flipped, setFlipped] = useState(false);
//   const [calendarSrc, setCalendarSrc] = useState('');

//   const openCalendar = () => {
//     // rebuilt on every open so the colors follow the current theme;
//     // the iframe only reloads if the URL actually changed
//     setCalendarSrc(getCalendlySrc());
//     setFlipped(true);
//   };

//   return (
//     <div className="perspective-[1600px]">
//       <div
//         className={`grid transition-transform duration-600 ease-out transform-3d motion-reduce:transition-none ${
//           flipped ? 'rotate-y-180' : ''
//         }`}
//       >
//         <div className={face} inert={flipped}>
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('title')}</h2>
//               <p className="mt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
//                 {t('eyebrow')}
//               </p>
//             </div>
//             {/* <Button
//               type="button"
//               variant="outline"
//               size="sm"
//               leftIcon={<IconCalendarEvent stroke={1.75} aria-hidden="true" />}
//               onClick={openCalendar}
//               className="rainbow"
//             >
//               {t('bookCall')}
//             </Button> */}

//             <div className="flex items-center justify-center">
//               <BubbleButton onClick={openCalendar}>
//                 <IconCalendarEvent stroke={1.75} aria-hidden="true" /> {t('bookCall')}
//               </BubbleButton>
//             </div>
//           </div>
//           <ContactForm />
//         </div>

//         <div className={`${face} rotate-y-180`} inert={!flipped}>
//           <BookCall src={calendarSrc} onBack={() => setFlipped(false)} />
//         </div>
//       </div>
//     </div>
//   );
// }
'use client';

import { IconCalendarEvent } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import BookCall, { getCalendlySrc } from './BookCall';
import ContactForm from './ContactForm';
import BubbleButton from '../ui/BubbleButton';

const face =
  'col-start-1 row-start-1 min-w-0 rounded-xl bg-card p-6 text-card-foreground shadow-xl backface-hidden sm:p-10';

export default function FlipForm() {
  const t = useTranslations('Contact.flip');
  const searchParams = useSearchParams();
  const wantsSchedule = searchParams.get('type') === 'schedule';

  const [flipped, setFlipped] = useState(false);
  const [calendarSrc, setCalendarSrc] = useState('');

  const openCalendar = () => {
    // rebuilt on every open so the colors follow the current theme
    setCalendarSrc(getCalendlySrc());
    setFlipped(true);
  };

  // Flip automatically for /contact-us?type=schedule
  useEffect(() => {
    if (wantsSchedule) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      openCalendar();
    }
  }, [wantsSchedule]);

  return (
    <div className="perspective-[1600px]">
      <div
        className={`grid transition-transform duration-600 ease-out transform-3d motion-reduce:transition-none ${
          flipped ? 'rotate-y-180' : ''
        }`}
      >
        <div className={face} inert={flipped}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{t('title')}</h2>
              <p className="mt-1 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {t('eyebrow')}
              </p>
            </div>

            <div className="flex items-center justify-center">
              <BubbleButton onClick={openCalendar}>
                <IconCalendarEvent stroke={1.75} aria-hidden="true" /> {t('bookCall')}
              </BubbleButton>
            </div>
          </div>
          <ContactForm />
        </div>

        <div className={`${face} rotate-y-180`} inert={!flipped}>
          <BookCall src={calendarSrc} onBack={() => setFlipped(false)} />
        </div>
      </div>
    </div>
  );
}
