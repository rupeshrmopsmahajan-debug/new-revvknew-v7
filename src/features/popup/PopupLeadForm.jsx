'use client';

import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { IconMail } from '@tabler/icons-react';

const ROLES = ['Founder', 'Marketer', 'Developer', 'Student', 'Other'];

const control =
  'w-full rounded-none bg-white px-4 py-3.5 text-sm text-black outline-none placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-black';

export default function PopupLeadForm({ popupId, onSuccess }) {
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget));
    setStatus('loading');
    setError('');

    try {
      const res = await fetch(`/api/popups/${popupId}/lead`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      setStatus('done');
      onSuccess();
    } catch (err) {
      setStatus('idle');
      setError(err.message || 'Something went wrong');
    }
  };

  if (status === 'done') {
    return (
      <div role="status" className="bg-black px-5 py-4 text-sm font-semibold text-white">
        Thank you, you are on the list!
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <input
        type="email"
        name="email"
        required
        autoComplete="email"
        placeholder="you@company.com"
        aria-label="Email address"
        className={control}
      />

      <select name="role" required defaultValue="" aria-label="Your role" className={control}>
        <option value="" disabled>
          Select your role
        </option>
        {ROLES.map((role) => (
          <option key={role} value={role}>
            {role}
          </option>
        ))}
      </select>

      {error && (
        <p role="alert" className="bg-black/90 px-3 py-2 text-xs font-medium text-white">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={status === 'loading'}
        variant="secondary"
        rightIcon={<IconMail stroke={2} />}
        iconMotion="mail"
      >
        {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
      </Button>
    </form>
  );
}
