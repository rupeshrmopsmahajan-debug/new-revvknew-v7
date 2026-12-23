// 'use client';

// import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
// import Image from 'next/image';
// import { IconArrowRight, IconCirclePlay, IconCircleStop } from '@tabler/icons-react';
// import { Button } from '../ui/Button';

// const HEADLINE_BASE = 'max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance';

// /* ---------- hooks ---------- */

// const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
// const WIDE = '(min-width: 640px)';

// function subscribeToMode(onChange) {
//   const queries = [REDUCED_MOTION, WIDE].map((q) => window.matchMedia(q));
//   queries.forEach((m) => m.addEventListener('change', onChange));
//   return () => queries.forEach((m) => m.removeEventListener('change', onChange));
// }

// // 'ssr' (server + hydration) | 'pinned' | 'static' | 'reduced'
// function getMode() {
//   if (window.matchMedia(REDUCED_MOTION).matches) return 'reduced';
//   return window.matchMedia(WIDE).matches ? 'pinned' : 'static';
// }

// function useHeroMode() {
//   return useSyncExternalStore(subscribeToMode, getMode, () => 'ssr');
// }

// function useVideoToggle({ enabled, autoplay }) {
//   const ref = useRef(null);
//   const userPaused = useRef(false);
//   const [playing, setPlaying] = useState(false);

//   // Play when visible (unless the user paused / autoplay is off), pause when off-screen.
//   useEffect(() => {
//     const video = ref.current;
//     if (!enabled || !video) return;

//     userPaused.current = !autoplay;
//     const observer = new IntersectionObserver(
//       ([entry]) => {
//         if (!entry.isIntersecting) video.pause();
//         else if (!userPaused.current) video.play().catch(() => {});
//       },
//       { threshold: 0.1 },
//     );

//     observer.observe(video);
//     return () => observer.disconnect();
//   }, [enabled, autoplay]);

//   const toggle = () => {
//     const video = ref.current;
//     if (!video) return;
//     const wasPlaying = !video.paused;
//     userPaused.current = wasPlaying;
//     if (wasPlaying) video.pause();
//     else video.play().catch(() => {});
//   };

//   const videoProps = {
//     ref,
//     onPlaying: () => setPlaying(true),
//     onPause: () => setPlaying(false),
//   };

//   return { videoProps, playing, toggle };
// }

// // Browsers without scroll-driven animations (animation-timeline) get --p from JS.
// function useScrollProgressFallback(ref, enabled) {
//   useEffect(() => {
//     const el = ref.current;
//     if (!enabled || !el || CSS.supports('animation-timeline: view()')) return;

//     let raf = 0;
//     const update = () => {
//       raf = 0;
//       const range = el.offsetHeight - window.innerHeight;
//       const p = range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0;
//       el.style.setProperty('--p', p.toFixed(4));
//     };
//     const onScroll = () => {
//       if (!raf) raf = requestAnimationFrame(update);
//     };

//     update();
//     window.addEventListener('scroll', onScroll, { passive: true });
//     window.addEventListener('resize', onScroll, { passive: true });
//     return () => {
//       window.removeEventListener('scroll', onScroll);
//       window.removeEventListener('resize', onScroll);
//       if (raf) cancelAnimationFrame(raf);
//     };
//   }, [ref, enabled]);
// }

// /* ---------- small pieces ---------- */

// function PlayToggle({ playing, onToggle, content, className = '' }) {
//   const Icon = playing ? IconCircleStop : IconCirclePlay;

//   return (
//     <button
//       type="button"
//       onClick={onToggle}
//       aria-label={playing ? content.pauseVideoLabel : content.playVideoLabel}
//       className={`absolute z-30 inline-flex size-14 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${className}`}
//     >
//       <Icon stroke={1.25} className="size-10" aria-hidden="true" />
//     </button>
//   );
// }

// function Stats({ stats, className = '' }) {
//   return (
//     <dl className={`flex items-start gap-8 ${className}`}>
//       {stats.map(({ key, value, label }) => (
//         <div key={key} className="grid gap-1">
//           <dt className="order-2 text-xs text-muted-foreground">{label}</dt>
//           <dd className="text-2xl leading-none font-medium tracking-tight text-foreground">
//             {value}
//           </dd>
//         </div>
//       ))}
//     </dl>
//   );
// }

// // Poster sits underneath; the video fades in on top of it once it is really playing.
// function HeroMedia({
//   enabled,
//   autoplay,
//   videoSrc,
//   posterSrc,
//   videoProps,
//   playing,
//   className = '',
// }) {
//   return (
//     <div className={`absolute inset-0 ${className}`}>
//       <Image src={posterSrc} alt="" fill priority sizes="100vw" className="object-cover" />
//       {enabled && (
//         <video
//           {...videoProps}
//           src={videoSrc}
//           loop
//           muted
//           playsInline
//           preload={autoplay ? 'auto' : 'metadata'}
//           className={`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
//             playing ? 'opacity-100' : 'opacity-0'
//           }`}
//         />
//       )}
//     </div>
//   );
// }

// function HeroCopy({ content, onVideo = false }) {
//   return (
//     <div className="grid max-w-[50ch] gap-5">
//       <p
//         className={`text-base leading-relaxed md:text-lg ${
//           onVideo ? 'text-white/85' : 'text-muted-foreground'
//         }`}
//       >
//         {content.copy}
//       </p>
//       <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
//         <Button
//           href={content.primaryCtaHref}
//           size="xl"
//           pill
//           rightIcon={<IconArrowRight aria-hidden="true" />}
//           iconMotion="arrow"
//         >
//           {content.primaryCta}
//         </Button>

//         <Button
//           href={content.secondaryCtaHref}
//           variant="link"
//           className={
//             onVideo
//               ? 'text-white decoration-white/50 hover:decoration-white'
//               : 'text-foreground decoration-foreground/30 hover:decoration-primary'
//           }
//         >
//           {content.secondaryCta}
//         </Button>
//       </div>
//     </div>
//   );
// }

// /* ---------- variants ---------- */

// // Mobile / reduced-motion layout: headline, video card, copy, stats.
// function StaticHero({ enabled, autoplay, content }) {
//   const { videoProps, playing, toggle } = useVideoToggle({ enabled, autoplay });

//   return (
//     <section id="hero-section" className="hero-static content-container section-padding">
//       <h1 className={`${HEADLINE_BASE} text-[clamp(30px,9vw,56px)]`}>{content.headline}</h1>

//       <div className="relative mt-8 aspect-video overflow-hidden rounded-xl">
//         <HeroMedia
//           enabled={enabled}
//           autoplay={autoplay}
//           videoSrc={content.videoSrc}
//           posterSrc={content.posterSrc}
//           videoProps={videoProps}
//           playing={playing}
//         />
//         {enabled && (
//           <PlayToggle
//             playing={playing}
//             onToggle={toggle}
//             content={content}
//             className="right-3 bottom-3 sm:right-5 sm:bottom-5"
//           />
//         )}
//       </div>

//       <div className="mt-6">
//         <HeroCopy content={content} />
//       </div>

//       <Stats stats={content.stats} className="mt-16 justify-between" />
//     </section>
//   );
// }

// // Desktop layout: sticky frame that expands as you scroll (driven by --p, see hero.css).
// function PinnedHero({ enabled, content }) {
//   const sectionRef = useRef(null);
//   const { videoProps, playing, toggle } = useVideoToggle({ enabled, autoplay: true });

//   useScrollProgressFallback(sectionRef, enabled);

//   return (
//     <section id="hero-pinned" ref={sectionRef} className="hero-pinned relative h-[160svh]">
//       <div className="sticky top-0 h-svh overflow-hidden">
//         <div className="content-container h-full">
//           <div className="relative h-full">
//             <div className="hero-head absolute inset-x-0 top-[max(2rem,6svh)] z-20 flex items-end justify-between gap-10 will-change-[transform,opacity]">
//               <h1 className={`${HEADLINE_BASE} text-[min(4vw,7svh,3.75rem)]`}>
//                 {content.headline}
//               </h1>
//               <Stats stats={content.stats} className="hidden pb-2 lg:flex" />
//             </div>
//           </div>
//         </div>

//         <div className="hero-frame absolute inset-0 z-10 overflow-hidden will-change-[clip-path]">
//           <HeroMedia
//             enabled={enabled}
//             autoplay
//             videoSrc={content.videoSrc}
//             posterSrc={content.posterSrc}
//             videoProps={videoProps}
//             playing={playing}
//             className="hero-video pointer-events-none will-change-transform"
//           />

//           <div className="absolute inset-0 bg-black/15" />
//           <div className="hero-shade absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />

//           <div className="hero-content content-container absolute inset-x-0 bottom-0 grid gap-4 text-white will-change-[transform,opacity]">
//             <p aria-hidden="true" className={`${HEADLINE_BASE} text-[clamp(28px,4vw,60px)]`}>
//               {content.headline}
//             </p>
//             <HeroCopy content={content} onVideo />
//           </div>
//         </div>

//         {enabled && (
//           <PlayToggle playing={playing} onToggle={toggle} content={content} className="hero-play" />
//         )}
//       </div>
//     </section>
//   );
// }

// export function HeroClient({ content }) {
//   const mode = useHeroMode();

//   // Until the mode is known (SSR/hydration) both render; CSS in hero.css shows the right one.
//   // Afterwards only the active layout stays mounted, and only it loads the video.
//   return (
//     <>
//       {mode !== 'pinned' && (
//         <StaticHero
//           enabled={mode === 'static' || mode === 'reduced'}
//           autoplay={mode === 'static'}
//           content={content}
//         />
//       )}
//       {(mode === 'ssr' || mode === 'pinned') && (
//         <PinnedHero enabled={mode === 'pinned'} content={content} />
//       )}
//     </>
//   );
// }
'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { IconArrowRight, IconCirclePlay, IconCircleStop } from '@tabler/icons-react';
import { Button } from '../ui/Button';
 

const HEADLINE_BASE = 'max-w-[26ch] leading-[1.02] font-medium tracking-tight text-balance';

// Scroll progress (0 to 1) at which the headline over the video draws its marks.
const OVERLAY_DRAW_AT = 0.5;

/* ---------- hooks ---------- */

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const WIDE = '(min-width: 640px)';

function subscribeToMode(onChange) {
  const queries = [REDUCED_MOTION, WIDE].map((q) => window.matchMedia(q));
  queries.forEach((m) => m.addEventListener('change', onChange));
  return () => queries.forEach((m) => m.removeEventListener('change', onChange));
}

// 'ssr' (server + hydration) | 'pinned' | 'static' | 'reduced'
function getMode() {
  if (window.matchMedia(REDUCED_MOTION).matches) return 'reduced';
  return window.matchMedia(WIDE).matches ? 'pinned' : 'static';
}

function useHeroMode() {
  return useSyncExternalStore(subscribeToMode, getMode, () => 'ssr');
}

function useVideoToggle({ enabled, autoplay }) {
  const ref = useRef(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  // Play when visible (unless the user paused / autoplay is off), pause when off-screen.
  useEffect(() => {
    const video = ref.current;
    if (!enabled || !video) return;

    userPaused.current = !autoplay;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (!userPaused.current) video.play().catch(() => {});
      },
      { threshold: 0.1 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [enabled, autoplay]);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    const wasPlaying = !video.paused;
    userPaused.current = wasPlaying;
    if (wasPlaying) video.pause();
    else video.play().catch(() => {});
  };

  const videoProps = {
    ref,
    onPlaying: () => setPlaying(true),
    onPause: () => setPlaying(false),
  };

  return { videoProps, playing, toggle };
}

function getScrollProgress(el) {
  const range = el.offsetHeight - window.innerHeight;
  return range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0;
}

// Browsers without scroll-driven animations (animation-timeline) get --p from JS.
function useScrollProgressFallback(ref, enabled) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || CSS.supports('animation-timeline: view()')) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty('--p', getScrollProgress(el).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref, enabled]);
}

// True once the section has been scrolled past `threshold`. React only
// re-renders when the value flips.
function useScrolledPast(ref, enabled, threshold) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;

    const update = () => setPast(getScrollProgress(el) >= threshold);

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [ref, enabled, threshold]);

  return past;
}

/* ---------- small pieces ---------- */

function PlayToggle({ playing, onToggle, content, className = '' }) {
  const Icon = playing ? IconCircleStop : IconCirclePlay;

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={playing ? content.pauseVideoLabel : content.playVideoLabel}
      className={`absolute z-30 inline-flex size-14 cursor-pointer items-center justify-center rounded-full text-white/75 transition-colors duration-200 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white motion-reduce:transition-none ${className}`}
    >
      <Icon stroke={1.25} className="size-10" aria-hidden="true" />
    </button>
  );
}

function Stats({ stats, className = '' }) {
  return (
    <dl className={`flex items-start gap-8 ${className}`}>
      {stats.map(({ key, value, label }) => (
        <div key={key} className="grid gap-1">
          <dt className="order-2 text-xs text-muted-foreground">{label}</dt>
          <dd className="text-2xl leading-none font-medium tracking-tight text-foreground">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

// Poster sits underneath; the video fades in on top of it once it is really playing.
function HeroMedia({
  enabled,
  autoplay,
  videoSrc,
  posterSrc,
  videoProps,
  playing,
  className = '',
}) {
  return (
    <div className={`absolute inset-0 ${className}`}>
      <Image src={posterSrc} alt="" fill priority sizes="100vw" className="object-cover" />
      {enabled && (
        <video
          {...videoProps}
          src={videoSrc}
          loop
          muted
          playsInline
          preload={autoplay ? 'auto' : 'metadata'}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
            playing ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}

function HeroCopy({ content, onVideo = false }) {
  return (
    <div className="grid max-w-[50ch] gap-5">
      <p
        className={`text-base leading-relaxed md:text-lg ${
          onVideo ? 'text-white/85' : 'text-muted-foreground'
        }`}
      >
        {content.copy}
      </p>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <Button
          href={content.primaryCtaHref}
          size="xl"
          pill
          rightIcon={<IconArrowRight aria-hidden="true" />}
          iconMotion="arrow"
        >
          {content.primaryCta}
        </Button>

        <Button
          href={content.secondaryCtaHref}
          variant="link"
          className={
            onVideo
              ? 'text-white decoration-white/50 hover:decoration-white'
              : 'text-foreground decoration-foreground/30 hover:decoration-primary'
          }
        >
          {content.secondaryCta}
        </Button>
      </div>
    </div>
  );
}

/* ---------- variants ---------- */

// Mobile / reduced-motion layout: headline, video card, copy, stats.
function StaticHero({ enabled, autoplay, content }) {
  const { videoProps, playing, toggle } = useVideoToggle({ enabled, autoplay });

  return (
    <section id="hero-section" className="hero-static content-container section-padding">
      {/* <MarkerText as="h1" className={`${HEADLINE_BASE} text-[clamp(30px,9vw,56px)]`}>
        {content.headline}
      </MarkerText> */}
      <h1 data-draw="true" className={`${HEADLINE_BASE} text-[clamp(30px,9vw,56px)]`}>
  {content.headline}
</h1>

      <div className="relative mt-8 aspect-video overflow-hidden rounded-xl">
        <HeroMedia
          enabled={enabled}
          autoplay={autoplay}
          videoSrc={content.videoSrc}
          posterSrc={content.posterSrc}
          videoProps={videoProps}
          playing={playing}
        />
        {enabled && (
          <PlayToggle
            playing={playing}
            onToggle={toggle}
            content={content}
            className="right-3 bottom-3 sm:right-5 sm:bottom-5"
          />
        )}
      </div>

      <div className="mt-6">
        <HeroCopy content={content} />
      </div>

      <Stats stats={content.stats} className="mt-16 justify-between" />
    </section>
  );
}

// Desktop layout: sticky frame that expands as you scroll (driven by --p, see hero.css).
function PinnedHero({ enabled, content }) {
  const sectionRef = useRef(null);
  const { videoProps, playing, toggle } = useVideoToggle({ enabled, autoplay: true });

  useScrollProgressFallback(sectionRef, enabled);
  const drawOverlay = useScrolledPast(sectionRef, enabled, OVERLAY_DRAW_AT);

  return (
    <section id="hero-pinned" ref={sectionRef} className="hero-pinned relative h-[160svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="content-container h-full">
          <div className="relative h-full">
            <div className="hero-head absolute inset-x-0 top-[max(2rem,6svh)] z-20 flex items-end justify-between gap-10 will-change-[transform,opacity]">
              {/* <MarkerText as="h1" className={`${HEADLINE_BASE} text-[min(4vw,7svh,3.75rem)]`}>
                {content.headline}
              </MarkerText> */}


              <h1 data-draw="true" className={`${HEADLINE_BASE} text-[min(4vw,7svh,3.75rem)]`}>
  {content.headline}
</h1>
              <Stats stats={content.stats} className="hidden pb-2 lg:flex" />
            </div>
          </div>
        </div>

        <div className="hero-frame absolute inset-0 z-10 overflow-hidden will-change-[clip-path]">
          <HeroMedia
            enabled={enabled}
            autoplay
            videoSrc={content.videoSrc}
            posterSrc={content.posterSrc}
            videoProps={videoProps}
            playing={playing}
            className="hero-video pointer-events-none will-change-transform"
          />

          <div className="absolute inset-0 bg-black/15" />
          <div className="hero-shade absolute inset-0 bg-linear-to-t from-black/85 via-black/35 to-black/10" />

          <div className="hero-content content-container absolute inset-x-0 bottom-0 grid gap-4 text-white will-change-[transform,opacity]">
            <div aria-hidden="true">
              {/* <MarkerText
                as="p"
                show={drawOverlay}
                className={`${HEADLINE_BASE} text-[clamp(28px,4vw,60px)]`}
              >
                {content.headline}
              </MarkerText> */}

<p data-draw={drawOverlay} className={`${HEADLINE_BASE} text-[clamp(28px,4vw,60px)]`}>
  {content.headline}
</p>

            </div>
            <HeroCopy content={content} onVideo />
          </div>
        </div>

        {enabled && (
          <PlayToggle playing={playing} onToggle={toggle} content={content} className="hero-play" />
        )}
      </div>
    </section>
  );
}

export function HeroClient({ content }) {
  const mode = useHeroMode();

  // Until the mode is known (SSR/hydration) both render; CSS in hero.css shows the right one.
  // Afterwards only the active layout stays mounted, and only it loads the video.
  return (
    <>
      {mode !== 'pinned' && (
        <StaticHero
          enabled={mode === 'static' || mode === 'reduced'}
          autoplay={mode === 'static'}
          content={content}
        />
      )}
      {(mode === 'ssr' || mode === 'pinned') && (
        <PinnedHero enabled={mode === 'pinned'} content={content} />
      )}
    </>
  );
}
