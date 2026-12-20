import { getTranslations } from 'next-intl/server';
import { Link } from '@/features/i18n/navigation';

import { SECURITY_FEATURES, STATS } from './contact-data';
import CountUpValue from '../ui/CountUpValue';

const linkClass = 'font-medium text-foreground underline underline-offset-4 hover:text-primary';

export default async function ContactInfo() {
  const t = await getTranslations('Contact');

  return (
    <div className="space-y-12">
      <dl className="grid grid-cols-3 gap-3 sm:gap-4">
        {STATS.map(({ key, value }) => (
          <div key={key} className="flex flex-col-reverse justify-end rounded-lg bg-muted/50 p-4">
            <dt className="mt-1.5 text-[11px] tracking-wider text-muted-foreground uppercase">
              {t(`stats.${key}`)}
            </dt>
            <dd className="text-2xl tracking-tight sm:text-3xl">
              <CountUpValue value={value} />

              {/* {value} */}
            </dd>
          </div>
        ))}
      </dl>

      <div>
        <h2 className="text-xs font-medium tracking-widest text-primary uppercase">
          {t('security.heading')}
        </h2>
        <ul className="mt-5 space-y-3.5">
          {SECURITY_FEATURES.map(({ key, icon: Icon }) => (
            <li key={key} className="flex items-center gap-3 text-sm">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground">
                <Icon size={17} stroke={1.75} aria-hidden="true" />
              </span>
              <p>
                <strong className="font-semibold">{t(`security.items.${key}.title`)}</strong>{' '}
                <span className="text-muted-foreground">
                  {t(`security.items.${key}.description`)}
                </span>
              </p>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-xs text-muted-foreground">
        {t.rich('links.existing', {
          support: (chunks) => (
            <Link href="/support" className={linkClass}>
              {chunks}
            </Link>
          ),
        })}
        <span className="mx-2">&middot;</span>
        {t.rich('links.exploring', {
          docs: (chunks) => (
            <Link href="/docs" className={linkClass}>
              {chunks}
            </Link>
          ),
        })}
      </p>
    </div>
  );
}
