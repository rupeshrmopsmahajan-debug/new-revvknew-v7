'use client';

import { useState } from 'react';
import { IconArrowRight, IconPlus, IconX } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

const FAQS = [
  {
    question: 'What services do you offer?',
    answer:
      'We provide end-to-end solutions including UI design, component development, design systems and front-end implementation. Everything is structured to be reusable.',
  },
  {
    question: 'Can I customize the components and layouts?',
    answer:
      'Yes, every section is built to be easy to adapt, so you can adjust layouts, content, spacing and styling to match your project.',
  },
  {
    question: 'Does this work with modern front-end frameworks?',
    answer:
      'Yes, the patterns are designed to fit smoothly into modern front-end workflows and can be adapted for component-based frameworks.',
  },
  {
    question: 'Is this suitable for production-ready projects?',
    answer:
      'Yes, the structure focuses on clean implementation and reusable sections that are practical for real product builds.',
  },
];

export function Block_15() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-padding bg-background text-foreground">
      <div className="content-container">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* Left Sticky Header + CTA Card */}
          <div className="max-w-md lg:sticky lg:top-24">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-primary" />
              <span className="section-eyebrow">FAQ</span>
            </div>

            <h2 className="section-title mt-4">Frequently asked questions about us</h2>

            <div className="mt-8 flex flex-col justify-between gap-5 rounded-(--radius) bg-accent p-6 sm:flex-row sm:items-center sm:p-7">
              <p className="max-w-[16ch] text-base leading-snug font-medium text-accent-foreground">
                Still have questions? Let&apos;s talk.
              </p>

              <Button
                as="a"
                href="#"
                variant="default"
                size="md"
                pill
                shiny
                rightIcon={<IconArrowRight stroke={2} />}
                iconMotion="arrow"
                className="shrink-0 border-0 shadow-none"
              >
                Schedule a Call
              </Button>
            </div>
          </div>

          {/* Right Accordion List */}
          <div className="space-y-3.5">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const panelId = `faq-panel-${index}`;
              const triggerId = `faq-trigger-${index}`;

              return (
                <div
                  key={faq.question}
                  className="rounded-(--radius) bg-muted p-5 transition-colors duration-200 sm:p-6"
                >
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left outline-none"
                  >
                    <span className="card-title">{faq.question}</span>

                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                        isOpen
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-background text-foreground'
                      }`}
                    >
                      {isOpen ? (
                        <IconX className="size-4" stroke={2} />
                      ) : (
                        <IconPlus className="size-4" stroke={2} />
                      )}
                    </span>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={`grid transition-all duration-300 ease-in-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="card-text max-w-xl pt-3.5">{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
