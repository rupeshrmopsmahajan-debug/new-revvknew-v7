import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { IconExternalLink } from '@tabler/icons-react';
import { Link } from '@/features/i18n/navigation';
import { Button } from '../ui/Button';
import { RevealImage } from '../ui/RevealImage';

const PLATFORM_KEYS = ['dataCenterAllianz', 'digitalTechnologi'];

const dotColumn =
  'hidden w-16 shrink-0 bg-[radial-gradient(var(--border)_1.25px,transparent_1.25px)] bg-size-[12px_12px] xl:block';

// Stretches the title link over the whole card.
const stretchedLink = 'outline-none after:absolute after:inset-0';

const cardBase =
  'group relative transition-colors duration-300 ease-out hover:bg-accent/40 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-ring has-[a:focus-visible]:ring-inset motion-reduce:transition-none';

function PlatformLogo({ file, company }) {
  const props = { width: 160, height: 46, className: 'block h-12 w-auto self-start' };

  return (
    <>
      <Image
        src={`/logo/media-property-light/${file}`}
        alt={company}
        {...props}
        className={`${props.className} dark:hidden`}
      />
      <Image
        src={`/logo/media-property-dark/${file}`}
        alt=""
        {...props}
        className={`${props.className} hidden dark:block`}
      />
    </>
  );
}

function PlatformTitle({ platform, headingClass }) {
  const isExternal = /^https?:\/\//.test(platform.link);

  return (
    <h3 className={headingClass}>
      {isExternal ? (
        <a href={platform.link} target="_blank" rel="noreferrer" className={stretchedLink}>
          {platform.title}
        </a>
      ) : (
        <Link href={platform.link} className={stretchedLink}>
          {platform.title}
        </Link>
      )}
      <span className="text-muted-foreground"> {platform.subtitle}</span>
    </h3>
  );
}

// Visual-only: the whole card is already a link through the stretched title link.
function PlatformCta({ label }) {
  return (
    <Button
      as="span"
      variant="link"
      rightIcon={<IconExternalLink aria-hidden="true" />}
      iconMotion="external"
      className="pointer-events-none"
    >
      {label}
    </Button>
  );
}

function FeaturedPlatform({ platform, ctaLabel }) {
  return (
    <article
      className={`${cardBase} grid gap-8 bg-card p-6 sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-12`}
    >
      <div className="flex flex-col justify-between gap-8 sm:gap-10">
        <PlatformLogo file={platform.logo} company={platform.company} />

        <div>
          <p className="tag mb-4">{platform.tags}</p>
          <PlatformTitle
            platform={platform}
            headingClass="mb-6 text-[clamp(1.5rem,3vw,2.5rem)] leading-[1.1] font-medium tracking-tight text-balance text-foreground"
          />
          <PlatformCta label={ctaLabel} />
        </div>
      </div>

      <div className="relative isolate aspect-14/9 overflow-hidden rounded-lg">
        <RevealImage
          src={platform.image}
          fill
          loading="lazy"
          sizes="(min-width: 1280px) 540px, (min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
      </div>
    </article>
  );
}

function PlatformCard({ platform, ctaLabel }) {
  return (
    <article
      className={`${cardBase} flex h-full flex-col justify-between gap-8 bg-background p-6 sm:gap-10 sm:p-8 xl:gap-12`}
    >
      <div className="grid gap-6">
        <PlatformLogo file={platform.logo} company={platform.company} />
        {platform.image && (
          <div className="relative isolate aspect-16/10 overflow-hidden rounded-lg border border-border bg-card">
            {/* Zoom sits on a wrapper so it doesn't clash with RevealImage's clip-path transition */}
            <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100">
              <RevealImage
                src={platform.image}
                fill
                loading="lazy"
                sizes="(min-width: 1280px) 480px, (min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        )}
      </div>

      <div>
        <p className="tag mb-4">{platform.tags}</p>
        <PlatformTitle
          platform={platform}
          headingClass="card-title mb-6 text-xl text-balance md:text-2xl"
        />
        <PlatformCta label={ctaLabel} />
      </div>
    </article>
  );
}

export async function MediaNetwork() {
  const t = await getTranslations('Home.MediaNetwork');

  const platform = (path) => ({
    company: t(`${path}.company`),
    logo: t(`${path}.logo`),
    tags: t(`${path}.tags`),
    title: t(`${path}.title`),
    subtitle: t(`${path}.subtitle`),
    link: t(`${path}.link`),
    image: t.has(`${path}.image`) ? t(`${path}.image`) : undefined,
  });

  const ctaLabel = t('cta');

  return (
    <section
      id="media-network"
      aria-labelledby="media-network-title"
      className="content-container section-padding"
    >
      <header className="section-head">
        <p className="section-eyebrow">{t('eyebrow')}</p>
        <h2 id="media-network-title" className="section-title">
          {t('title')}
        </h2>
        <p className="section-lead">{t('description')}</p>
      </header>

      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <FeaturedPlatform platform={platform('featured')} ctaLabel={ctaLabel} />

        <div className="flex border-t border-border">
          <div aria-hidden="true" className={dotColumn} />

          <ul className="grid flex-1 divide-y divide-border lg:grid-cols-2 lg:divide-x lg:divide-y-0 xl:border-x xl:border-border">
            {PLATFORM_KEYS.map((key) => (
              <li key={key}>
                <PlatformCard platform={platform(`platforms.${key}`)} ctaLabel={ctaLabel} />
              </li>
            ))}
          </ul>

          <div aria-hidden="true" className={dotColumn} />
        </div>
      </div>
    </section>
  );
}
