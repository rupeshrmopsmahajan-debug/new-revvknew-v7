import { getTranslations } from 'next-intl/server';
import { cn } from '@/lib/cn';
import SectionHeader from './SectionHeader';
import { PrincipleCard } from './PrincipleCard';

export async function AboutPrinciples({ className, ...rest }) {
  const t = await getTranslations('About.principles');
  const rawItems = t.raw('items');
  const items = Array.isArray(rawItems) ? rawItems : [];

  if (!items.length) return null;

  return (
    <section
      aria-labelledby="about-principles-title"
      className={cn('section-padding bg-background text-foreground', className)}
      {...rest}
    >
      <div className="content-container">
        <SectionHeader
          id="about-principles-title"
          align="center"
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
          className="max-w-3xl"
        />

        <ul className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.title} className="list-none">
              <PrincipleCard item={item} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
