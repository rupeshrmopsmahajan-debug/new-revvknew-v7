import { cacheLife, cacheTag } from 'next/cache';
import { prisma } from '@/lib/prisma';

const isPublished = () => ({ publishedAt: { not: null, lte: new Date() } });

// Listing pages only need these columns (no content, seo or file).
const CARD_FIELDS = {
  id: true,
  type: true,
  slug: true,
  title: true,
  excerpt: true,
  imageUrl: true,
  author: true,
  tags: true,
  readingTime: true,
  publishedAt: true,
};

const toCard = (row) => ({
  id: row.id,
  type: row.type,
  slug: row.slug,
  href: `/resources/${row.type.toLowerCase()}/${row.slug}`,
  title: row.title,
  excerpt: row.excerpt,
  imageUrl: row.imageUrl,
  author: row.author ?? null,
  tags: row.tags ?? [],
  readingTime: row.readingTime,
  publishedAt: row.publishedAt?.toISOString() ?? null,
});

const toResource = (row) => ({
  ...toCard(row),
  content: row.content,
  seo: row.seo ?? {},
  gated: row.gated,
  // A gated file is never exposed to the page; the UI shows a "request access" button instead.
  fileUrl: row.gated ? null : (row.fileUrl ?? null),
  updatedAt: row.updatedAt.toISOString(),
});

const newestFirst = [{ publishedAt: 'desc' }, { id: 'desc' }];

export async function getAllResources(type = null) {
  'use cache';
  cacheLife('minutes');
  cacheTag('resources');

  const rows = await prisma.resourcePage.findMany({
    where: { ...isPublished(), ...(type && { type }) },
    select: CARD_FIELDS,
    orderBy: newestFirst,
  });

  return rows.map(toCard);
}

export async function getResource(type, slug) {
  'use cache';
  cacheLife('minutes');
  cacheTag('resources', `resource:${type}:${slug}`);

  const row = await prisma.resourcePage.findFirst({
    where: { type, slug, ...isPublished() },
  });

  return row ? toResource(row) : null;
}

export async function getRelatedResources(type, excludeId, limit = 3) {
  'use cache';
  cacheLife('minutes');
  cacheTag('resources');

  const rows = await prisma.resourcePage.findMany({
    where: { type, id: { not: excludeId }, ...isPublished() },
    select: CARD_FIELDS,
    orderBy: newestFirst,
    take: limit,
  });

  return rows.map(toCard);
}
