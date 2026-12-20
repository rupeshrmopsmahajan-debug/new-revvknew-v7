import { cacheLife, cacheTag, revalidateTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { defaultLocale } from './locale';

export async function getPage(type, slug, locale) {
  'use cache';
  cacheLife('hours');
  cacheTag('service-pages', `page:${type}:${slug}`);

  const rows = await prisma.servicePage.findMany({
    where: {
      type,
      slug,
      published: true,
      locale: { in: locale === defaultLocale ? [defaultLocale] : [locale, defaultLocale] },
    },
    select: {
      id: true,
      type: true,
      locale: true,
      slug: true,
      title: true,
      seo: true,
      blocks: true,
    },
  });

  return (
    rows.find((row) => row.locale === locale) ??
    rows.find((row) => row.locale === defaultLocale) ??
    null
  );
}

export async function getSlugs(type) {
  'use cache';
  cacheLife('hours');
  cacheTag('service-pages', `pages:${type}`);

  const rows = await prisma.servicePage.findMany({
    where: { type, locale: defaultLocale, published: true },
    select: { slug: true },
    orderBy: { slug: 'asc' },
  });

  return rows.map((row) => row.slug);
}

export function invalidatePage(type, slug) {
  revalidateTag(`page:${type}:${slug}`, { expire: 0 });
  revalidateTag(`pages:${type}`, { expire: 0 });
}

export function invalidateAllPages() {
  revalidateTag('service-pages', { expire: 0 });
}
