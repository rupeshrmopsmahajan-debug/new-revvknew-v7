import { IconArrowRight } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

import { Button } from '@/components/ui/Button';
import { Link } from '@/features/i18n/navigation';
import { ThemeToggle } from '@/features/theme/ThemeToggle';

import { HeaderMenu } from './HeaderMenu';
import ExpertisePanel from './panels/ExpertisePanel';
import ImpactPanel from './panels/ImpactPanel';
import MethodologiesPanel from './panels/MethodologiesPanel';
import VerticalsPanel from './panels/VerticalsPanel';

export function Header() {
  const t = useTranslations('Header');

  const items = [
    { label: t('navigation.expertise'), content: <ExpertisePanel /> },
    { label: t('navigation.methodologies'), content: <MethodologiesPanel /> },
    { label: t('navigation.verticals'), content: <VerticalsPanel /> },
    { label: t('navigation.impact'), content: <ImpactPanel /> },
    { label: t('navigation.studio'), href: '/our-studio' },
  ];

  const logo = (
    <Link
      href="/"
      aria-label={t('accessibility.home')}
      className="relative z-60 flex shrink-0 items-center"
    >
      <div className="h-10 w-28 sm:w-32">
        <Image
          src="/logo/revvknewmedia_pink&black.svg"
          alt=""
          width={128}
          height={32}
          loading="eager"
          className="block h-10 w-auto object-contain dark:hidden"
        />
        <Image
          src="/logo/revvknewmedia_pink&white.svg"
          alt=""
          width={128}
          height={32}
          loading="eager"
          className="hidden h-10 w-auto object-contain dark:block"
        />
      </div>
    </Link>
  );

  const actions = (
    <>
      <Button href="/contact-us" rightIcon={<IconArrowRight stroke={1.75} />} iconMotion="arrow">
        {t('buttons.bookCall')}
      </Button>
      <ThemeToggle />
    </>
  );

  return (
    <HeaderMenu
      items={items}
      logo={logo}
      actions={actions}
      labels={{
        main: t('accessibility.mainNavigation'),
        mobile: t('accessibility.mobileNavigation'),
        open: t('accessibility.openMenu'),
        close: t('accessibility.closeMenu'),
      }}
    />
  );
}
