import { IconMail, IconMapPin, IconPhone } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';

const icon = { size: 18, stroke: 1.75, 'aria-hidden': true };

export default function LegalContact({ contact }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Button
          as="a"
          href={`mailto:${contact.email}`}
          leftIcon={<IconMail {...icon} />}
          iconMotion="mail"
        >
          {contact.email}
        </Button>
        {contact.phone && (
          <Button
            as="a"
            href={`tel:${contact.phoneRaw}`}
            variant="muted"
            leftIcon={<IconPhone {...icon} />}
          >
            {contact.phone}
          </Button>
        )}
      </div>
      {contact.address && (
        <p className="flex items-start gap-3 text-sm">
          <IconMapPin {...icon} className="mt-0.5 shrink-0 text-primary" />
          {contact.address}
        </p>
      )}
    </div>
  );
}
