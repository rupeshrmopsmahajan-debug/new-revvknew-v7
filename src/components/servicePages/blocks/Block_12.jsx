import { IconBolt, IconPalette, IconPuzzle } from '@tabler/icons-react';

const FEATURES = [
  {
    icon: IconBolt,
    title: 'Lightning-Fast Performance',
    description: 'Built with speed — minimal load times and optimized out of the box.',
  },
  {
    icon: IconPalette,
    title: 'Beautifully Designed Components',
    description: 'Modern, pixel-perfect UI components ready for any project.',
  },
  {
    icon: IconPuzzle,
    title: 'Plug-and-Play Integration',
    description: 'Simple setup with support for React, Next.js, and Tailwind CSS.',
  },
];

export function Block_12() {
  return (
    <section className="section-padding text-foreground">
      <div className="content-container">
        {/* Section Header */}
        <div className="section-head mx-auto flex flex-col items-center text-center">
          <h2 className="section-title">About our apps</h2>
          <p className="section-lead">
            A visual collection of our most recent works - each piece crafted with intention,
            emotion, and style.
          </p>
        </div>

        {/* Content Panel */}
        <div className="rounded-(--radius) bg-muted p-6 sm:p-10 lg:p-14">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Image Column */}
            <div className="overflow-hidden rounded-xl bg-background">
              <img
                src="https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=830&h=844&auto=format&fit=crop"
                alt="App preview workspace"
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Features Column */}
            <div className="flex flex-col">
              <h3 className="text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.15] font-medium tracking-tight text-balance text-foreground">
                Our latest features
              </h3>
              <p className="card-text mt-3 max-w-lg">
                Ship beautiful frontends without the overhead — customizable, scalable, and
                developer-friendly UI components.
              </p>

              <div className="mt-8 flex flex-col gap-6">
                {FEATURES.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <div key={feature.title} className="flex items-start gap-4">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                        <Icon className="size-5" stroke={1.75} />
                      </div>
                      <div>
                        <h4 className="card-title">{feature.title}</h4>
                        <p className="card-text mt-1">{feature.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
