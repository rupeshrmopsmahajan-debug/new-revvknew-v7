export function Loader({ bars = 3, className = '', barClassName = '' }) {
  const delays = ['0ms', '150ms', '300ms', '450ms', '600ms'];

  return (
    <section className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
      <div
        className={`inline-flex items-center justify-center gap-1 perspective-[240px] ${className}`}
        role="status"
        aria-live="polite"
        aria-label="Loading"
      >
        {Array.from({ length: bars }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            style={{
              animationDelay: delays[index % delays.length],
            }}
            className={`h-4 w-1.5 origin-center transform-gpu rounded-sm bg-primary shadow-[0_2px_6px_color-mix(in_srgb,var(--primary)_45%,transparent),inset_0_1px_0_color-mix(in_srgb,var(--primary-foreground)_35%,transparent)] motion-safe:animate-[bar-wave-3d_1.1s_cubic-bezier(0.37,0,0.63,1)_infinite] motion-reduce:scale-y-75 motion-reduce:opacity-80 ${barClassName}`}
          />
        ))}

        <style>{`
        @keyframes bar-wave-3d {
          0%, 100% {
            transform: translate3d(0, 0, 0) scaleY(0.45) rotateY(-18deg);
            opacity: 0.45;
          }
          50% {
            transform: translate3d(0, -1px, 6px) scaleY(1.25) rotateY(18deg);
            opacity: 1;
          }
        }
      `}</style>

        <span className="sr-only">Loading...</span>
      </div>
    </section>
  );
}
