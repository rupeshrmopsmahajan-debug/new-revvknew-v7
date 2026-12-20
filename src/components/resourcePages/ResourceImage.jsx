import Image from 'next/image';
import { IconPhoto } from '@tabler/icons-react';
import { cn } from '@/lib/cn';

// Fills its parent (the parent must be `relative` and sized). `imageUrl` is optional in the
// database, so a missing image shows a neutral placeholder instead of a broken <img>.
export function ResourceImage({ src, alt = '', sizes, priority = false, className }) {
  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center bg-muted text-muted-foreground"
      >
        <IconPhoto className="size-8" stroke={1.25} />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={cn('object-cover', className)}
    />
  );
}
