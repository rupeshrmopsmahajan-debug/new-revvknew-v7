import { IconChevronRight, IconSend2, IconX } from '@tabler/icons-react';
import Image from 'next/image';

const TOPICS = ['Book a meeting', 'Talk to an expert', 'Explore services', 'Customer support'];

const iconButton =
  'flex size-8 cursor-pointer items-center justify-center rounded-full text-secondary-foreground/80 transition hover:bg-white/10 hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-primary';

export default function HomeTab({
  visitor,

  onStart,
  onClose,
}) {
  const name = visitor?.name?.split(' ')[0];

  return (
    <div
      className="relative h-full scrollbar-none overflow-y-auto overscroll-contain bg-background"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden"
      >
        <div className="absolute inset-0 bg-secondary" />
        <div className="absolute -top-20 -right-12 size-64 rounded-full bg-primary/45 blur-3xl" />
        <div className="absolute top-24 -left-16 size-48 rounded-full bg-primary/40 blur-3xl" />
        <div className="absolute inset-x-0 bottom-0 h-52 bg-linear-to-b from-transparent to-background" />
        <div className="absolute inset-x-0 bottom-0 h-52 mask-[linear-gradient(to_bottom,transparent,black)] backdrop-blur-md" />
      </div>

      <div className="relative px-6 pt-5 pb-14 text-secondary-foreground">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <Image
              src="/favicon/android-chrome-512x512.png"
              alt=""
              width="40"
              height={10}
              unoptimized
              className="rounded-full"
            />
          </div>

          <div className="flex items-center gap-1">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close chat"
                className={iconButton}
              >
                <IconX size={18} stroke={2} />
              </button>
            )}
          </div>
        </div>

        <h2 className="mt-12 text-3xl leading-tight font-semibold tracking-tight">
          Hi {name ?? 'there'} 👋
          <br />
          How can we help?
        </h2>
      </div>

      <div className="relative space-y-3 px-4 pb-4">
        <button
          type="button"
          onClick={() => onStart()}
          className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-card px-5 py-4 text-left text-sm font-medium text-card-foreground shadow-lg ring-1 ring-border transition hover:bg-muted focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span>Ask a question</span>
          <IconSend2 size={20} className="fill-primary text-primary" aria-hidden="true" />
        </button>

        <ul className="rounded-2xl bg-muted/70 p-2">
          {TOPICS.map((topic) => (
            <li key={topic}>
              <button
                type="button"
                onClick={() => onStart(topic)}
                className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary"
              >
                {topic}
                <IconChevronRight size={16} className="text-primary" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
