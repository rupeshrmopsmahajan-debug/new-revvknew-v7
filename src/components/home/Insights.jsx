import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { IconArrowRight } from '@tabler/icons-react';
import { Link } from '@/features/i18n/navigation';
import { Button } from '../ui/Button';
import { RevealImage } from '../ui/RevealImage';
import AvatarSection from '../ui/AvatarStack';

const CARD_KEYS = ['buyerIntent', 'aiMarketing'];

// Stretches the title link over the whole card.
const stretchedLink = 'outline-none after:absolute after:inset-0';

// RevealImage sets data-shown on the <img> once it is loaded and revealed. The scrim and the
// text react to that through :has(), so the sequence needs no client state:
// image opens -> scrim fades in (500ms) -> text rises (850ms).
const SCRIM =
  'absolute inset-0 bg-linear-to-t from-black/90 via-black/55 to-black/15 opacity-0 transition-opacity delay-500 duration-700 ease-out group-has-[img[data-shown]]:opacity-100 motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:delay-0';

const CONTENT =
  'relative mt-auto flex flex-col items-start gap-4 p-6 sm:p-8 translate-y-3 opacity-0 transition-[opacity,transform] delay-850 duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-has-[img[data-shown]]:translate-y-0 group-has-[img[data-shown]]:opacity-100 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none motion-reduce:delay-0';

function InsightCard({ card, ctaLabel }) {
  const isExternal = /^https?:\/\//.test(card.link);

  return (
    <article className="group relative flex min-h-88 w-full flex-col overflow-hidden rounded-xl has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-offset-4 has-[a:focus-visible]:ring-offset-background sm:min-h-96 md:aspect-16/10">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Zoom sits on a wrapper so it doesn't clash with RevealImage's clip-path transition */}
        <div className="absolute inset-0 transition-transform duration-1000 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
          <RevealImage
            src={card.image}
            alt={card.imageAlt}
            fill
            loading="lazy"
            sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-center"
          />
        </div>
        <div aria-hidden="true" className={SCRIM} />
      </div>

      <div className={CONTENT}>
        <p className="tag border-white/25 bg-black/50 text-white backdrop-blur-xs">{card.tag}</p>

        <div className="max-w-xl">
          <h3 className="card-title text-xl text-white sm:text-2xl md:text-3xl">
            {isExternal ? (
              <a href={card.link} target="_blank" rel="noreferrer" className={stretchedLink}>
                {card.title}
              </a>
            ) : (
              <Link href={card.link} className={stretchedLink}>
                {card.title}
              </Link>
            )}
          </h3>
          <p className="card-text mt-2 line-clamp-3 text-sm text-white/85 sm:text-base">
            {card.subtitle}
          </p>
        </div>

        {/* Visual-only: the whole card is already a link through the title */}
        {/* <Button
          as="span"
          variant="secondary"
          rightIcon={<IconArrowRight aria-hidden="true" />}
          iconMotion="arrow"
          className="pointer-events-none mt-1 border border-white/15 shadow-sm"
        >
          {ctaLabel}
        </Button> */}
      </div>
    </article>
  );
}

export async function Insights() {
  const t = await getTranslations('Home.Insights');

  const avatars = t.raw('avatars');
  const ctaLabel = t('cta');

  const cards = CARD_KEYS.map((key) => ({
    key,
    tag: t(`cards.${key}.tag`),
    title: t(`cards.${key}.title`),
    subtitle: t(`cards.${key}.subtitle`),
    image: t(`cards.${key}.image`),
    imageAlt: t(`cards.${key}.imageAlt`),
    link: t(`cards.${key}.link`),
  }));

  return (
    <section id="insights" aria-labelledby="insights-title" className="section-padding">
      <div className="content-container">
        <header className="section-head grid w-full max-w-none items-end gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="section-eyebrow">{t('eyebrow')}</p>
            <h2 id="insights-title" className="section-title mt-2">
              {t('title')}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5">
            <p className="section-lead">{t('description')}</p>

            <div className="flex flex-wrap items-center gap-4">
              <div aria-hidden="true" className="flex shrink-0 -space-x-2.5">
                {/* {avatars.map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    width={36}
                    height={36}
                    className="size-9 rounded-full object-cover"
                  />
                ))} */}
                {avatars.length > 0 && (
                  <div className="flex -space-x-2.5" role="img" aria-label="avatars">
                    <AvatarSection
                      avatarImg={avatars}
                      label={
                        <strong className="text-sm font-medium text-foreground">
                          {t('socialProof')}.
                        </strong>
                      }
                    />
                  </div>
                )}
              </div>
              {/* <p className="text-sm font-medium text-foreground">{t('socialProof')}</p> */}
            </div>
          </div>
        </header>

        <ul className="grid gap-5 sm:gap-6 md:grid-cols-2">
          {cards.map((card) => (
            <li key={card.key}>
              <InsightCard card={card} ctaLabel={ctaLabel} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
