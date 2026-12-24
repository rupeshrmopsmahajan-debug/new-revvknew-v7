// 'use client';

// import { IconChevronDown, IconMenu3, IconX } from '@tabler/icons-react';
// import gsap from 'gsap';
// import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
// import { usePathname } from 'next/navigation';

// import { Link } from '@/features/i18n/navigation';

// const NO_INDEX = null;
// const CLOSE_DELAY = 80;
// const DURATION = 0.35;
// const DISTANCE = 100;
// const EASE = 'power2.inOut';

// const FADE_DELAY = 0.06;
// const FADE_DURATION = 0.18;
// const REDUCED_FADE = 0.16;

// const TRIGGER_CLASS =
//   'relative block cursor-pointer rounded-lg px-3 py-2 text-sm font-medium outline-none transition-[color,background-color] duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none';

// const FOCUSABLE_SELECTOR = [
//   'a[href]',
//   'button:not([disabled])',
//   'input:not([disabled])',
//   'select:not([disabled])',
//   'textarea:not([disabled])',
//   '[tabindex]:not([tabindex="-1"])',
// ].join(',');

// const hasContent = (item) => Boolean(item?.content);
// const getPaneHeight = (el) => el?.offsetHeight || el?.scrollHeight || 0;
// const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// const isVisible = (el) => {
//   if (el.hidden || el.closest('[inert]')) return false;
//   const { visibility } = window.getComputedStyle(el);
//   return visibility !== 'hidden' && visibility !== 'collapse' && el.getClientRects().length > 0;
// };

// const getFocusableElements = (container) =>
//   Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isVisible);

// function useFocusTrap({ active, containerRef, initialFocusRef, onEscape }) {
//   const onEscapeRef = useRef(onEscape);

//   useEffect(() => {
//     onEscapeRef.current = onEscape;
//   });

//   useEffect(() => {
//     const container = containerRef.current;
//     if (!active || !container) return;

//     const previouslyFocused =
//       document.activeElement instanceof HTMLElement ? document.activeElement : null;
//     const frame = requestAnimationFrame(() => initialFocusRef.current?.focus());

//     const onKeyDown = (event) => {
//       if (event.key === 'Escape') {
//         event.preventDefault();
//         onEscapeRef.current();
//         return;
//       }
//       if (event.key !== 'Tab') return;

//       const focusable = getFocusableElements(container);
//       if (!focusable.length) {
//         event.preventDefault();
//         return;
//       }

//       const first = focusable[0];
//       const last = focusable[focusable.length - 1];
//       const current = document.activeElement;
//       const edge = event.shiftKey ? first : last;

//       if (current === edge || !container.contains(current)) {
//         event.preventDefault();
//         (event.shiftKey ? last : first).focus();
//       }
//     };

//     document.addEventListener('keydown', onKeyDown);

//     return () => {
//       cancelAnimationFrame(frame);
//       document.removeEventListener('keydown', onKeyDown);
//       if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
//     };
//   }, [active, containerRef, initialFocusRef]);
// }

// function useHideOverPinnedHero(headerRef) {
//   useEffect(() => {
//     const header = headerRef.current;
//     if (!header) return;

//     let hero = null;
//     let raf = 0;
//     let hidden = false;

//     const update = () => {
//       raf = 0;
//       if (!hero?.isConnected) hero = document.querySelector('.hero-pinned');

//       let next = false;
//       if (hero) {
//         const { top, bottom } = hero.getBoundingClientRect();
//         next = top < 0 && bottom > window.innerHeight;
//       }

//       if (next === hidden) return;
//       hidden = next;
//       header.dataset.hidden = String(next);
//     };

//     const onScroll = () => {
//       if (!raf) raf = requestAnimationFrame(update);
//     };

//     update();
//     window.addEventListener('scroll', onScroll, { passive: true });
//     window.addEventListener('resize', onScroll, { passive: true });

//     return () => {
//       window.removeEventListener('scroll', onScroll);
//       window.removeEventListener('resize', onScroll);
//       if (raf) cancelAnimationFrame(raf);
//     };
//   }, [headerRef]);
// }

// function DesktopMenu({ items, label, onOpenChange }) {
//   const panelId = useId();

//   const [isOpen, setIsOpen] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(NO_INDEX);
//   const [nextIndex, setNextIndex] = useState(NO_INDEX);
//   const [highlightedIndex, setHighlightedIndex] = useState(NO_INDEX);
//   useEffect(() => {
//     onOpenChange(isOpen);
//   }, [isOpen, onOpenChange]);
//   const menuPanelRef = useRef(null);
//   const viewportRef = useRef(null);
//   const currentPaneRef = useRef(null);
//   const nextPaneRef = useRef(null);
//   const triggerRefs = useRef([]);
//   const closeTimerRef = useRef(null);
//   const isAnimatingRef = useRef(false);
//   const queuedIndexRef = useRef(NO_INDEX);
//   const hasOpenedOnceRef = useRef(false);
//   const visualIndexRef = useRef(NO_INDEX);
//   const directionRef = useRef(1);
//   const pointerInsideRef = useRef(false);
//   const isClosingRef = useRef(false);
//   const clearCloseTimer = () => {
//     clearTimeout(closeTimerRef.current);
//     closeTimerRef.current = null;
//   };

//   const killTweens = () => {
//     gsap.killTweensOf(
//       [menuPanelRef, viewportRef, currentPaneRef, nextPaneRef]
//         .map((ref) => ref.current)
//         .filter(Boolean),
//     );
//   };

//   const resetMenuState = () => {
//     setIsOpen(false);
//     setCurrentIndex(NO_INDEX);
//     setNextIndex(NO_INDEX);
//     setHighlightedIndex(NO_INDEX);
//     isAnimatingRef.current = false;
//     queuedIndexRef.current = NO_INDEX;
//     hasOpenedOnceRef.current = false;
//     visualIndexRef.current = NO_INDEX;
//     directionRef.current = 1;
//     isClosingRef.current = false;
//   };

//   const cancelClose = () => {
//     clearCloseTimer();
//     if (!isClosingRef.current) return;
//     isClosingRef.current = false;

//     const panel = menuPanelRef.current;
//     if (!panel) return;
//     gsap.killTweensOf(panel); // stage 2: stop the closing animation
//     gsap.to(panel, { opacity: 1, height: 'auto', duration: DURATION, ease: EASE }); // reopen from where it is
//   };

//   const closeMenu = () => {
//     clearCloseTimer();
//     const panel = menuPanelRef.current;

//     if (!panel) {
//       resetMenuState();
//       return;
//     }

//     gsap.killTweensOf(panel);
//     isClosingRef.current = true;

//     if (prefersReducedMotion()) {
//       gsap.to(panel, {
//         opacity: 0,
//         duration: REDUCED_FADE,
//         ease: 'power2.out',
//         onComplete: resetMenuState,
//       });
//       return;
//     }

//     gsap.to(panel, {
//       opacity: 0,
//       height: 0,
//       duration: DURATION,
//       ease: EASE,
//       onComplete: resetMenuState,
//     });
//   };
//   const scheduleClose = () => {
//     clearCloseTimer();
//     closeTimerRef.current = setTimeout(closeMenu, CLOSE_DELAY);
//   };

//   const openMenuAt = (index) => {
//     // restoreMenuPanel();
//     setIsOpen(true);
//     setCurrentIndex(index);
//     setNextIndex(NO_INDEX);
//     setHighlightedIndex(index);

//     queuedIndexRef.current = NO_INDEX;
//     isAnimatingRef.current = false;
//     hasOpenedOnceRef.current = false;
//     visualIndexRef.current = index;
//     directionRef.current = 1;
//   };

//   const requestSwitch = (index) => {
//     cancelClose();
//     setHighlightedIndex(index);

//     if (!isOpen || currentIndex === NO_INDEX) {
//       openMenuAt(index);
//       return;
//     }

//     if ((index === currentIndex && nextIndex === NO_INDEX) || index === nextIndex) {
//       visualIndexRef.current = index;
//       return;
//     }

//     const baseIndex = queuedIndexRef.current ?? nextIndex ?? visualIndexRef.current ?? currentIndex;

//     visualIndexRef.current = index;
//     directionRef.current = index > baseIndex ? 1 : -1;

//     if (isAnimatingRef.current) {
//       queuedIndexRef.current = index;
//       return;
//     }

//     setNextIndex(index);
//   };

//   const onItemEnter = (index) => {
//     if (hasContent(items[index])) {
//       requestSwitch(index);
//       return;
//     }

//     clearCloseTimer();
//     setHighlightedIndex(NO_INDEX);
//     if (isOpen) closeMenu();
//   };

//   // const onWrapperMouseEnter = () => {
//   //   pointerInsideRef.current = true;
//   //   clearCloseTimer();
//   // };
//   const onWrapperMouseEnter = () => {
//     pointerInsideRef.current = true;
//     cancelClose(); // was clearCloseTimer()
//   };

//   const onWrapperMouseLeave = () => {
//     pointerInsideRef.current = false;
//     scheduleClose();
//   };

//   const onWrapperKeyDown = (event) => {
//     if (event.key !== 'Escape' || !isOpen) return;

//     const trigger = currentIndex !== NO_INDEX ? triggerRefs.current[currentIndex] : null;
//     closeMenu();
//     trigger?.focus();
//   };

//   const onWrapperBlur = (event) => {
//     if (!isOpen || pointerInsideRef.current) return;

//     const next = event.relatedTarget;
//     if (!next || !event.currentTarget.contains(next)) scheduleClose();
//   };
//   const onWrapperClick = (event) => {
//     if (event.target instanceof Element && event.target.closest('a')) closeMenu();
//   };
//   useLayoutEffect(() => {
//     const panel = menuPanelRef.current;
//     const viewport = viewportRef.current;
//     const pane = currentPaneRef.current;

//     if (!isOpen || currentIndex === NO_INDEX || !panel || !viewport || !pane) return;

//     gsap.killTweensOf([panel, viewport]);
//     const height = getPaneHeight(pane);

//     if (hasOpenedOnceRef.current) {
//       gsap.set(viewport, { height });
//       return;
//     }

//     const markOpened = () => {
//       hasOpenedOnceRef.current = true;
//     };

//     if (prefersReducedMotion()) {
//       gsap.set(panel, { height: 'auto', opacity: 0 });
//       gsap.set(viewport, { height, opacity: 1 });
//       gsap.to(panel, {
//         opacity: 1,
//         duration: REDUCED_FADE,
//         ease: 'power2.out',
//         onComplete: markOpened,
//       });
//       return;
//     }

//     gsap.set(panel, { height: 0, opacity: 1 });
//     gsap.set(viewport, { height, opacity: 0 });

//     gsap
//       .timeline({
//         onComplete: () => {
//           markOpened();
//           gsap.set(viewport, { height, opacity: 1 });
//         },
//       })
//       .to(panel, { height: 'auto', duration: DURATION, ease: EASE }, 0)
//       .to(viewport, { opacity: 1, duration: FADE_DURATION, ease: 'power2.out' }, FADE_DELAY);
//   }, [currentIndex, isOpen]);

//   // Directional switch between two panes.
//   useLayoutEffect(() => {
//     if (nextIndex === NO_INDEX) return;

//     const current = currentPaneRef.current;
//     const next = nextPaneRef.current;
//     const viewport = viewportRef.current;
//     if (!current || !next || !viewport) return;

//     const targetIndex = nextIndex;
//     const direction = directionRef.current;

//     const finish = () => {
//       setCurrentIndex(targetIndex);
//       setNextIndex(NO_INDEX);
//       isAnimatingRef.current = false;
//       visualIndexRef.current = targetIndex;

//       const queued = queuedIndexRef.current;
//       queuedIndexRef.current = NO_INDEX;

//       if (
//         !closeTimerRef.current &&
//         !isClosingRef.current &&
//         queued !== NO_INDEX &&
//         queued !== targetIndex &&
//         hasContent(items[queued])
//       ) {
//         requestSwitch(queued);
//       }
//     };

//     if (prefersReducedMotion()) {
//       finish();
//       return;
//     }

//     isAnimatingRef.current = true;
//     gsap.killTweensOf([current, next, viewport]);

//     const currentHeight = getPaneHeight(current);
//     const nextHeight = getPaneHeight(next);

//     gsap.set(current, {
//       position: 'absolute',
//       inset: 0,
//       x: 0,
//       opacity: 1,
//       zIndex: 1,
//       pointerEvents: 'none',
//     });
//     gsap.set(next, {
//       position: 'absolute',
//       inset: 0,
//       x: direction > 0 ? DISTANCE : -DISTANCE,
//       opacity: 0,
//       zIndex: 2,
//       pointerEvents: 'none',
//     });
//     gsap.set(viewport, { height: currentHeight });

//     gsap
//       .timeline({ onComplete: finish })
//       .to(viewport, { height: nextHeight, duration: DURATION, ease: EASE }, 0)
//       .to(
//         current,
//         { x: direction > 0 ? -DISTANCE : DISTANCE, opacity: 0, duration: DURATION, ease: EASE },
//         0,
//       )
//       .to(next, { x: 0, opacity: 1, duration: DURATION, ease: EASE }, 0);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [nextIndex, items]);

//   // Layout-effect cleanup runs while the refs are still attached.
//   useLayoutEffect(
//     () => () => {
//       clearTimeout(closeTimerRef.current);
//       killTweens();
//     },

//     [],
//   );

//   const expandedIndex = nextIndex ?? currentIndex;

//   return (
//     <div
//       className="pointer-events-none absolute inset-0 z-50 hidden @lg:block"
//       onMouseEnter={onWrapperMouseEnter}
//       onMouseLeave={onWrapperMouseLeave}
//       onKeyDown={onWrapperKeyDown}
//       onBlur={onWrapperBlur}
//       onClick={onWrapperClick}
//     >
//       <nav aria-label={label} className="flex h-full items-center justify-center">
//         {/* <ul className="pointer-events-auto flex items-center gap-1 @3xl:gap-2"> */}
//         <ul className="pointer-events-auto flex h-full items-center gap-1 @3xl:gap-2">
//           {items.map((item, index) => {
//             const className = `${TRIGGER_CLASS} ${
//               highlightedIndex === index
//                 ? 'bg-primary-soft text-foreground'
//                 : 'text-muted-foreground hover:bg-primary-soft hover:text-foreground'
//             }`;

//             return (
//               // <li key={item.label}>
//               <li key={item.label} className="flex h-full items-center">
//                 {hasContent(item) ? (
//                   <button
//                     ref={(el) => {
//                       triggerRefs.current[index] = el;
//                     }}
//                     type="button"
//                     aria-expanded={isOpen && expandedIndex === index}
//                     aria-controls={isOpen ? panelId : undefined}
//                     onMouseEnter={() => onItemEnter(index)}
//                     onClick={() => requestSwitch(index)}
//                     className={className}
//                   >
//                     {item.label}
//                   </button>
//                 ) : (
//                   <Link
//                     href={item.href}
//                     onMouseEnter={() => onItemEnter(index)}
//                     className={className}
//                   >
//                     {item.label}
//                   </Link>
//                 )}
//               </li>
//             );
//           })}
//         </ul>
//       </nav>

//       {isOpen && currentIndex !== NO_INDEX && (
//         <div className="pointer-events-auto absolute inset-x-3 top-full pt-2 @3xl:inset-x-0">
//           <div className="overflow-hidden rounded-xl shadow-2xl">
//             <div
//               ref={menuPanelRef}
//               id={panelId}
//               role="region"
//               aria-label={items[currentIndex].label}
//               className="w-full overflow-hidden"
//             >
//               <div className="w-full transform-gpu overflow-hidden rounded-xl bg-popover p-5 text-popover-foreground ring-1 ring-border/60 backdrop-blur-md @3xl:p-8">
//                 <div ref={viewportRef} className="relative">
//                   <div
//                     key={`current-${currentIndex}`}
//                     ref={currentPaneRef}
//                     className="relative w-full"
//                   >
//                     {items[currentIndex].content}
//                   </div>

//                   {nextIndex !== NO_INDEX && (
//                     <div
//                       key={`next-${nextIndex}`}
//                       ref={nextPaneRef}
//                       className="absolute top-0 left-0 w-full"
//                     >
//                       {items[nextIndex].content}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// function MobileMenu({ items, actions, labels }) {
//   const panelId = useId();
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeIndex, setActiveIndex] = useState(null);

//   const containerRef = useRef(null);
//   const toggleRef = useRef(null);

//   const close = () => {
//     setIsOpen(false);
//     setActiveIndex(null);
//   };

//   useFocusTrap({ active: isOpen, containerRef, initialFocusRef: toggleRef, onEscape: close });

//   // While open: lock page scroll and close if the viewport grows to desktop size.
//   useEffect(() => {
//     if (!isOpen) return;

//     const html = document.documentElement;
//     const previousOverflow = html.style.overflow;
//     html.style.overflow = 'hidden';

//     const media = window.matchMedia('(min-width: 32rem)');
//     const onChange = (event) => {
//       if (event.matches) {
//         setIsOpen(false);
//         setActiveIndex(null);
//       }
//     };
//     media.addEventListener('change', onChange);

//     return () => {
//       html.style.overflow = previousOverflow;
//       media.removeEventListener('change', onChange);
//     };
//   }, [isOpen]);

//   return (
//     <div ref={containerRef} className="flex items-center @lg:hidden">
//       <button
//         ref={toggleRef}
//         type="button"
//         onClick={() => (isOpen ? close() : setIsOpen(true))}
//         className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors duration-200 outline-none hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
//         aria-expanded={isOpen}
//         aria-controls={panelId}
//         aria-label={isOpen ? labels.close : labels.open}
//       >
//         {isOpen ? <IconX className="h-5 w-5" /> : <IconMenu3 className="h-6 w-6" />}
//       </button>

//       <div
//         id={panelId}
//         inert={!isOpen}
//         data-lenis-prevent
//         className={`absolute inset-x-0 top-full z-50 flex h-[calc(100svh-var(--header-h))] flex-col overflow-y-auto overscroll-contain bg-background text-foreground transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none ${
//           isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
//         }`}
//       >
//         <nav aria-label={labels.mobile} className="flex flex-col px-4 py-2">
//           {items.map((item, index) => {
//             const expanded = activeIndex === index;

//             if (!hasContent(item)) {
//               return (
//                 <Link
//                   key={item.label}
//                   href={item.href}
//                   onClick={close}
//                   className="rounded-lg px-3 py-4 text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-200 outline-none hover:bg-primary-soft hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
//                 >
//                   {item.label}
//                 </Link>
//               );
//             }

//             return (
//               <section key={item.label}>
//                 <button
//                   type="button"
//                   onClick={() => setActiveIndex(expanded ? null : index)}
//                   aria-expanded={expanded}
//                   className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-4 text-left transition-colors duration-200 outline-none hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
//                 >
//                   <span className="text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase">
//                     {item.label}
//                   </span>
//                   <IconChevronDown
//                     className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ease-in-out motion-reduce:rotate-0 motion-reduce:transition-none ${
//                       expanded ? 'rotate-180' : ''
//                     }`}
//                   />
//                 </button>

//                 <div
//                   inert={!expanded}
//                   className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
//                     expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
//                   }`}
//                 >
//                   <div className="min-h-0 overflow-hidden">
//                     {/* <div
//                       className="px-3 pb-5"
//                       onClick={(event) => {
//                         if (event.target instanceof Element && event.target.closest('a')) close();
//                       }}
//                     >
//                       {item.content}
//                     </div> */}
//                     <div
//                       className="mt-auto flex flex-wrap items-center gap-3 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
//                       onClick={(event) => {
//                         if (event.target instanceof Element && event.target.closest('a')) close();
//                       }}
//                     >
//                       {actions}
//                     </div>
//                   </div>
//                 </div>
//               </section>
//             );
//           })}
//         </nav>

//         <div className="mt-auto flex flex-wrap items-center gap-3 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
//           {actions}
//         </div>
//       </div>
//     </div>
//   );
// }

// export function HeaderMenu({ items, logo, actions, labels }) {
//   const headerRef = useRef(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const pathname = usePathname();
//   useHideOverPinnedHero(headerRef);

//   return (
//     <div className="@container w-full">
//       <div aria-hidden="true" className="h-(--header-h) @3xl:h-(--header-h-lg)" />
//       <div
//         aria-hidden="true"
//         className={`pointer-events-none fixed inset-0 z-40 hidden bg-background/30 backdrop-blur-sm transition-opacity duration-300 ease-out motion-reduce:transition-none @lg:block ${
//           menuOpen ? 'opacity-100' : 'opacity-0'
//         }`}
//       />
//       <header
//         ref={headerRef}
//         className="@container fixed inset-x-0 top-0 z-50 w-full bg-background/90 text-foreground backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform data-[hidden=true]:not-focus-within:-translate-y-full motion-reduce:transition-none"
//       >
//         <div className="relative mx-auto flex h-(--header-h) w-full max-w-7xl items-center justify-between gap-4 px-4 @3xl:h-(--header-h-lg) @3xl:px-6">
//           {logo}

//           <DesktopMenu items={items} label={labels.main} onOpenChange={setMenuOpen} />

//           <div className="flex items-center gap-2">
//             <div className="hidden items-center gap-2 @3xl:flex">{actions}</div>
//             {/* <MobileMenu items={items} actions={actions} labels={labels} /> */}
//             <MobileMenu key={pathname} items={items} actions={actions} labels={labels} />
//           </div>
//         </div>
//       </header>
//     </div>
//   );
// }
'use client';

import { IconChevronDown, IconMenu3, IconX } from '@tabler/icons-react';
import gsap from 'gsap';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';

import { Link } from '@/features/i18n/navigation';
import { MenuToggle } from './MenuToogle';

const NO_INDEX = null;
const CLOSE_DELAY = 80;
const DURATION = 0.35;
const DISTANCE = 100;
const EASE = 'power2.inOut';

const FADE_DELAY = 0.06;
const FADE_DURATION = 0.18;
const REDUCED_FADE = 0.16;

const TRIGGER_CLASS =
  'relative block cursor-pointer rounded-lg px-3 py-2 text-sm font-medium outline-none transition-[color,background-color] duration-200 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

const hasContent = (item) => Boolean(item?.content);
const getPaneHeight = (el) => el?.offsetHeight || el?.scrollHeight || 0;
const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isLinkClick = (event) => event.target instanceof Element && !!event.target.closest('a');

const isVisible = (el) => {
  if (el.hidden || el.closest('[inert]')) return false;
  const { visibility } = window.getComputedStyle(el);
  return visibility !== 'hidden' && visibility !== 'collapse' && el.getClientRects().length > 0;
};

const getFocusableElements = (container) =>
  Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(isVisible);

function useFocusTrap({ active, containerRef, initialFocusRef, onEscape }) {
  const onEscapeRef = useRef(onEscape);

  useEffect(() => {
    onEscapeRef.current = onEscape;
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!active || !container) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const frame = requestAnimationFrame(() => initialFocusRef.current?.focus());

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscapeRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusable = getFocusableElements(container);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const current = document.activeElement;
      const edge = event.shiftKey ? first : last;

      if (current === edge || !container.contains(current)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('keydown', onKeyDown);
      if (previouslyFocused && document.contains(previouslyFocused)) previouslyFocused.focus();
    };
  }, [active, containerRef, initialFocusRef]);
}

function useHideOverPinnedHero(headerRef) {
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let hero = null;
    let raf = 0;
    let hidden = false;

    const update = () => {
      raf = 0;
      if (!hero?.isConnected) hero = document.querySelector('.hero-pinned');

      let next = false;
      if (hero) {
        const { top, bottom } = hero.getBoundingClientRect();
        next = top < 0 && bottom > window.innerHeight;
      }

      if (next === hidden) return;
      hidden = next;
      header.dataset.hidden = String(next);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [headerRef]);
}

function DesktopMenu({ items, label, onOpenChange }) {
  const panelId = useId();

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(NO_INDEX);
  const [nextIndex, setNextIndex] = useState(NO_INDEX);
  const [highlightedIndex, setHighlightedIndex] = useState(NO_INDEX);

  const menuPanelRef = useRef(null);
  const viewportRef = useRef(null);
  const currentPaneRef = useRef(null);
  const nextPaneRef = useRef(null);
  const triggerRefs = useRef([]);
  const closeTimerRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const queuedIndexRef = useRef(NO_INDEX);
  const hasOpenedOnceRef = useRef(false);
  const visualIndexRef = useRef(NO_INDEX);
  const directionRef = useRef(1);
  const pointerInsideRef = useRef(false);
  const isClosingRef = useRef(false);

  useEffect(() => {
    onOpenChange(isOpen);
  }, [isOpen, onOpenChange]);

  const clearCloseTimer = () => {
    clearTimeout(closeTimerRef.current);
    closeTimerRef.current = null;
  };

  const resetMenuState = () => {
    setIsOpen(false);
    setCurrentIndex(NO_INDEX);
    setNextIndex(NO_INDEX);
    setHighlightedIndex(NO_INDEX);
    isAnimatingRef.current = false;
    queuedIndexRef.current = NO_INDEX;
    hasOpenedOnceRef.current = false;
    visualIndexRef.current = NO_INDEX;
    directionRef.current = 1;
    isClosingRef.current = false;
  };

  const cancelClose = () => {
    clearCloseTimer();
    if (!isClosingRef.current) return;
    isClosingRef.current = false;

    const panel = menuPanelRef.current;
    if (!panel) return;

    // Stop the closing tween and reopen from the current position.
    gsap.killTweensOf(panel);
    gsap.to(panel, { opacity: 1, height: 'auto', duration: DURATION, ease: EASE });
  };

  const closeMenu = () => {
    clearCloseTimer();
    const panel = menuPanelRef.current;

    if (!panel) {
      resetMenuState();
      return;
    }

    gsap.killTweensOf(panel);
    isClosingRef.current = true;

    const reduced = prefersReducedMotion();

    gsap.to(panel, {
      opacity: 0,
      ...(!reduced && { height: 0 }),
      duration: reduced ? REDUCED_FADE : DURATION,
      ease: reduced ? 'power2.out' : EASE,
      onComplete: resetMenuState,
    });
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(closeMenu, CLOSE_DELAY);
  };

  const openMenuAt = (index) => {
    setIsOpen(true);
    setCurrentIndex(index);
    setNextIndex(NO_INDEX);
    setHighlightedIndex(index);

    queuedIndexRef.current = NO_INDEX;
    isAnimatingRef.current = false;
    hasOpenedOnceRef.current = false;
    visualIndexRef.current = index;
    directionRef.current = 1;
  };

  const requestSwitch = (index) => {
    cancelClose();
    setHighlightedIndex(index);

    if (!isOpen || currentIndex === NO_INDEX) {
      openMenuAt(index);
      return;
    }

    if ((index === currentIndex && nextIndex === NO_INDEX) || index === nextIndex) {
      visualIndexRef.current = index;
      return;
    }

    const baseIndex = queuedIndexRef.current ?? nextIndex ?? visualIndexRef.current ?? currentIndex;

    visualIndexRef.current = index;
    directionRef.current = index > baseIndex ? 1 : -1;

    if (isAnimatingRef.current) {
      queuedIndexRef.current = index;
      return;
    }

    setNextIndex(index);
  };

  const onItemEnter = (index) => {
    if (hasContent(items[index])) {
      requestSwitch(index);
      return;
    }

    clearCloseTimer();
    setHighlightedIndex(NO_INDEX);
    if (isOpen) closeMenu();
  };

  const onWrapperMouseEnter = () => {
    pointerInsideRef.current = true;
    cancelClose();
  };

  const onWrapperMouseLeave = () => {
    pointerInsideRef.current = false;
    scheduleClose();
  };

  // Close as soon as any link in the nav or panel is clicked.
  const onWrapperClick = (event) => {
    if (isLinkClick(event)) closeMenu();
  };

  const onWrapperKeyDown = (event) => {
    if (event.key !== 'Escape' || !isOpen) return;

    const trigger = currentIndex !== NO_INDEX ? triggerRefs.current[currentIndex] : null;
    closeMenu();
    trigger?.focus();
  };

  const onWrapperBlur = (event) => {
    if (!isOpen || pointerInsideRef.current) return;

    const next = event.relatedTarget;
    if (!next || !event.currentTarget.contains(next)) scheduleClose();
  };

  // Opening animation, and height sync after a pane switch.
  useLayoutEffect(() => {
    const panel = menuPanelRef.current;
    const viewport = viewportRef.current;
    const pane = currentPaneRef.current;

    if (!isOpen || currentIndex === NO_INDEX || !panel || !viewport || !pane) return;

    gsap.killTweensOf([panel, viewport]);
    const height = getPaneHeight(pane);

    if (hasOpenedOnceRef.current) {
      gsap.set(viewport, { height });
      return;
    }

    const markOpened = () => {
      hasOpenedOnceRef.current = true;
    };

    if (prefersReducedMotion()) {
      gsap.set(panel, { height: 'auto', opacity: 0 });
      gsap.set(viewport, { height, opacity: 1 });
      gsap.to(panel, {
        opacity: 1,
        duration: REDUCED_FADE,
        ease: 'power2.out',
        onComplete: markOpened,
      });
      return;
    }

    gsap.set(panel, { height: 0, opacity: 1 });
    gsap.set(viewport, { height, opacity: 0 });

    gsap
      .timeline({
        onComplete: () => {
          markOpened();
          gsap.set(viewport, { height, opacity: 1 });
        },
      })
      .to(panel, { height: 'auto', duration: DURATION, ease: EASE }, 0)
      .to(viewport, { opacity: 1, duration: FADE_DURATION, ease: 'power2.out' }, FADE_DELAY);
  }, [currentIndex, isOpen]);

  // Directional switch between two panes.
  useLayoutEffect(() => {
    if (nextIndex === NO_INDEX) return;

    const current = currentPaneRef.current;
    const next = nextPaneRef.current;
    const viewport = viewportRef.current;
    if (!current || !next || !viewport) return;

    const targetIndex = nextIndex;
    const direction = directionRef.current;

    const finish = () => {
      setCurrentIndex(targetIndex);
      setNextIndex(NO_INDEX);
      isAnimatingRef.current = false;
      visualIndexRef.current = targetIndex;

      const queued = queuedIndexRef.current;
      queuedIndexRef.current = NO_INDEX;

      if (
        !closeTimerRef.current &&
        !isClosingRef.current &&
        queued !== NO_INDEX &&
        queued !== targetIndex &&
        hasContent(items[queued])
      ) {
        requestSwitch(queued);
      }
    };

    if (prefersReducedMotion()) {
      finish();
      return;
    }

    isAnimatingRef.current = true;
    gsap.killTweensOf([current, next, viewport]);

    const currentHeight = getPaneHeight(current);
    const nextHeight = getPaneHeight(next);
    const shared = { position: 'absolute', inset: 0, pointerEvents: 'none' };

    gsap.set(current, { ...shared, x: 0, opacity: 1, zIndex: 1 });
    gsap.set(next, { ...shared, x: direction * DISTANCE, opacity: 0, zIndex: 2 });
    gsap.set(viewport, { height: currentHeight });

    gsap
      .timeline({ onComplete: finish, defaults: { duration: DURATION, ease: EASE } })
      .to(viewport, { height: nextHeight }, 0)
      .to(current, { x: -direction * DISTANCE, opacity: 0 }, 0)
      .to(next, { x: 0, opacity: 1 }, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nextIndex, items]);

  // Layout-effect cleanup runs while the refs are still attached.
  useLayoutEffect(
    () => () => {
      clearTimeout(closeTimerRef.current);
      gsap.killTweensOf(
        [menuPanelRef, viewportRef, currentPaneRef, nextPaneRef]
          .map((ref) => ref.current)
          .filter(Boolean),
      );
    },
    [],
  );

  const expandedIndex = nextIndex ?? currentIndex;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-50 hidden @lg:block"
      onMouseEnter={onWrapperMouseEnter}
      onMouseLeave={onWrapperMouseLeave}
      onClick={onWrapperClick}
      onKeyDown={onWrapperKeyDown}
      onBlur={onWrapperBlur}
    >
      <nav aria-label={label} className="flex h-full items-center justify-center">
        <ul className="pointer-events-auto flex h-full items-center gap-1 @3xl:gap-2">
          {items.map((item, index) => {
            const className = `${TRIGGER_CLASS} ${
              highlightedIndex === index
                ? 'bg-primary-soft text-foreground'
                : 'text-muted-foreground hover:bg-primary-soft hover:text-foreground'
            }`;

            return (
              <li key={item.label} className="flex h-full items-center">
                {hasContent(item) ? (
                  <button
                    ref={(el) => {
                      triggerRefs.current[index] = el;
                    }}
                    type="button"
                    aria-expanded={isOpen && expandedIndex === index}
                    aria-controls={isOpen ? panelId : undefined}
                    onMouseEnter={() => onItemEnter(index)}
                    onClick={() => requestSwitch(index)}
                    className={className}
                  >
                    {item.label}
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    onMouseEnter={() => onItemEnter(index)}
                    className={className}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {isOpen && currentIndex !== NO_INDEX && (
        <div className="pointer-events-auto absolute inset-x-3 top-full pt-2 @3xl:inset-x-0">
          <div className="overflow-hidden rounded-xl shadow-2xl">
            <div
              ref={menuPanelRef}
              id={panelId}
              role="region"
              aria-label={items[currentIndex].label}
              className="w-full overflow-hidden"
            >
              <div className="w-full transform-gpu overflow-hidden rounded-xl bg-popover p-5 text-popover-foreground ring-1 ring-border/60 backdrop-blur-md @3xl:p-8">
                <div ref={viewportRef} className="relative">
                  <div
                    key={`current-${currentIndex}`}
                    ref={currentPaneRef}
                    className="relative w-full"
                  >
                    {items[currentIndex].content}
                  </div>

                  {nextIndex !== NO_INDEX && (
                    <div
                      key={`next-${nextIndex}`}
                      ref={nextPaneRef}
                      className="absolute top-0 left-0 w-full"
                    >
                      {items[nextIndex].content}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileMenu({ items, actions, labels }) {
  const panelId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);

  const containerRef = useRef(null);
  const toggleRef = useRef(null);

  const close = () => {
    setIsOpen(false);
    setActiveIndex(null);
  };

  useFocusTrap({ active: isOpen, containerRef, initialFocusRef: toggleRef, onEscape: close });

  // While open: lock page scroll, and close on link click (including the logo),
  // browser back/forward, or when the viewport grows to desktop size.
  useEffect(() => {
    if (!isOpen) return;

    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = 'hidden';

    const header = containerRef.current?.closest('header');
    const media = window.matchMedia('(min-width: 32rem)');

    const dismiss = () => {
      setIsOpen(false);
      setActiveIndex(null);
    };
    const onClick = (event) => {
      if (isLinkClick(event)) dismiss();
    };
    const onMediaChange = (event) => {
      if (event.matches) dismiss();
    };

    header?.addEventListener('click', onClick);
    window.addEventListener('popstate', dismiss);
    media.addEventListener('change', onMediaChange);

    return () => {
      html.style.overflow = previousOverflow;
      header?.removeEventListener('click', onClick);
      window.removeEventListener('popstate', dismiss);
      media.removeEventListener('change', onMediaChange);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="flex items-center @lg:hidden">
      {/* <button
        ref={toggleRef}
        type="button"
        onClick={() => (isOpen ? close() : setIsOpen(true))}
        className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors duration-200 outline-none hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? labels.close : labels.open}
      >
        {isOpen ? <IconX className="h-5 w-5" /> : <IconMenu3 className="h-6 w-6" />}

 


      </button> */}
      <button
        ref={toggleRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors duration-200 outline-none hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? labels.close : labels.open}
      >
        <MenuToggle open={isOpen} strokeWidth={2} className="size-8" />
      </button>

      <div
        id={panelId}
        inert={!isOpen}
        data-lenis-prevent
        className={`absolute inset-x-0 top-full z-50 flex h-[calc(100svh-var(--header-h))] flex-col overflow-y-auto overscroll-contain bg-background text-foreground transition-[opacity,translate,visibility] duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
        }`}
      >
        <nav aria-label={labels.mobile} className="flex flex-col px-4 py-2">
          {items.map((item, index) => {
            const expanded = activeIndex === index;

            if (!hasContent(item)) {
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded-lg px-3 py-4 text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-200 outline-none hover:bg-primary-soft hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <section key={item.label}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(expanded ? null : index)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-4 text-left transition-colors duration-200 outline-none hover:bg-primary-soft focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  <span className="text-sm font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                    {item.label}
                  </span>
                  <IconChevronDown
                    className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ease-in-out motion-reduce:rotate-0 motion-reduce:transition-none ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <div
                  inert={!expanded}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                    expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="px-3 pb-5">{item.content}</div>
                  </div>
                </div>
              </section>
            );
          })}
        </nav>

        <div className="mt-auto flex flex-wrap items-center gap-3 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          {actions}
        </div>
      </div>
    </div>
  );
}

export function HeaderMenu({ items, logo, actions, labels }) {
  const headerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  useHideOverPinnedHero(headerRef);

  return (
    <div className="@container w-full">
      <div aria-hidden="true" className="h-(--header-h) @3xl:h-(--header-h-lg)" />
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-40 hidden bg-background/30 backdrop-blur-sm transition-opacity duration-300 ease-out motion-reduce:transition-none @lg:block ${
          menuOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <header
        ref={headerRef}
        className="@container fixed inset-x-0 top-0 z-50 w-full bg-background/90 text-foreground backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform data-[hidden=true]:not-focus-within:-translate-y-full motion-reduce:transition-none"
      >
        <div className="relative mx-auto flex h-(--header-h) w-full max-w-7xl items-center justify-between gap-4 px-4 @3xl:h-(--header-h-lg) @3xl:px-6">
          {logo}

          <DesktopMenu items={items} label={labels.main} onOpenChange={setMenuOpen} />

          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-2 @3xl:flex">{actions}</div>
            <MobileMenu items={items} actions={actions} labels={labels} />
          </div>
        </div>
      </header>
    </div>
  );
}
