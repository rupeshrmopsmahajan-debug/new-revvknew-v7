export const inputClass =
  'h-11 w-full rounded-lg bg-muted/60 px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/70 focus:bg-muted focus:ring-2 focus:ring-ring';

export default function Field({ id, label, required, className = '', children }) {
  return (
    <div className={`flex min-w-0 flex-col gap-2 ${className}`}>
      <label
        htmlFor={id}
        className="text-xs font-medium tracking-wider text-muted-foreground uppercase"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-primary">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}
