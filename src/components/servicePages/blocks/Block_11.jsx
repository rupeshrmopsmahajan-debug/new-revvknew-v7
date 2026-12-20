import {
  IconDevices,
  IconHeartHandshake,
  IconPlayerTrackNext,
  IconTrendingUp,
  IconUsers,
} from '@tabler/icons-react';
import Image from 'next/image';

const STATS = [
  {
    icon: IconPlayerTrackNext,
    value: '70%',
    label: 'Faster UI development',
  },
  {
    icon: IconDevices,
    value: '5x',
    label: 'Increase in productivity',
  },
  {
    icon: IconTrendingUp,
    value: '300%',
    label: 'Growth in last 6 months',
  },
  {
    icon: IconUsers,
    value: '120K+',
    label: 'Daily active users',
  },
];

export function Block_11() {
  return (
    <section className="section-padding bg-background text-foreground">
      <div className="content-container">
        {/* Section Header */}
        <div className="section-head mx-auto flex flex-col items-center text-center">
          <span className="section-eyebrow">Impact</span>
          <h2 className="section-title">Numbers that matter</h2>
          <p className="section-lead">
            A quick look at the impact and adoption of our UI components
          </p>
        </div>

        {/* Bento Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {/* Top-left two cards */}
          {STATS.slice(0, 2).map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-(--radius) bg-muted p-6 sm:p-8"
              >
                <Icon className="mb-8 h-9 w-9 text-primary" stroke={1.75} />
                <div>
                  <span className="block text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-medium tracking-tight text-foreground tabular-nums">
                    {stat.value}
                  </span>
                  <p className="card-text mt-3">{stat.label}</p>
                </div>
              </div>
            );
          })}

          {/* Tall Highlight Card */}
          <div className="flex flex-col justify-between overflow-hidden rounded-(--radius) bg-accent p-6 pb-0 sm:col-span-2 sm:p-8 sm:pb-0 lg:col-span-1 lg:row-span-2">
            <div>
              <IconHeartHandshake className="mb-8 h-9 w-9 text-accent-foreground" stroke={1.75} />
              <span className="block text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-medium tracking-tight text-accent-foreground tabular-nums">
                98%
              </span>
              <p className="mt-3 text-base leading-relaxed text-accent-foreground/80">
                Customer satisfaction
              </p>
            </div>

            <div className="mt-8 flex justify-center">
              <Image
                src="/verticals/business.png"
                alt="Customer satisfaction testimonial illustration"
                width={350}
                height={150}
                className="h-auto w-full max-w-100 object-contain"
                unoptimized
              />
            </div>
          </div>

          {/* Bottom-left two cards */}
          {STATS.slice(2).map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col justify-between rounded-(--radius) bg-muted p-6 sm:p-8"
              >
                <Icon className="mb-8 h-9 w-9 text-primary" stroke={1.75} />
                <div>
                  <span className="block text-[clamp(2.5rem,4vw,3.5rem)] leading-none font-medium tracking-tight text-foreground tabular-nums">
                    {stat.value}
                  </span>
                  <p className="card-text mt-3">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
