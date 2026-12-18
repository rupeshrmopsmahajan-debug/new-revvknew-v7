'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

import { chatApi } from './api';

export function useChat(user) {
  const [home, setHome] = useState(null);
  const [conversation, setConversation] = useState(null);
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState('');
  const [error, setError] = useState('');
  const lock = useRef(false);

  const run = useCallback(async (task) => {
    if (lock.current) return false;
    lock.current = true;
    setBusy(true);
    setError('');
    try {
      await task();
      return true;
    } catch (err) {
      setError(err.message || 'Something went wrong');
      return false;
    } finally {
      lock.current = false;
      setBusy(false);
      setPending('');
    }
  }, []);

  const loadHome = useCallback(
    () =>
      chatApi()
        .then(({ visitor, conversations }) => setHome({ visitor, conversations }))
        .catch((err) => setError(err.message || 'Could not load the chat')),
    [],
  );

  useEffect(() => {
    const timer = setTimeout(loadHome, 1500);
    return () => clearTimeout(timer);
  }, [loadHome]);

  const save = (next) => {
    setConversation(next);
    const summary = {
      id: next.id,
      updatedAt: next.updatedAt,
      preview: next.messages.at(-1)?.text ?? '',
    };
    setHome((current) => ({
      visitor: current?.visitor ?? null,
      conversations: [summary, ...(current?.conversations ?? []).filter((c) => c.id !== next.id)],
    }));
  };

  const start = (value = '') => {
    setConversation(null);
    setPending(value);
    return run(async () => save((await chatApi('', { value, user })).conversation));
  };

  const open = (id) => {
    setConversation(null);
    return run(async () => setConversation((await chatApi(`/${id}`)).conversation));
  };

  const send = (value) => {
    if (!conversation || lock.current) return false;
    setPending(value);
    return run(async () => save((await chatApi(`/${conversation.id}`, { value })).conversation));
  };

  const booked = () =>
    run(async () => save((await chatApi(`/${conversation.id}`, { event: 'booked' })).conversation));

  return { home, conversation, busy, pending, error, loadHome, start, open, send, booked };
}
