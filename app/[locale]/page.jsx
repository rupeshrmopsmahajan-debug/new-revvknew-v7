import { useTranslations } from 'next-intl';

export default function Home() {
  const t = useTranslations('Home');
  return (
    <section className="content-container flex min-h-[60vh] flex-col items-center justify-center">
      <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl">{t('title')}</h1>
      <p className="mt-4 max-w-md text-muted-foreground">{t('description')}</p>
    </section>
  );
}
