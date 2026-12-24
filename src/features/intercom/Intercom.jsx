'use client';

import {
  IconArrowsMaximize,
  IconArrowsMinimize,
  IconChevronDown,
  IconChevronLeft,
  IconDots,
  IconDownload,
  IconHome2,
  IconMessages,
  IconUser,
  IconX,
} from '@tabler/icons-react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import LauncherTeaser, { useTeaser } from './LauncherTeaser';
import { Button } from '@/components/ui/Button';
import { Loader } from '../../components/ui/Loader';
import { TALK } from './flow';
import Conversation from './Conversation';
import HomeTab from './HomeTab';
import MessagesTab from './MessagesTab';
import { downloadTranscript } from './transcript';
import { useChat } from './useChat';

const TABS = [
  { id: 'home', label: 'Home', Icon: IconHome2 },
  { id: 'messages', label: 'Messages', Icon: IconMessages },
];

const SIZE = {
  normal: 'h-[min(680px,calc(100dvh-7rem))] w-100',
  expanded: 'h-[calc(100dvh-7rem)] w-[min(46rem,calc(100vw-2rem))]',
};

function MenuItem({ icon: Icon, children, ...props }) {
  return (
    <button
      type="button"
      role="menuitem"
      className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm hover:bg-accent focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
      {...props}
    >
      <Icon size={16} aria-hidden="true" />
      {children}
    </button>
  );
}

// user (optional): { name, email } of the signed-in person
export function Intercom({
  title = 'RevKnew Assistant',
  brand = 'Revvknew',
  calendlyUrl = 'https://calendly.com/revvknew/new-meeting-1',
  user,
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [view, setView] = useState('home'); // home | messages | chat
  const menuRef = useRef(null);
  const chat = useChat(user);
  const teaser = useTeaser();
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (menuOpen) setMenuOpen(false);
      else setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onDown = (e) => {
      if (!menuRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [menuOpen]);

  // the panel opens at once; content appears when it arrives
  // const toggle = () => {
  //   if (!open && !chat.home) chat.loadHome();
  //   setOpen(!open);
  //   setMenuOpen(false);
  // };
  const toggle = () => {
    teaser.dismiss();
    if (!open && !chat.home) chat.loadHome();
    setOpen(!open);
    setMenuOpen(false);
  };

  const startChat = (value) => {
    setView('chat');
    chat.start(value);
  };
  const chatFromTeaser = () => {
    toggle();
    startChat();
  };
  const openChat = (id) => {
    setView('chat');
    chat.open(id);
  };

  const toggleExpanded = () => {
    setExpanded((v) => !v);
    setMenuOpen(false);
  };

  const talk = () => {
    setMenuOpen(false);
    chat.send(TALK);
  };

  const download = () => {
    setMenuOpen(false);
    downloadTranscript({ conversation: chat.conversation, brand, agent: title });
  };

  const ExpandIcon = expanded ? IconArrowsMinimize : IconArrowsMaximize;
  const expandLabel = expanded ? 'Collapse window' : 'Expand window';
  const loading = view === 'chat' ? !chat.conversation && chat.busy : !chat.home && !chat.error;

  return (
    <div className="fixed right-4 bottom-4 z-100 flex flex-col items-end gap-3">
      {open && (
        <section
          role="dialog"
          aria-label={title}
          className={`flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground shadow-2xl transition-[width,height,opacity,translate] duration-200 max-sm:fixed max-sm:inset-0 max-sm:h-dvh max-sm:w-full max-sm:rounded-none starting:translate-y-4 starting:opacity-0 ${
            expanded ? SIZE.expanded : SIZE.normal
          }`}
        >
          {view === 'chat' && (
            <header className="flex shrink-0 items-center gap-2 border-b border-border px-3 py-2.5">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Back"
                onClick={() => {
                  setMenuOpen(false);
                  setView('messages');
                }}
              >
                <IconChevronLeft size={18} />
              </Button>

              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-xs text-muted-foreground">The team can also help</p>
              </div>

              <div ref={menuRef} className="relative">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label="More options"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((v) => !v)}
                >
                  <IconDots size={18} />
                </Button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute top-full right-0 z-10 mt-1 w-56 rounded-xl border border-border bg-popover p-1 text-popover-foreground shadow-lg transition duration-150 starting:-translate-y-1 starting:opacity-0"
                  >
                    <MenuItem
                      icon={IconUser}
                      disabled={chat.busy || !chat.conversation}
                      onClick={talk}
                    >
                      {TALK}
                    </MenuItem>
                    <MenuItem icon={ExpandIcon} onClick={toggleExpanded}>
                      {expandLabel}
                    </MenuItem>
                    <MenuItem
                      icon={IconDownload}
                      disabled={!chat.conversation?.messages?.length}
                      onClick={download}
                    >
                      Download transcript
                    </MenuItem>
                  </div>
                )}
              </div>

              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close chat"
                onClick={toggle}
              >
                <IconX size={18} />
              </Button>
            </header>
          )}

          {view === 'messages' && (
            <header className="flex shrink-0 items-center justify-end gap-1 px-3 py-2">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={expandLabel}
                className="max-sm:hidden"
                onClick={toggleExpanded}
              >
                <ExpandIcon size={18} />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label="Close chat"
                onClick={toggle}
              >
                <IconX size={18} />
              </Button>
            </header>
          )}

          {chat.error && (
            <p
              role="alert"
              className="relative z-10 mx-3 mt-2 rounded-lg bg-accent px-3 py-2 text-xs text-accent-foreground"
            >
              {chat.error}
            </p>
          )}

          <div className="flex min-h-0 flex-1 flex-col">
            {loading ? (
              <Loader />
            ) : view === 'chat' ? (
              <Conversation
                conversation={chat.conversation}
                pending={chat.pending}
                busy={chat.busy}
                calendlyUrl={calendlyUrl}
                onSend={chat.send}
                onBooked={chat.booked}
              />
            ) : view === 'messages' ? (
              <MessagesTab
                conversations={chat.home?.conversations ?? []}
                onOpen={openChat}
                onNew={() => startChat()}
              />
            ) : (
              <HomeTab
                title={title}
                visitor={chat.home?.visitor ?? user}
                expanded={expanded}
                onToggleExpand={toggleExpanded}
                onStart={startChat}
                onClose={toggle}
              />
            )}
          </div>

          {view !== 'chat' && (
            <nav
              aria-label="Chat sections"
              className="grid shrink-0 grid-cols-2 gap-1 bg-muted p-1.5"
            >
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setView(id)}
                  aria-current={view === id ? 'page' : undefined}
                  className={`flex cursor-pointer flex-col items-center gap-0.5 rounded-lg py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-primary ${
                    view === id ? 'bg-card text-primary' : 'text-muted-foreground'
                  }`}
                >
                  <Icon size={20} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </nav>
          )}
        </section>
      )}
      {!open && teaser.visible && (
        <LauncherTeaser
          calendlyUrl={calendlyUrl}
          onChat={chatFromTeaser}
          onClose={teaser.dismiss}
        />
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className={`flex size-12 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${open ? 'max-sm:hidden' : ''}`}
      >
        {open ? (
          <IconChevronDown size={30} />
        ) : (
          <Image
            src="/logo/intercom/chat-white.svg"
            alt="Intercom"
            width={30}
            height={10}
            unoptimized
          />
        )}
      </button>
    </div>
  );
}
