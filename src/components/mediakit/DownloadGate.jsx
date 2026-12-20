'use client';

import { IconCheck, IconChevronDown, IconDownload } from '@tabler/icons-react';
import { useEffect, useId, useRef, useState } from 'react';
import { cn } from '@/lib/cn';
import { Button } from '@/components/ui/Button';
import ArrowPill from './ArrowPill';
import { MEDIA_KITS } from './mediakit';

const inputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/60 px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:bg-muted focus:ring-2 focus:ring-ring aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-destructive';

function triggerDownload(url) {
  if (!url) return;
  const a = document.createElement('a');
  a.href = url;
  a.download = '';
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function Reveal({ show, children }) {
  return (
    <div
      inert={!show}
      className={cn(
        'grid transition-[grid-template-rows,opacity,translate] duration-300 ease-out motion-reduce:transition-none',
        show
          ? 'translate-y-0 grid-rows-[1fr] opacity-100'
          : 'translate-y-2 grid-rows-[0fr] opacity-0',
      )}
    >
      <div className="-m-1 min-h-0 overflow-hidden p-1">{children}</div>
    </div>
  );
}

function Field({ id, label, error, className, children }) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-2 text-left', className)}>
      <label
        htmlFor={id}
        className="text-xs font-medium tracking-wider text-muted-foreground uppercase"
      >
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export default function DownloadGate({ labels }) {
  const uid = useId();
  const emailRef = useRef(null);
  const [step, setStep] = useState('cta');
  const [values, setValues] = useState({
    mediaKitType: MEDIA_KITS[0].value,
    email: '',
    jobTitle: '',
  });
  const [emailError, setEmailError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fileUrl = MEDIA_KITS.find((kit) => kit.value === values.mediaKitType)?.file;
  const update = (key) => (e) => setValues((v) => ({ ...v, [key]: e.target.value }));

  useEffect(() => {
    if (step === 'form') emailRef.current?.focus({ preventScroll: true });
  }, [step]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    if (!values.email.trim()) {
      setEmailError(labels.form.emailRequired);
      emailRef.current?.focus();
      return;
    }
    setEmailError('');

    setSubmitting(true);
    try {
      const res = await fetch('/api/requestMediaKit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.success) throw new Error(result?.message);

      triggerDownload(fileUrl);
      setStep('done');
    } catch (err) {
      setSubmitError(err.message || labels.form.error);
    } finally {
      setSubmitting(false);
    }
  };

  const typeId = `${uid}-type`;
  const emailId = `${uid}-email`;
  const jobId = `${uid}-job`;

  return (
    <div>
      <Reveal show={step === 'cta'}>
        <ArrowPill onClick={() => setStep('form')}>{labels.cta}</ArrowPill>
      </Reveal>

      <Reveal show={step === 'form'}>
        <form noValidate onSubmit={handleSubmit} className="w-full max-w-xl py-1">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field id={typeId} label={labels.form.type}>
              <div className="relative">
                <select
                  id={typeId}
                  name="mediaKitType"
                  value={values.mediaKitType}
                  onChange={update('mediaKitType')}
                  className={cn(inputClass, 'appearance-none pr-10')}
                >
                  {MEDIA_KITS.map((kit) => (
                    <option key={kit.value} value={kit.value}>
                      {labels.types[kit.value]}
                    </option>
                  ))}
                </select>
                <IconChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                />
              </div>
            </Field>

            <Field id={emailId} label={labels.form.email} error={emailError}>
              <input
                ref={emailRef}
                id={emailId}
                type="email"
                name="email"
                autoComplete="email"
                placeholder={labels.form.emailPlaceholder}
                value={values.email}
                onChange={update('email')}
                aria-invalid={Boolean(emailError)}
                aria-describedby={emailError ? `${emailId}-error` : undefined}
                className={inputClass}
              />
            </Field>

            <Field id={jobId} label={labels.form.jobTitle} className="sm:col-span-2">
              <input
                id={jobId}
                type="text"
                name="jobTitle"
                autoComplete="organization-title"
                placeholder={labels.form.jobTitlePlaceholder}
                value={values.jobTitle}
                onChange={update('jobTitle')}
                className={inputClass}
              />
            </Field>
          </div>

          {submitError && (
            <p role="alert" className="mt-3 text-sm text-destructive">
              {submitError}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button type="button" onClick={() => setStep('cta')} variant="destructive-outline">
              {labels.form.cancel}
            </Button>
            <Button
              type="submit"
              loading={submitting}
              variant="outline"
              leftIcon={<IconDownload stroke={2} aria-hidden="true" />}
              iconMotion="download"
            >
              {submitting ? labels.form.submitting : labels.form.submit}
            </Button>
          </div>
        </form>
      </Reveal>

      <Reveal show={step === 'done'}>
        <div
          role="status"
          className="flex w-full max-w-xl items-start gap-3 rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5"
        >
          <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <IconCheck aria-hidden="true" className="size-3.5 stroke-3" />
          </span>
          <div className="text-left text-sm">
            <p className="font-medium text-foreground">{labels.form.successTitle}</p>
            <p className="mt-1 text-muted-foreground">
              {labels.form.successHint}{' '}
              <button
                type="button"
                onClick={() => triggerDownload(fileUrl)}
                className="font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {labels.form.again}
              </button>
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
