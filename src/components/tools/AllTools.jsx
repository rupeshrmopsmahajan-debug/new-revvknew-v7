'use client';

import { useMemo, useState } from 'react';

import { ToolCard } from './ToolCard';

export function AllTools({ tools, initialQuery = '', initialCategory = 'all' }) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);

  const categories = useMemo(() => {
    const map = new Map();
    for (const t of tools) {
      const entry = map.get(t.category) ?? {
        slug: t.category,
        name: t.categoryName ?? t.category,
        count: 0,
      };
      entry.count += 1;
      map.set(t.category, entry);
    }
    return [...map.values()];
  }, [tools]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      const inCategory = category === 'all' || t.category === category;
      const inQuery = !q || `${t.name} ${t.info} ${t.categoryName}`.toLowerCase().includes(q);
      return inCategory && inQuery;
    });
  }, [tools, query, category]);

  // Keep the URL in sync without remounting the page.
  const syncUrl = (q, c) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (c !== 'all') params.set('category', c);
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `?${qs}` : window.location.pathname);
  };

  const onQuery = (value) => {
    setQuery(value);
    syncUrl(value, category);
  };

  const onCategory = (value) => {
    setCategory(value);
    syncUrl(query, value);
  };

  const chip = (active) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      active
        ? 'bg-primary text-primary-foreground'
        : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
    }`;

  return (
    <section className="section-padding">
      <div className="content-container">
        <div className="section-head">
          <p className="section-eyebrow">Free tools</p>
          <h1 className="section-title">Marketing calculators</h1>
          <p className="section-lead">
            Quick, free calculators for the metrics every marketer tracks. Pick a tool, enter your
            numbers and get the answer instantly.
          </p>
        </div>

        <div className="mb-8 flex flex-col gap-5">
          <input
            type="search"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            placeholder="Search calculators…"
            aria-label="Search calculators"
            className="w-full rounded-full bg-muted px-5 py-3 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary sm:max-w-md"
          />

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className={chip(category === 'all')}
              onClick={() => onCategory('all')}
            >
              All ({tools.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.slug}
                type="button"
                className={chip(category === c.slug)}
                onClick={() => onCategory(c.slug)}
              >
                {c.name} ({c.count})
              </button>
            ))}
          </div>
        </div>

        {filtered.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tool, i) => (
              <div key={tool.id} className="rise" style={{ '--d': `${Math.min(i, 8) * 50}ms` }}>
                <ToolCard tool={tool} />
              </div>
            ))}
          </div>
        ) : (
          <p className="card-text rounded-lg bg-muted p-8 text-center">
            No calculators match your search.
          </p>
        )}
      </div>
    </section>
  );
}
