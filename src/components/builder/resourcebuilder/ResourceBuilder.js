// // 'use client';

// // import Link from 'next/link';
// // import { startTransition, useEffect, useMemo, useRef, useState } from 'react';

// // import { BlockEditor } from './BlockEditor';
// // import { TagInput } from './TagInput';
// // import {
// //   Field,
// //   SegmentedControl,
// //   SelectInput,
// //   Section,
// //   TextArea,
// //   TextInput,
// //   Toggle,
// // } from './fields';
// // import { INITIAL_FORM, TYPE_OPTIONS, buildPayload, defaultBlocks, validate } from './builderUtils';
// // import slugify from 'slugify';

// // export function ResourceBuilder() {
// //   const [form, setForm] = useState(INITIAL_FORM);
// //   const [blocks, setBlocks] = useState(defaultBlocks);
// //   const [errors, setErrors] = useState([]);
// //   const [submitting, setSubmitting] = useState(false);
// //   const [created, setCreated] = useState(null);
// //   const errorRef = useRef(null);

// // useEffect(() => {
// //     startTransition(() => {
// //       setBlocks(defaultBlocks());
// //     });
// //   }, []);

// //   const set = (patch) => setForm((f) => ({ ...f, ...patch }));
// //   const setAuthor = (patch) => setForm((f) => ({ ...f, author: { ...f.author, ...patch } }));

// //   const slug = slugify(form.title, { lower: true, strict: true, trim: true });
// //   const path = `/resources/${form.type.toLowerCase()}/${slug || 'your-title'}`;
// //   const payloadPreview = useMemo(() => buildPayload(form, blocks), [form, blocks]);

// //   const showErrors = (list) => {
// //     setErrors(list);
// //     requestAnimationFrame(() =>
// //       errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
// //     );
// //   };

// //   const reset = () => {
// //     setForm(INITIAL_FORM);
// //     setBlocks(defaultBlocks());
// //     setErrors([]);
// //     setCreated(null);
// //     window.scrollTo({ top: 0, behavior: 'smooth' });
// //   };

// //   const onSubmit = async (e) => {
// //     e.preventDefault();
// //     if (submitting) return;

// //     const problems = validate(form, blocks);
// //     if (problems.length) return showErrors(problems);

// //     setErrors([]);
// //     setSubmitting(true);
// //     try {
// //       const res = await fetch('/api/resources', {
// //         method: 'POST',
// //         headers: { 'Content-Type': 'application/json' },
// //         body: JSON.stringify(buildPayload(form, blocks)),
// //       });
// //       const json = await res.json().catch(() => null);

// //       if (!res.ok || !json?.success) {
// //         showErrors([json?.message ?? `Something went wrong (${res.status}). Try again.`]);
// //         return;
// //       }
// //       setCreated(json.data);
// //       window.scrollTo({ top: 0, behavior: 'smooth' });
// //     } catch {
// //       showErrors(['Could not reach the server. Check your connection and try again.']);
// //     } finally {
// //       setSubmitting(false);
// //     }
// //   };

// //   /* ---------- success ---------- */
// //   if (created) {
// //     const isLive = created.publishedAt && new Date(created.publishedAt) <= new Date();
// //     const href = `/resources/${created.type.toLowerCase()}/${created.slug}`;
// //     return (
// //       <div className="grid max-w-2xl gap-5 rounded-[2rem] bg-accent/50 p-8 sm:p-10" role="status">
// //         <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
// //           <svg
// //             viewBox="0 0 24 24"
// //             className="size-6"
// //             fill="none"
// //             stroke="currentColor"
// //             strokeWidth="2.5"
// //             strokeLinecap="round"
// //             strokeLinejoin="round"
// //             aria-hidden="true"
// //           >
// //             <path d="m5 12 5 5 9-10" />
// //           </svg>
// //         </span>
// //         <div>
// //           <h2 className="card-title">
// //             {created.publishedAt ? (isLive ? 'Published' : 'Scheduled') : 'Draft saved'}
// //           </h2>
// //           <p className="card-text mt-1">
// //             “{created.title}”{' '}
// //             {isLive
// //               ? 'is live.'
// //               : created.publishedAt
// //                 ? 'will go live at the time you picked.'
// //                 : 'is saved and won’t appear until you give it a publish date.'}
// //           </p>
// //         </div>
// //         <div className="flex flex-wrap gap-3">
// //           {isLive ? (
// //             <Link
// //               href={href}
// //               className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
// //             >
// //               View resource
// //             </Link>
// //           ) : null}
// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
// //           >
// //             Create another
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   const submitLabel = submitting
// //     ? 'Saving…'
// //     : form.status === 'draft'
// //       ? 'Save draft'
// //       : form.status === 'now'
// //         ? 'Publish'
// //         : 'Schedule';

// //   const statusLine =
// //     form.status === 'draft'
// //       ? 'Draft'
// //       : form.status === 'now'
// //         ? 'Publishes immediately'
// //         : 'Scheduled';

// //   return (
// //     <form
// //       onSubmit={onSubmit}
// //       noValidate
// //       className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start"
// //     >
// //       {errors.length ? (
// //         <div
// //           ref={errorRef}
// //           role="alert"
// //           className="rounded-3xl bg-destructive/10 p-5 text-sm text-destructive lg:col-span-2"
// //         >
// //           <p className="font-medium">
// //             {errors.length === 1
// //               ? 'Fix this to continue:'
// //               : `Fix these ${errors.length} things to continue:`}
// //           </p>
// //           <ul className="mt-2 list-disc space-y-1 pl-5">
// //             {errors.map((m) => (
// //               <li key={m}>{m}</li>
// //             ))}
// //           </ul>
// //         </div>
// //       ) : null}

// //       {/* ---------- Main column ---------- */}
// //       <div className="grid gap-6">
// //         <Section
// //           title="Basics"
// //           description="What readers see first, in the listing and at the top of the page."
// //         >
// //           <div className="grid gap-5 sm:grid-cols-[12rem_1fr]">
// //             <Field label="Type" required>
// //               <SelectInput
// //                 value={form.type}
// //                 onChange={(e) => set({ type: e.target.value })}
// //                 options={TYPE_OPTIONS}
// //               />
// //             </Field>
// //             <Field label="Title" required>
// //               <TextInput
// //                 value={form.title}
// //                 onChange={(e) => set({ title: e.target.value })}
// //                 placeholder="How to generate B2B leads with email marketing"
// //               />
// //             </Field>
// //           </div>

// //           <p className="-mt-2 text-xs break-all text-muted-foreground">
// //             URL: <span className="text-foreground">{path}</span>
// //           </p>

// //           <Field label="Excerpt" hint={`${form.excerpt.length} characters`}>
// //             <TextArea
// //               rows={3}
// //               value={form.excerpt}
// //               onChange={(e) => set({ excerpt: e.target.value })}
// //               placeholder="One or two sentences that sell the read."
// //             />
// //           </Field>

// //           <Field label="Cover image URL" hint="Shown in cards and at the top of the article">
// //             <TextInput
// //               type="url"
// //               value={form.imageUrl}
// //               onChange={(e) => set({ imageUrl: e.target.value })}
// //               placeholder="https://…"
// //             />
// //           </Field>
// //           {form.imageUrl ? (
// //             // eslint-disable-next-line @next/next/no-img-element
// //             <img
// //               key={form.imageUrl}
// //               src={form.imageUrl}
// //               alt=""
// //               onError={(e) => (e.currentTarget.style.display = 'none')}
// //               className="aspect-[16/8] w-full rounded-2xl bg-background object-cover"
// //             />
// //           ) : null}

// //           <Field
// //             label="Download file URL"
// //             hint="Optional PDF for case studies, research and whitepapers"
// //           >
// //             <TextInput
// //               type="url"
// //               value={form.fileUrl}
// //               onChange={(e) => set({ fileUrl: e.target.value })}
// //               placeholder="https://…/report.pdf"
// //             />
// //           </Field>
// //         </Section>

// //         <Section
// //           plain
// //           title="Content"
// //           description="Build the article from blocks. Headings automatically become the table of contents."
// //         >
// //           <BlockEditor blocks={blocks} onChange={setBlocks} />
// //         </Section>

// //         <details className="rounded-[2rem] bg-muted p-6">
// //           <summary className="cursor-pointer text-sm font-medium text-foreground">
// //             Preview request body (JSON)
// //           </summary>
// //           <pre className="mt-4 max-h-96 overflow-auto rounded-2xl bg-secondary p-5 text-xs leading-relaxed text-secondary-foreground">
// //             {JSON.stringify(payloadPreview, null, 2)}
// //           </pre>
// //         </details>
// //       </div>

// //       {/* ---------- Sidebar ---------- */}
// //       <aside className="grid gap-6">
// //         <Section title="Visibility">
// //           <SegmentedControl
// //             label="Visibility"
// //             value={form.status}
// //             onChange={(status) => set({ status })}
// //             options={[
// //               { value: 'draft', label: 'Draft' },
// //               { value: 'now', label: 'Now' },
// //               { value: 'schedule', label: 'Schedule' },
// //             ]}
// //           />
// //           {form.status === 'schedule' ? (
// //             <Field label="Publish on" required>
// //               <TextInput
// //                 type="datetime-local"
// //                 value={form.scheduledAt}
// //                 onChange={(e) => set({ scheduledAt: e.target.value })}
// //               />
// //             </Field>
// //           ) : (
// //             <p className="text-xs text-muted-foreground">
// //               {form.status === 'draft'
// //                 ? 'Saved without a publish date. It stays hidden from the site.'
// //                 : 'Goes live as soon as you press Publish.'}
// //             </p>
// //           )}
// //         </Section>

// //         <Section title="Author">
// //           <Field label="Name">
// //             <TextInput
// //               value={form.author.name}
// //               onChange={(e) => setAuthor({ name: e.target.value })}
// //               placeholder="Priya Sharma"
// //             />
// //           </Field>
// //           <Field label="Role">
// //             <TextInput
// //               value={form.author.role}
// //               onChange={(e) => setAuthor({ role: e.target.value })}
// //               placeholder="Demand Gen Manager"
// //             />
// //           </Field>
// //           <Field label="Avatar URL">
// //             <TextInput
// //               type="url"
// //               value={form.author.avatarUrl}
// //               onChange={(e) => setAuthor({ avatarUrl: e.target.value })}
// //               placeholder="https://…"
// //             />
// //           </Field>
// //         </Section>

// //         <Section title="Tags" description="Readers can search by these.">
// //           <Field label="Tags" as="div">
// //             <TagInput value={form.tags} onChange={(tags) => set({ tags })} />
// //           </Field>
// //         </Section>

// //         <Section title="Search appearance">
// //           <Field label="SEO title" hint={`${form.seoTitle.length}/60`}>
// //             <TextInput
// //               value={form.seoTitle}
// //               onChange={(e) => set({ seoTitle: e.target.value })}
// //               placeholder={form.title || 'Falls back to the title'}
// //             />
// //           </Field>
// //           <Field label="SEO description" hint={`${form.seoDescription.length}/160`}>
// //             <TextArea
// //               rows={3}
// //               value={form.seoDescription}
// //               onChange={(e) => set({ seoDescription: e.target.value })}
// //               placeholder="Falls back to the excerpt"
// //             />
// //           </Field>
// //         </Section>

// //         <Section title="Details">
// //           <Field label="Industry">
// //             <TextInput
// //               value={form.industry}
// //               onChange={(e) => set({ industry: e.target.value })}
// //               placeholder="SaaS"
// //             />
// //           </Field>
// //           <Toggle
// //             label="Gated download"
// //             description="Hides the file URL on the public page."
// //             checked={form.gated}
// //             onChange={(gated) => set({ gated })}
// //           />
// //         </Section>
// //       </aside>

// //       {/* ---------- Action bar ---------- */}
// //       <div className="sticky bottom-4 z-10 flex items-center justify-between gap-4 rounded-full bg-foreground py-2 pr-2 pl-6 text-background lg:col-span-2">
// //         <p className="truncate text-sm">
// //           <span className="font-medium">{statusLine}</span>
// //           <span className="text-background/60">
// //             {' '}
// //             · {blocks.length} {blocks.length === 1 ? 'block' : 'blocks'}
// //           </span>
// //         </p>
// //         <button
// //           type="submit"
// //           disabled={submitting}
// //           className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-background focus-visible:outline-none disabled:opacity-60"
// //         >
// //           {submitLabel}
// //         </button>
// //       </div>
// //     </form>
// //   );
// // }
// 'use client';

// import Link from 'next/link';
// import { useMemo, useRef, useState } from 'react';
// import slugify from 'slugify';

// import { BlockEditor } from './BlockEditor';
// import { TagInput } from './TagInput';
// import {
//   Field,
//   SegmentedControl,
//   SelectInput,
//   Section,
//   TextArea,
//   TextInput,
//   Toggle,
// } from './fields';
// import { INITIAL_FORM, TYPE_OPTIONS, buildPayload, defaultBlocks, validate } from './builderUtils';

// export function ResourceBuilder() {
//   const [form, setForm] = useState(INITIAL_FORM);
//   const [blocks, setBlocks] = useState(() => defaultBlocks({ deterministic: true }));
//   const [errors, setErrors] = useState([]);
//   const [submitting, setSubmitting] = useState(false);
//   const [created, setCreated] = useState(null);
//   const errorRef = useRef(null);

//   const set = (patch) => setForm((f) => ({ ...f, ...patch }));
//   const setAuthor = (patch) => setForm((f) => ({ ...f, author: { ...f.author, ...patch } }));

//   const slug = slugify(form.title, { lower: true, strict: true, trim: true });
//   const path = `/resources/${form.type.toLowerCase()}/${slug || 'your-title'}`;
//   const payloadPreview = useMemo(() => buildPayload(form, blocks), [form, blocks]);

//   const showErrors = (list) => {
//     setErrors(list);
//     requestAnimationFrame(() =>
//       errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
//     );
//   };

//   const reset = () => {
//     setForm(INITIAL_FORM);
//     setBlocks(defaultBlocks({ deterministic: false }));
//     setErrors([]);
//     setCreated(null);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     if (submitting) return;

//     const problems = validate(form, blocks);
//     if (problems.length) return showErrors(problems);

//     setErrors([]);
//     setSubmitting(true);
//     try {
//       const res = await fetch('/api/resources', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(buildPayload(form, blocks, { nowMs: Date.now() })),
//       });
//       const json = await res.json().catch(() => null);

//       if (!res.ok || !json?.success) {
//         showErrors([json?.message ?? `Something went wrong (${res.status}). Try again.`]);
//         return;
//       }
//       setCreated(json.data);
//       window.scrollTo({ top: 0, behavior: 'smooth' });
//     } catch {
//       showErrors(['Could not reach the server. Check your connection and try again.']);
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   /* ---------- success ---------- */
//   if (created) {
//     const isLive = created.publishedAt && new Date(created.publishedAt) <= new Date();
//     const href = `/resources/${created.type.toLowerCase()}/${created.slug}`;
//     return (
//       <div className="grid max-w-2xl gap-5 rounded-4xl bg-accent/50 p-8 sm:p-10" role="status">
//         <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
//           <svg
//             viewBox="0 0 24 24"
//             className="size-6"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2.5"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             aria-hidden="true"
//           >
//             <path d="m5 12 5 5 9-10" />
//           </svg>
//         </span>
//         <div>
//           <h2 className="card-title">
//             {created.publishedAt ? (isLive ? 'Published' : 'Scheduled') : 'Draft saved'}
//           </h2>
//           <p className="card-text mt-1">
//             “{created.title}”{' '}
//             {isLive
//               ? 'is live.'
//               : created.publishedAt
//                 ? 'will go live at the time you picked.'
//                 : 'is saved and won’t appear until you give it a publish date.'}
//           </p>
//         </div>
//         <div className="flex flex-wrap gap-3">
//           {isLive ? (
//             <Link
//               href={href}
//               className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
//             >
//               View resource
//             </Link>
//           ) : null}
//           <button
//             type="button"
//             onClick={reset}
//             className="rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
//           >
//             Create another
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const submitLabel = submitting
//     ? 'Saving…'
//     : form.status === 'draft'
//       ? 'Save draft'
//       : form.status === 'now'
//         ? 'Publish'
//         : 'Schedule';

//   const statusLine =
//     form.status === 'draft'
//       ? 'Draft'
//       : form.status === 'now'
//         ? 'Publishes immediately'
//         : 'Scheduled';

//   return (
//     <form
//       onSubmit={onSubmit}
//       noValidate
//       className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start"
//     >
//       {errors.length ? (
//         <div
//           ref={errorRef}
//           role="alert"
//           className="rounded-3xl bg-destructive/10 p-5 text-sm text-destructive lg:col-span-2"
//         >
//           <p className="font-medium">
//             {errors.length === 1
//               ? 'Fix this to continue:'
//               : `Fix these ${errors.length} things to continue:`}
//           </p>
//           <ul className="mt-2 list-disc space-y-1 pl-5">
//             {errors.map((m) => (
//               <li key={m}>{m}</li>
//             ))}
//           </ul>
//         </div>
//       ) : null}

//       {/* ---------- Main column ---------- */}
//       <div className="grid gap-6">
//         <Section
//           title="Basics"
//           description="What readers see first, in the listing and at the top of the page."
//         >
//           <div className="grid gap-5 sm:grid-cols-[12rem_1fr]">
//             <Field label="Type" required>
//               <SelectInput
//                 value={form.type}
//                 onChange={(e) => set({ type: e.target.value })}
//                 options={TYPE_OPTIONS}
//               />
//             </Field>
//             <Field label="Title" required>
//               <TextInput
//                 value={form.title}
//                 onChange={(e) => set({ title: e.target.value })}
//                 placeholder="How to generate B2B leads with email marketing"
//               />
//             </Field>
//           </div>

//           <p className="-mt-2 text-xs break-all text-muted-foreground">
//             URL: <span className="text-foreground">{path}</span>
//           </p>

//           <Field label="Excerpt" hint={`${form.excerpt.length} characters`}>
//             <TextArea
//               rows={3}
//               value={form.excerpt}
//               onChange={(e) => set({ excerpt: e.target.value })}
//               placeholder="One or two sentences that sell the read."
//             />
//           </Field>

//           <Field label="Cover image URL" hint="Shown in cards and at the top of the article">
//             <TextInput
//               type="url"
//               value={form.imageUrl}
//               onChange={(e) => set({ imageUrl: e.target.value })}
//               placeholder="https://…"
//             />
//           </Field>
//           {form.imageUrl ? (
//             // eslint-disable-next-line @next/next/no-img-element
//             <img
//               key={form.imageUrl}
//               src={form.imageUrl}
//               alt=""
//               onError={(e) => (e.currentTarget.style.display = 'none')}
//               className="aspect-[16/8] w-full rounded-2xl bg-background object-cover"
//             />
//           ) : null}

//           <Field
//             label="Download file URL"
//             hint="Optional PDF for case studies, research and whitepapers"
//           >
//             <TextInput
//               type="url"
//               value={form.fileUrl}
//               onChange={(e) => set({ fileUrl: e.target.value })}
//               placeholder="https://…/report.pdf"
//             />
//           </Field>
//         </Section>

//         <Section
//           plain
//           title="Content"
//           description="Build the article from blocks. Headings automatically become the table of contents."
//         >
//           <BlockEditor blocks={blocks} onChange={setBlocks} />
//         </Section>

//         <details className="rounded-[2rem] bg-muted p-6">
//           <summary className="cursor-pointer text-sm font-medium text-foreground">
//             Preview request body (JSON)
//           </summary>
//           <pre className="mt-4 max-h-96 overflow-auto rounded-2xl bg-secondary p-5 text-xs leading-relaxed text-secondary-foreground">
//             {JSON.stringify(payloadPreview, null, 2)}
//           </pre>
//         </details>
//       </div>

//       {/* ---------- Sidebar ---------- */}
//       <aside className="grid gap-6">
//         <Section title="Visibility">
//           <SegmentedControl
//             label="Visibility"
//             value={form.status}
//             onChange={(status) => set({ status })}
//             options={[
//               { value: 'draft', label: 'Draft' },
//               { value: 'now', label: 'Now' },
//               { value: 'schedule', label: 'Schedule' },
//             ]}
//           />
//           {form.status === 'schedule' ? (
//             <Field label="Publish on" required>
//               <TextInput
//                 type="datetime-local"
//                 value={form.scheduledAt}
//                 onChange={(e) => set({ scheduledAt: e.target.value })}
//               />
//             </Field>
//           ) : (
//             <p className="text-xs text-muted-foreground">
//               {form.status === 'draft'
//                 ? 'Saved without a publish date. It stays hidden from the site.'
//                 : 'Goes live as soon as you press Publish.'}
//             </p>
//           )}
//         </Section>

//         <Section title="Author">
//           <Field label="Name">
//             <TextInput
//               value={form.author.name}
//               onChange={(e) => setAuthor({ name: e.target.value })}
//               placeholder="Priya Sharma"
//             />
//           </Field>
//           <Field label="Role">
//             <TextInput
//               value={form.author.role}
//               onChange={(e) => setAuthor({ role: e.target.value })}
//               placeholder="Demand Gen Manager"
//             />
//           </Field>
//           <Field label="Avatar URL">
//             <TextInput
//               type="url"
//               value={form.author.avatarUrl}
//               onChange={(e) => setAuthor({ avatarUrl: e.target.value })}
//               placeholder="https://…"
//             />
//           </Field>
//         </Section>

//         <Section title="Tags" description="Readers can search by these.">
//           <Field label="Tags" as="div">
//             <TagInput value={form.tags} onChange={(tags) => set({ tags })} />
//           </Field>
//         </Section>

//         <Section title="Search appearance">
//           <Field label="SEO title" hint={`${form.seoTitle.length}/60`}>
//             <TextInput
//               value={form.seoTitle}
//               onChange={(e) => set({ seoTitle: e.target.value })}
//               placeholder={form.title || 'Falls back to the title'}
//             />
//           </Field>
//           <Field label="SEO description" hint={`${form.seoDescription.length}/160`}>
//             <TextArea
//               rows={3}
//               value={form.seoDescription}
//               onChange={(e) => set({ seoDescription: e.target.value })}
//               placeholder="Falls back to the excerpt"
//             />
//           </Field>
//         </Section>

//         <Section title="Details">
//           <Field label="Industry">
//             <TextInput
//               value={form.industry}
//               onChange={(e) => set({ industry: e.target.value })}
//               placeholder="SaaS"
//             />
//           </Field>
//           <Toggle
//             label="Gated download"
//             description="Hides the file URL on the public page."
//             checked={form.gated}
//             onChange={(gated) => set({ gated })}
//           />
//         </Section>
//       </aside>

//       {/* ---------- Action bar ---------- */}
//       <div className="sticky bottom-4 z-10 flex items-center justify-between gap-4 rounded-full bg-foreground py-2 pr-2 pl-6 text-background lg:col-span-2">
//         <p className="truncate text-sm">
//           <span className="font-medium">{statusLine}</span>
//           <span className="text-background/60">
//             {' '}
//             · {blocks.length} {blocks.length === 1 ? 'block' : 'blocks'}
//           </span>
//         </p>
//         <button
//           type="submit"
//           disabled={submitting}
//           className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-background focus-visible:outline-none disabled:opacity-60"
//         >
//           {submitLabel}
//         </button>
//       </div>
//     </form>
//   );
// }
'use client';

import Link from 'next/link';
import { useState } from 'react';
import slugify from 'slugify';
import {
  IconAlignLeft,
  IconCheck,
  IconCode,
  IconHeading,
  IconInfoCircle,
  IconList,
  IconMinus,
  IconPhoto,
  IconQuote,
  IconRefresh,
} from '@tabler/icons-react';
import { TagInput } from './TagInput';
import {
  Field,
  SegmentedControl,
  SelectInput,
  Section,
  TextArea,
  TextInput,
  Toggle,
} from './fields';

const TYPE_OPTIONS = [
  { value: 'BLOG', label: 'Blog post' },
  { value: 'CASESTUDIES', label: 'Case study' },
  { value: 'RESEARCH', label: 'Research report' },
  { value: 'WHITEPAPER', label: 'Whitepaper' },
];

/** Block types the article page can render: label, icon, example `data`, required `data` keys. */
const BLOCKS = {
  heading: {
    label: 'Heading',
    icon: IconHeading,
    required: ['text'],
    sample: { level: 2, text: 'Section heading' },
  },
  paragraph: {
    label: 'Paragraph',
    icon: IconAlignLeft,
    required: ['text'],
    sample: { text: 'Write your paragraph here.' },
  },
  image: {
    label: 'Image',
    icon: IconPhoto,
    required: ['url'],
    sample: {
      url: 'https://picsum.photos/seed/image/800/450',
      alt: 'Describe the image',
      caption: 'Optional caption',
    },
  },
  list: {
    label: 'List',
    icon: IconList,
    required: ['items'],
    sample: { style: 'unordered', items: ['First item', 'Second item'] },
  },
  code: {
    label: 'Code',
    icon: IconCode,
    required: ['code'],
    sample: { language: 'html', code: '<p>Hello</p>' },
  },
  quote: {
    label: 'Quote',
    icon: IconQuote,
    required: ['text'],
    sample: { text: 'A memorable line.', cite: 'Name, role' },
  },
  callout: {
    label: 'Callout',
    icon: IconInfoCircle,
    required: ['text'],
    sample: { title: 'Good to know', text: 'A tip worth highlighting.' },
  },
  divider: { label: 'Divider', icon: IconMinus, required: [], sample: {} },
};

const pretty = (v) => JSON.stringify(v, null, 2);

// Fixed ids so server and client render the same initial text (no hydration mismatch)
const INITIAL_CONTENT = pretty([
  { id: 'b_1', type: 'heading', data: { level: 2, text: 'Why this matters' } },
  { id: 'b_2', type: 'paragraph', data: { text: 'Start writing here.' } },
]);

const INITIAL_FORM = {
  type: 'BLOG',
  title: '',
  excerpt: '',
  imageUrl: '',
  fileUrl: '',
  author: { name: '', role: '', avatarUrl: '' },
  tags: [],
  seoTitle: '',
  seoDescription: '',
  industry: '',
  gated: false,
  status: 'draft', // 'draft' | 'now' | 'schedule'
  scheduledAt: '',
  contentText: INITIAL_CONTENT,
};

const t = (v) => (typeof v === 'string' ? v.trim() : '');
const isUrl = (v) => /^https?:\/\//i.test(v);

function readJson(text) {
  try {
    return { value: JSON.parse(text) };
  } catch (e) {
    return { error: e.message };
  }
}

const NOT_ARRAY =
  'Must be a JSON array of blocks, like [ { "type": "paragraph", "data": { "text": "…" } } ].';

/** Checks every block and fills in missing ids. → { blocks, errors } */
function checkContent(list) {
  const errors = [];
  const seen = new Set();
  if (!list.length) errors.push('Add at least one content block.');

  const blocks = list.map((b, i) => {
    const where = `Block ${i + 1}`;
    if (!b || typeof b !== 'object' || Array.isArray(b)) {
      errors.push(`${where} must be an object.`);
      return b;
    }
    const def = BLOCKS[b.type];
    if (!def) {
      errors.push(`${where}: unknown type “${b.type}”. Use ${Object.keys(BLOCKS).join(', ')}.`);
      return b;
    }
    const data = b.data && typeof b.data === 'object' ? b.data : {};
    for (const key of def.required) {
      const v = data[key];
      if (v == null || (typeof v === 'string' && !v.trim()) || (Array.isArray(v) && !v.length)) {
        errors.push(`${where} (${def.label}): “${key}” is required.`);
      }
    }
    const id = t(b.id) || `b_${i + 1}`;
    if (seen.has(id)) errors.push(`${where}: id “${id}” is used more than once.`);
    seen.add(id);
    return { ...b, id, data };
  });

  return { blocks, errors };
}

export function ResourceBuilder() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState(null);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const setAuthor = (patch) => setForm((f) => ({ ...f, author: { ...f.author, ...patch } }));

  const slug = slugify(form.title, { lower: true, strict: true, trim: true });
  const path = `/resources/${form.type.toLowerCase()}/${slug || 'your-title'}`;

  // live state of the JSON box
  const json = readJson(form.contentText);
  const contentError = json.error ?? (Array.isArray(json.value) ? null : NOT_ARRAY);
  const blockCount = Array.isArray(json.value) ? json.value.length : 0;

  const addBlock = (type) => {
    const block = {
      id: `b_${Math.random().toString(36).slice(2, 8)}`,
      type,
      data: BLOCKS[type].sample,
    };
    set({ contentText: pretty([...json.value, block]) });
  };

  /* ---------- submit ---------- */
  const validate = () => {
    const problems = [];
    if (!form.title.trim()) problems.push('Add a title.');
    else if (!slug) problems.push('The title needs at least one letter or number.');
    if (form.imageUrl && !isUrl(t(form.imageUrl)))
      problems.push('Cover image must be a full URL starting with http(s)://.');
    if (form.fileUrl && !isUrl(t(form.fileUrl)))
      problems.push('File URL must be a full URL starting with http(s)://.');
    if (
      form.status === 'schedule' &&
      (!form.scheduledAt || Number.isNaN(new Date(form.scheduledAt).getTime()))
    ) {
      problems.push('Pick a date and time to schedule the resource.');
    }

    let blocks = null;
    if (json.error) problems.push(`Content isn’t valid JSON: ${json.error}`);
    else if (contentError) problems.push(`Content: ${contentError}`);
    else {
      const checked = checkContent(json.value);
      problems.push(...checked.errors);
      blocks = checked.blocks;
    }
    return { problems, blocks };
  };

  const buildPayload = (blocks) => {
    const payload = { type: form.type, title: t(form.title), content: blocks };
    if (t(form.excerpt)) payload.excerpt = t(form.excerpt);
    if (t(form.imageUrl)) payload.imageUrl = t(form.imageUrl);
    if (t(form.fileUrl)) payload.fileUrl = t(form.fileUrl);

    if (t(form.author.name)) {
      payload.author = { name: t(form.author.name) };
      if (t(form.author.role)) payload.author.role = t(form.author.role);
      if (t(form.author.avatarUrl)) payload.author.avatarUrl = t(form.author.avatarUrl);
    }
    if (form.tags.length) payload.tags = form.tags;

    const seo = {};
    if (t(form.seoTitle)) seo.title = t(form.seoTitle);
    if (t(form.seoDescription)) seo.description = t(form.seoDescription);
    if (Object.keys(seo).length) payload.seo = seo;

    const metadata = {};
    if (t(form.industry)) metadata.industry = t(form.industry);
    if (form.gated) metadata.gated = true;
    if (Object.keys(metadata).length) payload.metadata = metadata;

    if (form.status === 'now') {
      // a minute in the past, so the listing's `publishedAt <= now` check passes despite clock drift
      payload.publishedAt = new Date(Date.now() - 60_000).toISOString();
    } else if (form.status === 'schedule') {
      payload.publishedAt = new Date(form.scheduledAt).toISOString();
    }
    return payload;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const { problems, blocks } = validate();
    setErrors(problems);
    if (problems.length) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/resources', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload(blocks)),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.success)
        setErrors([data?.message ?? `Something went wrong (${res.status}).`]);
      else setCreated(data.data);
    } catch {
      setErrors(['Could not reach the server. Try again.']);
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(INITIAL_FORM);
    setErrors([]);
    setCreated(null);
  };

  /* ---------- success ---------- */
  if (created) {
    const isLive = created.publishedAt && new Date(created.publishedAt) <= new Date();
    return (
      <div className="grid max-w-2xl gap-5 rounded-4xl bg-accent/50 p-8 sm:p-10" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
          <IconCheck className="size-6" stroke={2.5} />
        </span>
        <div>
          <h2 className="card-title">
            {created.publishedAt ? (isLive ? 'Published' : 'Scheduled') : 'Draft saved'}
          </h2>
          <p className="card-text mt-1">
            “{created.title}”{' '}
            {isLive
              ? 'is live.'
              : created.publishedAt
                ? 'will go live at the time you picked.'
                : 'is saved and won’t appear until it has a publish date.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          {isLive ? (
            <Link
              href={`/resources/${created.type.toLowerCase()}/${created.slug}`}
              className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View resource
            </Link>
          ) : null}
          <button
            type="button"
            onClick={reset}
            className="rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            Create another
          </button>
        </div>
      </div>
    );
  }

  const submitLabel = submitting
    ? 'Saving…'
    : { draft: 'Save draft', now: 'Publish', schedule: 'Schedule' }[form.status];
  const statusLine = { draft: 'Draft', now: 'Publishes immediately', schedule: 'Scheduled' }[
    form.status
  ];

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start"
    >
      {errors.length ? (
        <div
          role="alert"
          className="rounded-3xl bg-destructive/10 p-5 text-sm text-destructive lg:col-span-2"
        >
          <p className="font-medium">
            Fix {errors.length === 1 ? 'this' : `these ${errors.length} things`} to continue:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errors.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* ---------- Main ---------- */}
      <div className="grid gap-6">
        <Section
          title="Basics"
          description="What readers see first, in the listing and at the top of the page."
        >
          <div className="grid gap-5 sm:grid-cols-[12rem_1fr]">
            <Field label="Type" required>
              <SelectInput
                value={form.type}
                onChange={(e) => set({ type: e.target.value })}
                options={TYPE_OPTIONS}
              />
            </Field>
            <Field label="Title" required>
              <TextInput
                value={form.title}
                onChange={(e) => set({ title: e.target.value })}
                placeholder="How to generate B2B leads with email marketing"
              />
            </Field>
          </div>
          <p className="-mt-2 text-xs break-all text-muted-foreground">
            URL: <span className="text-foreground">{path}</span>
          </p>

          <Field label="Excerpt" hint={`${form.excerpt.length} characters`}>
            <TextArea
              rows={3}
              value={form.excerpt}
              onChange={(e) => set({ excerpt: e.target.value })}
              placeholder="One or two sentences that sell the read."
            />
          </Field>
          <Field label="Cover image URL" hint="Shown in cards and at the top of the article">
            <TextInput
              type="url"
              value={form.imageUrl}
              onChange={(e) => set({ imageUrl: e.target.value })}
              placeholder="https://…"
            />
          </Field>
          <Field
            label="Download file URL"
            hint="Optional PDF for case studies, research and whitepapers"
          >
            <TextInput
              type="url"
              value={form.fileUrl}
              onChange={(e) => set({ fileUrl: e.target.value })}
              placeholder="https://…/report.pdf"
            />
          </Field>
        </Section>

        <Section
          plain
          title="Content"
          description="The article is a JSON array of blocks. Headings become the table of contents."
        >
          <div className="rounded-3xl bg-accent/40 p-5">
            <p className="mb-3 text-sm font-medium text-foreground">
              Add a block{' '}
              <span className="font-normal text-muted-foreground">
                · appended to the end of the JSON
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(BLOCKS).map(([type, { label, icon: Icon }]) => (
                <button
                  key={type}
                  type="button"
                  disabled={!!contentError}
                  onClick={() => addBlock(type)}
                  title={contentError ? 'Fix the JSON first' : `Add a ${label.toLowerCase()} block`}
                  className="flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:opacity-50"
                >
                  <Icon className="size-4" stroke={2} />
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 rounded-3xl bg-muted p-5">
            <TextArea
              value={form.contentText}
              onChange={(e) => set({ contentText: e.target.value })}
              rows={Math.min(36, Math.max(14, form.contentText.split('\n').length + 1))}
              spellCheck={false}
              aria-label="Content JSON"
              aria-invalid={!!contentError}
              className={`font-mono text-[0.8125rem] ${contentError ? 'ring-2 ring-destructive/50' : ''}`}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              {contentError ? (
                <p role="alert" className="text-sm text-destructive">
                  {contentError}
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => set({ contentText: pretty(json.value) })}
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  Valid JSON · {blockCount} {blockCount === 1 ? 'block' : 'blocks'} · Format
                </button>
              )}
              <button
                type="button"
                onClick={() => set({ contentText: INITIAL_CONTENT })}
                className="flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                <IconRefresh className="size-4" stroke={2} />
                Reset to example
              </button>
            </div>
          </div>
        </Section>
      </div>

      {/* ---------- Sidebar ---------- */}
      <aside className="grid gap-6">
        <Section title="Visibility">
          <SegmentedControl
            label="Visibility"
            value={form.status}
            onChange={(status) => set({ status })}
            options={[
              { value: 'draft', label: 'Draft' },
              { value: 'now', label: 'Now' },
              { value: 'schedule', label: 'Schedule' },
            ]}
          />
          {form.status === 'schedule' ? (
            <Field label="Publish on" required>
              <TextInput
                type="datetime-local"
                value={form.scheduledAt}
                onChange={(e) => set({ scheduledAt: e.target.value })}
              />
            </Field>
          ) : (
            <p className="text-xs text-muted-foreground">
              {form.status === 'draft'
                ? 'Saved without a publish date. It stays hidden from the site.'
                : 'Goes live as soon as you press Publish.'}
            </p>
          )}
        </Section>

        <Section title="Author">
          <Field label="Name">
            <TextInput
              value={form.author.name}
              onChange={(e) => setAuthor({ name: e.target.value })}
              placeholder="Priya Sharma"
            />
          </Field>
          <Field label="Role">
            <TextInput
              value={form.author.role}
              onChange={(e) => setAuthor({ role: e.target.value })}
              placeholder="Demand Gen Manager"
            />
          </Field>
          <Field label="Avatar URL">
            <TextInput
              type="url"
              value={form.author.avatarUrl}
              onChange={(e) => setAuthor({ avatarUrl: e.target.value })}
              placeholder="https://…"
            />
          </Field>
        </Section>

        <Section title="Tags" description="Readers can search by these.">
          <Field label="Tags" as="div">
            <TagInput value={form.tags} onChange={(tags) => set({ tags })} />
          </Field>
        </Section>

        <Section title="Search appearance">
          <Field label="SEO title" hint={`${form.seoTitle.length}/60`}>
            <TextInput
              value={form.seoTitle}
              onChange={(e) => set({ seoTitle: e.target.value })}
              placeholder={form.title || 'Falls back to the title'}
            />
          </Field>
          <Field label="SEO description" hint={`${form.seoDescription.length}/160`}>
            <TextArea
              rows={3}
              value={form.seoDescription}
              onChange={(e) => set({ seoDescription: e.target.value })}
              placeholder="Falls back to the excerpt"
            />
          </Field>
        </Section>

        <Section title="Details">
          <Field label="Industry">
            <TextInput
              value={form.industry}
              onChange={(e) => set({ industry: e.target.value })}
              placeholder="SaaS"
            />
          </Field>
          <Toggle
            label="Gated download"
            description="Hides the file URL on the public page."
            checked={form.gated}
            onChange={(gated) => set({ gated })}
          />
        </Section>
      </aside>

      {/* ---------- Action bar ---------- */}
      <div className="sticky bottom-4 z-10 flex items-center justify-between gap-4 rounded-full bg-foreground py-2 pr-2 pl-6 text-background lg:col-span-2">
        <p className="truncate text-sm">
          <span className="font-medium">{statusLine}</span>
          <span className="text-background/60">
            {' '}
            · {blockCount} {blockCount === 1 ? 'block' : 'blocks'}
          </span>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
