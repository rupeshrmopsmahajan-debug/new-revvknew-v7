import Image from 'next/image';
import { cn } from '@/lib/cn';
import { initials } from './utils';

export function AuthorAvatar({ author, className = 'size-9' }) {
  if (author.avatarUrl) {
    return (
      <Image
        src={author.avatarUrl}
        alt=""
        width={64}
        height={64}
        className={cn('shrink-0 rounded-full object-cover', className)}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid shrink-0 place-items-center rounded-full bg-accent text-xs font-medium text-accent-foreground',
        className,
      )}
    >
      {initials(author.name)}
    </span>
  );
}
