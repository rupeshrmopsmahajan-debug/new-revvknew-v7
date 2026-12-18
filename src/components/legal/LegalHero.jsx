import HeroBackdrop from '../ui/HeroBackdrop';

export default function LegalHero({ variant, title, subtitle, badge }) {
  return (
    <header className="relative isolate bg-secondary text-secondary-foreground">
      <HeroBackdrop variant={variant} />
      <div className="content-container relative flex min-h-80 flex-col items-start justify-center py-14 sm:min-h-96">
        <h1 className="max-w-2xl text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-medium tracking-tight text-balance">
          {title}
        </h1>
        <p className="mt-4 max-w-xl text-base text-secondary-foreground/75 sm:text-lg">
          {subtitle}
        </p>
        {badge && (
          <p className="mt-6 rounded-full bg-secondary-foreground/10 px-4 py-1.5 text-xs font-medium">
            {badge}
          </p>
        )}
      </div>
    </header>
  );
}
