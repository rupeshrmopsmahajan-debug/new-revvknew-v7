'use client';

import { useEffect, useRef, useState } from 'react';
import { Loader } from '../../components/ui/Loader';

const ORIGIN = 'https://calendly.com/revvknew/new-meeting-1';

export default function Calendar({ url, onBooked }) {
  const frame = useRef(null);
  const [loaded, setLoaded] = useState(false);

  const src = `${url}?embed_type=Inline&embed_domain=${window.location.hostname}&hide_gdpr_banner=1`;

  useEffect(() => {
    const listen = (event) => {
      if (event.origin !== ORIGIN || event.source !== frame.current?.contentWindow) return;
      if (event.data?.event === 'calendly.event_scheduled') onBooked();
    };
    window.addEventListener('message', listen);
    return () => window.removeEventListener('message', listen);
  }, [onBooked]);

  return (
    <div className="relative h-130 overflow-hidden rounded-lg bg-muted">
      {!loaded && <Loader label="Loading calendar" />}
      <iframe
        ref={frame}
        src={src}
        title="Schedule a meeting"
        onLoad={() => setLoaded(true)}
        className="absolute inset-0 size-full"
      />
    </div>
  );
}
