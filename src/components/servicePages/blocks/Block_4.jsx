import {
  IconArrowRight,
  IconBellRinging,
  IconChartLine,
  IconFileInvoice,
  IconRefresh,
  IconShieldCheck,
  IconUsers,
} from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';

// Icons can't travel through JSON, so data uses string keys
const ICONS = {
  invoice: IconFileInvoice,
  reminder: IconBellRinging,
  chart: IconChartLine,
  shield: IconShieldCheck,
  refresh: IconRefresh,
  users: IconUsers,
};

export function Block_4({ data = {} }) {
  const { id, eyebrow, heading, lead, features = [] } = data;

  return (
    <section id={id} className="section-padding overflow-hidden bg-muted/50">
      <div className="content-container">
        {(eyebrow || heading || lead) && (
          <div className="section-head mx-auto text-center">
            {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}
            {heading && (
              <h2 className="section-title rise" style={{ '--d': '100ms' }}>
                {heading}
              </h2>
            )}
            {lead && (
              <p className="section-lead rise" style={{ '--d': '200ms' }}>
                {lead}
              </p>
            )}
          </div>
        )}

        {features.length > 0 && (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {features.map(({ icon, heading: title, paragraph, cta }, i) => {
              const Icon = ICONS[icon] ?? IconFileInvoice;
              return (
                <li
                  key={title}
                  className="rise flex flex-col items-start rounded-xl bg-card p-5 sm:p-6"
                  style={{ '--d': `${Math.min(i, 5) * 80}ms` }}
                >
                  <span className="mb-5 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Icon stroke={1.75} className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="card-title">{title}</h3>
                  <p className="card-text mt-2 flex-1">{paragraph}</p>
                  {/* {cta?.label && (
                    <Button
                      href={cta.href}
                      variant="link"
                      size="sm"
                      className="mt-5 self-start"
                      rightIcon={<IconArrowRight stroke={2} />}
                      iconMotion="arrow"
                    >
                      {cta.label}
                    </Button>
                  )} */}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
