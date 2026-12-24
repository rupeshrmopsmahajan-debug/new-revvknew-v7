// import { IconArrowRight } from '@tabler/icons-react';

// import { Button } from '@/components/ui/Button';
// import { RevealImage } from '@/components/ui/RevealImage';
// import { cn } from '@/lib/cn';

// export function Block_8({ data = {} }) {
//   const { id, badge, heading, lead, cta, grid = {}, tiles = [] } = data;
//   const { rows = 5, cols = 5 } = grid;

//   // Fill every cell so empty tiles keep the grid shape
//   const logoAt = new Map(tiles.map((t) => [`${t.row}_${t.col}`, t.logo]));
//   const cells = Array.from({ length: rows * cols }, (_, i) => {
//     const row = Math.floor(i / cols);
//     const col = i % cols;
//     return { key: `${row}_${col}`, logo: logoAt.get(`${row}_${col}`) };
//   });

//   return (
//     <section id={id} className="section-padding overflow-hidden bg-muted text-foreground">
//       <div className="content-container">
//         <div className="grid items-center gap-10 sm:grid-cols-2 sm:gap-12 lg:gap-16">
//           {/* Tiles (second on mobile, first from sm) */}
//           {cells.length > 0 && (
//             <div className="order-2 flex justify-center sm:order-1 sm:justify-end">
//               <div
//                 className="grid aspect-square w-full max-w-xs gap-2 mask-[radial-gradient(ellipse_at_center,black,black,transparent)] sm:max-w-sm sm:gap-3"
//                 style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
//               >
//                 {cells.map(({ key, logo }) => (
//                   <div
//                     key={key}
//                     className={cn(
//                       'flex aspect-square items-center justify-center rounded-md',
//                       logo ? 'bg-card' : 'bg-background/50',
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

//           {/* Copy */}
//           <div className="order-1 mx-auto flex max-w-lg flex-col items-center space-y-5 text-center sm:order-2 sm:mx-0 sm:items-start sm:text-start">
//             {badge && (
//               <span className="section-eyebrow rise rounded-full bg-accent px-3.5 py-1.5 text-accent-foreground">
//                 {badge}
//               </span>
//             )}
//             {heading && (
//               <h2 className="section-title rise" style={{ '--d': '100ms' }}>
//                 {heading}
//               </h2>
//             )}
//             {lead && (
//               <p className="section-lead rise" style={{ '--d': '200ms' }}>
//                 {lead}
//               </p>
//             )}
//             {cta?.label && (
//               <div className="rise pt-2" style={{ '--d': '300ms' }}>
//                 <Button
//                   href={cta.href}
//                   variant="default"
//                   size="lg"
//                   pill
//                   rightIcon={<IconArrowRight stroke={2} />}
//                   iconMotion="arrow"
//                 >
//                   {cta.label}
//                 </Button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
// import { IconArrowRight } from '@tabler/icons-react';

// import { Button } from '@/components/ui/Button';
import { IconTileGrid } from './IconTileGrid';

export function Block_8({ data = {} }) {
  const { id, badge, heading, lead, cta, grid = {}, tiles = [] } = data;

  return (
    <section id={id} className="section-padding overflow-hidden bg-muted text-foreground">
      <div className="content-container">
        <div className="grid items-center gap-10 sm:grid-cols-2 sm:gap-12 lg:gap-16">
          {/* Tiles (second on mobile, first from sm) */}
          <div className="order-2 flex justify-center sm:order-1 sm:justify-end">
            <IconTileGrid
              rows={grid.rows}
              cols={grid.cols}
              offset={0}
              tiles={tiles}
              tileClassName="bg-card"
              emptyClassName="bg-background/50"
            />
          </div>

          {/* Copy */}
          <div className="order-1 mx-auto flex max-w-lg flex-col items-center space-y-5 text-center sm:order-2 sm:mx-0 sm:items-start sm:text-start">
            {badge && (
              <span className="section-eyebrow rise rounded-full bg-accent px-3.5 py-1.5 text-accent-foreground">
                {badge}
              </span>
            )}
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
            {/* {cta?.label && (
              <div className="rise pt-2" style={{ '--d': '300ms' }}>
                <Button
                  href={cta.href}
                  variant="default"
                  size="lg"
                  pill
                  rightIcon={<IconArrowRight stroke={2} />}
                  iconMotion="arrow"
                >
                  {cta.label}
                </Button>
              </div>
            )} */}
          </div>
        </div>
      </div>
    </section>
  );
}
