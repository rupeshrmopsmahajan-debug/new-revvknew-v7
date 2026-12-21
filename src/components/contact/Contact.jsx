import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import HeroBackdrop from '@/components/ui/HeroBackdrop';
import ContactHero from './ContactHero';
import ContactInfo from './ContactInfo';
import FlipForm from './FlipForm';
import { Suspense } from 'react';

export async function Contact() {
  // only the strings the client form needs
  const { flip, book, form } = (await getMessages()).Contact;

  return (
    <section className="relative pb-24">
      <div className="absolute inset-x-0 top-0 h-120 bg-secondary lg:h-136">
        <HeroBackdrop variant="contact" />
      </div>

      <div className="content-container relative grid items-start gap-x-12 gap-y-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr]">
        <ContactHero />

        <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-20">
          {/* <NextIntlClientProvider messages={{ Contact: { flip, book, form } }}>
            <FlipForm />
          </NextIntlClientProvider> */}

          <NextIntlClientProvider messages={{ Contact: { flip, book, form } }}>
            <Suspense fallback={null}>
              <FlipForm />
            </Suspense>
          </NextIntlClientProvider>
        </div>

        <ContactInfo />
      </div>
    </section>
  );
}
