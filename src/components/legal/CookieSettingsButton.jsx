'use client';

import { IconSettings } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';
import { openCookieSettings } from '@/features/cookie/CookieConsent';

export default function CookieSettingsButton({ children }) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      leftIcon={<IconSettings size={16} stroke={1.75} aria-hidden="true" />}
      onClick={openCookieSettings}
    >
      {children}
    </Button>
  );
}
