import Image from 'next/image';
import { IconCheck, IconArrowRight } from '@tabler/icons-react';
import { Button } from '../../ui/Button';
import { Reveal } from '../../ui/Reveal';

const d = {
  eyebrow: 'Payments',
  heading: 'Now it’s time to change how you get paid.',
  lead: 'Accept cards, bank transfers, and wallets from one payment link, with money in your account faster.',
  points: ['One-click payment links', 'Multi-currency support', 'Instant payout tracking'],
};

export function Block_5() {
  return (
    <section id="payments" className="section-padding bg-muted/50">
      <div className="content-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div className="overflow-hidden rounded-xl">
              <Reveal effect="aperture">
                <Image
                  src="/verticals/payment.png"
                  alt="Payment methods"
                  width={600}
                  height={500}
                  className="h-auto w-full"
                />
              </Reveal>
            </div>
          </div>

          <div className="order-1 space-y-6 text-center lg:order-2 lg:col-span-6 lg:text-start">
            <p className="section-eyebrow">{d.eyebrow}</p>
            <h2 className="section-title">{d.heading}</h2>
            <p className="section-lead">{d.lead}</p>

            <ul className="mx-auto w-fit space-y-3 text-start lg:mx-0">
              {d.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-foreground">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <IconCheck stroke={3} className="size-3" aria-hidden="true" />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <Button
              as="a"
              href="/"
              variant="secondary"
              pill
              shiny
              rightIcon={<IconArrowRight stroke={2} />}
              iconMotion="arrow"
            >
              Learn more
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
