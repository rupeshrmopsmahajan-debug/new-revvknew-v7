'use client';

import { IconArrowRight, IconCheck } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Button } from '@/components/ui/Button';
import { Link } from '@/features/i18n/navigation';
import { MAX, parseContact } from './contact';
import Field, { inputClass } from './Field';
import PhoneField from './PhoneField';
import ServiceSelect from './ServiceSelect';

const WIDE = 'sm:col-span-2';

const EMPTY = {
  firstName: '',
  lastName: '',
  email: '',
  companyName: '',
  jobTitle: '',
  phoneNumber: '',
  services: [],
  message: '',
  website: '',
};

const TEXT_FIELDS = [
  { name: 'firstName', max: MAX.name, required: true, autoComplete: 'given-name' },
  { name: 'lastName', max: MAX.name, required: true, autoComplete: 'family-name' },
  {
    name: 'email',
    max: MAX.email,
    required: true,
    autoComplete: 'email',
    type: 'email',
    wide: true,
  },
  { name: 'companyName', max: MAX.work, autoComplete: 'organization' },
  { name: 'jobTitle', max: MAX.work, autoComplete: 'organization-title' },
];

export default function ContactForm() {
  const t = useTranslations('Contact.form');
  const [values, setValues] = useState(EMPTY);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const set = (name, value) => {
    setValues((v) => ({ ...v, [name]: value }));
    setStatus('idle');
  };

  const bind = (name, maxLength) => ({
    id: name,
    name,
    maxLength,
    value: values[name],
    onChange: (e) => set(name, e.target.value),
    className: inputClass,
    placeholder: t(`fields.${name}.placeholder`),
  });

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    const { error: invalid } = parseContact(values);
    if (invalid) return setError(invalid);

    setStatus('sending');
    setError('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.success) throw new Error(result?.message || t('genericError'));

      setValues(EMPTY);
      setStatus('sent');
    } catch (err) {
      setStatus('idle');
      // fetch() network failures are TypeErrors with a browser-specific message
      setError(err instanceof TypeError ? t('genericError') : err.message);
    }
  };

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2 sm:gap-5">
      {TEXT_FIELDS.map(({ name, max, required, wide, ...input }) => (
        <Field
          key={name}
          id={name}
          label={t(`fields.${name}.label`)}
          required={required}
          className={wide ? WIDE : ''}
        >
          <input {...bind(name, max)} required={required} {...input} />
        </Field>
      ))}

      <Field id="phoneNumber" label={t('fields.phoneNumber.label')} required className={WIDE}>
        <PhoneField
          id="phoneNumber"
          value={values.phoneNumber}
          onChange={(phone) => set('phoneNumber', phone)}
          placeholder={t('fields.phoneNumber.placeholder')}
        />
      </Field>

      <Field id="services" label={t('fields.services.label')} className={WIDE}>
        <ServiceSelect
          value={values.services}
          onChange={(s) => set('services', s)}
          placeholder={t('fields.services.placeholder')}
        />
      </Field>

      <Field id="message" label={t('fields.message.label')} className={WIDE}>
        <textarea
          {...bind('message', MAX.message)}
          rows={4}
          className={`${inputClass} h-auto resize-y py-3 leading-relaxed`}
        />
      </Field>

      {/* honeypot */}
      <input
        name="website"
        value={values.website}
        onChange={(e) => set('website', e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <p className={`text-xs text-muted-foreground ${WIDE}`}>
        {t.rich('consent', {
          privacy: (chunks) => (
            <Link
              href="/privacy-policy"
              target="_blank"
              className="text-primary underline underline-offset-4"
            >
              {chunks}
            </Link>
          ),
        })}
      </p>

      {error && (
        <p role="alert" className={`text-sm font-medium text-destructive ${WIDE}`}>
          {error}
        </p>
      )}

      <div className={`flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${WIDE}`}>
        <p
          role="status"
          className="flex min-h-5 items-center gap-1.5 text-sm font-medium text-primary"
        >
          {status === 'sent' && (
            <>
              <IconCheck className="size-4" aria-hidden="true" />
              {t('success')}
            </>
          )}
        </p>
        <Button
          type="submit"
          size="lg"
          loading={status === 'sending'}
          rightIcon={<IconArrowRight aria-hidden="true" />}
          iconMotion="arrow"
          className="w-full sm:w-auto"
        >
          {t('submit')}
        </Button>
      </div>
    </form>
  );
}
