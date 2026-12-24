'use client';

import { useId, useState } from 'react';
import { IconArrowRight, IconPlus, IconX } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';

export function Block_15({ data = {} }) {
  const { id, eyebrow, heading, contact, faqs = [], defaultOpenIndex = 0 } = data;
  const uid = useId();
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  return (
    <section id={id} className="section-padding bg-background text-foreground">
      <div className="content-container">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Left: header + contact card */}
          <div className="max-w-md lg:sticky lg:top-24">
            {eyebrow && (
              <div className="rise flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-primary" aria-hidden="true" />
                <span className="section-eyebrow">{eyebrow}</span>
              </div>
            )}

            {heading && (
              <h2 className="section-title rise mt-4" style={{ '--d': '100ms' }}>
                {heading}
              </h2>
            )}

            {contact?.text && (
              <div
                className="rise mt-8 flex flex-col gap-5 rounded-xl bg-accent p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7"
                style={{ '--d': '200ms' }}
              >
                <p className="text-base leading-snug font-medium text-accent-foreground sm:max-w-[16ch]">
                  {contact.text}
                </p>
                {contact.cta?.label && (
                  <Button
                    href="/contact-us?type=schedule"
                    variant="default"
                    pill
                    fullWidth
                    className="shrink-0 sm:w-auto"
                    rightIcon={<IconArrowRight stroke={2} />}
                    iconMotion="arrow"
                  >
                    {contact.cta.label}
                  </Button>
                )}
              </div>
            )}
          </div>

          {/* Right: accordion */}
          {faqs.length > 0 && (
            <ul className="space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                const panelId = `${uid}-panel-${index}`;
                const triggerId = `${uid}-trigger-${index}`;

                return (
                  <li
                    key={faq.question}
                    className="rise rounded-xl bg-muted p-4 sm:p-6"
                    style={{ '--d': `${Math.min(index, 5) * 60}ms` }}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : index)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 text-start focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <span className="text-lg">{faq.question}</span>
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                          isOpen
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-background text-foreground'
                        }`}
                      >
                        {isOpen ? (
                          <IconX className="size-4" stroke={2} aria-hidden="true" />
                        ) : (
                          <IconPlus className="size-4" stroke={2} aria-hidden="true" />
                        )}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="card-text max-w-xl pt-3.5">{faq.answer}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
