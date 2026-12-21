// 'use client';

// import { BlockFields } from './BlockFields';
// import { BLOCK_TYPES, blockLabel, createBlock } from './builderUtils';

// const iconBtn =
//   'grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-30';

// const Icon = ({ d }) => (
//   <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
//     <path d={d} />
//   </svg>
// );

// export function BlockEditor({ blocks, onChange }) {
//   const update = (id, data) => onChange(blocks.map((b) => (b.id === id ? { ...b, data } : b)));
//   const remove = (id) => onChange(blocks.filter((b) => b.id !== id));
//   const add = (type) => onChange([...blocks, createBlock(type)]);

//   const move = (index, dir) => {
//     const to = index + dir;
//     if (to < 0 || to >= blocks.length) return;
//     const next = [...blocks];
//     [next[index], next[to]] = [next[to], next[index]];
//     onChange(next);
//   };

//   return (
//     <div className="grid gap-4">
//       {blocks.length === 0 ? (
//         <p className="rounded-3xl bg-muted px-6 py-12 text-center text-sm text-muted-foreground">
//           No content yet. Add your first block below.
//         </p>
//       ) : null}

//       {blocks.map((block, i) => (
//         <div key={block.id} className="rounded-3xl bg-muted p-5 sm:p-6">
//           <div className="mb-4 flex items-center justify-between gap-3">
//             <p className="text-sm font-medium text-foreground">
//               <span className="mr-2 text-muted-foreground">{i + 1}</span>
//               {blockLabel(block.type)}
//             </p>
//             <div className="flex items-center">
//               <button type="button" onClick={() => move(i, -1)} disabled={i === 0} aria-label={`Move block ${i + 1} up`} className={iconBtn}>
//                 <Icon d="m18 15-6-6-6 6" />
//               </button>
//               <button type="button" onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label={`Move block ${i + 1} down`} className={iconBtn}>
//                 <Icon d="m6 9 6 6 6-6" />
//               </button>
//               <button type="button" onClick={() => remove(block.id)} aria-label={`Delete block ${i + 1}`} className={`${iconBtn} hover:text-destructive`}>
//                 <Icon d="M3 6h18M8 6V4h8v2m-9 0 1 14h8l1-14" />
//               </button>
//             </div>
//           </div>

//           <BlockFields block={block} onChange={(data) => update(block.id, data)} />
//         </div>
//       ))}

//       <div className="rounded-3xl bg-accent/40 p-5">
//         <p className="mb-3 text-sm font-medium text-foreground">Add a block</p>
//         <div className="flex flex-wrap gap-2">
//           {BLOCK_TYPES.map((b) => (
//             <button
//               key={b.type}
//               type="button"
//               onClick={() => add(b.type)}
//               className="rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none"
//             >
//               {b.label}
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
