'use client';

import { IconSend } from '@tabler/icons-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { Button } from '@/components/ui/Button';
import Calendar from './Calendar';

const bubble =
  'max-w-[85%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line wrap-break-word';

function Bubble({ role, children }) {
  return (
    <li
      className={`${bubble} transition duration-200 starting:translate-y-2 starting:opacity-0 ${
        role === 'user'
          ? 'self-end rounded-br-sm bg-primary text-primary-foreground'
          : 'self-start rounded-bl-sm bg-muted'
      }`}
    >
      {children}
    </li>
  );
}

export default function Conversation({
  conversation,
  pending,
  busy,
  calendlyUrl,
  onSend,
  onBooked,
}) {
  const [text, setText] = useState('');
  const end = useRef(null);
  const { messages = [], prompt } = conversation ?? {};

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' });
  }, [messages.length, pending]);

  const submit = async (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value || busy) return;
    setText('');
    if (!(await onSend(value))) setText(value);
  };

  return (
    <>
      <div
        className="min-h-0 flex-1 scrollbar-thin space-y-3 overflow-y-auto overscroll-contain px-4 py-4"
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <ul aria-live="polite" className="flex flex-col gap-3">
          {messages.map((message) => (
            <Bubble key={message.id} role={message.role}>
              {message.text}
            </Bubble>
          ))}
          {pending && <Bubble role="user">{pending}</Bubble>}
        </ul>

        {busy && (
          <div
            role="status"
            aria-label="Typing"
            className="flex w-fit gap-1.5 rounded-xl bg-muted px-4 py-4"
          >
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                style={{ animationDelay: `${delay}ms` }}
                className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
              />
            ))}
          </div>
        )}

        {!busy && prompt && (
          <>
            <div className="flex flex-wrap justify-end gap-2">
              {prompt.options.map((option) => (
                <Button
                  key={option}
                  type="button"
                  variant="soft"
                  size="sm"
                  pill
                  onClick={() => onSend(option)}
                >
                  {option}
                </Button>
              ))}
            </div>
            {prompt.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm font-medium text-primary underline underline-offset-4"
              >
                {link.label}
              </Link>
            ))}
            {prompt.calendly && calendlyUrl && <Calendar url={calendlyUrl} onBooked={onBooked} />}
          </>
        )}
        <div ref={end} />
      </div>

      <form onSubmit={submit} className="flex items-center gap-2 p-3">
        <input
          type={prompt?.input === 'email' ? 'email' : 'text'}
          value={text}
          maxLength={1000}
          onChange={(e) => setText(e.target.value)}
          placeholder={prompt?.input === 'email' ? 'you@company.com' : 'Type your message…'}
          aria-label="Your message"
          className="min-w-0 flex-1 rounded-full bg-muted px-4 py-3 text-base outline-none placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary sm:text-sm"
        />
        <Button
          type="submit"
          size="icon"
          pill
          disabled={busy || !text.trim()}
          aria-label="Send message"
        >
          <IconSend size={18} aria-hidden="true" />
        </Button>
      </form>
    </>
  );
}
