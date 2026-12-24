import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import slugify from 'slugify';
import { prisma } from '@/lib/prisma';
import { TYPES, getReadingTime } from '@/components/resourcePages/utils';

const TYPE_ALIASES = { BLOGS: 'BLOG', CASESTUDY: 'CASESTUDIES', WHITEPAPERS: 'WHITEPAPER' };

const fail = (message, status = 400, details) =>
  NextResponse.json({ success: false, message, ...(details && { details }) }, { status });

function toData(item) {
  const raw = String(item?.type ?? '').toUpperCase();
  const type = TYPE_ALIASES[raw] ?? raw;
  const title = String(item?.title ?? '').trim();

  if (!TYPES.includes(type)) throw new Error(`Unknown type "${item?.type}"`);
  if (!title) throw new Error('title is missing');
  if (!Array.isArray(item.content)) throw new Error('content must be an array');

  const content = item.content.filter((b) => !(b?.type === 'image' && !b.data?.url));

  const slug = item.slug || slugify(title, { lower: true, strict: true, trim: true });
  if (!slug) throw new Error('Could not generate a slug from the title');

  return {
    type,
    title,
    slug,
    locale: item.locale || 'en',
    excerpt: item.excerpt || undefined,
    imageUrl: item.imageUrl || undefined,
    fileUrl: item.fileUrl || undefined,
    gated: Boolean(item.gated),
    content,
    author: item.author || undefined,
    tags: item.tags || undefined,
    seo: item.seo || undefined,
    metadata: item.metadata || undefined,
    publishedAt: item.publishedAt ? new Date(item.publishedAt) : null,
    readingTime: getReadingTime(content),
  };
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch (e) {
    return fail(`Invalid JSON body: ${e.message}`);
  }

  const items = Array.isArray(body) ? body : [body];
  if (items.length === 0) return fail('The array is empty');

  const created = [];
  const failed = [];

  for (const [index, item] of items.entries()) {
    try {
      const resource = await prisma.resourcePage.create({
        data: toData(item),
        select: { id: true, type: true, slug: true, publishedAt: true },
      });
      created.push({
        ...resource,
        href: `/resources/${resource.type.toLowerCase()}/${resource.slug}`,
      });
    } catch (e) {
      console.error(`POST /api/resources item ${index}:`, e);
      failed.push({
        index,
        title: item?.title,
        reason: e.code === 'P2002' ? 'This slug already exists for this type' : e.message,
      });
    }
  }

  if (created.length) revalidateTag('resources', { expire: 0 });

  return NextResponse.json(
    {
      success: failed.length === 0,
      createdCount: created.length,
      failedCount: failed.length,
      created,
      failed,
    },
    { status: !failed.length ? 201 : created.length ? 207 : 422 },
  );
}
