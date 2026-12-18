import { IconArrowUpRight, IconChevronDown, IconChevronRight } from '@tabler/icons-react';
import { getMessages } from 'next-intl/server';

import { Link } from '@/features/i18n/navigation';
import CookieSettingsButton from './CookieSettingsButton';
import LegalContact from './LegalContact';
import { Bullets, CookieTable, Paragraphs } from './LegalContent';
import TableOfContents from './TableOfContents';
import LegalHero from './LegalHero';
import { Button } from '../ui/Button';

const heading = 'mb-5 text-[clamp(1.4rem,2.2vw,1.75rem)] font-medium tracking-tight';

const childrenOf = (section) => [...(section.subsections ?? []), ...(section.categories ?? [])];

function buildToc({ sections, contact }) {
  return [
    ...sections.flatMap((section, i) => [
      { id: section.id, title: `${i + 1}. ${section.title}`, level: 1 },
      ...childrenOf(section).map((child, j) => ({
        id: child.id,
        title: `${i + 1}.${j + 1} ${child.title}`,
        level: 2,
      })),
    ]),
    { id: 'contact', title: `${sections.length + 1}. ${contact.title}`, level: 1 },
  ];
}

export async function LegalPage({ namespace, variant }) {
  const page = (await getMessages())[namespace];
  const { hero, breadcrumb, sections, contact, help, related, columns, tocTitle } = page;
  const tocItems = buildToc(page);

  return (
    <>
      <LegalHero
        variant={variant}
        title={hero.title}
        subtitle={hero.subtitle}
        badge={hero.updated}
      />

      <div className="content-container pb-16">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 pt-6 text-sm text-muted-foreground"
        >
          <Link href="/" className="hover:text-foreground">
            {breadcrumb.home}
          </Link>
          <IconChevronRight size={14} stroke={1.75} aria-hidden="true" className="rtl:rotate-180" />
          <span aria-current="page" className="font-medium text-foreground">
            {breadcrumb.current}
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-12 pt-8 lg:grid-cols-[minmax(0,1fr)_260px]">
          <article className="min-w-0">
            <details className="group mb-10 rounded-lg bg-muted lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium">
                {tocTitle}
                <IconChevronDown
                  size={16}
                  stroke={1.75}
                  aria-hidden="true"
                  className="transition-transform group-open:rotate-180"
                />
              </summary>
              <ul className="px-4 pb-3 text-sm">
                {tocItems.map((item) => (
                  <li key={item.id} className={item.level === 2 ? 'ps-4' : ''}>
                    <a
                      href={`#${item.id}`}
                      className="block py-1.5 text-muted-foreground hover:text-foreground"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </details>

            <p className="mb-4 max-w-[68ch] text-base leading-relaxed sm:text-lg">{page.intro}</p>
            {related && (
              <p className="mb-4 max-w-[68ch] text-sm text-muted-foreground sm:text-base">
                {related.text}{' '}
                <Link
                  href={related.href}
                  className="font-medium text-primary underline underline-offset-4"
                >
                  {related.cta}
                </Link>
              </p>
            )}

            <div className="mt-12 space-y-14">
              {sections.map((section, i) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 border-t border-border pt-10"
                >
                  <h2 className={heading}>
                    <span className="me-2 text-primary">{i + 1}.</span>
                    {section.title}
                  </h2>
                  <Paragraphs items={section.paragraphs} />
                  <Bullets items={section.items} />
                  {section.cookieButton && (
                    <CookieSettingsButton>{section.cookieButton}</CookieSettingsButton>
                  )}

                  {childrenOf(section).map((child, j) => (
                    <div key={child.id} id={child.id} className="mt-8 scroll-mt-28">
                      <h3 className="mb-3 text-lg font-medium">
                        <span className="me-2 text-muted-foreground">
                          {i + 1}.{j + 1}
                        </span>
                        {child.title}
                      </h3>
                      {child.cookies ? (
                        <CookieTable category={child} columns={columns} />
                      ) : (
                        <>
                          <Paragraphs items={child.paragraphs} />
                          <Bullets items={child.items} />
                        </>
                      )}
                    </div>
                  ))}
                </section>
              ))}

              <section id="contact" className="scroll-mt-28 border-t border-border pt-10">
                <h2 className={heading}>
                  <span className="me-2 text-primary">{sections.length + 1}.</span>
                  {contact.title}
                </h2>
                <p className="mb-6 max-w-[68ch] text-sm text-muted-foreground sm:text-base">
                  {contact.text}
                </p>
                <LegalContact contact={contact} />
              </section>
            </div>
          </article>

          <aside className="hidden lg:block">
            <TableOfContents title={tocTitle} items={tocItems}>
              <div className="mt-8 space-y-3 rounded-lg bg-accent p-4">
                <p className="text-sm font-medium text-accent-foreground">{help.title}</p>
                <p className="text-xs leading-relaxed">{help.text}</p>
                {help.button && <CookieSettingsButton>{help.button}</CookieSettingsButton>}

                <Button
                  href={help.href}
                  variant="secondary"
                  size="sm"
                  rightIcon={<IconArrowUpRight size={14} stroke={1.75} aria-hidden="true" />}
                  iconMotion="external"
                >
                  {help.cta}
                </Button>
              </div>
            </TableOfContents>
          </aside>
        </div>
      </div>
    </>
  );
}
