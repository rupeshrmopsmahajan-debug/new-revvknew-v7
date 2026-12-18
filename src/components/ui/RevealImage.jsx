'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { observeOnce } from '@/lib/observeOnce';

const MOTION_OFF =
  'motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:[clip-path:none] motion-reduce:transition-none';

// Same effects as <Reveal>, keyed on data-shown
const EFFECTS = {
  aperture: `[clip-path:inset(28%_28%_28%_28%_round_0.75rem)] will-change-[clip-path] transition-[clip-path] duration-900 ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:[clip-path:inset(0%_0%_0%_0%_round_0rem)] data-shown:will-change-auto ${MOTION_OFF}`,
  rise: `translate-y-6 opacity-0 will-change-[transform,opacity] transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.2,0.7,0.1,1)] data-shown:translate-y-0 data-shown:opacity-100 data-shown:will-change-auto ${MOTION_OFF}`,
  fade: `opacity-0 transition-opacity duration-700 ease-out data-shown:opacity-100 ${MOTION_OFF}`,
};

export function RevealImage({
  effect = 'aperture',
  delay = 0,
  loading = 'eager',
  className = '',
  style,
  onLoad,
  onError,
  alt = '',
  ...props
}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (el.complete) setLoaded(true); // cached / finished before hydration
    const fallback = setTimeout(() => setLoaded(true), 2500); // never stay hidden

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setInView(true);
      return () => clearTimeout(fallback);
    }

    // observe the parent: the clipped <img> itself can't reliably intersect
    const stop = observeOnce(el.parentElement ?? el, () => setInView(true));

    return () => {
      clearTimeout(fallback);
      stop();
    };
  }, []);

  const shown = inView && loaded;

  return (
    <Image
      {...props}
      ref={ref}
      alt={alt}
      loading={props.priority ? undefined : loading}
      data-shown={shown ? '' : undefined}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        setLoaded(true);
        onError?.(e);
      }}
      className={`${EFFECTS[effect] ?? EFFECTS.aperture} ${className}`}
      style={delay ? { ...style, transitionDelay: `${delay}ms` } : style}
    />
  );
}

//{/* <RevealImage ... />                       {/* left to right wipe (default) */}
//<RevealImage effect="up" ... />           {/* bottom to top */}
//<RevealImage effect="aperture" ... />     {/* opens from the center */}
//<RevealImage effect="fade" ... />
//<RevealImage delay={150} ... />          {/* ms, for staggering a row of images */}

// {cards.map((card, i) => (
//   <RevealImage key={card.href} delay={i * 120} ... />
// ))}
{
  /* <RevealImage effect="rise" ... />
<RevealImage effect="fade" delay={120} ... /> */
}
