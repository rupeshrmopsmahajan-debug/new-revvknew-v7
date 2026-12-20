'use client';

import { useState } from 'react';
import { IconArrowRight } from '@tabler/icons-react';
import { Button } from '../ui/Button';

export function NewsLetter() {
  const [email, setEmail] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, jobTitle }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        setStatus({
          type: 'error',
          message: data.message || 'Could not subscribe. Please try again.',
        });
        return;
      }

      setEmail('');
      setJobTitle('');
      setStatus({
        type: 'success',
        message: 'Thanks for subscribing!',
      });
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error. Please try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding bg-background text-foreground">
      <div className="content-container">
        <div className="rounded-lg bg-muted px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="section-title mt-4">
              Subscribe{' '}
              <span className="inline-block bg-linear-to-t from-primary to-secondary/40 bg-left bg-no-repeat p-1 text-white">
                newsletter
              </span>
            </h2>

            <p className="section-lead mt-3 max-w-lg">
              A visual collection of our most recent works - each piece crafted with intention,
              emotion, and style.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex w-full max-w-2xl flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="h-12 w-full flex-1 rounded-full bg-background px-5 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-60"
              />

              <input
                type="text"
                disabled={loading}
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Your job title"
                aria-label="Job title"
                className="h-12 w-full flex-1 rounded-full bg-background px-5 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:opacity-60"
              />

              <Button
                type="submit"
                variant="default"
                size="lg"
                pill
                shiny
                loading={loading}
                rightIcon={<IconArrowRight stroke={2} />}
                iconMotion="arrow"
              >
                {loading ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>

            {status.message && (
              <p
                role="status"
                aria-live="polite"
                className={`mt-4 text-sm font-medium ${
                  status.type === 'success' ? 'text-primary' : 'text-destructive'
                }`}
              >
                {status.message}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
