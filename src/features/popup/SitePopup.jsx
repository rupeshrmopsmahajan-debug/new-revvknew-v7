'use client';

import { useEffect, useState } from 'react';
import PopupBanner from './PopupBanner';
import { seenRecently } from './popup-storage';

export default function SitePopup() {
  const [queue, setQueue] = useState([]);
  const [visible, setVisible] = useState(false);
  const current = queue[0];

  useEffect(() => {
    const controller = new AbortController();

    fetch('/api/popups', { signal: controller.signal })
      .then((res) => res.json())
      .then(({ data }) => setQueue((data ?? []).filter((p) => !seenRecently(p.id))))
      .catch(() => {});

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!current) return;
    const timer = setTimeout(() => setVisible(true), current.delaySeconds * 1000);
    return () => clearTimeout(timer);
  }, [current]);

  const next = () => {
    setVisible(false);
    setQueue((q) => q.slice(1));
  };

  if (!visible || !current) return null;

  return <PopupBanner key={current.id} popup={current} onClose={next} />;
}
