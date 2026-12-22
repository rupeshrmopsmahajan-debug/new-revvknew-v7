'use client';

import { useState } from 'react';
import slugify from 'slugify';
import {
  IconArrowDown,
  IconArrowUp,
  IconCheck,
  IconChevronDown,
  IconEye,
  IconEyeOff,
  IconPlus,
  IconRefresh,
  IconTrash,
} from '@tabler/icons-react';

import { BlockPreview } from './BlockPreview';
import { BLOCKS, BLOCK_MAP, UNIQUE_BLOCKS } from './blockRegistry';
import { Field, Section, SelectInput, TextArea, TextInput, Toggle } from './fields';

const PAGE_TYPES = [
  { value: 'expertise', label: 'Expertise' },
  { value: 'methodology', label: 'Methodology' },
  { value: 'vertical', label: 'Vertical' },
];
// Keep in sync with routing.locales
const LOCALES = [{ value: 'en', label: 'English' }];

const INITIAL_FORM = {
  type: 'expertise',
  locale: 'en',
  title: '',
  seoTitle: '',
  seoDescription: '',
  seoImage: '',
  keywords: '', // comma separated
  noIndex: false,
  published: true,
};

const pretty = (v) => JSON.stringify(v, null, 2);

const newBlock = (key, open = true) => ({
  uid: Math.random().toString(36).slice(2, 9),
  key,
  open,
  view: 'json', // 'json' | 'preview'
  text: pretty(BLOCK_MAP[key].sample),
});

/** → { data } or { error }. Section data must be a JSON object. */
function parse(text) {
  try {
    const data = JSON.parse(text);
    if (data && typeof data === 'object' && !Array.isArray(data)) return { data };
    return { error: 'Must be a JSON object, like { "heading": "…" }.' };
  } catch (e) {
    return { error: e.message };
  }
}

function IconButton({ icon: Icon, label, danger, ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid size-9 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-background disabled:pointer-events-none disabled:opacity-30 ${
        danger ? 'hover:text-destructive' : 'hover:text-foreground'
      }`}
      {...props}
    >
      <Icon className="size-4" stroke={2} />
    </button>
  );
}

export function ServiceBuilder() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [blocks, setBlocks] = useState(() => [newBlock(BLOCKS[0].key)]);
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [created, setCreated] = useState(null);
  const [previewPage, setPreviewPage] = useState(false);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));
  const slug = slugify(form.title, { lower: true, strict: true, trim: true });
  const used = new Set(blocks.map((b) => b.key));
  const remaining = BLOCKS.filter((b) => !used.has(b.key));

  /* ---------- blocks ---------- */
  const patch = (uid, p) => setBlocks((bs) => bs.map((b) => (b.uid === uid ? { ...b, ...p } : b)));
  const remove = (uid) => setBlocks((bs) => bs.filter((b) => b.uid !== uid));
  const add = (key) => setBlocks((bs) => [...bs, newBlock(key)]);
  const addAll = () =>
    setBlocks((bs) => [
      ...bs,
      ...BLOCKS.filter((b) => !bs.some((x) => x.key === b.key)).map((b) => newBlock(b.key, false)),
    ]);
  const move = (i, dir) =>
    setBlocks((bs) => {
      const next = [...bs];
      const to = i + dir;
      if (to < 0 || to >= next.length) return bs;
      [next[i], next[to]] = [next[to], next[i]];
      return next;
    });

  /* ---------- submit ---------- */
  const validate = () => {
    const out = [];
    if (!form.title.trim()) out.push('Add a page title.');
    else if (!slug) out.push('The title needs at least one letter or number.');
    if (!blocks.length) out.push('Add at least one section.');
    blocks.forEach((b, i) => {
      const { error } = parse(b.text);
      if (error) out.push(`Section ${i + 1} (${BLOCK_MAP[b.key].label}): ${error}`);
    });
    return out;
  };

  const buildPayload = () => {
    const keywords = form.keywords
      .split(',')
      .map((k) => k.trim())
      .filter(Boolean);
    const seo = { noIndex: form.noIndex };
    if (form.seoTitle.trim()) seo.title = form.seoTitle.trim();
    if (form.seoDescription.trim()) seo.description = form.seoDescription.trim();
    if (form.seoImage.trim()) seo.image = form.seoImage.trim();
    if (keywords.length) seo.keywords = keywords;

    return {
      type: form.type,
      locale: form.locale,
      title: form.title.trim(),
      seo,
      blocks: blocks.map((b) => ({ key: b.key, data: parse(b.text).data })),
      published: form.published,
    };
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const problems = validate();
    setErrors(problems);
    if (problems.length) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/servicePages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildPayload()),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.data) {
        setErrors([json?.error ?? `Something went wrong (${res.status}).`]);
      } else {
        setCreated(json.data);
      }
    } catch {
      setErrors(['Could not reach the server. Try again.']);
    } finally {
      setSubmitting(false);
    }
  };

  const reset = () => {
    setForm(INITIAL_FORM);
    setBlocks([newBlock(BLOCKS[0].key)]);
    setErrors([]);
    setCreated(null);
    setPreviewPage(false);
  };

  /* ---------- success ---------- */
  if (created) {
    return (
      <div className="grid max-w-2xl gap-5 rounded-4xl bg-accent/50 p-8 sm:p-10" role="status">
        <span className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
          <IconCheck className="size-6" stroke={2.5} />
        </span>
        <div>
          <h2 className="card-title">{created.published ? 'Page created' : 'Draft saved'}</h2>
          <p className="card-text mt-1">
            “{created.title}” saved as {created.type.toLowerCase()} / {created.slug} (
            {created.locale}).
            {created.published ? '' : ' It stays hidden until published.'}
          </p>
        </div>
        <button
          type="button"
          onClick={reset}
          className="w-fit rounded-full bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          Create another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start"
    >
      {errors.length ? (
        <div
          role="alert"
          className="rounded-3xl bg-destructive/10 p-5 text-sm text-destructive lg:col-span-2"
        >
          <p className="font-medium">
            Fix {errors.length === 1 ? 'this' : `these ${errors.length} things`} to continue:
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errors.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* ---------- Main ---------- */}
      <div className="grid min-w-0 gap-6">
        <Section title="Page">
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Type" required>
              <SelectInput
                value={form.type}
                onChange={(e) => set({ type: e.target.value })}
                options={PAGE_TYPES}
              />
            </Field>
            <Field label="Language" required>
              <SelectInput
                value={form.locale}
                onChange={(e) => set({ locale: e.target.value })}
                options={LOCALES}
              />
            </Field>
            <Field label="Title" required>
              <TextInput
                value={form.title}
                onChange={(e) => set({ title: e.target.value })}
                placeholder="Real Estate & Infrastructure"
              />
            </Field>
          </div>
          <p className="-mt-2 text-xs text-muted-foreground">
            Slug: <span className="text-foreground">{slug || 'made-from-the-title'}</span>
          </p>
        </Section>

        <Section
          plain
          title="Sections"
          description="Pick the sections you want, then edit each one's JSON. Every section starts from an example."
        >
          {/* picker */}
          <div className="rounded-3xl bg-accent/40 p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-foreground">
                Add a section{' '}
                <span className="font-normal text-muted-foreground">
                  · {used.size} of {BLOCKS.length} used
                </span>
              </p>
              {UNIQUE_BLOCKS && remaining.length > 1 ? (
                <button
                  type="button"
                  onClick={addAll}
                  className="text-xs font-medium text-primary transition-opacity hover:opacity-80"
                >
                  Add all remaining ({remaining.length})
                </button>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              {BLOCKS.map((b) => {
                const taken = UNIQUE_BLOCKS && used.has(b.key);
                return (
                  <button
                    key={b.key}
                    type="button"
                    disabled={taken}
                    onClick={() => add(b.key)}
                    title={b.description}
                    className="flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground disabled:pointer-events-none disabled:text-muted-foreground disabled:opacity-60"
                  >
                    {taken ? (
                      <IconCheck className="size-3.5" stroke={2.5} />
                    ) : (
                      <IconPlus className="size-3.5" stroke={2.5} />
                    )}
                    {b.label}
                  </button>
                );
              })}
            </div>
          </div>

          {blocks.length === 0 ? (
            <p className="rounded-3xl bg-muted px-6 py-12 text-center text-sm text-muted-foreground">
              No sections yet. Pick one above.
            </p>
          ) : null}

          {/* blocks */}
          {blocks.map((b, i) => {
            const def = BLOCK_MAP[b.key];
            const { error, data } = parse(b.text);
            return (
              <div key={b.uid} className="rounded-3xl bg-muted p-2">
                <div className="flex items-center justify-between gap-2 pe-2">
                  <button
                    type="button"
                    onClick={() => patch(b.uid, { open: !b.open })}
                    aria-expanded={b.open}
                    className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl px-4 py-3 text-start"
                  >
                    <IconChevronDown
                      className={`size-4 shrink-0 text-muted-foreground transition-transform ${b.open ? '' : '-rotate-90'}`}
                      stroke={2}
                    />
                    <span className="text-sm text-muted-foreground">{i + 1}</span>
                    <span className="truncate text-sm font-medium text-foreground">
                      {def.label}
                    </span>
                    <code className="hidden rounded-full bg-background px-2.5 py-0.5 text-xs text-muted-foreground sm:inline">
                      {b.key}
                    </code>
                    {error ? (
                      <span className="rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs text-destructive">
                        Invalid JSON
                      </span>
                    ) : null}
                  </button>
                  <div className="flex shrink-0">
                    <IconButton
                      icon={IconArrowUp}
                      label={`Move ${def.label} up`}
                      disabled={i === 0}
                      onClick={() => move(i, -1)}
                    />
                    <IconButton
                      icon={IconArrowDown}
                      label={`Move ${def.label} down`}
                      disabled={i === blocks.length - 1}
                      onClick={() => move(i, 1)}
                    />
                    <IconButton
                      icon={IconTrash}
                      label={`Delete ${def.label}`}
                      danger
                      onClick={() => remove(b.uid)}
                    />
                  </div>
                </div>

                {b.open ? (
                  <div className="grid gap-3 px-4 pt-1 pb-4 sm:px-5">
                    <p className="text-xs text-muted-foreground">{def.description}</p>

                    {/* JSON / Preview switch */}
                    <div
                      role="tablist"
                      aria-label={`${def.label} view`}
                      className="flex w-fit gap-1 rounded-full bg-background p-1"
                    >
                      {[
                        { id: 'json', label: 'Edit JSON' },
                        { id: 'preview', label: 'Preview' },
                      ].map((v) => (
                        <button
                          key={v.id}
                          type="button"
                          role="tab"
                          aria-selected={b.view === v.id}
                          onClick={() => patch(b.uid, { view: v.id })}
                          className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                            b.view === v.id
                              ? 'bg-primary text-primary-foreground'
                              : 'text-muted-foreground hover:text-foreground'
                          }`}
                        >
                          {v.label}
                        </button>
                      ))}
                    </div>

                    {b.view === 'preview' ? (
                      <div className="max-h-[70vh] overflow-auto rounded-2xl bg-background">
                        <BlockPreview blockKey={b.key} text={b.text} />
                      </div>
                    ) : (
                      <>
                        {def.notes ? (
                          <p className="rounded-2xl bg-background px-4 py-3 text-xs text-muted-foreground">
                            {def.notes}
                          </p>
                        ) : null}
                        <TextArea
                          value={b.text}
                          onChange={(e) => patch(b.uid, { text: e.target.value })}
                          rows={Math.min(24, Math.max(8, b.text.split('\n').length + 1))}
                          spellCheck={false}
                          aria-label={`${def.label} JSON`}
                          aria-invalid={!!error}
                          className={`font-mono text-[0.8125rem] ${error ? 'ring-2 ring-destructive/50' : ''}`}
                        />
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          {error ? (
                            <p role="alert" className="text-sm text-destructive">
                              {error}
                            </p>
                          ) : (
                            <button
                              type="button"
                              onClick={() => patch(b.uid, { text: pretty(data) })}
                              className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                            >
                              Valid JSON · Format
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => patch(b.uid, { text: pretty(def.sample) })}
                            className="flex items-center gap-1.5 rounded-full bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                          >
                            <IconRefresh className="size-4" stroke={2} />
                            Reset to example
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ) : null}
              </div>
            );
          })}
        </Section>

        {/* Full page preview */}
        {previewPage ? (
          <Section
            plain
            title="Page preview"
            description="All sections, in order, as visitors will see them."
          >
            <div className="overflow-hidden rounded-3xl bg-background">
              {blocks.map((b) => (
                <BlockPreview key={b.uid} blockKey={b.key} text={b.text} />
              ))}
            </div>
          </Section>
        ) : null}
      </div>

      {/* ---------- Sidebar ---------- */}
      <aside className="grid gap-6">
        <Section title="Visibility">
          <Toggle
            label="Published"
            description={
              form.published
                ? 'Visible on the site once saved.'
                : 'Saved as a draft, hidden from the site.'
            }
            checked={form.published}
            onChange={(published) => set({ published })}
          />
          <Toggle
            label="Hide from search engines"
            description={
              form.noIndex ? 'Adds noindex to this page.' : 'Search engines can index it.'
            }
            checked={form.noIndex}
            onChange={(noIndex) => set({ noIndex })}
          />
        </Section>

        <Section title="Search appearance">
          <Field label="SEO title" hint={`${form.seoTitle.length}/60`}>
            <TextInput
              value={form.seoTitle}
              onChange={(e) => set({ seoTitle: e.target.value })}
              placeholder="Real Estate Marketing | Paidin"
            />
          </Field>
          <Field label="SEO description" hint={`${form.seoDescription.length}/160`}>
            <TextArea
              rows={3}
              value={form.seoDescription}
              onChange={(e) => set({ seoDescription: e.target.value })}
            />
          </Field>
          <Field label="Share image" hint="URL or /path">
            <TextInput
              value={form.seoImage}
              onChange={(e) => set({ seoImage: e.target.value })}
              placeholder="/og/real-estate.png"
            />
          </Field>
          <Field label="Keywords" hint="Comma separated">
            <TextInput
              value={form.keywords}
              onChange={(e) => set({ keywords: e.target.value })}
              placeholder="real estate, infrastructure"
            />
          </Field>
        </Section>
      </aside>

      {/* ---------- Action bar ---------- */}
      <div className="sticky bottom-4 z-10 flex items-center justify-between gap-3 rounded-full bg-foreground py-2 ps-6 pe-2 text-background lg:col-span-2">
        <p className="min-w-0 truncate text-sm">
          <span className="font-medium">{form.published ? 'Published' : 'Draft'}</span>
          <span className="text-background/60">
            {' '}
            · {blocks.length} {blocks.length === 1 ? 'section' : 'sections'}
          </span>
        </p>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setPreviewPage((v) => !v)}
            aria-pressed={previewPage}
            className="hidden items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-background/80 transition-colors hover:text-background sm:flex"
          >
            {previewPage ? (
              <IconEyeOff className="size-4" stroke={2} />
            ) : (
              <IconEye className="size-4" stroke={2} />
            )}
            {previewPage ? 'Hide preview' : 'Preview page'}
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {submitting ? 'Saving…' : form.published ? 'Publish page' : 'Save draft'}
          </button>
        </div>
      </div>
    </form>
  );
}
