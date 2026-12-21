// 'use client';

// import { Field, SegmentedControl, SelectInput, TextArea, TextInput } from './fields';

// export function BlockFields({ block, onChange }) {
//   const { type, data } = block;
//   const set = (patch) => onChange({ ...data, ...patch });

//   switch (type) {
//     case 'heading':
//       return (
//         <div className="grid gap-4 sm:grid-cols-[8rem_1fr]">
//           <Field label="Level">
//             <SelectInput
//               value={data.level}
//               onChange={(e) => set({ level: Number(e.target.value) })}
//               options={[
//                 { value: 2, label: 'Section (H2)' },
//                 { value: 3, label: 'Sub-section (H3)' },
//               ]}
//             />
//           </Field>
//           <Field label="Heading" required>
//             <TextInput value={data.text} onChange={(e) => set({ text: e.target.value })} placeholder="Why email works for B2B" />
//           </Field>
//         </div>
//       );

//     case 'paragraph':
//       return (
//         <Field label="Paragraph" required>
//           <TextArea rows={5} value={data.text} onChange={(e) => set({ text: e.target.value })} placeholder="Write your paragraph…" />
//         </Field>
//       );

//     case 'image':
//       return (
//         <div className="grid gap-4">
//           <Field label="Image URL" required>
//             <TextInput type="url" value={data.url} onChange={(e) => set({ url: e.target.value })} placeholder="https://…" />
//           </Field>
//           {data.url ? (
//             // eslint-disable-next-line @next/next/no-img-element
//             <img
//               key={data.url}
//               src={data.url}
//               alt=""
//               onError={(e) => (e.currentTarget.style.display = 'none')}
//               className="max-h-56 w-full rounded-2xl bg-background object-cover"
//             />
//           ) : null}
//           <div className="grid gap-4 sm:grid-cols-2">
//             <Field label="Alt text" hint="Describes the image for screen readers">
//               <TextInput value={data.alt} onChange={(e) => set({ alt: e.target.value })} />
//             </Field>
//             <Field label="Caption">
//               <TextInput value={data.caption} onChange={(e) => set({ caption: e.target.value })} />
//             </Field>
//           </div>
//         </div>
//       );

//     case 'list':
//       return (
//         <div className="grid gap-4">
//           <Field label="Style" as="div">
//             <SegmentedControl
//               label="List style"
//               value={data.style}
//               onChange={(style) => set({ style })}
//               options={[
//                 { value: 'unordered', label: 'Bullets' },
//                 { value: 'ordered', label: 'Numbered' },
//               ]}
//             />
//           </Field>
//           <Field label="Items" hint="One item per line" required>
//             <TextArea rows={5} value={data.raw} onChange={(e) => set({ raw: e.target.value })} placeholder={'Define your ideal customer profile\nBuild a verified contact list'} />
//           </Field>
//         </div>
//       );

//     case 'code':
//       return (
//         <div className="grid gap-4 sm:grid-cols-[10rem_1fr]">
//           <Field label="Language">
//             <TextInput value={data.language} onChange={(e) => set({ language: e.target.value })} placeholder="html" />
//           </Field>
//           <Field label="Code" required>
//             <TextArea
//               rows={6}
//               spellCheck={false}
//               value={data.code}
//               onChange={(e) => set({ code: e.target.value })}
//               className="font-mono text-[0.8125rem]"
//             />
//           </Field>
//         </div>
//       );

//     case 'quote':
//       return (
//         <div className="grid gap-4">
//           <Field label="Quote" required>
//             <TextArea rows={3} value={data.text} onChange={(e) => set({ text: e.target.value })} />
//           </Field>
//           <Field label="Attribution">
//             <TextInput value={data.cite} onChange={(e) => set({ cite: e.target.value })} placeholder="Name, role" />
//           </Field>
//         </div>
//       );

//     case 'callout':
//       return (
//         <div className="grid gap-4">
//           <Field label="Title">
//             <TextInput value={data.title} onChange={(e) => set({ title: e.target.value })} />
//           </Field>
//           <Field label="Text" required>
//             <TextArea rows={3} value={data.text} onChange={(e) => set({ text: e.target.value })} />
//           </Field>
//         </div>
//       );

//     case 'divider':
//       return <p className="text-sm text-muted-foreground">A horizontal line that separates two parts of the article.</p>;

//     default:
//       return null;
//   }
// }
