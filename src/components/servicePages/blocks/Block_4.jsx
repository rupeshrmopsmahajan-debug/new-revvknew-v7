import { Button } from '../../ui/Button';
import { Reveal } from '../../ui/Reveal';
import {
  IconFileInvoice,
  IconBellRinging,
  IconChartLine,
  IconShieldCheck,
  IconRefresh,
  IconUsers,
  IconArrowRight,
} from '@tabler/icons-react';

const featureData = [
  {
    icon: IconFileInvoice,
    heading: 'Smart invoicing',
    paragraph: 'Create and send branded invoices in seconds with reusable templates.',
  },
  {
    icon: IconBellRinging,
    heading: 'Auto reminders',
    paragraph: 'Polite follow-ups go out automatically before and after the due date.',
  },
  {
    icon: IconChartLine,
    heading: 'Cash flow insights',
    paragraph: 'See what is paid, pending, and overdue on one clear dashboard.',
  },
  {
    icon: IconShieldCheck,
    heading: 'Secure payments',
    paragraph: 'Bank-grade encryption and fraud checks on every transaction.',
  },
  {
    icon: IconRefresh,
    heading: 'Recurring billing',
    paragraph: 'Set it once and let retainers and subscriptions bill themselves.',
  },
  {
    icon: IconUsers,
    heading: 'Team access',
    paragraph: 'Invite teammates and control who can view, edit, or approve.',
  },
];

export function Block_4() {
  return (
    <section id="features" className="section-padding bg-muted/50">
      <div className="content-container">
        <div className="section-head mx-auto text-center">
          <p className="section-eyebrow">Features</p>
          <h2 className="section-title">Amazing features, built for getting paid.</h2>
          <p className="section-lead">
            Everything you need to invoice, collect, and understand your cash flow in one place.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featureData.map(({ icon: Icon, heading, paragraph }) => (
            <Reveal key={heading} className="flex flex-col rounded-xl bg-card p-6">
              <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Icon stroke={1.75} className="size-6" aria-hidden="true" />
              </span>
              <h3 className="card-title">{heading}</h3>
              <p className="card-text mt-2 flex-1">{paragraph}</p>
              <Button
                as="a"
                href="/"
                variant="link"
                size="sm"
                className="mt-5 self-start"
                rightIcon={<IconArrowRight stroke={2} />}
                iconMotion="arrow"
              >
                Learn more
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
