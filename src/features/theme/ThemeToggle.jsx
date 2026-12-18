'use client';

import { IconMoon, IconSun } from '@tabler/icons-react';
import { useTheme } from 'next-themes';

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
      className="relative inline-flex size-8 cursor-pointer items-center justify-center rounded-lg bg-card transition-colors outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring/50"
    >
      <IconSun
        aria-hidden="true"
        className="absolute size-4 scale-100 rotate-0 opacity-100 transition-all duration-300 dark:scale-50 dark:-rotate-90 dark:opacity-0"
      />
      <IconMoon
        aria-hidden="true"
        className="absolute size-4 scale-50 rotate-90 opacity-0 transition-all duration-300 dark:scale-100 dark:rotate-0 dark:opacity-100"
      />
    </button>
  );
}
