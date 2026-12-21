'use client';

export const controlClass =
  'w-full rounded-2xl border-0 bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-primary/40';

export function Section({ title, description, plain = false, children }) {
  return (
    <section className={plain ? '' : 'rounded-4xl bg-muted p-6 sm:p-8'}>
      {title ? <h2 className="card-title">{title}</h2> : null}
      {description ? <p className="card-text mt-1">{description}</p> : null}
      <div className={`grid gap-5 ${title ? 'mt-6' : ''}`}>{children}</div>
    </section>
  );
}

/** Label + control. Use as="div" for composite controls (tags, segmented). */
export function Field({ label, hint, required, as = 'label', children }) {
  const Tag = as;
  return (
    <Tag className="grid gap-2">
      <span className="flex items-baseline justify-between gap-3">
        <span className="text-sm font-medium text-foreground">
          {label}
          {required ? <span className="text-primary"> *</span> : null}
        </span>
        {hint ? <span className="text-xs text-muted-foreground">{hint}</span> : null}
      </span>
      {children}
    </Tag>
  );
}

export function TextInput({ className = '', ...props }) {
  return <input className={`${controlClass} ${className}`} {...props} />;
}

export function TextArea({ rows = 4, className = '', ...props }) {
  return (
    <textarea
      rows={rows}
      className={`${controlClass} resize-y leading-relaxed ${className}`}
      {...props}
    />
  );
}

export function SelectInput({ options, className = '', ...props }) {
  return (
    <select className={`${controlClass} appearance-none ${className}`} {...props}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

export function SegmentedControl({ value, onChange, options, label }) {
  return (
    <div role="radiogroup" aria-label={label} className="flex gap-1 rounded-full bg-background p-1">
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={`flex-1 rounded-full px-3 py-2 text-sm font-medium transition-colors ${
              active
                ? 'bg-foreground text-background'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Toggle({ checked, onChange, label, description }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        {description ? <p className="mt-0.5 text-xs text-muted-foreground">{description}</p> : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none ${
          checked ? 'bg-primary' : 'bg-foreground/20'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-white transition-transform ${
            checked ? 'translate-x-5' : ''
          }`}
        />
      </button>
    </div>
  );
}
