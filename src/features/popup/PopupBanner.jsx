'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { IconSpeakerphone, IconX } from '@tabler/icons-react';
import PopupLeadForm from './PopupLeadForm';
import { markSeen } from './popup-storage';
import Link from 'next/link';

const SIZES = {
  SMALL: 'max-w-lg',
  MEDIUM: 'max-w-2xl',
  LARGE: 'max-w-3xl',
};

const track = (id, event) =>
  fetch(`/api/popups/${id}/track`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ event }),
    keepalive: true,
  }).catch(() => {});

export default function PopupBanner({ popup, onClose }) {
  const dialogRef = useRef(null);
  const converted = useRef(false);

  useEffect(() => {
    if (dialogRef.current.open) return;
    dialogRef.current.showModal();
    markSeen(popup.id);
    track(popup.id, 'view');
  }, [popup.id]);

  const { id, title, description, imageUrl, redirectUrl, size, hasForm } = popup;
  const close = () => dialogRef.current.close();

  const handleClick = () => {
    converted.current = true;
    track(id, 'click');
  };

  const handleClose = () => {
    if (!converted.current) track(id, 'close');
    onClose();
  };

  const items = description
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <dialog
      ref={dialogRef}
      onClose={handleClose}
      onClick={(e) => e.target === dialogRef.current && close()}
      aria-labelledby="popup-title"
      className={`m-auto w-[calc(100%-2rem)] overflow-hidden rounded-none bg-white p-0 text-black shadow-2xl transition duration-300 backdrop:bg-black/65 motion-reduce:transition-none starting:open:translate-y-4 starting:open:opacity-0 ${SIZES[size]}`}
    >
      <div className="grid grid-cols-1 md:grid-cols-[2fr_3fr]">
        {/* Left Panel: Close Button, Overlapping Icon/Image & Benefits */}
        <div className="relative flex flex-col items-center justify-center bg-white px-6 py-12 text-center md:py-14">
          <button
            type="button"
            onClick={close}
            aria-label="Close popup"
            className="absolute top-0 left-0 flex size-10 cursor-pointer items-center justify-center border-b-2 border-black text-black transition-colors hover:bg-black hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <IconX size={18} stroke={1.75} />
          </button>

          {imageUrl ? (
            <div className="relative mb-6 size-32 overflow-hidden rounded-full">
              <Image src={imageUrl} alt="" fill className="object-cover" />
            </div>
          ) : (
            <div className="relative mb-6 flex h-32 w-40 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute left-3 size-28 rounded-full bg-[#ff8a4c]/90"
              />
              <span
                aria-hidden="true"
                className="absolute right-3 size-28 rounded-full bg-[#ff2e93]/90"
              />
              <span
                aria-hidden="true"
                className="relative flex size-24 items-center justify-center rounded-full bg-[#ff5b45] text-white"
              >
                <IconSpeakerphone size={42} stroke={2} />
              </span>
            </div>
          )}

          <p className="mb-3 hidden text-sm font-bold text-foreground md:block">
            Monthly you&apos;ll receive
          </p>

          {/* <ul className="space-y-1.5 text-xs text-neutral-600">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul> */}
          <ul className="hidden space-y-1.5 text-xs text-neutral-600 md:block">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Right Panel: Bold Heading, Form & Bottom Link */}
        <div className="flex flex-col justify-between bg-primary px-8 pt-10 pb-5 text-background sm:px-10 sm:pt-12">
          <div className="my-auto">
            <h2
              id="popup-title"
              className="mb-6 text-3xl leading-[1.08] font-extrabold text-background sm:text-[2.2rem]"
            >
              {title}
            </h2>

            {hasForm ? (
              <PopupLeadForm popupId={id} onSuccess={() => (converted.current = true)} />
            ) : (
              redirectUrl && (
                <a
                  href={redirectUrl}
                  onClick={handleClick}
                  className="inline-block bg-black px-7 py-3.5 text-sm font-bold text-white transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Explore now
                </a>
              )
            )}
          </div>

          {redirectUrl && (
            <p className="mt-8 text-right text-[11px] font-medium text-black/85">
              Looking for our Article RSS Feed?{' '}
              <Link
                href="/"
                onClick={handleClick}
                className="underline underline-offset-2 hover:text-black"
              >
                Subscribe here
              </Link>
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
