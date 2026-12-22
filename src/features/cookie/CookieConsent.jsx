'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { IconSettings } from '@tabler/icons-react';
import { Link } from '@/features/i18n/navigation';
import { Button } from '@/components/ui/Button';

const STORAGE_KEY = 'cookie-consent';
const VERSION = '1';
const DELAY_MS = 2000;
const OPEN_EVENT = 'cookie-consent:open';

function readStored() {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function writeStored(prefs) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: VERSION, prefs }));
  } catch {
    // Storage unavailable (private mode / quota).
  }
}

function saveToServer(action, preferences) {
  fetch('/api/cookie-consent', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ version: VERSION, action, preferences }),
    keepalive: true,
  }).catch((err) => console.error('Consent not saved:', err));
}

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function ConsentSwitch({ checked, disabled, onChange, labelledBy }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-60 ${
        checked ? 'bg-primary' : 'bg-muted-foreground/30'
      }`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none block h-4.5 w-4.5 rounded-full bg-white shadow-sm transition-transform ${
          checked ? 'translate-x-5 rtl:-translate-x-5' : 'translate-x-0.5 rtl:-translate-x-0.5'
        }`}
      />
    </button>
  );
}

export function CookieConsent({ labels, categories }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [prefs, setPrefs] = useState({});

  useEffect(() => {
    if (readStored()?.version === VERSION) return undefined;

    const timer = setTimeout(() => setOpen(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleOpen = () => {
      const stored = readStored();
      if (stored?.prefs) setPrefs(stored.prefs);
      setExpanded(true);
      setOpen(true);
    };

    window.addEventListener(OPEN_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_EVENT, handleOpen);
  }, []);

  const commit = useCallback(
    (action, isEnabled) => {
      const next = Object.fromEntries(
        categories.map((c) => [c.id, Boolean(c.required || isEnabled(c.id))]),
      );

      writeStored(next);
      saveToServer(action, next);
      setPrefs(next);
      setOpen(false);
      setExpanded(false);
    },
    [categories],
  );

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && expanded) {
      e.stopPropagation();
      setExpanded(false);
    }
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      onKeyDown={handleKeyDown}
      className="rise fixed inset-x-3 bottom-3 z-60 flex max-h-[calc(100svh-1.5rem)] flex-col gap-4 overflow-y-auto rounded-lg border border-border bg-card p-4 text-card-foreground shadow-xl sm:inset-x-auto sm:inset-s-4 sm:bottom-4 sm:max-h-[calc(100svh-2rem)] sm:w-full sm:max-w-sm sm:p-5 md:max-w-md"
    >
      <div className="flex flex-col gap-2">
        <h2 id="cookie-consent-title" className="card-title flex items-center gap-2">
          <Image
            src="/logo/cookie/cookieImage.svg"
            alt=""
            width={28}
            height={28}
            aria-hidden="true"
            className="size-7 shrink-0 object-contain"
          />
          {labels.title}
        </h2>

        <p id="cookie-consent-description" className="card-text">
          {labels.description}{' '}
          <Link
            href="/privacy-policy#third-party-cookies"
            className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {labels.privacy}
          </Link>
        </p>
      </div>

      {expanded && (
        <ul className="flex flex-col gap-2 rounded-md border border-border bg-background p-2 sm:p-2.5">
          {categories.map((c) => {
            const labelId = `cookie-consent-${c.id}-label`;

            return (
              <li
                key={c.id}
                className="flex items-start justify-between gap-3 rounded-sm bg-card p-2.5 sm:gap-4 sm:p-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span id={labelId} className="text-sm font-medium text-foreground">
                      {c.name}
                    </span>
                    {c.required && <span className="tag">{labels.alwaysOn}</span>}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {c.description}
                  </p>
                </div>

                <ConsentSwitch
                  checked={Boolean(c.required || prefs[c.id])}
                  disabled={c.required}
                  labelledBy={labelId}
                  onChange={(value) => setPrefs((prev) => ({ ...prev, [c.id]: value }))}
                />
              </li>
            );
          })}
        </ul>
      )}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center">
        {expanded ? (
          <Button
            size="sm"
            variant="soft"
            fullWidth
            className="sm:w-auto"
            onClick={() => commit('custom', (id) => prefs[id])}
          >
            {labels.save}
          </Button>
        ) : (
          <Button
            size="sm"
            variant="ghost"
            fullWidth
            className="text-muted-foreground sm:w-auto"
            leftIcon={<IconSettings size={16} stroke={1.75} />}
            onClick={() => setExpanded(true)}
          >
            {labels.manage}
          </Button>
        )}

        <Button
          size="sm"
          fullWidth
          className="sm:ms-auto sm:w-auto"
          onClick={() => commit('accept_all', () => true)}
        >
          {labels.acceptAll}
        </Button>
      </div>
    </div>
  );
}
