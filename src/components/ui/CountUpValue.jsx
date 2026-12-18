'use client';

import dynamic from 'next/dynamic';
import { useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

const CountUp = dynamic(() => import('react-countup'), {
  ssr: false,
  loading: () => <span>0</span>,
});

export function parseMetric(raw) {
  const value = String(raw ?? '').trim();
  const m = value.match(/^([^\d\-+]*?)\s*([\-+]?\d{1,3}(?:,\d{3})*(?:\.\d+)?)\s*([^\d\s]*)$/);
  if (!m) return { prefix: '', end: 0, suffix: value, decimals: 0 };

  const [, prefix, num, suffix] = m;
  const normalized = num.replace(/,/g, '');
  const end = parseFloat(normalized);

  return {
    prefix: prefix ?? '',
    end: Number.isNaN(end) ? 0 : end,
    suffix: suffix ?? '',
    decimals: normalized.split('.')[1]?.length ?? 0,
  };
}

export default function CountUpValue({ value, duration = 1.8, className }) {
  const reduceMotion = useReducedMotion();
  const { prefix, end, suffix, decimals } = parseMetric(value);

  const formatted = end.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className={cn('tabular-nums', className)}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        {prefix}
        {reduceMotion ? (
          formatted
        ) : (
          <CountUp
            end={end}
            decimals={decimals}
            duration={duration}
            separator=","
            enableScrollSpy
            scrollSpyOnce
          />
        )}
        {suffix}
      </span>
    </span>
  );
}
