import { useTranslations } from 'next-intl';
import HexDump from './HexDump';
import Registers from './Registers';

const button = 'border-2 px-6 py-3.5 font-semibold hover:border-hover hover:bg-hover hover:text-bg';

export default function Hero() {
  const t = useTranslations('hero');
  return (
    <section
      id="top"
      className="mx-auto grid max-w-page items-center gap-14 px-5 pb-[72px] pt-16 sm:px-10 lg:grid-cols-2"
    >
      <div className="flex min-w-0 flex-col gap-7">
        <p className="m-0 inline-flex items-center gap-2.5 self-start border border-accent px-3.5 py-1.5 text-[13px] font-semibold text-accent">
          <span aria-hidden="true" className="block h-[9px] w-[9px] shrink-0 rounded-full bg-accent" />
          {t('badge')}
        </p>
        <h1 className="m-0 font-display text-[clamp(88px,15vw,232px)] font-normal uppercase leading-[0.86] tracking-[0.005em]">
          {t('title')}
        </h1>
        <p className="text-balance m-0 max-w-[22em] text-[clamp(20px,2.4vw,28px)] font-medium leading-[1.3]">
          {t('tagline')}
        </p>
        <p className="text-pretty m-0 max-w-[36em] text-soft">{t('intro')}</p>
        <div className="flex flex-wrap gap-4">
          <a href="#projets" className={`${button} border-accent bg-accent text-bg`}>
            F1 {t('ctaProjects')}
          </a>
          <a href="#contact" className={`${button} border-fg`}>
            F5 {t('ctaContact')}
          </a>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <HexDump />
        <Registers />
      </div>
    </section>
  );
}
