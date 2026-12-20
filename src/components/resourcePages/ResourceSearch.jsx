'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { IconSearch, IconX } from '@tabler/icons-react';

const DEBOUNCE_MS = 350;

export function ResourceSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const urlQuery = searchParams.get('q') ?? '';
  const [value, setValue] = useState(urlQuery);
  const timer = useRef(null);
  const lastPushed = useRef(urlQuery);

  // Follow back/forward navigation, but never overwrite what the user is still typing.
  useEffect(() => {
    if (urlQuery !== lastPushed.current) {
      lastPushed.current = urlQuery;
      setValue(urlQuery);
    }
  }, [urlQuery]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const push = (next) => {
    const trimmed = next.trim();
    lastPushed.current = trimmed;
    const params = new URLSearchParams(searchParams.toString());
    if (trimmed) params.set('q', trimmed);
    else params.delete('q');
    params.delete('page'); // new search -> back to page 1
    const qs = params.toString();
    startTransition(() => router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };

  const onChange = (event) => {
    const next = event.target.value;
    setValue(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => push(next), DEBOUNCE_MS);
  };

  // Enter applies the search immediately; without JavaScript the form still submits as ?q=
  const onSubmit = (event) => {
    event.preventDefault();
    clearTimeout(timer.current);
    push(value);
  };

  return (
    <form
      role="search"
      action={pathname}
      onSubmit={onSubmit}
      className="relative w-full md:max-w-sm"
    >
      <IconSearch
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground"
        stroke={2}
      />

      <input
        type="search"
        name="q"
        value={value}
        onChange={onChange}
        placeholder="Search resources"
        aria-label="Search resources"
        className="h-11 w-full rounded-full border border-border bg-card pr-16 pl-11 text-sm text-foreground transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/30 motion-reduce:transition-none [&::-webkit-search-cancel-button]:hidden"
      />

      <span
        aria-hidden="true"
        className={`absolute top-1/2 right-11 size-1.5 -translate-y-1/2 rounded-full bg-primary transition-opacity motion-reduce:transition-none ${
          isPending ? 'animate-pulse opacity-100' : 'opacity-0'
        }`}
      />

      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setValue('');
            clearTimeout(timer.current);
            push('');
          }}
          className="absolute top-1/2 right-2.5 grid size-7 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none motion-reduce:transition-none"
        >
          <IconX className="size-4" stroke={2} aria-hidden="true" />
        </button>
      )}
    </form>
  );
}
