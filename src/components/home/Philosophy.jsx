import { getTranslations } from 'next-intl/server';
// import { Reveal } from '../ui/Reveal';
import { ShaderBackground } from './ShaderBackground';

export async function Philosophy() {
  const t = await getTranslations('Home.Philosophy');

  return (
    <section
      id="philosophy"
      aria-label={t('eyebrow')}
      className="relative isolate h-[45vh] min-h-72 w-full overflow-hidden md:h-[65vh]"
    >
      {/* <Reveal effect="aperture" className="pointer-events-none absolute inset-0"> */}
      <ShaderBackground className="block h-full w-full" />
      {/* </Reveal> */}

      <div className="content-container relative flex h-full items-end pb-8 md:pb-14">
        <div className="max-w-2xl text-white">
          <p className="section-eyebrow mb-3 text-white/80">{t('eyebrow')}</p>
          <p className="text-[clamp(1.5rem,3.5vw,2.75rem)] leading-[1.08] font-medium tracking-tight text-balance">
            {t('text')}
          </p>
        </div>
      </div>
    </section>
  );
}
