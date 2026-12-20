import { IconArrowRight } from '@tabler/icons-react';
import { Button } from '@/components/ui/Button';

export function Block_13() {
  return (
    <section className="section-padding bg-background text-foreground">
      <div className="content-container">
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-(--radius) bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/banners/image-1.png')] bg-cover bg-center bg-no-repeat px-6 py-20 text-center sm:px-10 md:py-24 lg:py-28">
          {/* Subtle scrim for text legibility */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-secondary/65"
          />

          <div className="relative z-10 flex max-w-2xl flex-col items-center">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] font-medium tracking-tight text-balance text-white">
              Empower Your Sales &amp; Marketing with a Next-Gen AI Workforce
            </h2>

            <div className="my-4 h-[3px] w-28 rounded-full bg-linear-to-r from-transparent via-primary to-transparent" />

            <p className="max-w-xl text-base leading-relaxed text-pretty text-white/85 sm:text-lg">
              Leverage AI Agents for real-time calling and unified multi-channel engagement,
              optimizing customer interactions at scale.
            </p>

            <div className="mt-8">
              <Button
                as="a"
                href="#"
                variant="default"
                size="lg"
                pill
                shiny
                rightIcon={<IconArrowRight stroke={2} />}
                iconMotion="arrow"
                className="border-0 shadow-none"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
