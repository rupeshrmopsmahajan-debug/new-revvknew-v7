// import { NextResponse } from 'next/server';
// import { revalidateTag } from 'next/cache';
// import slugify from 'slugify';
// import { prisma } from '@/lib/prisma';
// import { TYPES, getReadingTime } from '@/components/resourcePages/utils';

// const fail = (message, status = 400, details) =>
//   NextResponse.json({ success: false, message, ...(details && { details }) }, { status });

// const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
// const isText = (v, max = Infinity) =>
//   typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;
// const isOptText = (v, max) => v == null || (typeof v === 'string' && v.trim().length <= max);
// const isAssetUrl = (v) =>
//   typeof v === 'string' && v.length <= 2048 && (v.startsWith('/') || /^https?:\/\//i.test(v));
// const isOptUrl = (v) => v == null || isAssetUrl(v);

// const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// const FIELDS = new Set([
//   'type',
//   'title',
//   'slug',
//   'locale',
//   'excerpt',
//   'imageUrl',
//   'fileUrl',
//   'gated',
//   'content',
//   'author',
//   'tags',
//   'seo',
//   'metadata',
//   'publishedAt',
// ]);

// // One rule per block type: returns an error message, or null when the block data is valid.
// const BLOCK_RULES = {
//   heading: (d) =>
//     !isText(d.text)
//       ? 'text is required'
//       : d.level != null && ![2, 3].includes(d.level)
//         ? 'level must be 2 or 3'
//         : null,
//   paragraph: (d) => (isText(d.text) ? null : 'text is required'),
//   image: (d) =>
//     !isAssetUrl(d.url)
//       ? 'url must be an http(s) URL or a /path'
//       : !isOptText(d.alt, 300) || !isOptText(d.caption, 300)
//         ? 'alt and caption must be strings up to 300 characters'
//         : [d.width, d.height].some((n) => n != null && !(Number.isInteger(n) && n > 0))
//           ? 'width and height must be positive integers'
//           : null,
//   list: (d) =>
//     d.style != null && !['ordered', 'unordered'].includes(d.style)
//       ? 'style must be "ordered" or "unordered"'
//       : !Array.isArray(d.items) || d.items.length === 0 || !d.items.every((i) => isText(i))
//         ? 'items must be a non-empty array of strings'
//         : null,
//   code: (d) =>
//     typeof d.code !== 'string' || !d.code
//       ? 'code is required'
//       : isOptText(d.language, 40)
//         ? null
//         : 'language is too long',
//   quote: (d) =>
//     isText(d.text) ? (isOptText(d.cite, 200) ? null : 'cite is too long') : 'text is required',
//   callout: (d) =>
//     isText(d.text) ? (isOptText(d.title, 120) ? null : 'title is too long') : 'text is required',
//   divider: () => null,
// };

// function validateContent(content, errors) {
//   if (!Array.isArray(content) || content.length === 0 || content.length > 300) {
//     errors.push('content: must be an array of 1 to 300 blocks');
//     return null;
//   }

//   const ids = new Set();
//   const blocks = [];

//   content.forEach((block, i) => {
//     const at = `content[${i}]`;
//     if (!isObject(block) || !(block.type in BLOCK_RULES)) {
//       errors.push(`${at}.type: must be one of ${Object.keys(BLOCK_RULES).join(', ')}`);
//       return;
//     }
//     if (block.id != null && !isText(block.id, 64)) {
//       errors.push(`${at}.id: must be a string up to 64 characters`);
//       return;
//     }
//     const data = block.data ?? {};
//     if (!isObject(data)) {
//       errors.push(`${at}.data: must be an object`);
//       return;
//     }
//     const problem = BLOCK_RULES[block.type](data);
//     if (problem) {
//       errors.push(`${at}.data: ${problem}`);
//       return;
//     }

//     const id = block.id ?? `block-${i + 1}`;
//     if (ids.has(id)) errors.push(`${at}.id: "${id}" is used twice`);
//     ids.add(id);
//     blocks.push({ id, type: block.type, data });
//   });

//   return blocks;
// }

// function validate(body) {
//   if (!isObject(body)) return { errors: ['body: must be a JSON object'] };

//   const errors = [];
//   for (const key of Object.keys(body)) {
//     if (!FIELDS.has(key)) errors.push(`${key}: unknown field`);
//   }

//   const {
//     type,
//     title,
//     slug,
//     locale = 'en',
//     excerpt,
//     imageUrl,
//     fileUrl,
//     gated = false,
//     content,
//     author,
//     tags,
//     seo,
//     metadata,
//     publishedAt,
//   } = body;

//   if (!TYPES.includes(type)) errors.push(`type: must be one of ${TYPES.join(', ')}`);
//   if (!isText(title, 160) || title.trim().length < 3) errors.push('title: 3 to 160 characters');
//   if (slug != null && !(typeof slug === 'string' && slug.length <= 120 && SLUG_RE.test(slug))) {
//     errors.push('slug: lowercase letters, numbers and hyphens only');
//   }
//   if (!isText(locale, 10)) errors.push('locale: must be a short string like "en"');
//   if (!isOptText(excerpt, 300)) errors.push('excerpt: must be a string up to 300 characters');
//   if (!isOptUrl(imageUrl)) errors.push('imageUrl: must be an http(s) URL or a /path');
//   if (!isOptUrl(fileUrl)) errors.push('fileUrl: must be an http(s) URL or a /path');
//   if (typeof gated !== 'boolean') errors.push('gated: must be true or false');

//   if (author != null) {
//     if (!isObject(author)) errors.push('author: must be an object');
//     else {
//       if (!isText(author.name, 80)) errors.push('author.name: required, up to 80 characters');
//       if (!isOptText(author.role, 80)) errors.push('author.role: up to 80 characters');
//       if (!isOptUrl(author.avatarUrl))
//         errors.push('author.avatarUrl: must be an http(s) URL or a /path');
//     }
//   }

//   if (tags != null) {
//     if (!Array.isArray(tags) || tags.length > 10 || !tags.every((t) => isText(t, 40))) {
//       errors.push('tags: must be an array of up to 10 strings (40 characters each)');
//     }
//   }

//   if (seo != null) {
//     if (!isObject(seo)) errors.push('seo: must be an object');
//     else {
//       if (!isOptText(seo.title, 70)) errors.push('seo.title: up to 70 characters');
//       if (!isOptText(seo.description, 160)) errors.push('seo.description: up to 160 characters');
//     }
//   }

//   if (metadata != null && !isObject(metadata)) errors.push('metadata: must be an object');

//   let date = null;
//   if (publishedAt != null) {
//     date = typeof publishedAt === 'string' ? new Date(publishedAt) : null;
//     if (!date || isNaN(date)) {
//       errors.push('publishedAt: must be an ISO date string, e.g. "2026-12-15T09:00:00.000Z"');
//     }
//   }

//   const blocks = validateContent(content, errors);
//   if (errors.length) return { errors };

//   return {
//     data: {
//       type,
//       title: title.trim(),
//       slug: slug ?? slugify(title, { lower: true, strict: true, trim: true }),
//       locale: locale.trim(),
//       excerpt: excerpt?.trim() || undefined,
//       imageUrl: imageUrl || undefined,
//       fileUrl: fileUrl || undefined,
//       gated,
//       content: blocks,
//       author: author ?? undefined,
//       tags: tags?.map((t) => t.trim()),
//       seo: seo ?? undefined,
//       metadata: metadata ?? undefined,
//       publishedAt: date, // null = draft
//       readingTime: getReadingTime(blocks),
//     },
//   };
// }

// /* ---------- POST /api/resources ---------- */

// export async function POST(request) {
//   let body;
//   try {
//     body = await request.json();
//   } catch {
//     return fail('Invalid JSON body');
//   }

//   const { data, errors } = validate(body);
//   if (errors) return fail('Validation failed', 422, errors);
//   if (!data.slug) return fail('Could not generate a slug from this title', 422);

//   try {
//     const resource = await prisma.resourcePage.create({
//       data,
//       select: { id: true, type: true, slug: true, publishedAt: true },
//     });

//     revalidateTag('resources', { expire: 0 });

//     return NextResponse.json(
//       {
//         success: true,
//         data: { ...resource, href: `/resources/${resource.type.toLowerCase()}/${resource.slug}` },
//       },
//       { status: 201 },
//     );
//   } catch (e) {
//     if (e.code === 'P2002') return fail('This slug already exists for this type', 409);
//     console.error('POST /api/resources:', e);
//     return fail('Internal server error', 500);
//   }
// }
import { NextResponse } from 'next/server';
import { revalidateTag } from 'next/cache';
import slugify from 'slugify';
import { prisma } from '@/lib/prisma';
import { TYPES, getReadingTime } from '@/components/resourcePages/utils';

// Other spellings that may appear in JSON files
const TYPE_ALIASES = { BLOGS: 'BLOG', CASESTUDY: 'CASESTUDIES', WHITEPAPERS: 'WHITEPAPER' };

const fail = (message, status = 400, details) =>
  NextResponse.json({ success: false, message, ...(details && { details }) }, { status });

/** Turns one JSON item into Prisma data. Only the basics the database needs are checked. */
function toData(item) {
  const raw = String(item?.type ?? '').toUpperCase();
  const type = TYPE_ALIASES[raw] ?? raw;
  const title = String(item?.title ?? '').trim();

  if (!TYPES.includes(type)) throw new Error(`Unknown type "${item?.type}"`);
  if (!title) throw new Error('title is missing');
  if (!Array.isArray(item.content)) throw new Error('content must be an array');

  // Image blocks with no URL would render as broken images, so leave them out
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
    publishedAt: item.publishedAt ? new Date(item.publishedAt) : null, // null = draft
    readingTime: getReadingTime(content),
  };
}

/* ---------- POST /api/resources (one object or an array) ---------- */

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

  // One at a time, so a single bad item does not stop the rest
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
