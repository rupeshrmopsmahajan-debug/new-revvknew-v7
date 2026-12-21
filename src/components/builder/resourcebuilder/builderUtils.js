// // // import { slugify } from '../resourcePages/utils';

// // import slugify from "slugify";

// // export const TYPE_OPTIONS = [
// //   { value: 'BLOG', label: 'Blog post' },
// //   { value: 'CASESTUDIES', label: 'Case study' },
// //   { value: 'RESEARCH', label: 'Research report' },
// //   { value: 'WHITEPAPER', label: 'Whitepaper' },
// // ];

// // export const BLOCK_TYPES = [
// //   { type: 'heading', label: 'Heading' },
// //   { type: 'paragraph', label: 'Paragraph' },
// //   { type: 'image', label: 'Image' },
// //   { type: 'list', label: 'List' },
// //   { type: 'code', label: 'Code' },
// //   { type: 'quote', label: 'Quote' },
// //   { type: 'callout', label: 'Callout' },
// //   { type: 'divider', label: 'Divider' },
// // ];

// // const labelOf = (type) => BLOCK_TYPES.find((b) => b.type === type)?.label ?? type;
// // export { labelOf as blockLabel };

// // const newId = () => `b_${Math.random().toString(36).slice(2, 9)}`;
// // // const newId = () => `b_${crypto.randomUUID().slice(0, 8)}`;

// // const DEFAULT_DATA = {
// //   heading: () => ({ level: 2, text: '' }),
// //   paragraph: () => ({ text: '' }),
// //   image: () => ({ url: '', alt: '', caption: '' }),
// //   list: () => ({ style: 'unordered', raw: '' }), // `raw` is editor-only: one item per line
// //   code: () => ({ language: '', code: '' }),
// //   quote: () => ({ text: '', cite: '' }),
// //   callout: () => ({ title: '', text: '' }),
// //   divider: () => ({}),
// // };

// // export function createBlock(type) {
// //   return { id: newId(), type, data: DEFAULT_DATA[type]() };
// // }

// // export const defaultBlocks = () => [createBlock('heading'), createBlock('paragraph')];

// // export const INITIAL_FORM = {
// //   type: 'BLOG',
// //   title: '',
// //   excerpt: '',
// //   imageUrl: '',
// //   fileUrl: '',
// //   author: { name: '', role: '', avatarUrl: '' },
// //   tags: [],
// //   seoTitle: '',
// //   seoDescription: '',
// //   industry: '',
// //   gated: false,
// //   status: 'draft', // 'draft' | 'now' | 'schedule'
// //   scheduledAt: '',
// // };

// // const t = (v) => (typeof v === 'string' ? v.trim() : '');
// // const lines = (raw = '') =>
// //   raw
// //     .split('\n')
// //     .map((l) => l.trim())
// //     .filter(Boolean);

// // /** Editor block → the shape stored in the database (no editor-only keys, no empty optionals). */
// // export function toPayloadBlock({ id, type, data }) {
// //   const keep = (obj) => Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '' && v != null));

// //   switch (type) {
// //     case 'heading':
// //       return { id, type, data: { level: Number(data.level) === 3 ? 3 : 2, text: t(data.text) } };
// //     case 'paragraph':
// //       return { id, type, data: { text: t(data.text) } };
// //     case 'image':
// //       return { id, type, data: keep({ url: t(data.url), alt: t(data.alt), caption: t(data.caption) }) };
// //     case 'list':
// //       return { id, type, data: { style: data.style === 'ordered' ? 'ordered' : 'unordered', items: lines(data.raw) } };
// //     case 'code':
// //       return { id, type, data: keep({ language: t(data.language), code: (data.code ?? '').replace(/\s+$/, '') }) };
// //     case 'quote':
// //       return { id, type, data: keep({ text: t(data.text), cite: t(data.cite) }) };
// //     case 'callout':
// //       return { id, type, data: keep({ title: t(data.title), text: t(data.text) }) };
// //     default:
// //       return { id, type, data: {} };
// //   }
// // }

// // const isUrl = (v) => /^https?:\/\//i.test(v);

// // export function validate(form, blocks) {
// //   const problems = [];
// //   if (!t(form.title)) problems.push('Add a title.');
// //   else if (!slugify(form.title)) problems.push('The title needs at least one letter or number so a URL can be made.');

// //   if (form.imageUrl && !isUrl(t(form.imageUrl))) problems.push('Cover image must be a full URL starting with http(s)://.');
// //   if (form.fileUrl && !isUrl(t(form.fileUrl))) problems.push('File URL must be a full URL starting with http(s)://.');

// //   if (form.status === 'schedule') {
// //     if (!form.scheduledAt || Number.isNaN(new Date(form.scheduledAt).getTime())) {
// //       problems.push('Pick a date and time to schedule the resource.');
// //     }
// //   }

// //   if (!blocks.length) problems.push('Add at least one content block.');

// //   blocks.forEach((block, i) => {
// //     const p = toPayloadBlock(block).data;
// //     const where = `Block ${i + 1} (${labelOf(block.type)})`;
// //     switch (block.type) {
// //       case 'heading':
// //       case 'paragraph':
// //       case 'quote':
// //       case 'callout':
// //         if (!p.text) problems.push(`${where} needs text.`);
// //         break;
// //       case 'image':
// //         if (!p.url || !isUrl(p.url)) problems.push(`${where} needs an image URL starting with http(s)://.`);
// //         break;
// //       case 'list':
// //         if (!p.items.length) problems.push(`${where} needs at least one item.`);
// //         break;
// //       case 'code':
// //         if (!p.code) problems.push(`${where} needs some code.`);
// //         break;
// //       default:
// //     }
// //   });

// //   return problems;
// // }

// // /** Form + blocks → the JSON body accepted by POST /api/resources. */
// // export function buildPayload(form, blocks) {
// //   const payload = {
// //     type: form.type,
// //     title: t(form.title),
// //     content: blocks.map(toPayloadBlock),
// //   };

// //   if (t(form.excerpt)) payload.excerpt = t(form.excerpt);
// //   if (t(form.imageUrl)) payload.imageUrl = t(form.imageUrl);
// //   if (t(form.fileUrl)) payload.fileUrl = t(form.fileUrl);

// //   if (t(form.author.name)) {
// //     payload.author = { name: t(form.author.name) };
// //     if (t(form.author.role)) payload.author.role = t(form.author.role);
// //     if (t(form.author.avatarUrl)) payload.author.avatarUrl = t(form.author.avatarUrl);
// //   }

// //   if (form.tags.length) payload.tags = form.tags;

// //   const seo = {};
// //   if (t(form.seoTitle)) seo.title = t(form.seoTitle);
// //   if (t(form.seoDescription)) seo.description = t(form.seoDescription);
// //   if (Object.keys(seo).length) payload.seo = seo;

// //   const metadata = {};
// //   if (t(form.industry)) metadata.industry = t(form.industry);
// //   if (form.gated) metadata.gated = true;
// //   if (Object.keys(metadata).length) payload.metadata = metadata;

// //   if (form.status === 'now') {
// //     // A minute in the past, so the listing's `publishedAt <= now` check passes despite clock drift
// //     payload.publishedAt = new Date(Date.now() - 60_000).toISOString();
// //   } else if (form.status === 'schedule' && form.scheduledAt) {
// //     payload.publishedAt = new Date(form.scheduledAt).toISOString();
// //   }

// //   return payload;
// // }
// // import { slugify } from '../resourcePages/utils';

// import slugify from 'slugify';

// export const TYPE_OPTIONS = [
//   { value: 'BLOG', label: 'Blog post' },
//   { value: 'CASESTUDIES', label: 'Case study' },
//   { value: 'RESEARCH', label: 'Research report' },
//   { value: 'WHITEPAPER', label: 'Whitepaper' },
// ];

// export const BLOCK_TYPES = [
//   { type: 'heading', label: 'Heading' },
//   { type: 'paragraph', label: 'Paragraph' },
//   { type: 'image', label: 'Image' },
//   { type: 'list', label: 'List' },
//   { type: 'code', label: 'Code' },
//   { type: 'quote', label: 'Quote' },
//   { type: 'callout', label: 'Callout' },
//   { type: 'divider', label: 'Divider' },
// ];

// const labelOf = (type) => BLOCK_TYPES.find((b) => b.type === type)?.label ?? type;
// export { labelOf as blockLabel };

// const newId = () => `b_${crypto.randomUUID().slice(0, 8)}`;

// const DEFAULT_DATA = {
//   heading: () => ({ level: 2, text: '' }),
//   paragraph: () => ({ text: '' }),
//   image: () => ({ url: '', alt: '', caption: '' }),
//   list: () => ({ style: 'unordered', raw: '' }), // `raw` is editor-only: one item per line
//   code: () => ({ language: '', code: '' }),
//   quote: () => ({ text: '', cite: '' }),
//   callout: () => ({ title: '', text: '' }),
//   divider: () => ({}),
// };

// export function createBlock(type, id = newId()) {
//   return { id, type, data: DEFAULT_DATA[type]() };
// }

// /** Deterministic initial blocks for SSR/hydration; pass `{ deterministic: false }` on reset. */
// export function defaultBlocks({ deterministic = true } = {}) {
//   if (deterministic) {
//     return [
//       createBlock('heading', 'b_initial_1'),
//       createBlock('paragraph', 'b_initial_2'),
//     ];
//   }
//   return [createBlock('heading'), createBlock('paragraph')];
// }

// export const INITIAL_FORM = {
//   type: 'BLOG',
//   title: '',
//   excerpt: '',
//   imageUrl: '',
//   fileUrl: '',
//   author: { name: '', role: '', avatarUrl: '' },
//   tags: [],
//   seoTitle: '',
//   seoDescription: '',
//   industry: '',
//   gated: false,
//   status: 'draft', // 'draft' | 'now' | 'schedule'
//   scheduledAt: '',
// };

// const t = (v) => (typeof v === 'string' ? v.trim() : '');
// const lines = (raw = '') =>
//   raw
//     .split('\n')
//     .map((l) => l.trim())
//     .filter(Boolean);

// /** Editor block → the shape stored in the database (no editor-only keys, no empty optionals). */
// export function toPayloadBlock({ id, type, data }) {
//   const keep = (obj) =>
//     Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== '' && v != null));

//   switch (type) {
//     case 'heading':
//       return { id, type, data: { level: Number(data.level) === 3 ? 3 : 2, text: t(data.text) } };
//     case 'paragraph':
//       return { id, type, data: { text: t(data.text) } };
//     case 'image':
//       return {
//         id,
//         type,
//         data: keep({ url: t(data.url), alt: t(data.alt), caption: t(data.caption) }),
//       };
//     case 'list':
//       return {
//         id,
//         type,
//         data: { style: data.style === 'ordered' ? 'ordered' : 'unordered', items: lines(data.raw) },
//       };
//     case 'code':
//       return {
//         id,
//         type,
//         data: keep({ language: t(data.language), code: (data.code ?? '').replace(/\s+$/, '') }),
//       };
//     case 'quote':
//       return { id, type, data: keep({ text: t(data.text), cite: t(data.cite) }) };
//     case 'callout':
//       return { id, type, data: keep({ title: t(data.title), text: t(data.text) }) };
//     default:
//       return { id, type, data: {} };
//   }
// }

// const isUrl = (v) => /^https?:\/\//i.test(v);

// export function validate(form, blocks) {
//   const problems = [];
//   if (!t(form.title)) problems.push('Add a title.');
//   else if (!slugify(form.title))
//     problems.push('The title needs at least one letter or number so a URL can be made.');

//   if (form.imageUrl && !isUrl(t(form.imageUrl)))
//     problems.push('Cover image must be a full URL starting with http(s)://.');
//   if (form.fileUrl && !isUrl(t(form.fileUrl)))
//     problems.push('File URL must be a full URL starting with http(s)://.');

//   if (form.status === 'schedule') {
//     if (!form.scheduledAt || Number.isNaN(new Date(form.scheduledAt).getTime())) {
//       problems.push('Pick a date and time to schedule the resource.');
//     }
//   }

//   if (!blocks.length) problems.push('Add at least one content block.');

//   blocks.forEach((block, i) => {
//     const p = toPayloadBlock(block).data;
//     const where = `Block ${i + 1} (${labelOf(block.type)})`;
//     switch (block.type) {
//       case 'heading':
//       case 'paragraph':
//       case 'quote':
//       case 'callout':
//         if (!p.text) problems.push(`${where} needs text.`);
//         break;
//       case 'image':
//         if (!p.url || !isUrl(p.url))
//           problems.push(`${where} needs an image URL starting with http(s)://.`);
//         break;
//       case 'list':
//         if (!p.items.length) problems.push(`${where} needs at least one item.`);
//         break;
//       case 'code':
//         if (!p.code) problems.push(`${where} needs some code.`);
//         break;
//       default:
//     }
//   });

//   return problems;
// }

// /** Form + blocks → the JSON body accepted by POST /api/resources. */
// export function buildPayload(form, blocks, { nowMs } = {}) {
//   const payload = {
//     type: form.type,
//     title: t(form.title),
//     content: blocks.map(toPayloadBlock),
//   };

//   if (t(form.excerpt)) payload.excerpt = t(form.excerpt);
//   if (t(form.imageUrl)) payload.imageUrl = t(form.imageUrl);
//   if (t(form.fileUrl)) payload.fileUrl = t(form.fileUrl);

//   if (t(form.author.name)) {
//     payload.author = { name: t(form.author.name) };
//     if (t(form.author.role)) payload.author.role = t(form.author.role);
//     if (t(form.author.avatarUrl)) payload.author.avatarUrl = t(form.author.avatarUrl);
//   }

//   if (form.tags.length) payload.tags = form.tags;

//   const seo = {};
//   if (t(form.seoTitle)) seo.title = t(form.seoTitle);
//   if (t(form.seoDescription)) seo.description = t(form.seoDescription);
//   if (Object.keys(seo).length) payload.seo = seo;

//   const metadata = {};
//   if (t(form.industry)) metadata.industry = t(form.industry);
//   if (form.gated) metadata.gated = true;
//   if (Object.keys(metadata).length) payload.metadata = metadata;

//   if (form.status === 'now') {
//     // Only include a live timestamp when `nowMs` is supplied (e.g. on submit),
//     // keeping preview/SSR deterministic when `nowMs` is omitted.
//     if (typeof nowMs === 'number') {
//       payload.publishedAt = new Date(nowMs - 60_000).toISOString();
//     }
//   } else if (form.status === 'schedule' && form.scheduledAt) {
//     payload.publishedAt = new Date(form.scheduledAt).toISOString();
//   }

//   return payload;
// }
