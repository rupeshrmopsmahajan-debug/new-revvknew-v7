'use client';

import { IconArrowLeft } from '@tabler/icons-react';

import { useRouter } from '@/features/i18n/navigation';
import { Button } from './Button';

export function BackButton({ children, ...props }) {
  const router = useRouter();

  return (
    <Button
      leftIcon={<IconArrowLeft stroke={2} />}
      iconMotion="back"
      onClick={() => (window.history.length > 1 ? router.back() : router.push('/'))}
      {...props}
    >
      {children}
    </Button>
  );
}
