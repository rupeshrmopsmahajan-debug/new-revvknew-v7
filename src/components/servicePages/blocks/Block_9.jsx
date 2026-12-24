// import { RevealImage } from '@/components/ui/RevealImage';
// import { cn } from '@/lib/cn';

// export function Block_9({ data = {} }) {
//   const { id, eyebrow, heading, lead, grid = {}, tiles = [] } = data;
//   const { rows = 5, cols = 5 } = grid;

//   // Fill every cell so empty tiles keep the grid shape
//   const logoAt = new Map(tiles.map((t) => [`${t.row}_${t.col}`, t.logo]));
//   const cells = Array.from({ length: rows * cols }, (_, i) => {
//     const row = Math.floor(i / cols);
//     const col = i % cols;
//     return { key: `${row}_${col}`, logo: logoAt.get(`${row}_${col}`) };
//   });

//   return (
//     <section id={id} className="section-padding overflow-hidden bg-background">
//       <div className="content-container">
//         <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
//           {/* Copy */}
//           <div className="mx-auto max-w-xl text-center md:mx-0 md:text-start">
//             <div className="section-head mx-auto mb-0 sm:mb-0 md:mx-0">
//               {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
//               {heading && (
//                 <h2 className="section-title rise" style={{ '--d': '100ms' }}>
//                   {heading}
//                 </h2>
//               )}
//               {lead && (
//                 <p className="section-lead rise" style={{ '--d': '200ms' }}>
//                   {lead}
//                 </p>
//               )}
//             </div>
//           </div>

//           {/* Tiles */}
//           {cells.length > 0 && (
//             <div className="flex justify-center md:justify-end">
//               <div
//                 className="grid aspect-square w-full max-w-xs gap-2 mask-[radial-gradient(ellipse_at_center,black,black,transparent)] sm:max-w-sm sm:gap-3"
//                 style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
//               >
//                 {cells.map(({ key, logo }) => (
//                   <div
//                     key={key}
//                     className={cn(
//                       'flex aspect-square items-center justify-center rounded-md',
//                       logo ? 'bg-muted' : 'bg-muted/40',
//                     )}
//                   >
//                     {logo?.src && (
//                       <RevealImage
//                         effect="fade"
//                         src={logo.src}
//                         alt={logo.alt ?? ''}
//                         width={40}
//                         height={40}
//                         unoptimized={logo.src.endsWith('.svg')}
//                         className={cn(
//                           'pointer-events-none size-1/2 object-contain select-none',
//                           logo.invertInDark && 'dark:invert',
//                         )}
//                       />
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }
import { IconTileGrid } from './IconTileGrid';

export function Block_9({ data = {} }) {
  const { id, eyebrow, heading, lead, grid = {}, tiles = [] } = data;

  return (
    <section id={id} className="section-padding overflow-hidden bg-background">
      <div className="content-container">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Copy */}
          <div className="mx-auto max-w-xl text-center md:mx-0 md:text-start">
            <div className="section-head mx-auto mb-0 sm:mb-0 md:mx-0">
              {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
              {heading && (
                <h2 className="section-title rise" style={{ '--d': '100ms' }}>
                  {heading}
                </h2>
              )}
              {lead && (
                <p className="section-lead rise" style={{ '--d': '200ms' }}>
                  {lead}
                </p>
              )}
            </div>
          </div>

          {/* Tiles */}
          <div className="flex justify-center md:justify-end">
            <IconTileGrid
              rows={grid.rows}
              cols={grid.cols}
              offset={8}
              tiles={tiles}
              tileClassName="bg-muted"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
