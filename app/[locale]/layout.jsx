import '../styles/globals.css';
import localFont from 'next/font/local';
import * as rootParams from 'next/root-params';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { routing } from '@/features/i18n/routing';
import { Providers } from '@/features/theme/providers';
import { Footer } from '@/components/layout/footer/Footer';
import { Header } from '@/components/layout/header/Header';
import { CookieConsentProvider } from '@/features/cookie/CookieConsentProvider';
import { Intercom } from '@/features/intercom/Intercom';
import SitePopup from '@/features/popup/SitePopup';
import LenisScroll from '@/components/ui/LenisScroll';

const switzer = localFont({
  src: '../../public/fonts/switzer/Switzer-Regular.woff2',
  weight: '400',
  variable: '--font-switzer',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// export async function generateMetadata() {
//   const locale = await rootParams.locale();
//   const t = await getTranslations({ locale, namespace: 'Meta' });
//   return {
//     title: { default: t('title'), template: '%s | Revvknew' },
//     description: t('description'),
//   };
// }
export const metadata = {
  title: 'Revvknew Media',
  description:
    'Cross-industry marketing solutions for enterprise brands seeking measurable growth.',
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fdfdfd' },
    { media: '(prefers-color-scheme: dark)', color: '#060606' },
  ],
};

export default async function RootLayout({ children }) {
  const locale = await rootParams.locale();
  if (!hasLocale(routing.locales, locale)) notFound();

  const messages = await getMessages({ locale });

  return (
    <html
      lang={locale}
      className={`${switzer.variable} h-full antialiased`}
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-full flex-col">
        <NextIntlClientProvider messages={{ Error: messages.Error }}>
          <Providers>
            <LenisScroll />
            <a
              href="#main-content"
              className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100"
            >
              Skip to content
            </a>
            <Header />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <SitePopup />
            <CookieConsentProvider />
            <Intercom />
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
