'use client';

import { useState } from 'react';
import { cn } from '@/lib/cn';
import Image from 'next/image';

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

const circle =
  'relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-medium text-muted-foreground ring-1 ring-background';

function Avatar({ src, name, fallback }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={cn(circle, 'transition-transform hover:-translate-y-0.5')}>
      {src && !failed ? (
        <Image
          src={src}
          alt={name}
          className="h-full w-full object-cover"
          onError={() => setFailed(true)}
          width={100}
          height={100}
        />
      ) : (
        <span role="img" aria-label={name}>
          {fallback ?? getInitials(name)}
        </span>
      )}
    </span>
  );
}

export function AvatarStack({ avatars, max = 4, className }) {
  const visible = avatars.slice(0, max);
  const overflow = avatars.length - visible.length;

  return (
    <div className={cn('flex items-center -space-x-2.5', className)}>
      {visible.map((avatar) => (
        <Avatar key={avatar.src ?? avatar.name} {...avatar} />
      ))}
      {overflow > 0 && (
        <span
          className={cn(
            circle,
            'bg-accent text-accent-foreground dark:bg-muted dark:text-foreground',
          )}
        >
          +{overflow}
        </span>
      )}
    </div>
  );
}

export default function AvatarSection({ avatarImg = [], label, max = 3, className }) {
  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-card p-1',
        className,
      )}
    >
      <AvatarStack avatars={avatarImg} max={max} />

      {label && <p className="text-md block pr-3 text-muted-foreground">{label}</p>}
    </div>
  );
}
