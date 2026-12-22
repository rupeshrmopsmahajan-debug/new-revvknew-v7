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
import { Mark } from './MarkerText';
import { HeroClient } from './HeroClient';

const STAT_KEYS = ['bookedMeetings', 'replyRate', 'firstMeeting'];

// Server component: reads the messages on the server and hands them to the
// client component, so nothing needs to be added to NextIntlClientProvider.
export async function Hero() {
  const t = await getTranslations('Home.Hero');

  const content = {
    // t.rich turns the <signal> and <demand> tags in the message into animated marks.
    headline: t.rich('headline', {
      signal: (chunks) => <Mark type="highlight">{chunks}</Mark>,
      demand: (chunks) => <Mark type="underline">{chunks}</Mark>,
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