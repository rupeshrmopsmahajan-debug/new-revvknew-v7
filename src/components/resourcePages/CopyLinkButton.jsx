'use client';

import { useEffect, useRef, useState } from 'react';
import { IconCheck, IconLink } from '@tabler/icons-react';

const buttonClass =
  'grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none';

export function CopyLinkButton({ url }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable: fail quietly
    }
  };

  const Icon = copied ? IconCheck : IconLink;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={copy}
        aria-label="Copy link"
        title="Copy link"
        className={buttonClass}
      >
        <Icon className="size-5" stroke={1.5} aria-hidden="true" />
      </button>

      <span
        role="status"
        className={`pointer-events-none absolute top-1/2 left-full ml-3 hidden -translate-y-1/2 rounded-full bg-foreground px-3 py-1 text-xs font-medium whitespace-nowrap text-background transition-opacity motion-reduce:transition-none lg:block ${
          copied ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  );
}
