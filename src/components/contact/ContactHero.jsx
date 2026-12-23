import { getTranslations } from 'next-intl/server';
// import Image from 'next/image';

import { AUDIENCE_VALUE, AVATARS } from './contact-data';
import AvatarSection from '../ui/AvatarStack';

export default async function ContactHero() {
  const t = await getTranslations('Contact.hero');

  return (
    <header className="flex h-120 flex-col justify-center text-secondary-foreground lg:h-136">
      <h1 className="text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.06] tracking-tight">
        {t('title')}
      </h1>
      <p className="mt-5 max-w-md text-base leading-relaxed opacity-90 sm:text-lg">
        {t('description')}
      </p>

      <p className="mt-12 text-xs font-medium tracking-widest uppercase">{t('eyebrow')}</p>

      <div className="mt-4 flex items-center gap-3">
        <div className="flex -space-x-2.5">
          {/* {AVATARS.map((src) => (
            <Image
              key={src}
              src={src}
              alt=""
              width={40}
              height={40}
              className="size-10 rounded-full border object-cover"
            />
          ))} */}
          <AvatarSection
            avatarImg={AVATARS}
            label={
              <>
                <strong className="text-lg font-medium text-foreground">{AUDIENCE_VALUE}</strong>{' '}
                {t('audienceLabel')}.
              </>
            }
          />
        </div>
        {/* <p className="text-sm leading-tight">
          <span className="block text-lg font-semibold tabular-nums">{AUDIENCE_VALUE}</span>
          {t('audienceLabel')}
        </p> */}
      </div>
    </header>
  );
}
