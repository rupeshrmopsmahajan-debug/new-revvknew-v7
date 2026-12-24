import {
  IconArrowUpRight,
  IconCalendarCheck,
  IconCashBanknote,
  IconChartBar,
  IconChevronRight,
  IconCode,
  IconComponents,
  IconCreditCard,
  IconExternalLink,
  IconFileText,
  IconGripVertical,
  IconHelpCircle,
  IconList,
  IconShare,
  IconStack2,
  IconTrendingUp,
  IconBuildingFactory2,
  IconBuildingSkyscraper,
  IconHeartHandshake,
} from '@tabler/icons-react';

import { Link } from '@/features/i18n/navigation';

const ICONS = {
  helpCircle: IconHelpCircle,
  gripVertical: IconGripVertical,
  chartBar: IconChartBar,
  share: IconShare,
  stack2: IconStack2,
  code: IconCode,
  trendingUp: IconTrendingUp,
  components: IconComponents,
  list: IconList,
  chevronRight: IconChevronRight,
  creditCard: IconCreditCard,
  calendarCheck: IconCalendarCheck,
  fileText: IconFileText,
  cashBanknote: IconCashBanknote,
  building: IconBuildingSkyscraper,
  factory: IconBuildingFactory2,
  heartHandshake: IconHeartHandshake,
};

// Heading, or an invisible spacer (shown from `spacer`'s breakpoint) so columns stay aligned.
export function Eyebrow({ children, spacer }) {
  if (children) return <h3 className="panel-eyebrow">{children}</h3>;
  return <div aria-hidden="true" className={`mb-4 hidden h-4 ${spacer}`} />;
}

export function PanelItem({ label, description, icon, href, external }) {
  const Icon = ICONS[icon];

  return (
    <Link href={href} className="panel-item group">
      {Icon && (
        <span className="panel-icon">
          <Icon className="size-4.5" aria-hidden="true" />
        </span>
      )}
      <span className="min-w-0">
        <span className="panel-title flex items-center gap-1.5">
          {label}
          {external && (
            <IconArrowUpRight
              aria-hidden="true"
              className="size-3 text-muted-foreground transition-[translate,color] duration-200 group-hover:-translate-y-0.5 group-hover:text-foreground motion-reduce:transition-none"
            />
          )}
        </span>
        <span className="panel-desc">{description}</span>
      </span>
    </Link>
  );
}

// Same look as the old Button variant="link" + external icon, opens in a new tab.
export function ExternalLink({ href, className = '', children }) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/ext inline-flex items-center gap-2 rounded-sm text-sm leading-none font-medium text-foreground underline-offset-4 transition-colors duration-200 outline-none hover:text-muted-foreground hover:underline hover:decoration-foreground/35 focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none ${className}`}
    >
      {children}
      <IconExternalLink
        aria-hidden="true"
        className="size-4 shrink-0 transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5 motion-reduce:transition-none"
      />
    </Link>
  );
}

// Bottom gradient + title/description over an image card.
export function CardCaption({ title, description }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/90 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 px-4 py-3.5">
        <p className="panel-card-title text-white">{title}</p>
        <p className="panel-card-desc text-white/90">{description}</p>
      </div>
    </>
  );
}
