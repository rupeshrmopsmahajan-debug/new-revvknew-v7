import { NextResponse } from 'next/server';
import slugify from 'slugify';
import { prisma } from '@/lib/prisma';

const toSlug = (text) => slugify(String(text ?? ''), { lower: true, strict: true, trim: true });
const reply = (body, status = 200) => NextResponse.json(body, { status });

// export async function GET(request) {
//   try {
//     const category = new URL(request.url).searchParams.get('category');
//     const tools = await prisma.tools.findMany({
//       where: category ? { category: toSlug(category) } : {},
//       orderBy: { createdAt: 'desc' },
//     });
//     return reply({ success: true, count: tools.length, data: tools });
//   } catch (error) {
//     console.error(error);
//     return reply({ success: false, message: 'Failed to fetch tools' }, 500);
//   }
// }

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const rows = (Array.isArray(body) ? body : [body]).map((item) => ({
    name: item?.name,
    slug: toSlug(item?.name),
    category: toSlug(item?.category),
    data: item?.data,
  }));

  if (!rows.length || rows.some((r) => !r.slug || !r.category || !r.data)) {
    return reply({ success: false, message: 'name, category and data are required' }, 400);
  }

  try {
    const created = [];
    const skipped = [];

    for (const row of rows) {
      try {
        created.push(await prisma.tools.create({ data: row }));
      } catch (error) {
        if (error.code !== 'P2002') throw error;
        skipped.push(row.slug);
      }
    }

    return reply(
      { success: created.length > 0, data: created, skipped },
      created.length ? 201 : 409,
    );
  } catch (error) {
    console.error(error);
    return reply({ success: false, message: 'Failed to create tool' }, 500);
  }
}
