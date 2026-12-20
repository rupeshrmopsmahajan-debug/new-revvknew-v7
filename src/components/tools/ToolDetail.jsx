import Image from 'next/image';

import { Link } from '@/features/i18n/navigation';

import { ToolCalculator } from './ToolCalculator';
import { ToolCard } from './ToolCard';
import { IconChevronDown } from '@tabler/icons-react';

function Block({ title, children }) {
  return (
    <section className="space-y-3">
      <h2 className="card-title">{title}</h2>
      {children}
    </section>
  );
}

export function ToolDetail({ tool, related = [] }) {
  const {
    name,
    categoryName,
    info,
    image,
    formula,
    description,
    steps = [],
    example,
    benchmark,
    tips = [],
    faqs = [],
    calculator,
  } = tool;

  return (
    <>
      <section className="section-padding">
        <div className="content-container">
          <nav className="mb-6 text-sm text-muted-foreground">
            <Link href="/tools" className="hover:text-primary">
              Tools
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{name}</span>
          </nav>

          <div className="section-head">
            <p className="section-eyebrow">{categoryName}</p>
            <h1 className="section-title">{name}</h1>
            <p className="section-lead">{info}</p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-5">
            {/* Calculator panel: first on mobile, sticky on the right on desktop */}
            <div className="max-lg:order-first lg:sticky lg:top-24 lg:col-span-2 lg:col-start-4 lg:row-start-1">
              {calculator && <ToolCalculator key={tool.slug} calculator={calculator} />}
            </div>

            <div className="space-y-10 lg:col-span-3 lg:col-start-1 lg:row-start-1">
              <div className="overflow-hidden rounded-lg bg-muted">
                <Image
                  src={image}
                  alt={`${name} formula`}
                  width={1920}
                  height={600}
                  unoptimized
                  priority
                  className="h-auto w-full"
                />
              </div>

              <Block title={`What is the ${name.replace(/ Calculator$/, '')}?`}>
                <p className="card-text">{description}</p>
                <p className="rounded-lg bg-accent px-5 py-4 text-sm font-medium text-accent-foreground sm:text-base">
                  {formula}
                </p>
              </Block>

              {steps.length > 0 && (
                <Block title="How to use this calculator">
                  <ol className="space-y-3">
                    {steps.map((step, i) => (
                      <li key={step} className="flex gap-3">
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                          {i + 1}
                        </span>
                        <span className="card-text">{step}</span>
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              {example && (
                <Block title="Example">
                  <p className="card-text rounded-lg bg-muted p-5">{example}</p>
                </Block>
              )}

              {benchmark && (
                <Block title="What is a good result?">
                  <p className="card-text">{benchmark}</p>
                </Block>
              )}

              {tips.length > 0 && (
                <Block title="Tips to improve">
                  <ul className="space-y-2">
                    {tips.map((tip) => (
                      <li key={tip} className="card-text flex gap-3">
                        <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </Block>
              )}

              {faqs.length > 0 && (
                <Block title="Frequently asked questions">
                  <div className="space-y-3">
                    {faqs.map((faq) => (
                      <details key={faq.q} className="group rounded-lg bg-muted p-5">
                        <summary className="cursor-pointer list-none font-medium text-foreground marker:content-none">
                          <span className="flex items-center justify-between gap-4">
                            {faq.q}
                            <span className="text-primary transition-transform group-open:rotate-180">
                              <IconChevronDown stroke={2} />
                            </span>
                          </span>
                        </summary>
                        <p className="card-text mt-3">{faq.a}</p>
                      </details>
                    ))}
                  </div>
                </Block>
              )}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section-padding pt-0">
          <div className="content-container">
            <h2 className="section-title mb-8">Related calculators</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => (
                <ToolCard key={t.id} tool={t} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
