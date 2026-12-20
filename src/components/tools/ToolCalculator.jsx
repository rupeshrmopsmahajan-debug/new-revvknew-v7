'use client';

import { useMemo, useState } from 'react';

import { Button } from '@/components/ui/Button';

// Change this one constant to switch the currency symbol everywhere.
const CURRENCY = '₹';
const LOCALE = 'en-IN';

/* ---------- helpers ---------- */
const toNum = (v) => {
  if (v === '' || v === null || v === undefined) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
const div = (a, b) => (a === null || b === null || b === 0 ? null : a / b);
const mul = (...xs) => (xs.some((x) => x === null) ? null : xs.reduce((p, c) => p * c, 1));
const sub = (a, b) => (a === null || b === null ? null : a - b);
const pct = (x) => (x === null ? null : x * 100);

/* ---------- calculation engines (keyed by calculator.engine in the JSON) ---------- */
const ENGINES = {
  roas: ({ revenue, spend }) => {
    const roas = div(revenue, spend);
    return { roas, roasPercent: pct(roas), net: sub(revenue, spend) };
  },

  frequency: ({ impressions, reach }) => ({ frequency: div(impressions, reach) }),

  cac: ({ cost, customers }) => ({ cac: div(cost, customers) }),

  cpc: ({ cost, clicks }) => ({ cpc: div(cost, clicks) }),

  cpl: ({ cost, leads }) => ({ cpl: div(cost, leads) }),

  cpm: ({ cost, impressions }) => {
    const v = div(cost, impressions);
    return { cpm: v === null ? null : v * 1000 };
  },

  ctr: ({ clicks, impressions }) => {
    const ctr = pct(div(clicks, impressions));
    return { ctr, per1000: ctr === null ? null : ctr * 10 };
  },

  churn: ({ start, lost }) => {
    const rate = pct(div(lost, start));
    return {
      churn: rate,
      retention: rate === null ? null : 100 - rate,
      lifetime: rate === null || rate === 0 ? null : 100 / rate,
    };
  },

  ltv: ({ aov, frequency, lifespan, margin }) => {
    const annual = mul(aov, frequency);
    const lifetimeRevenue = mul(annual, lifespan);
    const m = margin === null ? 100 : margin;
    return {
      ltv: lifetimeRevenue === null ? null : lifetimeRevenue * (m / 100),
      annual,
      lifetimeRevenue,
    };
  },

  leadToClose: ({ leads, closed }) => ({
    rate: pct(div(closed, leads)),
    leadsPerDeal: div(leads, closed),
  }),

  mqlToSql: ({ mqls, sqls }) => ({
    rate: pct(div(sqls, mqls)),
    mqlsPerSql: div(mqls, sqls),
  }),

  marketingRoi: ({ revenue, cogs, cost }) => {
    if (revenue === null || cost === null) return { roi: null, profit: null, ratio: null };
    const profit = revenue - (cogs ?? 0) - cost;
    const ratio = div(profit, cost);
    return { roi: pct(ratio), profit, ratio };
  },
};

/* ---------- formatting ---------- */
const nf = new Intl.NumberFormat(LOCALE, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmt = (v, format) => {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—';
  switch (format) {
    case 'currency':
      return `${CURRENCY}${nf.format(v)}`;
    case 'percent':
      return `${nf.format(v)}%`;
    case 'ratio':
      return `${nf.format(v)}x`;
    default:
      return nf.format(v);
  }
};

/* ---------- component ---------- */
export function ToolCalculator({ calculator }) {
  const { engine, inputs = [], results = [] } = calculator;

  const defaults = useMemo(
    () => Object.fromEntries(inputs.map((i) => [i.key, i.defaultValue ?? ''])),
    [inputs],
  );
  const blanks = useMemo(() => Object.fromEntries(inputs.map((i) => [i.key, ''])), [inputs]);

  const [values, setValues] = useState(defaults);

  const output = useMemo(() => {
    const run = ENGINES[engine];
    if (!run) return {};
    const parsed = Object.fromEntries(inputs.map((i) => [i.key, toNum(values[i.key])]));
    return run(parsed);
  }, [engine, inputs, values]);

  const primary = results.find((r) => r.primary) ?? results[0];
  const secondary = results.filter((r) => r !== primary);

  return (
    <div className="rounded-lg bg-muted p-5 sm:p-6">
      <h2 className="card-title mb-5">Calculator</h2>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        {inputs.map((input) => (
          <label key={input.key} className="block space-y-2">
            <span className="text-sm font-medium text-foreground">{input.label}</span>
            <span className="flex items-center gap-2 rounded-md bg-background px-4 py-3 focus-within:outline-2 focus-within:outline-primary">
              {input.prefix && (
                <span className="text-muted-foreground">
                  {input.prefix === 'currency' ? CURRENCY : input.prefix}
                </span>
              )}
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={values[input.key]}
                placeholder={input.placeholder}
                onChange={(e) => setValues((v) => ({ ...v, [input.key]: e.target.value }))}
                className="w-full bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
              />
              {input.suffix && <span className="text-muted-foreground">{input.suffix}</span>}
            </span>
          </label>
        ))}
      </form>

      <div className="mt-6 space-y-3">
        {primary && (
          <div className="rounded-lg bg-primary p-5 text-primary-foreground">
            <p className="text-sm opacity-90">{primary.label}</p>
            <p className="mt-1 text-3xl font-medium tracking-tight">
              {fmt(output[primary.key], primary.format)}
            </p>
          </div>
        )}

        {secondary.length > 0 && (
          <div className="grid gap-3 sm:grid-cols-2">
            {secondary.map((r) => (
              <div key={r.key} className="rounded-lg bg-background p-4">
                <p className="text-xs text-muted-foreground">{r.label}</p>
                <p className="mt-1 text-lg font-medium text-foreground">
                  {fmt(output[r.key], r.format)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button type="button" pill fullWidth onClick={() => setValues(defaults)}>
          Reset example
        </Button>
        <Button type="button" variant="secondary" pill fullWidth onClick={() => setValues(blanks)}>
          Clear
        </Button>
      </div>
    </div>
  );
}
