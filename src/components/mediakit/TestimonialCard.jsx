'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/cn';

const TONES = {
  card: 'border-border bg-card text-card-foreground',
  primary: 'border-transparent bg-primary text-primary-foreground',
  secondary: 'border-transparent bg-secondary text-secondary-foreground',
};

const SIZES = {
  lg: 'flex-[6] lg:flex-[7]',
  md: 'flex-1',
  sm: 'flex-[4] lg:flex-[3]',
};

const gridBackdrop =
  '[background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]';

function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, shown];
}

export function TestimonialCard({ item, index }) {
  const [ref, shown] = useInView();

  return (
    <figure
      ref={ref}
      style={{ transitionDelay: shown ? `${index * 100}ms` : '0ms' }}
      className={cn(
        'relative flex flex-col justify-end overflow-hidden rounded-lg border p-5',
        'transition-[opacity,translate,filter] duration-500 ease-out motion-reduce:transition-none',
        shown ? 'translate-y-0 opacity-100 blur-none' : '-translate-y-5 opacity-0 blur-md',
        TONES[item.tone],
        SIZES[item.size],
      )}
    >
      {item.tone === 'card' && (
        <div
          aria-hidden="true"
          className={cn('pointer-events-none absolute inset-0', gridBackdrop)}
        />
      )}

      <blockquote className="relative text-sm leading-relaxed text-pretty sm:text-base">
        <p>&ldquo;{item.quote}&rdquo;</p>
      </blockquote>

      <figcaption className="relative mt-5 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-base font-semibold sm:text-lg">{item.name}</p>
          <p className="text-sm opacity-80">{item.role}</p>
        </div>
        <Image
          src={item.image}
          alt={`${item.name}, ${item.role}`}
          width={128}
          height={128}
          unoptimized
          className="size-14 shrink-0 rounded-full object-cover sm:size-16"
        />
      </figcaption>
    </figure>
  );
}
