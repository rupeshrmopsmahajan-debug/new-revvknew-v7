import { NextResponse } from 'next/server';
import slugify from 'slugify';
import { prisma } from '@/lib/prisma';
import { toPageType } from '@/components/servicePages/page-types';
import { defaultLocale, toLocale } from '@/components/servicePages/locale';
import { invalidatePage } from '@/components/servicePages/servicePages';

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  if (!isPlainObject(body)) {
    return NextResponse.json({ error: 'Body must be a JSON object' }, { status: 400 });
  }

  const type = toPageType(body.type);
  if (!type) {
    return NextResponse.json(
      { error: 'type must be expertise, methodology, or vertical' },
      { status: 400 },
    );
  }

  const locale = toLocale(body.locale ?? defaultLocale);
  if (!locale) {
    return NextResponse.json({ error: 'Invalid locale' }, { status: 400 });
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  if (!title) {
    return NextResponse.json({ error: 'title is required' }, { status: 400 });
  }

  const slug = slugify(String(body.slug ?? title), { lower: true, strict: true, trim: true });
  if (!slug) {
    return NextResponse.json({ error: 'A valid slug could not be generated' }, { status: 400 });
  }

  const seo = body.seo ?? {};
  if (!isPlainObject(seo)) {
    return NextResponse.json({ error: 'seo must be an object' }, { status: 400 });
  }

  const blocks = body.blocks ?? [];
  if (
    !Array.isArray(blocks) ||
    blocks.some((b) => !isPlainObject(b) || typeof b.key !== 'string' || !b.key.trim())
  ) {
    return NextResponse.json(
      { error: 'blocks must be an array of objects with a string "key"' },
      { status: 400 },
    );
  }

  const sanitizedBlocks = blocks.map(({ key, data }) => ({
    key: key.trim(),
    data: isPlainObject(data) ? data : {},
  }));

  const published = typeof body.published === 'boolean' ? body.published : true;

  try {
    const page = await prisma.servicePage.create({
      data: { type, locale, slug, title, seo, blocks: sanitizedBlocks, published },
    });

    if (published) {
      invalidatePage(type, slug);
    }

    return NextResponse.json({ data: page }, { status: 201 });
  } catch (e) {
    if (e.code === 'P2002') {
      return NextResponse.json(
        {
          error: `A page with type "${type}", slug "${slug}", and locale "${locale}" already exists`,
        },
        { status: 409 },
      );
    }
    console.error('[POST /api/service-pages]', e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
