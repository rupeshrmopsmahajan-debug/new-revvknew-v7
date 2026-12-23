// import { getTranslations } from 'next-intl/server';
// import { HeroClient } from './HeroClient';

// const STAT_KEYS = ['bookedMeetings', 'replyRate', 'firstMeeting'];

// // Server component: reads the messages on the server and hands plain strings to the
// // client component, so nothing needs to be added to NextIntlClientProvider.
// export async function Hero() {
//   const t = await getTranslations('Home.Hero');

//   const content = {
//     headline: t('headline'),
//     copy: t('copy'),
//     primaryCta: t('primaryCta'),
//     primaryCtaHref: t('primaryCtaHref'),
//     secondaryCta: t('secondaryCta'),
//     secondaryCtaHref: t('secondaryCtaHref'),
//     playVideoLabel: t('playVideoLabel'),
//     pauseVideoLabel: t('pauseVideoLabel'),
//     videoSrc: t('videoSrc'),
//     posterSrc: t('posterSrc'),
//     stats: STAT_KEYS.map((key) => ({
//       key,
//       value: t(`stats.${key}.value`),
//       label: t(`stats.${key}.label`),
//     })),
//   };

//   return <HeroClient content={content} />;
// }
import { getTranslations } from 'next-intl/server';
import { Highlight, Underline } from './Marks';
import { HeroClient } from './HeroClient';

const STAT_KEYS = ['bookedMeetings', 'replyRate', 'firstMeeting'];

 
export async function Hero() {
  const t = await getTranslations('Home.Hero');

  const content = {
   
    headline: t.rich('headline', {
  signal: (chunks) => <Highlight>{chunks}</Highlight>,
  demand: (chunks) => <Underline delay={800}>{chunks}</Underline>,
}),
    copy: t('copy'),
    primaryCta: t('primaryCta'),
    primaryCtaHref: t('primaryCtaHref'),
    secondaryCta: t('secondaryCta'),
    secondaryCtaHref: t('secondaryCtaHref'),
    playVideoLabel: t('playVideoLabel'),
    pauseVideoLabel: t('pauseVideoLabel'),
    videoSrc: t('videoSrc'),
    posterSrc: t('posterSrc'),
    stats: STAT_KEYS.map((key) => ({
      key,
      value: t(`stats.${key}.value`),
      label: t(`stats.${key}.label`),
    })),
  };

  return <HeroClient content={content} />;
}
