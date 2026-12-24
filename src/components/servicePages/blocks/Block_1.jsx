// import { Button } from '@/components/ui/Button';
// import { RevealImage } from '@/components/ui/RevealImage';

// export function Block_1({ data = {} }) {
//   const {
//     eyebrow,
//     title,
//     description,
//     primaryCta,
//     secondaryCta,
//     tags = [],
//     stats = [],
//     image,
//   } = data;

//   return (
//     <section className="section-padding overflow-hidden">
//       <div className="content-container grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
//         {/* Text column */}
//         <div className="order-2 flex flex-col lg:order-1">
//           <div className="section-head mb-6 max-w-xl sm:mb-8">
//             {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}

//             {title && (
//               <h1
//                 className="section-title rise text-[clamp(2rem,5vw,3.5rem)]"
//                 style={{ '--d': '100ms' }}
//               >
//                 {title}
//               </h1>
//             )}

//             {description && (
//               <p className="section-lead rise" style={{ '--d': '200ms' }}>
//                 {description}
//               </p>
//             )}
//           </div>

//           {(primaryCta?.label || secondaryCta?.label) && (
//             <div
//               className="rise flex flex-col gap-3 sm:flex-row sm:flex-wrap"
//               style={{ '--d': '300ms' }}
//             >
//               {primaryCta?.label && (
//                 <Button
//                   href={primaryCta.href}
//                   variant="default"
//                   size="lg"
//                   pill
//                   fullWidth
//                   className="sm:w-auto"
//                 >
//                   {primaryCta.label}
//                 </Button>
//               )}
//               {secondaryCta?.label && (
//                 <Button
//                   href={secondaryCta.href}
//                   variant="outline"
//                   size="lg"
//                   pill
//                   fullWidth
//                   className="sm:w-auto"
//                 >
//                   {secondaryCta.label}
//                 </Button>
//               )}
//             </div>
//           )}

//           {tags.length > 0 && (
//             <ul className="rise mt-6 flex flex-wrap gap-2" style={{ '--d': '400ms' }}>
//               {tags.map((tag) => (
//                 <li key={tag} className="tag">
//                   {tag}
//                 </li>
//               ))}
//             </ul>
//           )}

//           {stats.length > 0 && (
//             <dl
//               className="rise mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6"
//               style={{ '--d': '500ms' }}
//             >
//               {stats.map((stat) => (
//                 <div key={stat.label}>
//                   <dt className="card-text">{stat.label}</dt>
//                   <dd className="card-title text-primary">{stat.value}</dd>
//                 </div>
//               ))}
//             </dl>
//           )}
//         </div>

//         {/* Image column */}
//         {image?.src && (
//           <div className="order-1 lg:order-2">
//             <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl sm:aspect-16/11 lg:aspect-4/5">
//               <RevealImage
//                 effect="aperture"
//                 src={image.src}
//                 alt={image.alt ?? ''}
//                 fill
//                 priority
//                 sizes="(min-width: 1024px) 50vw, 100vw"
//                 className="object-cover"
//               />
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
'use client';

import { useId, useState } from 'react';
import { IconBriefcase, IconCheck, IconMail, IconShieldLock } from '@tabler/icons-react';

import { Button } from '@/components/ui/Button';
import { RevealImage } from '@/components/ui/RevealImage';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  'w-full rounded-full bg-background py-3.5 ps-12 pe-5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary/40 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-destructive/60';

function LeadForm({ form }) {
  const uid = useId();
  const [email, setEmail] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success
  const [error, setError] = useState('');

  const {
    endpoint = '/api/servicepagelead',
    title,
    description,
    emailLabel = 'Work email',
    emailPlaceholder = 'you@company.com',
    jobTitleLabel = 'Job title',
    jobTitlePlaceholder = 'e.g. Marketing Manager',
    submitLabel = 'Get started',
    successTitle = 'Thank you!',
    successMessage = 'We received your request and will be in touch shortly.',
    privacy,
  } = form;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'loading') return;

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return setError('Please enter your email.');
    if (!EMAIL_REGEX.test(cleanEmail)) return setError('Please enter a valid email.');

    setError('');
    setStatus('loading');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, jobTitle: jobTitle.trim() }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.success) {
        setError(json?.message ?? 'Something went wrong. Please try again.');
        setStatus('idle');
        return;
      }
      setStatus('success');
    } catch {
      setError('Could not reach the server. Please try again.');
      setStatus('idle');
    }
  };

  if (status === 'success') {
    return (
      <div
        role="status"
        className="rise flex flex-col items-center gap-4 rounded-xl bg-accent p-8 text-center sm:p-10"
      >
        <span className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
          <IconCheck className="size-7" stroke={2.5} aria-hidden="true" />
        </span>
        <h2 className="card-title">{successTitle}</h2>
        <p className="card-text max-w-sm text-accent-foreground/80!">{successMessage}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rise relative overflow-hidden rounded-xl bg-muted p-6 sm:p-8 lg:p-10"
      style={{ '--d': '200ms' }}
    >
      {/* soft glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-e-16 -top-16 size-56 rounded-full bg-primary/15 blur-3xl"
      />

      <div className="relative grid gap-5">
        {(title || description) && (
          <div className="space-y-2">
            {title && <h2 className="card-title">{title}</h2>}
            {description && <p className="card-text">{description}</p>}
          </div>
        )}

        <div className="grid gap-2">
          <label htmlFor={`${uid}-email`} className="text-sm font-medium text-foreground">
            {emailLabel} <span className="text-primary">*</span>
          </label>
          <div className="relative">
            <IconMail
              className="pointer-events-none absolute inset-s-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              stroke={1.75}
              aria-hidden="true"
            />
            <input
              id={`${uid}-email`}
              type="email"
              name="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={254}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={emailPlaceholder}
              aria-invalid={!!error}
              aria-describedby={error ? `${uid}-error` : undefined}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-2">
          <label htmlFor={`${uid}-job`} className="text-sm font-medium text-foreground">
            {jobTitleLabel} <span className="font-normal text-muted-foreground">(optional)</span>
          </label>
          <div className="relative">
            <IconBriefcase
              className="pointer-events-none absolute inset-s-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
              stroke={1.75}
              aria-hidden="true"
            />
            <input
              id={`${uid}-job`}
              type="text"
              name="jobTitle"
              autoComplete="organization-title"
              maxLength={120}
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder={jobTitlePlaceholder}
              className={inputClass}
            />
          </div>
        </div>

        <p
          id={`${uid}-error`}
          role="alert"
          aria-live="assertive"
          className={error ? 'text-sm text-destructive' : 'sr-only'}
        >
          {error}
        </p>

        <Button
          type="submit"
          variant="default"
          size="lg"
          pill
          fullWidth
          loading={status === 'loading'}
        >
          {submitLabel}
        </Button>

        {privacy && (
          <p className="flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <IconShieldLock className="size-4 shrink-0" stroke={1.75} aria-hidden="true" />
            {privacy}
          </p>
        )}
      </div>
    </form>
  );
}

export function Block_1({ data = {} }) {
  const {
    eyebrow,
    title,
    description,
    primaryCta,
    secondaryCta,
    tags = [],
    stats = [],
    form,
    image,
  } = data;

  const hasRight = form || image?.src;

  return (
    <section className="section-padding overflow-hidden">
      <div
        className={`content-container grid items-center gap-10 lg:gap-16 ${
          hasRight ? 'lg:grid-cols-2' : ''
        }`}
      >
        {/* Text column */}
        <div className="order-1 flex flex-col">
          <div className="section-head mb-6 max-w-xl sm:mb-8">
            {eyebrow && <p className="section-eyebrow rise">{eyebrow}</p>}

            {title && (
              <h1
                className="section-title rise text-[clamp(2rem,5vw,3.5rem)]"
                style={{ '--d': '100ms' }}
              >
                {title}
              </h1>
            )}

            {description && (
              <p className="section-lead rise" style={{ '--d': '200ms' }}>
                {description}
              </p>
            )}
          </div>

          {(primaryCta?.label || secondaryCta?.label) && (
            <div
              className="rise flex flex-col gap-3 sm:flex-row sm:flex-wrap"
              style={{ '--d': '300ms' }}
            >
              {/* {primaryCta?.label && (
                <Button
                  href={primaryCta.href}
                  variant="default"
                  size="lg"
                  pill
                  fullWidth
                  className="sm:w-auto"
                >
                  {primaryCta.label}
                </Button>
              )} */}
              {secondaryCta?.label && (
                <Button
                  href={secondaryCta.href}
                  variant="secondary"
                  size="lg"
                  pill
                  fullWidth
                  className="sm:w-auto"
                >
                  {secondaryCta.label}
                </Button>
              )}
            </div>
          )}

          {tags.length > 0 && (
            <ul className="rise mt-6 flex flex-wrap gap-2" style={{ '--d': '400ms' }}>
              {tags.map((tag) => (
                <li key={tag} className="tag">
                  {tag}
                </li>
              ))}
            </ul>
          )}

          {stats.length > 0 && (
            <dl
              className="rise mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6"
              style={{ '--d': '500ms' }}
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="card-text">{stat.label}</dt>
                  <dd className="card-title text-primary">{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>

        {/* Right column: form, or image as a fallback */}
        {form ? (
          <div className="order-2 w-full lg:ms-auto lg:max-w-lg">
            <LeadForm form={form} />
          </div>
        ) : (
          image?.src && (
            <div className="order-2">
              <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl sm:aspect-16/11 lg:aspect-4/5">
                <RevealImage
                  effect="aperture"
                  src={image.src}
                  alt={image.alt ?? ''}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          )
        )}
      </div>
    </section>
  );
}
