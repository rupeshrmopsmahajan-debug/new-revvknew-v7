'use client';

import { IconCalendarEvent, IconMessageCircle, IconX } from '@tabler/icons-react';
import { useEffect, useState } from 'react';

const KEY = 'intercom-teaser-dismissed';
const DELAY = 3000;

const ACTION =
  'flex flex-1 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export function useTeaser() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem(KEY)) setVisible(true);
    }, DELAY);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem(KEY, '1');
    setVisible(false);
  };

  return { visible, dismiss };
}

export default function LauncherTeaser({ calendlyUrl, onChat, onClose }) {
  return (
    <aside
      aria-label="Talk to us"
      className="relative w-68 rounded-2xl rounded-br-sm border border-border bg-card p-4 text-card-foreground shadow-xl transition duration-300 motion-reduce:transition-none starting:translate-y-2 starting:opacity-0"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss"
        className="absolute -top-2 -right-2 flex size-6 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-md hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
      >
        <IconX size={13} aria-hidden="true" />
      </button>

      <p className="text-sm font-semibold">Talk to us 👋</p>
      <p className="mt-0.5 text-xs text-muted-foreground">Ask a question or pick a time to meet.</p>

      <div className="mt-3 flex gap-2">
        <a
          href={calendlyUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className={`${ACTION} border border-border hover:bg-accent`}
        >
          <IconCalendarEvent size={15} aria-hidden="true" />
          Book meeting
        </a>
        <button
          type="button"
          onClick={onChat}
          className={`${ACTION} bg-primary text-primary-foreground hover:bg-primary/90`}
        >
          <IconMessageCircle size={15} aria-hidden="true" />
          Chat with us
        </button>
      </div>
    </aside>
  );
}
