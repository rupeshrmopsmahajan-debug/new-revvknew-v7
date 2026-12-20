import { IconArrowUpRight } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

export function Block_14() {
  return (
    <section className="section-padding bg-muted text-foreground">
      <div className="content-container">
        <div className="relative overflow-hidden rounded-(--radius) bg-muted p-6 sm:p-10 lg:p-14">
          {/* Subtle primary theme glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 size-[380px] rounded-full bg-primary/15 blur-3xl"
          />

          <div className="relative z-10">
            <p className="section-lead max-w-3xl text-foreground">
              PrebuiltUI helps you build faster by transforming your design vision into fully
              functional, production-ready UI components.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-10 lg:gap-10">
              {/* Primary Showcase Image */}
              <div className="overflow-hidden rounded-[calc(var(--radius)-4px)] bg-background md:col-span-2">
                <img
                  alt="Features showcase"
                  src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/image-4.png"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Secondary Card + CTA */}
              <div className="flex flex-col justify-between md:col-span-1">
                <div>
                  <div className="overflow-hidden rounded-[calc(var(--radius)-4px)] bg-background">
                    <img
                      alt="Feature detail showcase"
                      src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/features/image-3.png"
                      className="h-auto w-full object-cover transition-transform duration-300 hover:-translate-y-0.5"
                    />
                  </div>

                  <h3 className="card-title mt-6">
                    Better design with highest revenue and profits
                  </h3>
                  <p className="card-text mt-2">
                    PrebuiltUI empowers you to build beautifully and scale effortlessly.
                  </p>
                </div>

                <div className="mt-6">
                  <Button
                    as="a"
                    href="https://prebuiltui.com"
                    variant="link"
                    size="sm"
                    rightIcon={<IconArrowUpRight stroke={2} />}
                    iconMotion="external"
                    className="px-0 text-primary hover:text-primary/80"
                  >
                    Learn more about the product
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
