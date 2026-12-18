import {
  IconArrowUpRight,
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
  IconMail,
  IconPlus,
} from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';
import { cacheLife } from 'next/cache';
import Image from 'next/image';

import { Link } from '@/features/i18n/navigation';

async function getCopyrightYear() {
  'use cache';
  cacheLife('max');

  return new Date().getFullYear();
}

const SOCIAL_ICONS = {
  linkedin: IconBrandLinkedin,
  instagram: IconBrandInstagram,
  x: IconBrandX,
  facebook: IconBrandFacebook,
  youtube: IconBrandYoutube,
};

const EYEBROW = 'section-eyebrow text-muted-foreground';

const LINK =
  'group/link inline-flex items-center gap-1.5 rounded-sm py-1 text-sm leading-snug text-muted-foreground transition-colors duration-200 outline-none hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none';

const LINK_TEXT =
  'bg-[linear-gradient(var(--primary),var(--primary))] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat transition-[background-size] duration-300 group-hover/link:bg-[length:100%_1px] group-focus-visible/link:bg-[length:100%_1px] motion-reduce:transition-none';

const LOGO_IMAGE =
  'h-full w-full object-contain opacity-75 grayscale transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0 motion-reduce:transition-none';

const ICON_BTN =
  'bg-foreground/[0.035] text-muted-foreground transition-[background-color,color] duration-200 outline-none hover:bg-foreground/[0.07] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none dark:bg-foreground/4 dark:hover:bg-foreground/8';

// /path -> locale-aware Link, everything else (http, mailto, #hash) -> plain <a>
function A({ href, ...props }) {
  if (href.startsWith('/')) return <Link href={href} {...props} />;

  const external = href.startsWith('http');
  return (
    <a href={href} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...props} />
  );
}

function FooterLink({ label, href, className }) {
  return (
    <A href={href} className={className ? `${LINK} ${className}` : LINK}>
      <span className={LINK_TEXT}>{label}</span>
      <IconArrowUpRight
        aria-hidden="true"
        className="size-3 -translate-x-1 text-primary opacity-0 transition-[opacity,translate] duration-200 group-hover/link:translate-x-0 group-hover/link:opacity-100 group-focus-visible/link:translate-x-0 group-focus-visible/link:opacity-100 motion-reduce:transition-none"
      />
    </A>
  );
}

function SocialIcons({ t }) {
  return (
    <div>
      <h3 className={EYEBROW}>{t('headings.social')}</h3>
      <ul className="mt-3 flex flex-wrap items-center gap-2 lg:justify-end">
        {Object.entries(t.raw('socialLinks')).map(([key, { label, href }]) => {
          const Icon = SOCIAL_ICONS[key];

          return (
            <li key={key}>
              <A
                href={href}
                aria-label={label}
                title={label}
                className={`inline-flex size-8 items-center justify-center rounded-lg ${ICON_BTN}`}
              >
                <Icon className="size-4" />
              </A>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function AskAI({ t }) {
  const prompt = encodeURIComponent(t('askAiPrompt'));

  return (
    <div>
      <h3 className={EYEBROW}>{t('headings.askAI')}</h3>
      <ul className="mt-3 flex flex-wrap items-center gap-2 lg:justify-end">
        {Object.entries(t.raw('askAiLinks')).map(([key, { label, href, icon, invertInDark }]) => (
          <li key={key}>
            <A
              href={`${href}${prompt}`}
              className={`inline-flex h-8 items-center justify-center gap-2 rounded-lg px-3.5 text-xs font-medium shadow-2xs ${ICON_BTN}`}
            >
              <Image
                src={icon}
                alt=""
                width={16}
                height={16}
                className={`size-4 ${invertInDark ? 'dark:invert' : ''}`}
              />
              <span>{label}</span>
            </A>
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function Footer() {
  const year = await getCopyrightYear();
  const t = await getTranslations('Footer');
  const email = t('email');
  const linkGroups = Object.entries(t.raw('linkGroups'));

  return (
    <footer className="relative isolate overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/40 to-transparent"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-64 w-[70%] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="content-container pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <A href="/" aria-label={t('homeAriaLabel')} className="flex items-center">
              <div className="h-10 w-28 sm:w-32">
                {/* Light-mode logo */}
                <Image
                  src="/logo/revvknewmedia_pink&black.svg"
                  alt="logo"
                  width={128}
                  height={32}
                  className="block h-10 w-auto object-contain dark:hidden"
                />
                {/* Dark-mode logo */}
                <Image
                  src="/logo/revvknewmedia_pink&white.svg"
                  alt=""
                  width={128}
                  height={32}
                  className="hidden h-10 w-auto object-contain dark:block"
                />
              </div>
            </A>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {t('description')}
            </p>
            <A
              href={`mailto:${email}`}
              className="group/mail mt-5 inline-flex items-center gap-2 rounded-md text-sm font-semibold break-all transition-colors duration-200 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
            >
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition-transform duration-200 group-hover/mail:scale-105 motion-reduce:transform-none">
                <IconMail className="size-4" aria-hidden="true" />
              </span>
              {email}
            </A>
          </div>

          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7 lg:items-end lg:text-right">
            <SocialIcons t={t} />
            <AskAI t={t} />
          </div>
        </div>

        <nav
          aria-label={t('navigation.desktop')}
          className="mt-12 hidden gap-x-8 gap-y-10 pt-10 sm:grid sm:grid-cols-2 lg:grid-cols-4"
        >
          {linkGroups.map(([key, { title, links }]) => (
            <div key={key}>
              <h3 className={EYEBROW}>{title}</h3>
              <ul className="mt-4 grid gap-1">
                {Object.entries(links).map(([linkKey, { label, href }]) => (
                  <li key={linkKey}>
                    <FooterLink label={label} href={href} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <nav aria-label={t('navigation.mobile')} className="mt-10 grid gap-1 pt-6 sm:hidden">
          {linkGroups.map(([key, { title, links }]) => (
            <details
              key={key}
              className="group rounded-xl transition-colors duration-200 open:bg-accent/50 motion-reduce:transition-none dark:open:bg-muted/60"
            >
              <summary className="flex h-14 cursor-pointer list-none items-center justify-between rounded-xl px-4 outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
                <span className={EYEBROW}>{title}</span>
                <IconPlus
                  className="size-4 text-muted-foreground transition-transform duration-300 group-open:rotate-45 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <ul className="px-4 pb-3">
                {Object.entries(links).map(([linkKey, { label, href }]) => (
                  <li key={linkKey}>
                    <FooterLink label={label} href={href} className="min-h-11 w-full" />
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        <div className="mt-10 pt-8">
          <h3 className={`${EYEBROW} mb-5`}>{t('headings.mediaProperties')}</h3>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {Object.entries(t.raw('mediaProperties')).map(([key, { name, href, logo, scale }]) => (
              <li key={key} className="flex">
                <A
                  href={href}
                  aria-label={name}
                  className="group flex w-full items-center justify-center rounded-lg p-3 transition-colors duration-200 outline-none hover:bg-card/60 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  <div className="h-10 w-28 sm:w-32" style={{ transform: `scale(${scale})` }}>
                    {/* Light-mode logo */}
                    <Image
                      src={`/logo/media-property-light/${logo}`}
                      alt={name}
                      width={128}
                      height={32}
                      className={`${LOGO_IMAGE} block dark:hidden`}
                    />
                    {/* Dark-mode logo */}
                    <Image
                      src={`/logo/media-property-dark/${logo}`}
                      alt=""
                      width={128}
                      height={32}
                      className={`${LOGO_IMAGE} hidden dark:block`}
                    />
                  </div>
                </A>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>{t('copyright', { year })}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {Object.entries(t.raw('legalLinks')).map(([key, { label, href }]) => (
              <FooterLink key={key} label={label} href={href} />
            ))}
          </div>
        </div>
      </div>

      <Image
        src="/logo/revvknew_pink.svg"
        alt=""
        width={900}
        height={400}
        className="pointer-events-none mx-auto mb-[-0.18em] h-auto w-[clamp(280px,78vw,1150px)] mask-[linear-gradient(to_bottom,black,transparent_95%)] opacity-65 select-none max-md:w-[92vw]"
      />
    </footer>
  );
}
