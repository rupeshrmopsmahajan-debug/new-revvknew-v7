// 'use client';

// import { useState } from 'react';
// import { controlClass } from './fields';

// const clean = (v) =>
//   v
//     .toLowerCase()
//     .trim()
//     .replace(/[^\w\s-]/g, '')
//     .replace(/\s+/g, '-');

// export function TagInput({ value, onChange, placeholder = 'Type a tag and press Enter' }) {
//   const [draft, setDraft] = useState('');

//   const add = (raw) => {
//     const tag = clean(raw);
//     if (tag && !value.includes(tag)) onChange([...value, tag]);
//     setDraft('');
//   };

//   const onKeyDown = (e) => {
//     if (e.key === 'Enter' || e.key === ',') {
//       e.preventDefault();
//       add(draft);
//     } else if (e.key === 'Backspace' && !draft && value.length) {
//       onChange(value.slice(0, -1));
//     }
//   };

//   return (
//     <div className="grid gap-3">
//       <input
//         value={draft}
//         onChange={(e) => setDraft(e.target.value)}
//         onKeyDown={onKeyDown}
//         onBlur={() => draft && add(draft)}
//         placeholder={placeholder}
//         aria-label="Add a tag"
//         className={controlClass}
//       />
//       {value.length ? (
//         <ul className="flex flex-wrap gap-2">
//           {value.map((tag) => (
//             <li key={tag} className="flex items-center gap-1 rounded-full bg-background py-1 pr-1 pl-3 text-sm text-foreground">
//               {tag}
//               <button
//                 type="button"
//                 onClick={() => onChange(value.filter((t) => t !== tag))}
//                 aria-label={`Remove ${tag}`}
//                 className="grid size-6 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
//               >
//                 <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
//                   <path d="M6 6l12 12M18 6 6 18" />
//                 </svg>
//               </button>
//             </li>
//           ))}
//         </ul>
//       ) : null}
//     </div>
//   );
// }
'use client';

import { useState } from 'react';
import { IconX } from '@tabler/icons-react';
import { controlClass } from './fields';

const clean = (v) =>
  v
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-');

export function TagInput({ value, onChange, placeholder = 'Type a tag and press Enter' }) {
  const [draft, setDraft] = useState('');

  const add = (raw) => {
    const tag = clean(raw);
    if (tag && !value.includes(tag)) onChange([...value, tag]);
    setDraft('');
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add(draft);
    } else if (e.key === 'Backspace' && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <div className="grid gap-3">
      <input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={onKeyDown}
        onBlur={() => draft && add(draft)}
        placeholder={placeholder}
        aria-label="Add a tag"
        className={controlClass}
      />
      {value.length ? (
        <ul className="flex flex-wrap gap-2">
          {value.map((tag) => (
            <li
              key={tag}
              className="flex items-center gap-1 rounded-full bg-background py-1 pr-1 pl-3 text-sm text-foreground"
            >
              {tag}
              <button
                type="button"
                onClick={() => onChange(value.filter((t) => t !== tag))}
                aria-label={`Remove ${tag}`}
                className="grid size-6 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <IconX className="size-3" stroke={3} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
